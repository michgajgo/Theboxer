import * as T from 'three'

// Sixteen linked Blender bays, one instanced draw. UV.x identifies the seating
// groups. The upper deck and trusses share the same static colour stream.
export function grandstand(scene,model,terrace){
 let geometry
 model.traverse(o=>{if(o.isMesh)geometry=o.geometry})
 // Preprojected planes for slow devices. Same camera frustum as qa/bake_stands.py.
 let proxy
 if(terrace){
   const pos=[],uv=[],idx=[]
   for(let i=0;i<16;i++){
     const a=i*Math.PI/8, k=pos.length/3
     for(const h of [-.4,.95])for(const side of [-1,1]){
       const x=side*Math.tan(Math.PI/16)
       pos.push(13*(Math.sin(a)+x*Math.cos(a)),1.55+h*13,13*(Math.cos(a)-x*Math.sin(a)))
       uv.push((i+(1-side)/2)/16,h<0?1:0)
     }
     idx.push(k,k+1,k+2,k+1,k+3,k+2)
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
   proxy=new T.Mesh(g,new T.MeshBasicMaterial({map:terrace,side:T.DoubleSide}))
   proxy.renderOrder=4;scene.add(proxy)
 }
 const clock={value:0},reaction={value:0}
 const mat=new T.ShaderMaterial({uniforms:{clock,reaction},vertexColors:true,side:T.DoubleSide,
 vertexShader:`
 uniform float clock,reaction;
 varying vec3 radiance;
 void main(){
   vec3 pt=(instanceMatrix*vec4(position,1.)).xyz;
   vec3 shade=color;
   float sector=instanceMatrix[0].x*7.+instanceMatrix[0].z*3.;
   float phase=sector+uv.x*73.;
   float pool=.5+.5*sin(pt.x*1.27+pt.z*.52);
   float side=smoothstep(-6.,6.,pt.x);
   vec3 rim=mix(vec3(.52,.72,1.),vec3(1.,.48,.36),side);
   if(uv.x>2.){
     shade=mix(vec3(.076,.26,.58),vec3(.64,.093,.064),side);
     shade*=.62+.27*step(.6,color.r)+.09*step(.25,fract((pt.x+pt.z)*12.));
   }else if(uv.x>0.){
     float v=sin(phase*17.);
     if(shade.r<shade.b)shade=mix(shade,shade.bgr,.73*step(.43,v));
     float poolLight=pow(pool,4.);
     shade+=vec3(.028,.036,.047)*poolLight;
     float cheer=reaction*(.5+.5*v);
     float wave=sin(clock*(1.57+uv.x)+phase);
     float hand=1.-uv.y;
     float clap=sin(phase+clock*(9.+4.*uv.x));
     float pump=sin(phase*3.+clock*(4.+2.*uv.x));
     if(abs(hand)>.5){
       pt+=mat3(instanceMatrix)*vec3(sign(hand)*.062*pump,-.036*(1.-pump),.084*pump);
     }else if(abs(hand)>.1){
       pt+=mat3(instanceMatrix)*vec3(sign(hand)*(.029-.043*clap),.014*clap,.022*clap);
     }
     pt.x+=.032*wave;
     pt.y+=.123*v+.022*wave+cheer*(.16+.072*sin(phase+clock*7.));
     pt.z+=.04*cos(phase*7.);
     shade*=vec3(.81,.84,.96)*(.49+.37*pool+.15*v+cheer*.32);
     shade+=rim*(.012+.053*pool*pool);
   }else if(color.r<.72) shade*=vec3(.52,.63,.77);
   float haze=smoothstep(6.,20.,length(pt.xz));
   radiance=mix(shade,vec3(.048,.064,.105),haze*.38);
   vec4 p=viewMatrix*vec4(pt,1.);
   gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`varying vec3 radiance;
 void main(){gl_FragColor=vec4(radiance,1.);}`
 })
 const stands=new T.InstancedMesh(geometry,mat,16)
 stands.frustumCulled=false
 stands.instanceMatrix.setUsage(T.DynamicDrawUsage)
 stands.renderOrder=4;scene.add(stands)
 const bays=[],points=[],styles=[]
 function lamp(mat,x,y,z,size,key){
   const p=new T.Vector3(x,y,z).applyMatrix4(mat)
   points.push(p.x,p.y,p.z);styles.push(size,key)
 }
 for(let i=0;i<16;i++){
   const rotation=new T.Matrix4().makeRotationY(i*Math.PI/8)
   bays.push({rotation,bounds:new T.Box3(new T.Vector3(-4.25,-1.2,4.3),new T.Vector3(4.25,10,21)).applyMatrix4(rotation)})
   for(const x of [-.27,-.09,.09,.27])lamp(rotation,x,2.70,13.8,1.25,0)
   for(const [r,h] of [[5.4,6.05],[11.9,6.8],[19.9,8.82]]){
     for(let j=0;j<3;j++)for(let s of [-1,1])lamp(rotation,s*(.31+j*.239),h-.21,r-.24,2.15,0)
   }
   for(let k=0;k<19;k++)lamp(rotation,Math.sin(k*184+i)*1.43,.75+(k%6)*.38,8.25+(k%6)*.83,.55,1+i*19+k)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('style',new T.Float32BufferAttribute(styles,2))
 const unit={value:1}
 const halos=new T.Points(g,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,
   depthWrite:false,uniforms:{clock,reaction,unit},
   vertexShader:`attribute vec2 style;uniform float unit,clock,reaction; varying float intensity;
   void main(){
     vec4 p=viewMatrix*vec4(position,1.);
     intensity=style.y==0.? .68 : smoothstep(.992,1.,sin(style.y*749.+clock*(.75+.3*sin(style.y))))*(.31+.64*reaction);
     gl_Position=projectionMatrix*p;
     gl_PointSize=min(186.,unit*style.x/max(1.,-p.z));
   }`,
   fragmentShader:`varying float intensity;
   void main(){
     vec2 q=gl_PointCoord*2.-1.;
     float d=dot(q,q);
     float l=exp(-d*195.)+exp(-d*29.)*.28+exp(-d*5.)*.106;
     gl_FragColor=vec4(.67,.815,1.,l*intensity);
   }`
 }))
 scene.add(halos)
 const frustum=new T.Frustum(),vp=new T.Matrix4()
 return (m,cam,height,detail)=>{
   if(proxy){
     proxy.visible=!detail
     stands.visible=!!detail
     halos.visible=!!detail
     if(!detail)return
   }
   const charge=m.phase==='count'||m.phase==='end'?1:Math.max(m.f[0].hurt,m.f[1].hurt)
   reaction.value+=(charge-reaction.value)*(1-Math.exp(-m.delta*(charge>reaction.value?6:1.7)))
   clock.value=m.time
   unit.value=height*cam.projectionMatrix.elements[5]*.5
   halos.visible=!!detail
   cam.updateMatrixWorld()
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
   let count=0
   for(const {rotation,bounds} of bays){
     if(!frustum.intersectsBox(bounds))continue
     stands.setMatrixAt(count++,rotation)
   }
   stands.count=count;stands.instanceMatrix.needsUpdate=true
 }
}
