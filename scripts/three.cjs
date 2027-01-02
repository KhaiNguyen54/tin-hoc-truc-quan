// Optional vendor refresh. The ordinary offline and Pages builds need no npm install.
// See KIEM-THU.md for the pinned install command. Do not bundle a second copy of
// Three in the web app. Each browser will request exactly one of these two files.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const dependencies=path.resolve(process.argv[2]||root,'node_modules')
const moduleDir=path.join(dependencies,'three')
assert.equal(require(path.join(moduleDir,'package.json')).version,'0.160.0')
const esbuild=require(path.join(dependencies,'esbuild'))
assert.equal(esbuild.version,'0.25.12')
const src=path.join(root,'src')
const license='/*! Three.js r160\n'+fs.readFileSync(path.join(src,'three-LICENSE.txt'),'utf8').trim()+'\n*/\n'
const graphics=new Set(['DynamicDrawUsage','InstancedMesh','PCFSoftShadowMap','WebGLRenderer'])
const studio=fs.readFileSync(path.join(src,'studio.js'),'utf8')
const names=[...new Set([...studio.matchAll(/\bT\.(\w+)/g)].map(m=>m[1]))].sort()
assert.ok([...graphics].every(name=>names.includes(name)))
// The main distribution includes WebGL initialization even for a selection of
// CPU-only exports. Import the shared geometry classes at their source instead.
const directories={
 constants:'REVISION SRGBColorSpace',
 math:'Color Matrix4 Plane Vector2 Vector3',
 objects:'Group Mesh Sprite',
 cameras:'OrthographicCamera',
 scenes:'Scene',
 core:'Raycaster',
 materials:'MeshPhongMaterial SpriteMaterial',
 lights:'DirectionalLight HemisphereLight',
 geometries:'BoxGeometry CylinderGeometry SphereGeometry',
 textures:'CanvasTexture'
}
const common=Object.entries(directories).flatMap(([directory,items])=>
 items.split(' ').map(name=>[name,directory==='constants'?directory:directory+'/'+name]))
assert.deepEqual(common.map(([name])=>name).sort(),['REVISION',...names.filter(n=>!graphics.has(n))].sort())
function bundle(filename,contents){
 const result=esbuild.buildSync({
  stdin:{contents,resolveDir:path.dirname(dependencies),sourcefile:'book-graphics.js'},
  bundle:true,format:'iife',globalName:'THREE',platform:'browser',target:'es2020',
  // Escape newlines in upstream GLSL strings, preserving shader whitespace.
  supported:{'template-literal':false},minify:true,legalComments:'inline',write:false
 })
 const output=license+result.outputFiles[0].text
 assert.ok(!/<\/script/i.test(output))
 fs.writeFileSync(path.join(src,filename),output)
 console.log(filename,Buffer.byteLength(output),'bytes')
}
bundle('three.min.js',"export {REVISION,"+names.join(',')+"} from 'three'")
bundle('three-cpu.min.js',common.map(([name,file])=>
 "export {"+name+"} from 'three/src/"+file+".js'").join('\n'))
