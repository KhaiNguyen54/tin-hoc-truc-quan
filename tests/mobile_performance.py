"""Compare rendering work on the same 14 boards, using one browser and scene size.
Use BOOK_URL to compare static builds. SwiftShader timings do not measure a phone.
"""
import json
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
ids = [468, 387, 353, 245, 219, 65, 150, 527, 534, 541, 546, 558, 567, 571]
measure = """async id=>{
 await go(id,false)
 if(id!==index)throw Error('load '+id)
 studio.tools.jump(Math.min(frames.length-1,2))
 const {renderer,canvas,scene}=studio, gl=renderer.getContext()
 const frame=()=>new Promise(requestAnimationFrame)
 await frame()
 studio.paint()
 const {calls,triangles}=renderer.info.render
 const textureSet=new Set(), groups=new Map(), batches=new Map()
 let meshes=0, labels=0
 scene.traverseVisible(o=>{
  if(o.isInstancedMesh){
   if(batches.has(o.geometry))throw Error('duplicate batch '+id)
   batches.set(o.geometry,o)
  }
  if(o.isMesh&&!o.isInstancedMesh){
   meshes++
   if(!groups.has(o.geometry))groups.set(o.geometry,[])
   groups.get(o.geometry).push(o)
  }
  if(o.isSprite){
   labels++
   if(o.material.map)textureSet.add(o.material.map)
  }
 })
 const labelPixels=[...textureSet].reduce((sum,t)=>sum+t.image.width*t.image.height,0)
 const grouped=[...groups.values()].filter(items=>items.length>=4)
 const repeated=grouped.reduce((s,items)=>s+items.length-1,0)
 if(!calls||!meshes||!labels||!studio.objects.length)throw Error('empty '+id)
 // The pre-optimization build has no status() or GPU batches. On the new
 // build each rendered instance must still line up with its pickable object.
 if(studio.status&&(renderer.capabilities.isWebGL2||renderer.extensions.has('ANGLE_instanced_arrays'))){
  if(batches.size!==grouped.length||calls>meshes+labels-repeated)throw Error('batch count '+id)
  const matrix=new THREE.Matrix4(), color=new THREE.Color()
  for(const items of grouped){
   const batch=batches.get(items[0].geometry)
   if(batch?.count!==items.length)throw Error('wrong instance count '+id)
   items.forEach((object,i)=>{
    batch.getMatrixAt(i,matrix)
    batch.getColorAt(i,color)
    if(object.layers.test(studio.camera.layers) ||
       matrix.elements.some((v,j)=>Math.abs(v-object.matrixWorld.elements[j])>1e-5) ||
       color.toArray().some((v,j)=>Math.abs(v-object.material.color.toArray()[j])>1e-6))
      throw Error('instance mismatch '+id+' '+i)
   })
  }
 }
 const times=[]
 for(let i=0;i<6;i++){
  const t=performance.now()
  canvas.dispatchEvent(new KeyboardEvent('keydown',{key:i%2?'ArrowLeft':'ArrowRight'}))
  await frame()
  times.push(performance.now()-t)
 }
 times.sort((a,b)=>a-b)
 return {id,calls,triangles,meshes,repeated,labels,labelPixels,pixels:canvas.width*canvas.height,
  medianMs:Math.round((times[2]+times[3])*5)/10,antialias:gl.getContextAttributes().antialias}
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium",
                                 args=["--no-sandbox", "--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True,
                            has_touch=True, device_scale_factor=3, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    if mode := os.getenv("QUALITY"):
        page.add_init_script("localStorage.setItem('tinhoc3d.v1',JSON.stringify({quality:" +
                             json.dumps(mode) + "}))")
    page.goto(url+"#bai-571")
    page.wait_for_function("!!studio?.renderer && index===571")
    if mode in ("light", "detail") and page.evaluate("!!studio.status"):
        assert page.evaluate("studio.status().lightMode") == (mode == "light")
    page.evaluate("document.fonts.ready")
    records = []
    for lesson in ids:
        record = page.evaluate(measure, lesson)
        assert not errors, errors
        records.append(record)
        print(json.dumps(record), flush=True)
    print(json.dumps({key: sum(r[key] for r in records)
                      for key in ["calls", "meshes", "triangles", "labelPixels", "pixels"]}))
    browser.close()
