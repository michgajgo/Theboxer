import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {v} from './rig.js'

import {fighter} from './fighter.js'
import {arena} from './arena.js'
export function viewpoint(match,aspect){
  const [a,b]=match.f,axis=b.pos.clone().sub(a.pos).normalize(),right=v(-axis.z,0,axis.x)
  const cut=match.phase==='end'||match.phase==='rest'
  const side=match.phase==='intro'||match.phase==='count'||match.phase==='warning'||match.phase==='break'||cut
  const d=b.pos.distanceTo(a.pos),mid=a.pos.clone().lerp(b.pos,.5)
  const portrait=aspect<1.03
  const eye=side?mid.clone().addScaledVector(right,Math.max(2.37,(d*.52+1.03)/aspect*2.5)).addScaledVector(axis,cut?0:-1.02)
    :a.pos.clone().addScaledVector(axis,portrait?-1.42:-.99).addScaledVector(right,portrait?.73:.94)
  const at=side?mid:b.pos.clone().lerp(a.pos,.24).addScaledVector(right,-.035)
  eye.y=side?1.47:1.78
  if(!side){
    eye.y+=.007*Math.sin(match.time*3.6)+.014*a.walk*Math.sin(match.time*12)
    eye.addScaledVector(right,a.sway*.081+.029*a.hurt)
    eye.addScaledVector(axis,-.048*a.hurt)
  }
  at.y=side?1.065:1.365+.025*a.hurt
  if(!side){
    const {yaw,pitch}=match.look
    const up=v(0,1,0)
    // A continuous orbit from the default shoulder view. Increase the
    // standoff in profile to include both heads on narrow portrait screens.
    const span=eye.clone().sub(mid);span.y=0;span.applyAxisAngle(up,yaw)
    const open=1-Math.pow((1+Math.cos(yaw))*.5,5)
    const profile=Math.abs(span.clone().normalize().dot(right))
    const pull=Math.max(span.length(),(d*.55+.48)*profile/(Math.min(aspect,1.5)*(portrait?.466:.36)),2.35)
    span.setLength(T.MathUtils.lerp(span.length(),pull,open))
    at.lerp(mid.clone().setY(1.22),open)
    const altitude=Math.atan2(eye.y-at.y,span.length())+pitch
    const dist=Math.hypot(span.length(),eye.y-at.y)
    eye.copy(mid).add(span.setLength(dist*Math.cos(altitude)))
    eye.y=at.y+dist*Math.sin(altitude)
  }
  return {eye,at,fov:side?48:portrait?56:44}
}
export async function webRenderer(canvas){
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance',stencil:false})
  const cam=new T.PerspectiveCamera(49,1,.026,31),scene=new T.Scene()
  const loader=new GLTFLoader(),tex=new T.TextureLoader(),maps={}
  const [models]=await Promise.all([
    Promise.all(['South','North','Official','Cage'].map(async k=>(await loader.loadAsync('./art/'+k+'.glb'+ART_VERSION)).scene)),
    Promise.all(['Wire','Cloth','Grain'].map(async k=>{
      const m=await tex.loadAsync('./art/'+k+(k==='Wire'?'.png':'.webp')+ART_VERSION)
      m.flipY=false;m.wrapS=m.wrapT=T.RepeatWrapping
      if(k==='Wire')m.colorSpace=T.SRGBColorSpace
      m.anisotropy=k==='Grain'?1:2
      if(k==='Wire')m.repeat.set(1.22,1.22)
      maps[k]=m
    }))
  ])
  const venue=arena(scene,models[3],maps)
  const athletes=models.slice(0,3).map((model,i)=>fighter(model,maps.Grain,i===2))
  athletes.forEach(a=>scene.add(a.mesh))
  const gaze=v(),eye=v()
  let first=true,frames=0,total=0,lastAspect=0,stalls=0,detail=1
  let pixel=0,budget=1770000
  if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(scene,cam)
  else renderer.compile(scene,cam)
  function reduce(){
    budget=Math.max(320000,budget*.62);pixel=Math.max(.55,pixel*.77)
    if(++stalls>=2)detail=0
  }
  function draw(m){
    const now=performance.now()
    const aspect=innerWidth/innerHeight
    const cap=Math.min(devicePixelRatio,1.42,Math.sqrt(budget/(innerWidth*innerHeight)))
    if(!pixel||aspect!==lastAspect)pixel=cap
    pixel=Math.min(pixel,cap)
    const height=Math.max(1,Math.round(innerHeight*pixel))
    if(lastAspect!==aspect||canvas.height!==height){
      lastAspect=aspect;renderer.setSize(Math.round(innerWidth*pixel),height,false);cam.aspect=aspect
    }
    venue(m,detail)
    for(let i=0;i<3;i++)athletes[i].apply(m.poses[i],m.f[i],detail)
    const target=viewpoint(m,aspect)
    const a=first?1:1-Math.exp(-Math.min(.18,m.delta)*9)
    eye.lerp(target.eye,a);gaze.lerp(target.at,a)
    cam.position.copy(eye);cam.lookAt(gaze);cam.fov+=(target.fov-cam.fov)*a;cam.updateProjectionMatrix()
    // Cut away a foreground official if the orbit would put him over a boxer.
    const o=m.f[2].pos
    athletes[2].mesh.visible=m.phase!=='fight'||!m.f.slice(0,2).some(f=>{
      const segment=f.pos.clone().setY(1.4).sub(eye)
      const t=T.MathUtils.clamp(o.clone().setY(1.4).sub(eye).dot(segment)/segment.lengthSq(),0,1)
      const pt=segment.multiplyScalar(t).add(eye)
      return pt.y<2.05&&Math.hypot(pt.x-o.x,pt.z-o.z)<.54
    })
    renderer.render(scene,cam)
    if(!first){total+=m.delta;frames++}
    first=false
    if(total>1.25){
      const fps=frames/total
      if(fps<42)pixel=Math.max(.55,pixel*(fps<29?.78:.91))
      if(fps<27&&pixel<.75)detail=0
      if(fps>55){
        detail=1;budget=Math.min(2050000,budget*1.12);pixel=Math.min(cap,pixel*1.065)
      }
      total=frames=0
    }
    if(DEV)window.drawStats={ms:performance.now()-now,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,pixel}
  }
  draw.reduce=reduce
  return draw
}
