// Sample the same IK that drives live matches into editable Blender actions.
import {actor,rig,refMotion,clamp} from '../src/rig.js'
import {writeFileSync} from 'node:fs'
const out={}
for(let clip of ['Guard','Breath','Jab','Cross','LeftHook','RightHook','LeftUppercut','RightUppercut','SlipL','SlipR','Duck','Recoil','Down','Advance','Retreat','SideL','SideR','Signal','Break','Count','Verdict']){
 const ref=['Signal','Break','Count','Verdict'].includes(clip)
 const a=actor(ref?2:1);a.yaw=0;a.pos.set(0,0,0)
 const kind=({Jab:'jab',Cross:'cross',LeftHook:'hook',RightHook:'hook',LeftUppercut:'uppercut',RightUppercut:'uppercut'})[clip]
 const frames=out[clip]=[],dur=kind?.55:clip==='Signal'?3.35:clip==='Down'?3:1.8
 for(let frame=0;frame<=Math.ceil(dur*24);frame++){
   const t=frame/24,h=Math.min(t/dur,1),wave=Math.sin(h*Math.PI)
   if(kind)a.swing={kind,hand:['Jab','LeftHook','LeftUppercut'].includes(clip)?1:-1,age:t,duration:dur,level:'head'}
   a.guard=clip==='Guard'?wave:0
   if(clip==='Duck')a.duck=wave**2
   if(clip.startsWith('Slip'))a.sway=wave**2*(clip==='SlipL'?1:-1)
   if(clip==='Recoil')a.hurt=wave**4
   if(clip==='Down')a.fall=clamp(4*wave)
   a.pos.z=({Advance:1,Retreat:-1}[clip]||0)*.57*h
   a.pos.x=({SideL:1,SideR:-1}[clip]||0)*.42*h
   const d=refMotion(({Signal:'intro',Break:'warning',Count:'count',Verdict:'end'})[clip],t,{winner:0})
   if(ref)a.pos.z=-d.step
   const p=rig(a,t,1/24,d)
   frames.push({hip:p.hip.toArray(),bones:Object.fromEntries(Object.entries(p.bones).map(([k,q])=>[k,q.toArray()]))})
 }
}
writeFileSync('Art/motion.json',JSON.stringify(out,(_,v)=>typeof v==='number'?+v.toFixed(5):v))
