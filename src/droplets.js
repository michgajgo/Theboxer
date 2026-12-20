import * as T from 'three'
import {flight} from './contactFX.js'

// One pool and draw for specular sweat, droplets and their flattened marks.
export function droplets(scene){
  const geometry=new T.IcosahedronGeometry(1,0)
  const material=new T.MeshBasicMaterial({depthWrite:false,transparent:true,opacity:.81})
  const mesh=new T.InstancedMesh(geometry,material,18*9)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const transform=new T.Object3D(),ink=new T.Color(0x65161a),mist=new T.Color(0xdceaff)
  mesh.setColorAt(0,mist)
  mesh.count=0;mesh.frustumCulled=false;mesh.renderOrder=5
  scene.add(mesh)
  return (m,detail)=>{
    let n=0
    for(const e of m.contacts||[]){
      const age=m.time-e.t
      if(!e.cut&&age>.85)continue
      for(let k=0;k<(detail?9:4);k++){
        const red=e.cut&&k<3
        if(!red&&age>.32)continue
        const landed=flight(e,k,m.time,transform.position)
        const {x,z}=transform.position
        if(Math.max(Math.abs(x),Math.abs(z),(Math.abs(x)+Math.abs(z))*.707107)>4.5)continue
        const r=(red?.006:.0036)*(1+.27*Math.sin(24*e.t+21*k))
        if(landed){
          if(!red)continue
          transform.scale.set(r*2.73,.001,r*1.84)
          transform.rotation.set(0,k*3.64+e.t,0)
        }else{
          transform.scale.set(r,r*1.74,r)
          transform.rotation.set(e.yaw,0,e.side*1.38/(1+age*6))
        }
        transform.updateMatrix()
        mesh.setMatrixAt(n,transform.matrix)
        mesh.setColorAt(n++,red?ink:mist)
      }
    }
    mesh.count=n;mesh.visible=n>0
    if(n){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
  }
}
