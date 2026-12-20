// Offline, deterministic action-value estimates from short, randomized bouts.
// No external videos, biometrics, or player logs enter this process.
import {Match} from '../src/match.js'
import {idle} from '../src/pose.js'
import {punches,defenses,evade,strike,attackGroup} from '../src/tactics.js'
import {writeFileSync} from 'node:fs'
let seed=308401
function random(){seed=seed*16807%2147483647;return seed/2147483647}
const totals={},counts={}
const record=(key,move,reward)=>{
  totals[key]??={};counts[key]??={}
  totals[key][move]=(totals[key][move]||0)+reward
  counts[key][move]=(counts[key][move]||0)+1
}
let n=0
for(const [r,low,span] of [['inside',.837,.17],['pocket',1.01,.17],['long',1.18,.22]]){
  for(const kind of Object.keys(punches))for(const defense of ['open',...defenses])for(let k=0;k<16;k++){
    const m=new Match(()=>{},{},random),[a,b]=m.f
    const distance=low+random()*span,delay=random()*.17
    m.change('fight');m.time=random()*6
    a.pos.set(0,0,distance/2);b.pos.set(0,0,-distance/2)
    const side=k%2===0?1:-1
    const direction=random()-.5
    b.lead=k%4<2?1:-1
    m.brain.decide=()=>m.elapsed<delay?{}:evade(defense,side,Math.min(1,(m.elapsed-delay)/.44))
    m.accept({...idle(),forward:distance>1.18?.65:.05,side:direction*.25})
    m.tick(.11)
    const swing=strike(kind)
    m.accept({...m.input,attack:swing})
    m.tick(.405)
    const landed=m.stats[0].clean
    record('attack/'+r+'/'+defense,kind,Math.min(1,landed/1.45))
    if(defense!=='open')record('defense/'+r+'/'+attackGroup(swing.kind,swing.level),defense,landed?0:1)
    n++
  }
}
const weights={}
for(const [key,actions] of Object.entries(totals)){
  weights[key]={}
  for(const [action,total] of Object.entries(actions))
    weights[key][action]=Number(((total+1)/(counts[key][action]+2)).toFixed(3))
}
writeFileSync('src/sparring.json',JSON.stringify({exchanges:n,weights},null,2)+'\n')
console.log(n,'game exchanges',Object.keys(weights).length,'tactical contexts')
