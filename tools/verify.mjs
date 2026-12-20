import {strict as assert} from 'node:assert'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
const [base,dir='dist']=process.argv.slice(2)
if(!base)throw new Error('node tools/verify.mjs https://michgajgo.github.io/Theboxer/ [dist]')
const unity=existsSync(dir+'/unity/Build/Web.wasm')
const files=['index.html','ink.woff','audio/stands.mp3','audio/roar.mp3','cover.png','ring.js','infer.js','pose/lite.task','pose/face.tflite',...['','_nosimd'].flatMap(n=>['js','wasm'].map(ext=>'pose/vision_wasm'+n+'_internal.'+ext)),
  ...(unity?['loader.js','framework.js','wasm','data'].map(x=>'unity/Build/Web.'+x):
  ['gray/index.html','gray.js',...['North','South','Official','Cage','Bay'].map(k=>'art/'+k+'.glb'),'art/Wire.png','art/Terrace.webp','art/Grain.webp','art/Cloth.webp'])]
const hash=x=>createHash('sha256').update(x).digest('hex')
for(const file of files){
  const url=new URL(file,base.replace(/\/?$/,'/'))
  if(process.argv.includes('--refresh'))url.searchParams.set('check',hash(readFileSync(dir+'/'+file)).slice(0,12))
  const res=await fetch(url,{signal:AbortSignal.timeout(65000)})
  assert.equal(res.status,200,url.href)
  const content=res.headers.get('content-type')||''
  if(file.endsWith('.wasm'))assert.match(content,/application\/wasm/i)
  if(file.endsWith('.webp'))assert.match(content,/image\/webp/i)
  if(file.endsWith('.js'))assert.match(content,/javascript/i)
  const obj=Buffer.from(await res.arrayBuffer())
  assert.equal(hash(obj),hash(readFileSync(dir+'/'+file)),url.href+' was modified or served from stale cache')
  console.log(file,res.status,content,res.headers.get('content-encoding')||'identity',obj.length)
}
