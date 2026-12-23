from pathlib import Path
import base64
import re
def enc(f):
 return 'data:'+{'.woff2':'font/woff2','.webp':'image/webp','.png':'image/png'}[f.suffix]+';base64,'+base64.b64encode(f.read_bytes()).decode()
src=Path('src')
fonts=''.join('@font-face{font-family:'+p.stem[:-3]+';font-weight:'+p.stem[-3:]+';src:url('+enc(p)+') format("woff2")}' for p in sorted(src.glob('*.woff2')))
css=(src/'book.css').read_text().replace('"desk"','"'+enc(src/'desk.webp')+'"').replace('"grain"','"'+enc(src/'grain.png')+'"')
js='\n;\n'.join(Path(f).read_text() for f in ['src/engine.js','systems.js','netai.js','src/algo.js','learning.js','src/sys3.js','src/net3.js','src/learn3.js','src/algo3.js','src/ml.js','src/patterns.js','src/reduce.js','src/eval.js','src/extra.js','src/mlRegression.js','src/mlSequences.js','src/mlUnsupervised.js',
 'src/mlWorkflow.js','src/mlNotebook.js',
 'src/dlTraining.js','src/dlVision.js','src/dlSequence.js','src/dlGenerative.js','src/dlCourse.js',
 'src/aiSearch.js','src/aiLogic.js','src/aiProbability.js','src/aiPlanning.js','src/aiCourse.js',
 'src/algoSort.js','src/algoGraphs.js','src/algoDynamic.js','src/algoConcepts.js','src/algoCourse.js','src/course.js'])
template=(src/'book.html').read_text()
# Inert page-turn copies share the page styles but never duplicate live control IDs.
leaves=template.split('<div class="spread">')[1].split('</section></div>')[0]
leaf_ids=re.findall(r'id="(\w+)"',leaves)
css=re.sub(r'#('+'|'.join(leaf_ids)+r')\b', r':is(#\1,[data-copy="\1"])', css)
out=template.replace('/*fonts*/',fonts).replace('/*css*/',css).replace('/*lessons*/',js).replace('/*app*/',(src/'app.js').read_text())
out=out.replace('/*three*/',(src/'three.min.js').read_text())
out+='\n<!-- '+ ('\n'.join(f.read_text() for f in sorted(src.glob('*LICENSE*')))).replace('--','—')+' -->'
Path('Mo-phong.html').write_text(out)
Path('public').mkdir(exist_ok=True)
Path('public/index.html').write_text(out)

# Preserve links shared before the move to GitHub Actions.
Path('public/public').mkdir(exist_ok=True)
Path('public/public/index.html').write_text("""<!doctype html>
<html lang="vi"><meta charset="utf-8"><title>Tin học trực quan</title>
<script>location.replace('../' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=../">
<a href="../">Mở sách</a></html>""")
