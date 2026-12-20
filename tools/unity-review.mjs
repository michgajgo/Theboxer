// Editor-only motion review, using the same fixed step, rig and frame packet as the site.
import {writeFileSync} from 'node:fs'
import {Match} from '../src/match.js'
import {idle} from '../src/pose.js'
import {packet} from '../src/unity.js'
const match=new Match(()=>{},{intro:2.75},()=>.42)
match.brain.decide=()=>({guard:match.time<4})
const attacks=new Map([[76,'jab'],[104,'cross'],[123,'hook'],[158,'uppercut']])
const frames=[]
for(let f=0;f<240;f++){
 const input=idle(),kind=attacks.get(f)
 if(kind)input.attack={kind,level:'head',hand:kind==='cross'||kind==='uppercut'?-1:1}
 input.duck=f>133&&f<150?Math.sin(Math.PI*(f-133)/17):0
 input.guard=f>83&&f<97
 if(f===114)match.setView('wide')
 if(f===178)match.startCount([{index:1,rise:11}])
 match.accept(input);match.tick(1/24)
 const frame=JSON.parse(packet(match,16/9,f+1))
 if(frame.actors.some(p=>p.rotations.length!==19||p.rotations.some(q=>Math.abs(Math.hypot(q.x,q.y,q.z,q.w)-1)>.001)))throw Error('Invalid rotation')
 frames.push(JSON.stringify(frame,(_,v)=>typeof v==='number'?+v.toFixed(6):v))
}
writeFileSync('Unity/Assets/Editor/Review.txt',frames.join('\n')+'\n')
