import {clamp} from './rig.js'

// A body turns towards a target by the short arc. Large changes never snap.
export function turnTo(f,yaw,rate,dt){
  const arc=yaw-f.yaw
  f.yaw+=clamp(Math.atan2(Math.sin(arc),Math.cos(arc)),-rate*dt,rate*dt)
}
export function bearing(a,b){
  return Math.atan2(b.pos.x-a.pos.x,b.pos.z-a.pos.z)
}

// At a knockdown the referee controls the retreat. The first beat is a
// recovery, followed by a measured back shuffle and a two-foot stop.
export function retreat(f,down,corner,dt,elapsed){
  const path=corner.clone().sub(f.pos),left=path.length()
  const desired=path.clone().normalize()
  const away=Math.atan2(-desired.x,-desired.z)
  const face=bearing(f,down)
  const deviation=Math.atan2(Math.sin(away-face),Math.cos(away-face))
  const turn=clamp((left-.08)/.59)
  turnTo(f,face+clamp(deviation,-1.21,1.21)*turn,4.4,dt)
  const approach=clamp((elapsed-.115)/.38)
  const speed=Math.min(1.27*approach,Math.sqrt(4.9*left))
  f.velocity.lerp(desired.multiplyScalar(speed),1-Math.exp(-dt*14))
  const distance=Math.min(left,dt*f.velocity.length())
  f.pos.addScaledVector(path,left>0?distance/left:0)
  if(left<.018){f.pos.copy(corner);f.velocity.set(0,0,0)}
  f.walk=clamp(f.velocity.length()/1.15)
  f.retreat+=((left>.02?1:0)-f.retreat)*(1-Math.exp(-dt*7))
  f.forward=-f.walk
  f.gaze=-clamp(deviation,-1,1)*turn
  return left
}

// Resolve contact by cancelling movement INTO the other boxer. An AI trying
// to close on a stationary player has to stop at the player's space.
export function separate(a,b,normal,gap,manual){
  if(gap<=0)return
  let share=.5
  if(manual){
    const pushing=Math.max(0,a.velocity.dot(normal)),closing=Math.max(0,-b.velocity.dot(normal))
    share=pushing? pushing/(pushing+closing):0
    if(pushing>0)a.velocity.addScaledVector(normal,-pushing)
    if(closing>0)b.velocity.addScaledVector(normal,closing)
  }
  a.pos.addScaledVector(normal,-gap*share)
  b.pos.addScaledVector(normal,gap*(1-share))
}
