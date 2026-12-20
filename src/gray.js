import * as T from 'three'
export function gray(canvas){
  const r=new T.WebGLRenderer({canvas,antialias:true}),s=new T.Scene(),c=new T.PerspectiveCamera(49,1,.03,30)
  function box(w,h,d,x,y,z,color){
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
    m.position.set(x,y,z);s.add(m);return m
  }
  s.add(new T.HemisphereLight(0xffffff,0x525252,2.1))
  box(8,.05,8,0,0,0,0x323232)
  const player=new T.Group();s.add(player)
  for(let z of [0,-1.3]){
    const start=s.children.length
    box(.47,.71,.27,0,1.12,z,0x606060);box(.23,.28,.23,0,1.67,z,0xaaaaaa)
    for(let i of [-1,1])box(.17,.84,.22,.14*i,.46,z,0x555555)
    if(z===0)player.add(...s.children.slice(start))
  }
  const fists=[0,1].map(i=>box(.2,.21,.22,0,0,0,i?0xb73324:0x2b7aa3))
  player.add(...fists)
  c.position.set(.69,1.88,1.24);c.lookAt(0,1.35,-.85)
  let flash=0,hand=1
  return {input(i){if(i.attack){flash=.19;hand=i.attack.hand}},
    draw(i,dt){
      if(canvas.width!==innerWidth||canvas.height!==innerHeight){r.setSize(innerWidth,innerHeight,false);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()}
      flash-=dt
      if(!i.arms.length){
        player.position.x=T.MathUtils.clamp(player.position.x-i.side*dt,-.46,.36)
        player.position.z=T.MathUtils.clamp(player.position.z-i.forward*dt,-.5,.25)
      }
      fists.forEach((m,j)=>{const sign=j?-1:1
        const a=i.arms.length?i.arms[j]:{x:sign*(i.guard?.23:.36),up:i.guard?.38:.02,sign,depth:.23}
        if(a)m.position.set(-a.x*.54,1.43+a.up*.52,flash>0&&hand===a.sign?-.86:-.2-a.depth*.53);m.material.emissive.setHex(i.guard?0x235830:0)})
      r.render(s,c)
    }}
}
