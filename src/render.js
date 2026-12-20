import {droplets} from './droplets.js'
import {grandstand} from './bowl.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {v} from './rig.js'

import {fighter} from './fighter.js'
import {arena} from './arena.js'
import {viewpoint,Resolution} from './view.js'
export {viewpoint}

export async function webRenderer(canvas){
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance',stencil:false})
  const cam=new T.PerspectiveCamera(49,1,.026,64),scene=new T.Scene()
  const loader=new GLTFLoader(),tex=new T.TextureLoader(),maps={}
  const [models]=await Promise.all([
    Promise.all(['South','North','Official','Cage','Bay'].map(async k=>(await loader.loadAsync('./art/'+k+'.glb'+ART_VERSION)).scene)),
    Promise.all(['Wire','Cloth','Grain','Terrace'].map(async k=>{
      const m=await tex.loadAsync('./art/'+k+(k==='Wire'?'.png':'.webp')+ART_VERSION)
      m.flipY=false;m.wrapS=m.wrapT=T.RepeatWrapping
      if(k==='Wire'||k==='Terrace')m.colorSpace=T.SRGBColorSpace
      m.anisotropy=k==='Grain'?1:Math.min(4,renderer.capabilities.getMaxAnisotropy())
      if(k==='Wire')m.repeat.set(1.22,1.22)
      maps[k]=m
    }))
  ])
  const bowl=grandstand(scene,models[4],maps.Terrace)
  const venue=arena(scene,models[3],maps),splash=droplets(scene)
  const athletes=models.slice(0,3).map((model,i)=>fighter(model,maps.Grain,i===2))
  athletes.forEach(a=>scene.add(a.mesh))
  const gaze=v(),eye=v()
  let shot,lastDraw=0,priorDetail=1
  const scale=new Resolution()
  if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(scene,cam)
  else renderer.compile(scene,cam)
  function draw(m){
    const now=performance.now(),aspect=innerWidth/innerHeight
    if(lastDraw&&m.delta>0)scale.frame((now-lastDraw)*.001)
    lastDraw=now
    const pixel=scale.size(innerWidth,innerHeight,devicePixelRatio),detail=scale.detail
    const height=Math.max(1,Math.round(innerHeight*pixel)),width=Math.max(1,Math.round(innerWidth*pixel))
    if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
    cam.aspect=aspect
    if(detail!==priorDetail){
      for(const tex of [maps.Cloth,maps.Wire]){
        tex.anisotropy=detail?Math.min(4,renderer.capabilities.getMaxAnisotropy()):1
        tex.needsUpdate=true
      }
      priorDetail=detail
    }
    const target=viewpoint(m,aspect)
    venue(m,detail);splash(m,detail)
    for(let i=0;i<3;i++)athletes[i].apply(m.poses[i],m.f[i],detail,i===0&&target.shot==='eyes')
    const snap=!shot||shot!==target.shot||target.shot==='eyes'
    const a=snap?1:1-Math.exp(-Math.min(.18,m.delta)*(shot==='ref'?9:29))
    shot=target.shot
    eye.lerp(target.eye,a);gaze.lerp(target.at,a)
    cam.position.copy(eye);cam.lookAt(gaze);if(shot==='eyes')cam.rotateZ(.055*m.f[0].sway+.057*m.f[0].tilt)
    cam.fov+=(target.fov-cam.fov)*a;cam.updateProjectionMatrix()
    // Cut away a foreground official if the orbit would put him over a boxer.
    const o=m.f[2].pos
    athletes[2].mesh.visible=m.phase!=='fight'||!m.f.slice(0,2).some(f=>{
      const segment=f.pos.clone().setY(1.4).sub(eye)
      const t=T.MathUtils.clamp(o.clone().setY(1.4).sub(eye).dot(segment)/segment.lengthSq(),0,1)
      const pt=segment.multiplyScalar(t).add(eye)
      return pt.y<2.05&&Math.hypot(pt.x-o.x,pt.z-o.z)<.54
    })
    bowl(m,cam,height,detail&&pixel>=.77)
    renderer.render(scene,cam)
    if(DEV)window.drawStats={ms:performance.now()-now,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,pixel}
  }
  draw.reduce=()=>scale.reduce()
  return draw
}
