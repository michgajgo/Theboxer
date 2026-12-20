import {v,clamp} from './rig.js'
const magnify=(degrees,zoom)=>360/Math.PI*Math.atan(Math.tan(degrees*Math.PI/360)/zoom)

// Only the referee's shots frame the two fighters together. Manual combat
// cameras depend exclusively on the player's transform and view controls.
export function viewpoint(match,aspect){
  const [a,b]=match.f,L=match.look,portrait=aspect<1.03
  if(match.phase!=='fight'){
    const mid=a.pos.clone().lerp(b.pos,.5)
    const axis=b.pos.clone().sub(a.pos),d=axis.length()
    axis.normalize()
    const right=v(-axis.z,0,axis.x)
    const cut=match.phase==='end'||match.phase==='rest'
    const eye=mid.clone().addScaledVector(right,Math.max(2.37,(d*.52+1.03)/aspect*2.5)).addScaledVector(axis,cut?0:-1.02)
    eye.y=1.47;mid.y=1.065
    if(match.phase==='end'){
      // Include the raised gloves and shoes even at wide tablet ratios.
      eye.addScaledVector(right,.58);mid.y=1.135
    }
    return {eye,at:mid,fov:48,shot:'ref'}
  }
  const angle=L.manual?Math.PI+L.yaw:a.yaw+L.yaw
  const axis=v(Math.sin(angle),0,Math.cos(angle)),right=v(-axis.z,0,axis.x)
  const pitch=L.pitch
  if(L.mode==='eyes'){
    // Set the lens just under brow level. Gaze and sway follow pose tracking.
    const facing=L.manual?angle:a.yaw+clamp(a.gaze*.24,-.24,.24)
    const front=v(Math.sin(facing),0,Math.cos(facing))
    const eye=match.poses[0].head.clone().addScaledVector(front,-.089)
    eye.y+=.017
    const depression=clamp(.155+pitch+a.nod*.16,-.41,.96)
    const at=eye.clone().addScaledVector(front,Math.cos(depression)*3)
    at.y-=Math.sin(depression)*3
    return {eye,at,shot:'eyes',fov:magnify(portrait?94:76,L.zoom)}
  }
  const wide=L.mode==='wide'
  const lateral=wide?(portrait?1.1:1.88):(portrait?.78:.93)
  const distance=wide?(portrait?3.7:3.15):(portrait?1.56:1.1)
  const focus=wide?1.04:.92
  const at=a.pos.clone().addScaledVector(axis,focus)
  at.y=(wide?1.02:1.324)+.018*a.hurt
  const eye=a.pos.clone().addScaledVector(axis,-distance).addScaledVector(right,lateral+.07*a.sway)
  eye.y=(wide?2.03:1.795)+.005*Math.sin(match.time*3.6)+.009*a.walk*a.stride
  const offset=eye.clone().sub(at)
  const angleUp=clamp(Math.atan2(offset.y,Math.hypot(offset.x,offset.z))+pitch,-.14,1.05)
  const radius=offset.length()
  offset.y=0
  eye.copy(at).add(offset.setLength(Math.cos(angleUp)*radius))
  eye.y=Math.max(.45,at.y+Math.sin(angleUp)*radius)
  if(!L.manual&&L.yaw!==0){
    // Keep the subject in view as camera-mode weight shifts turn the view.
    const toward=v(Math.sin(a.yaw),0,Math.cos(a.yaw))
    const center=a.pos.clone().addScaledVector(toward,focus)
    eye.x+=center.x-at.x;eye.z+=center.z-at.z
    at.x=center.x;at.z=center.z
  }
  return {eye,at,shot:L.mode,fov:magnify(wide?(portrait?54:47):(portrait?57:46),L.zoom)}
}

// Keep input and rAF independent of the GPU budget. Observe delivered frame
// periods instead of inferring display capabilities from the device name.
export class Resolution {
  constructor(){
    this.pixel=0;this.maxPixels=3900000;this.detail=1
    this.reset();this.stalls=0;this.highRefresh=false
  }
  reset(){this.total=0;this.frames=0;this.fast=0}
  size(w,h,dpr){
    const cap=Math.min(dpr,2.25,Math.sqrt(this.maxPixels/(w*h)))
    if(!this.pixel||this.width!==w||this.height!==h||this.dpr!==dpr){
      this.pixel=cap;this.width=w;this.height=h;this.dpr=dpr;this.reset()
    }
    this.pixel=Math.min(this.pixel,cap)
    return this.pixel
  }
  reduce(){
    this.pixel=Math.max(.55,this.pixel*.79)
    if(++this.stalls>=2)this.detail=0
  }
  frame(dt){
    if(dt<=0||dt>4)return
    this.total+=dt;this.frames++
    if(dt<.011)this.fast++
    if(this.total<1.15)return
    const fps=this.frames/this.total
    this.highRefresh ||= this.fast>this.frames*.42
    const target=this.highRefresh?120:60
    if(fps<target*.76){
      this.pixel=Math.max(.55,this.pixel*(fps<30?.76:.92))
      // Shed the live crowd immediately on a slow GPU, including Retina displays.
      if(fps<30)this.detail=0
    }else if(fps>=target*.92){
      this.stalls=0;this.detail=1
      this.maxPixels=Math.min(5650000,this.maxPixels*1.12)
      this.pixel*=1.065
    }
    this.reset()
  }
}
