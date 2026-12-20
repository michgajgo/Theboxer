import {execFileSync} from 'node:child_process'
import {join,resolve} from 'node:path'
import {homedir} from 'node:os'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const version=readFileSync('Unity/ProjectSettings/ProjectVersion.txt','utf8').split(':')[1].trim().split(/\s/)[0]
const roots=process.platform==='win32'?[join(process.env.ProgramFiles||'C:/Program Files','Unity/Hub/Editor')]:
  process.platform==='darwin'?['/Applications/Unity/Hub/Editor']:[join(homedir(),'Unity/Hub/Editor'),'/opt/Unity/Hub/Editor']
const binary=process.platform==='win32'?'Editor/Unity.exe':process.platform==='darwin'?'Unity.app/Contents/MacOS/Unity':'Editor/Unity'
const candidates=roots.flatMap(root=>existsSync(root)?readdirSync(root)
  .filter(v=>/^6000\.0\.\d+f\d+$/.test(v))
  .sort((a,b)=>a===version?-1:b===version?1:b.localeCompare(a,'en',{numeric:true}))
  .map(v=>join(root,v,binary)):[])
const args=process.argv.slice(2),open=args.includes('--open')
const editor=args.find(a=>!a.startsWith('--'))||process.env.UNITY_EDITOR||candidates.find(p=>existsSync(p))
if(!editor||!existsSync(editor)){
  console.error('Unity '+version+' 에디터를 찾지 못했습니다. Unity Hub에서 설치 경로를 확인하고 UNITY_EDITOR에 실행 파일 경로를 지정하세요.')
  process.exit(1)
}
console.log('Unity Editor',editor)
const project=['-projectPath',resolve('Unity')]
if(open){
  execFileSync(editor,[...project,'-executeMethod','RingBuild.Assemble'],{stdio:'inherit'})
}else{
  execFileSync(editor,['-batchmode','-quit',...project,'-buildTarget','WebGL','-executeMethod','RingBuild.Web','-logFile','-'],{stdio:'inherit'})
  execFileSync(process.execPath,['tools/build.mjs','unity'],{stdio:'inherit'})
}
