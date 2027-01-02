"""Build the portable book and a cacheable, on-demand GitHub Pages edition."""
import base64
import hashlib
import json
from pathlib import Path
import re
import subprocess


def js_json(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


src = Path("src")
assets = Path("public/assets")
assets.mkdir(parents=True, exist_ok=True)
template = (src/"book.html").read_text()
# The inert copies used during a page turn share styles but have no live IDs.
leaves = template.split('<div class="spread">')[1].split('</section></div>')[0]
leaf_ids = re.findall(r'id="(\w+)"', leaves)
css = re.sub(r'#('+'|'.join(leaf_ids)+r')\b', r':is(#\1,[data-copy="\1"])',
             "\n".join((src/path).read_text() for path in
                       ("book.css", "pathways.css", "learn/learn.css", "rooms/rooms.css", "glass.css", "studyDesk.css")))
licenses = "\n".join(f.read_text() for f in sorted(src.glob("*LICENSE*")))

def unique_keys(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate key {key} in lesson supplement")
        result[key] = value
    return result

def read(names):
    return "\n;\n".join((src/(n+".js")).read_text() for n in names.split())

def publish(name, data):
    if isinstance(data, str):
        data = data.encode()
    key = hashlib.sha256(data).hexdigest()[:12]
    path = assets/(Path(name).stem+"-"+key+Path(name).suffix)
    path.write_bytes(data)
    return "assets/"+path.name

def style(resource):
    fonts = "".join(
        "@font-face{font-family:"+f.stem[:-3]+";font-weight:"+f.stem[-3:]+
        ";font-display:swap;src:url("+resource(f)+') format("woff2")}'
        for f in sorted(src.glob("*.woff2")))
    return fonts+css.replace('"desk"',resource(src/"desk.webp")).replace('"grain"',resource(src/"grain.png"))

def embed(f):
    mime = {".woff2":"font/woff2",".webp":"image/webp",".png":"image/png"}[f.suffix]
    return "data:"+mime+";base64,"+base64.b64encode(f.read_bytes()).decode()

# Each pack registers its own lessons and 3D scenes. The shared catalog stores
# titles and search aliases only, so a search never fetches unrelated subjects.
packs = {
    "arch-numbers": "arch/numbers arch/logic",
    "arch-riscv": "arch/machine arch/isa arch/formats arch/assembly",
    "arch-cpu": "arch/cpu arch/pipeline",
    "arch-memory": "arch/cacheEngine arch/cache arch/memory",
    "arch-io": "arch/machine arch/cacheEngine arch/io arch/parallel",
    "arch-performance": "workshop/architecture",
    "os-kernel": "workshop/systems",
    "net-path": "workshop/network",
    "algo-index": "workshop/algorithms",
    "ai-evidence": "workshop/ai",
    "ml-audit": "workshop/ml",
    "dl-inference": "workshop/dl",
    "process": "osProcess",
    "scheduling": "osScheduling",
    "memory": "osMemory",
    "synchronization": "osSync",
    "storage": "osStorage",
    "systems": "../systems sys3",
    "network-ai": "../netai net3",
    "learning": "../learning learn3",
    # Keep related scenes together so opening one exercise does not fetch a
    # semester's worth of examples. The sort benchmark runs all 19 algorithms.
    "algorithms": "algo algo3 algoSort",
    "algorithms-concepts": "algoConcepts",
    "algorithms-graphs": "algoGraphs",
    "algorithms-dynamic": "algoDynamic",
    "ml": "ml extra",
    "ml-patterns": "patterns",
    "ml-reduce": "reduce",
    "ml-eval": "eval",
    "ml-regression": "mlRegression",
    "ml-sequences": "mlSequences",
    "ml-unsupervised": "mlUnsupervised",
    "ml-workflow": "mlWorkflow",
    "dl-training": "dlTraining",
    "dl-vision": "dlVision",
    "dl-sequence": "dlSequence",
    "dl-generative": "dlGenerative",
    "ai-search": "aiSearch",
    "ai-logic": "aiLogic",
    "ai-probability": "aiProbability",
    "ai-planning": "aiPlanning",
    "link": "netLink",
    "internet": "netInternet",
    "transport": "netTransport",
    "services": "netApplication",
    "math-discrete": "learn/discrete",
    "math-linear": "learn/linear",
    "math-calculus": "learn/calculus",
    "math-stats": "learn/normal learn/stats",
    "cv-color": "learn/luma learn/color",
    "cv-vision": "learn/vision",
    "nlp-words": "learn/text learn/nlp",
    "nlp-models": "learn/text learn/llm",
    "distributed": "learn/replicas learn/distributed",
    "cloud": "learn/cloud",
    "db-relations": "learn/relations",
    "db-design": "learn/design",
    "db-transactions": "learn/transactions",
    "security-trust": "learn/trust",
    "security-policy": "learn/policy",
}
# Both the original boards and the new lab packs share one set of primitives.
# Private closures keep subject-specific simulation names out of global scope.
primitives = ("range,fmt,bits,hex,sign,num,opt,frame,quiz,lines,lab,"
              "ink,teal,slate,steel,cream,white,gold,copper,mint,orange,blue,purple,red,colors,"
              "xx,between,board,walk,rack,stepsView,meters,posts,station,link,matrix,sequence,"
              "stepPick,maxId,totalOfValues,meanOf,labelPct")
kit = ("const workshopKit=(()=>{\n"+read("arch/kit workshop/scene")
       +"\nreturn {"+primitives+"}\n})();")
engine = "\n;\n".join([read("engine algoArray"), kit, read("learn/kit")])
shared = read("mlNotebook dlCourse aiCourse algoCourse netCourse osCourse arch/course learningGuides syllabus pathways learn/topics studyGuide course learn/tracks learn/sources")
definitions = read("arch/terms osTerms netTerms guideTerms learn/topicTerms learn/terms")
app = read("reader resume progress questions review learn/diagrams learn/studio learn/routes rooms/hub studyDesk icons assets app")
# Restrict the lab bundle to our own local sources. Neither build loads any AI weights.
lab_files = "python domain arrays math trees grid network paths scatter optimizer intent plan scene story downloads model cache threads study assistant ui".split()
lab_source = read(" ".join("lab/"+name for name in lab_files))
lab_code = ("'use strict';aiLab=(()=>{\n"
            + "const labMarkup="+json.dumps((src/"lab/layout.html").read_text(),ensure_ascii=False)+";\n"
            + "const labStyle="+json.dumps((src/"lab/lab.css").read_text(),ensure_ascii=False)+";\n"
            + lab_source + "\nreturn {enter,leave}\n})()")
lab_url = publish("ai-lab.js",lab_code)
web_app = app.replace("/*lab-url*/null",json.dumps(lab_url))
offline_app = app.replace("/*lab-embedded*/",lab_code.replace("</script",r"<\/script"))

# Keep the six labs independent from lesson packs and from each other.
# Hosted readers download only the requested room. Offline readers run
# exactly the same factories out of one self-contained HTML file.
rooms = {
    "toan": "learn/normal rooms/math",
    "anh": "learn/luma rooms/filters rooms/photo",
    "nlp": "learn/text rooms/language",
    "cloud": "learn/replicas rooms/cluster",
    "an-toan": "rooms/signature",
    "sql": "rooms/sql",
}
room_sources = {
    slug: ("roomFactories["+json.dumps(slug)+"]=(root,api)=>{\n" + read(files) + "\n};")
    for slug, files in rooms.items()
}
# sql.js runs off the main thread. The wasm binary is passed directly to
# the worker so that file:// readers never fetch a sibling resource.
sql_worker = read("vendor/sql-wasm-browser rooms/sql-worker")
sql_wasm = (src/"vendor/sql-wasm-browser.wasm").read_bytes()
sql_web = {"worker":publish("sqlite-worker.js",sql_worker),
           "wasm":publish("sqlite.wasm",sql_wasm)}
sql_local = {"embedded":True,
             "worker":"data:text/javascript;base64,"+base64.b64encode(sql_worker.encode()).decode(),
             "wasm":base64.b64encode(sql_wasm).decode()}
sql_template = room_sources["sql"]
room_sources["sql"] = sql_template.replace("/*sql-assets*/null",json.dumps(sql_web))
room_urls = {slug:publish("room-"+slug+".js","'use strict';\n"+code) for slug,code in room_sources.items()}
web_app = web_app.replace("/*room-urls*/null",json.dumps(room_urls))
room_sources["sql"] = sql_template.replace("/*sql-assets*/null",json.dumps(sql_local))
offline_app = offline_app.replace("/*room-embedded*/","\n".join(room_sources.values()).replace("</script",r"<\/script"))

# The portable edition contains a single complete renderer. The Pages edition
# picks one asset, sharing the same studio and upstream Three.js revision.
studio = "\n;"+read("studio")
three = read("three.min")+studio
library = {"gpu":publish("three.js",three),
           "cpu":publish("three-cpu.js",read("three-cpu.min")+studio)}
web_app = web_app.replace("/*three-url*/null",json.dumps(library))
def lesson_pack(name, files):
    if files.startswith("learn/"):
        functions = ("teach,num,opt,range,fmt,between,table,bars,flow,plot,pixels,steps,"
                     "number,second,choose,sum,mean,value,pair")
        return ";(({"+functions+"})=>{\n"+read(files)+"\n})(lessonKit)"
    if name.startswith("arch-") or files.startswith("workshop/"):
        return ";(({"+primitives+"})=>{\n"+read(files)+"\n})(workshopKit)"
    return read(files)
blocks = {name:lesson_pack(name,files) for name,files in packs.items()}

# Find the owning module for each stable ID before hashing the web assets.
# The plain-language notes then travel with that module, outside the catalog.
collect = ["'use strict';const lessons=[],catalog=[];", engine]
for name,source in blocks.items():
    collect.extend([source, "lessons.forEach(({title,alias,flat,reading,review},i)=>{catalog[i]??={title,alias,flat,inline:!!(reading&&review),pack:'"+name+"'}})"])
# Reuse the book's own chapter order to split its glossary. A cross-chapter
# track brings in the dictionary of the current lesson, even in a mixed pack.
collect.extend([shared, definitions, """
const glossaries=dictionaries.map((terms,at)=>({terms,focus:{},groups:groupsByChapter[at].map(([,ids])=>ids)}))
Object.values(groupsByChapter).forEach((groups,at)=>{
 for(const [,ids] of groups)for(const id of ids){
  if(catalog[id].chapter!==undefined)throw Error('Duplicate lesson '+id)
  catalog[id].chapter=at
  const word=focusTerms[id]
  if(word){
   if(!dictionaries[at][word])throw Error('Unknown chapter term '+id)
   glossaries[at].focus[id]=word
  }
 }
})
const trackIds=Object.fromEntries(tracks.map(t=>[t.slug,t.ids]))
const introIds=Object.fromEntries(Object.values(guides).map(g=>[g.hash,g.path[0][0]]))
process.stdout.write(JSON.stringify({catalog,glossaries,trackIds,introIds}))
"""])
data = json.loads(subprocess.run(["node","-"], input="\n;\n".join(collect), text=True,
                                 check=True, stdout=subprocess.PIPE).stdout)
catalog = data["catalog"]
# Anchor each group project to one permanent lesson ID in its group. A
# change in display order need not move any projects in the source file.
# Reuse the chapter request that is already required for every lesson.
projects = json.loads((src/"projects.json").read_text(), object_pairs_hook=unique_keys)
glossary_scripts = []
for i, chapter in enumerate(data["glossaries"]):
    tasks = []
    for ids in chapter["groups"]:
        anchors = [str(n) for n in ids if str(n) in projects]
        if len(anchors) != 1:
            raise ValueError(f"Expected one project in chapter {i + 1}, lessons {ids}")
        task = projects.pop(anchors[0])
        if not isinstance(task, list) or len(task) != 3 or not all(isinstance(s, str) and s.strip() for s in task):
            raise ValueError(f"Invalid project for lesson {anchors[0]}")
        tasks.append(task)
    glossary_scripts.append(
        f"registerTerms({i},{js_json(chapter['terms'])},{js_json(chapter['focus'])},{js_json(tasks)});")
if projects:
    raise ValueError(f"Unassigned projects for lessons {sorted(projects)}")
glossary_urls = [publish(f"terms-{i}.js",code) for i,code in enumerate(glossary_scripts)]
web_app = web_app.replace("/*term-urls*/null",js_json(glossary_urls))

def add_supplements(sources, field, kind, *, required=True):
    by_pack = {name: {} for name in blocks}
    # Hand exercises also accompany lessons with built-in readings and quizzes.
    missing = {str(i) for i, entry in enumerate(catalog)
               if entry and (field == "handwork" or not entry["inline"])}
    for source, entries in sources:
        for key, note in entries.items():
            if not key.isdecimal() or str(int(key)) != key or int(key) >= len(catalog) or not catalog[int(key)]:
                raise ValueError(f"Unknown lesson {key} in {source}")
            if key not in missing or not isinstance(note, kind) or not note:
                raise ValueError(f"Duplicate or invalid {field} for lesson {key} in {source}")
            missing.remove(key)
            pack = catalog[int(key)]["pack"]
            by_pack[pack][key] = note
    if required and missing:
        raise ValueError(f"Missing {field} for lessons {sorted(missing, key=int)}")
    for name, notes in by_pack.items():
        if notes:
            data = json.dumps(notes, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
            blocks[name] += f"\n;for(const [id,note] of Object.entries({data}))lessons[id].{field}=note"

def supplements(folder):
    for path in sorted((src / folder).glob("*.json")):
        yield path, json.loads(path.read_text(), object_pairs_hook=unique_keys)

# Each extension follows its lesson ID, even if subjects are split into more packs.
questions = json.loads((src/"workshop/questions.json").read_text(), object_pairs_hook=unique_keys)
add_supplements(questions.items(), "experiment", str, required=False)
for filename, field, kind in (("worked.json", "worked", list), ("trials.json", "scenario", list),
                              ("handwork.json", "handwork", dict)):
    entries = json.loads((src/filename).read_text(), object_pairs_hook=unique_keys)
    add_supplements([(filename, entries)], field, kind, required=False)
add_supplements(supplements("readings"), "reading", str)
add_supplements(supplements("practice"), "review", dict)

# A single offline file uses the same source as the web modules.
full = "\n;\n".join([engine, *blocks.values(), shared, *glossary_scripts])
offline = template.replace("/*fonts*/","").replace("/*css*/",style(embed))
offline = offline.replace("/*three*/",read("surface")+"\n;"+three).replace("/*lessons*/",full).replace("/*app*/",offline_app)
Path("Mo-phong.html").write_text(offline+"\n<!-- "+licenses.replace("--","—")+" -->")
Path("public/Mo-phong.html").write_bytes(Path("Mo-phong.html").read_bytes())

urls = {name:publish(name+".js","'use strict';\n"+source) for name,source in blocks.items()}
# The on-demand catalog previously repeated a full asset URL 768 times.
# Keep the runtime objects, but transmit each URL once and omit empty flags.
pack_ids = {name:i for i,name in enumerate(urls)}
files = js_json(list(urls.values()))
by_id = [pack_ids[item["pack"]] if item else None for item in catalog]
flat = [i for i,item in enumerate(catalog) if item and item.get("flat")]
rows = [[item["title"],item.get("alias",""),i] + ([1] if item.get("flat") else [])
        if item else None for item,i in zip(catalog,by_id)]
index = ("'use strict';const lessonFiles="+files+";\nconst lessons="+js_json(rows)
         +".map(r=>r&&({title:r[0],alias:r[1],pack:lessonFiles[r[2]],flat:!!r[3]}));\n")
core = publish("book.js",index+engine+"\n;\n"+shared+"\n;\n"+web_app)

# Use the very same fingerprinted URLs in @font-face and the web-only
# preload hints. The portable edition already embeds the font files.
theme_files = {}
def theme_url(file):
    url = publish(file.name, file.read_bytes())
    theme_files[file.name] = url
    return url


web_style = style(theme_url)
book_fonts = [theme_files[f"Be{weight}.woff2"] for weight in (400, 600, 700)]

# Let the browser fetch the requested pack in parallel with the book, before
# parsing the inline styles. Never speculate on another lesson or AI weights.
hints = (read("surface preload").replace("/*packs*/[]",files)
         .replace("/*book-fonts*/[]",js_json(book_fonts))
         .replace("/*pack-ids*/[]",js_json(by_id))
         .replace("/*flat-ids*/[]",js_json(flat))
         .replace("/*chapters*/[]",js_json([item and item["chapter"] for item in catalog]))
         .replace("/*term-urls*/[]",js_json(glossary_urls))
         .replace("/*rooms*/{}",js_json(room_urls))
         .replace("/*tracks*/{}",js_json(data["trackIds"]))
         .replace("/*intros*/{}",js_json(data["introIds"]))
         .replace("/*lab-url*/null",js_json(lab_url))
         .replace("/*three-url*/null",js_json(library)))
web = template.split("<script>/*three*/")[0].replace("/*fonts*/","")
web = web.replace("<style>", f'<script defer src="{core}"></script>\n<script id="preload">{hints}</script>\n<style>')
web = web.replace("/*css*/", web_style)
# A failed main script cannot render the normal retry dialog. Keep this
# last-resort button independent of the book and the 3D engine.
web += """<script>
document.addEventListener('DOMContentLoaded',()=>{
 if(typeof window.openRoute==='function'&&window.onhashchange===window.openRoute)return
 document.querySelector('.shell').inert=true
 const tip=document.getElementById('tip')
 tip.textContent='Chưa mở được sách. Kiểm tra kết nối rồi thử lại. '
 const retry=document.createElement('button')
 retry.id='retryBook'
 retry.className='paperBtn'
 retry.textContent='Tải lại sách'
 retry.onclick=()=>location.reload()
 tip.append(retry)
 retry.focus()
})
</script>\n"""
Path("public/index.html").write_text(web+'</body></html>\n<!-- '+licenses.replace("--","—")+' -->')

# GitHub Pages has no custom response headers. Only the opt-in CPU page
# receives cross-origin isolation from its narrowly scoped service worker.
cpu = Path("public/cpu")
cpu.mkdir(exist_ok=True)
cpu_html = Path("public/index.html").read_text().replace('<html lang="vi">','<html lang="vi" data-cpu>')
(cpu/"index.html").write_text(cpu_html.replace("assets/", "../assets/"))
(cpu/"worker.js").write_bytes((src/"lab/cpu-worker.js").read_bytes())

# Preserve links shared before the move to GitHub Actions.
Path('public/public').mkdir(exist_ok=True)
Path('public/public/index.html').write_text("""<!doctype html>
<html lang="vi"><meta charset="utf-8"><title>Tin học trực quan</title>
<script>location.replace('../' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=../">
<a href="../">Mở sách</a></html>""")
