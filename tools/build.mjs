import {build} from 'esbuild'
import {cpSync,mkdirSync,writeFileSync,existsSync,readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const mode=process.argv[2],dev=mode==='dev',gray=mode==='gray',unity=mode==='unity'
const dir=dev?'lab':gray?'gray':unity?'unity-dist':'dist'
mkdirSync(dir,{recursive:true})
for(const target of ['index.html','cover.png','ink.woff','audio','pose','licenses',...(!gray&&!unity?['art']:[])]){
  if(existsSync('public/'+target))cpSync('public/'+target,dir+'/'+target,{recursive:true})
}
cpSync('node_modules/@mediapipe/tasks-vision/wasm',dir+'/pose',{recursive:true})
function version(files){
  const id=createHash('sha256')
  for(const file of files)id.update(readFileSync(file))
  return '?v='+id.digest('hex').slice(0,12)
}
const versionArt=gray||unity?'':version(readdirSync('public/art').sort().map(f=>'public/art/'+f))
const common={bundle:true,minify:!dev,target:'safari16',define:{ART_VERSION:JSON.stringify(versionArt),TRIAL:'false',DEV:String(dev),GRAY:String(gray),UNITY:String(unity)}}
await build({...common,entryPoints:['src/main.js'],outfile:dir+'/ring.js',format:'esm',legalComments:'eof'})
await build({...common,entryPoints:['src/infer.js'],outfile:dir+'/infer.js',format:'iife',legalComments:'eof'})
writeFileSync(dir+'/.nojekyll','')
if(unity){
  for(const suffix of ['loader.js','framework.js','data','wasm']){
    const file='Build/Web.'+suffix
    if(!existsSync('Unity/Build/Web/'+file))throw Error('Run Unity RingBuild.Web first. Missing '+file)
    cpSync('Unity/Build/Web/'+file,dir+'/unity/'+file)
  }
  if(existsSync('Unity/Build/Web/StreamingAssets'))
    cpSync('Unity/Build/Web/StreamingAssets',dir+'/unity/StreamingAssets',{recursive:true})
}else if(!dev&&!gray){
  // The first trial is available at /gray/ and shares all inference binaries.
  mkdirSync(dir+'/gray',{recursive:true})
  const html=readFileSync('public/index.html','utf8').replace('./ring.js','../gray.js').replace('./cover.png','../cover.png').replace('./ink.woff','../ink.woff')
  writeFileSync(dir+'/gray/index.html',html)
  await build({...common,define:{...common.define,GRAY:'true','TRIAL':'true'},entryPoints:['src/main.js'],outfile:dir+'/gray.js',format:'esm',legalComments:'eof'})
}

// Keep repository-relative links while reliably invalidating changed Pages cache entries.
function link(page,js){
  const path=dir+'/'+page
  writeFileSync(path,readFileSync(path,'utf8').replace(js+'"',js+version([dir+'/'+js])+'"'))
}
link('index.html','ring.js')
if(!dev&&!gray&&!unity)link('gray/index.html','gray.js')
