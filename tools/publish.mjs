// Update only the built Pages files on the existing publishing branch, without rewriting history.
import {execFileSync} from 'node:child_process'
import {mkdtempSync,cpSync,existsSync,statSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const target='https://github.com/michgajgo/Theboxer.git'
const unity=process.argv.includes('--unity')
const output=unity?'unity-dist':'dist'
const site=mkdtempSync(join(tmpdir(),'theboxer-pages-'))
const run=(cmd,args,cwd=process.cwd())=>execFileSync(cmd,args,{cwd,stdio:'inherit'})
run(process.execPath,['--test',...readdirSync('qa').filter(k=>k.endsWith('.test.js')).map(f=>'qa/'+f)])
run(process.execPath,['tools/build.mjs',...(unity?['unity']:[])])
const git=(...args)=>run('git',args,site)
git('clone','--branch','gh-pages','--depth','1','--single-branch',target,'.')
const paths=['index.html','ink.woff','audio','cover.png','.nojekyll','ring.js','infer.js','licenses','pose',
  ...(unity?['unity']:['gray','gray.js','art'])]
for(const file of paths){
  const src=join(output,file)
  if(!existsSync(src))throw Error('Missing '+file)
  cpSync(src,join(site,file),{recursive:true,filter:f=>{
    if(statSync(f).size>=100*1024*1024)throw Error('Exceeds GitHub file size limit '+f)
    return true
  }})
}
git('add','--',...paths)
git('diff','--cached','--stat')
const changed=execFileSync('git',['diff','--cached','--name-only'],{cwd:site,encoding:'utf8'}).trim()
if(!changed)console.log('Pages already up to date.')
else if(!process.argv.includes('--dry-run')){
  git('commit','-m','Publish Theboxer '+(unity?'Unity Web':'WebGL')+' build')
  git('push','origin','HEAD:gh-pages')
  console.log('https://github.com/michgajgo/Theboxer/actions')
}
console.log('https://michgajgo.github.io/Theboxer/')
