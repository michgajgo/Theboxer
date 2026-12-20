// Sample the same IK that drives live matches into editable Blender actions.
import {actor,rig,refMotion,clamp} from '../src/rig.js'
import {writeFileSync} from 'node:fs'
const out={}
for(let clip of ['Guard','Breath','Rush','BackRun','ShuffleL','ShuffleR','Jab','Cross','LeftHook','RightHook','LeftUppercut','RightUppercut','SlipL','SlipR','Duck','LeftOverhand','RightOverhand','CheckHook','WeaveL','WeaveR','Pullback','NeutralRetreat','Recoil','Down','Advance','Retreat','SideL','SideR','Signal','Break','Count','Verdict']){
 const ref=['Signal','Break','Count','Verdict'].includes(clip)
 const a=actor(ref?2:1);a.yaw=0;a.pos.set(0,0,0)
 const kind=({Jab:'jab',Cross:'cross',LeftHook:'hook',RightHook:'hook',LeftUppercut:'uppercut',RightUppercut:'uppercut',LeftOverhand:'overhand',RightOverhand:'overhand',CheckHook:'check'})[clip]
 const frames=out[clip]=[],dur=kind?.55:clip==='Signal'?3.35:clip==='Down'?3:1.8
 for(let frame=0;frame<=Math.ceil(dur*24);frame++){
   const t=frame/24,h=Math.min(t/dur,1),wave=Math.sin(h*Math.PI)
   if(kind)a.swing={kind,hand:['Jab','LeftHook','LeftUppercut','LeftOverhand','CheckHook'].includes(clip)?1:-1,age:t,duration:dur,level:'head'}
   a.guard=clip==='Guard'?wave:0
   if(clip==='Duck')a.duck=wave**2
   if(clip.startsWith('Slip'))a.sway=wave**2*(clip==='SlipL'?1:-1)
   if(clip.startsWith('Weave')){
     a.duck=wave**2
     a.sway=(clip==='WeaveL'?1:-1)*Math.sin(h*2*Math.PI)*wave
   }
   if(clip==='Pullback')a.pull=wave**2
   if(clip==='Recoil')a.hurt=wave**4
   if(clip==='Down')a.fall=clamp(4*wave)
   if(['Advance','Retreat','SideL','SideR'].includes(clip)){
     const forward=clip==='Advance'?1:clip==='Retreat'?-1:0
     const side=clip==='SideL'?1:clip==='SideR'?-1:0
     a.walk=wave;a.forward=wave*forward
     const distance=dur*(1-Math.cos(h*Math.PI))/Math.PI
     a.velocity.set(side*wave*.77,0,forward*wave*.88)
     a.pos.set(side*distance*.77,0,forward*distance*.88)
   }
   if(['BackRun','ShuffleL','ShuffleR'].includes(clip)){
     const side=clip==='ShuffleL'?1:clip==='ShuffleR'?-1:0
     a.run=a.walk=wave;a.forward=side?0:-wave
     const distance=dur*(1-Math.cos(h*Math.PI))/Math.PI
     a.velocity.set(side*1.99*wave,0,side?0:-1.82*wave)
     a.pos.set(side*1.99*distance,0,side?0:-1.82*distance)
   }
   if(clip==='Rush'){
     a.run=a.walk=wave;a.velocity.z=2.25*wave;a.forward=wave
     a.pos.z=2.25*dur*(1-Math.cos(h*Math.PI))/Math.PI
   }
   if(clip==='NeutralRetreat'){
     a.retreat=Math.min(1,wave*2.4);a.walk=wave
     a.velocity.z=-1.2*wave;a.forward=-a.walk;a.pos.z=-1.2*dur*(1-Math.cos(h*Math.PI))/Math.PI
     if(!frame)a.nextFoot=1
   }
   const d=refMotion(({Signal:'intro',Break:'warning',Count:'count',Verdict:'end'})[clip],t,{winner:0})
   if(ref)a.pos.z=-d.step
   const p=rig(a,t,1/24,d)
   frames.push({hip:p.hip.toArray(),bones:Object.fromEntries(Object.entries(p.bones).map(([k,q])=>[k,q.toArray()]))})
 }
}
writeFileSync('Art/motion.json',JSON.stringify(out,(_,v)=>typeof v==='number'?+v.toFixed(5):v))
