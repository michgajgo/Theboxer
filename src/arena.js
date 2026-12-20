import * as T from 'three'
// The canvas uses a single lookup containing baked light, wear and stitch height.
const matVertex=`
varying vec2 tex;
varying vec3 world;
void main(){
 tex=uv;
 world=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`
const matFragment=`
varying vec2 tex;
varying vec3 world;
uniform sampler2D cloth,grain;
uniform float detail;
void main(){
 vec3 baked=texture2D(cloth,tex).rgb;
 float rough=clamp(baked.g,.12,.92);
 float fabric=texture2D(grain,tex*17.).b-.5;
 vec3 ray=normalize(cameraPosition-world);
 float spread=.24+rough*.78;
 // Resolve individual warp and weft only while the grid fits on screen.
 vec2 thread=world.xz*830.;
 float closeView=1.-smoothstep(1.5,5.6,max(fwidth(thread.x),fwidth(thread.y)));
 vec2 weave=sin(thread)*closeView*detail;
 float height=baked.b-.5;
 vec3 n=normalize(vec3(.16*fabric+.052*weave.x,1.,detail*.22*height+.048*weave.y));
 vec3 h=normalize(ray+normalize(vec3(-.55,1.,-.48)));
 float sheen=pow(max(dot(n,h),.0),20./spread);
 // Diffuse, broken reflections along the two overhead strip lights.
 vec3 reflected=reflect(-ray,n);
 vec2 slot=abs(vec2(abs(reflected.x)-.48,abs(reflected.z)-.46));
 float gloss=1.-smoothstep(.0,.3*spread,max(slot.x-.24,slot.y-.053));
 sheen+=gloss*max(0.,reflected.y)*(.57+.32*fabric)*detail;
 float cone=1.-smoothstep(.04,.55,length(tex-.5));
 float value=baked.r*(.485+.43*cone)*(.94+.46*fabric*detail+.052*weave.x*weave.y);
 vec3 result=vec3(.80,.885,.99)*value+sheen*vec3(.092,.104,.124)*(1.15-rough)*cone;
 // Screen-printed perimeter markings, worn through to the canvas.
 vec2 planar=abs(world.xz);
 float dist=max(max(planar.x,planar.y),dot(planar,vec2(.70710678)));
 float aa=max(.002,fwidth(dist));
 float stripe=1.-smoothstep(.027,.027+aa,abs(dist-3.91));
 stripe+=1.-smoothstep(.008,.008+aa,abs(dist-3.83));
 float centre=1.-smoothstep(.018,.018+aa,abs(dist-1.2));
 float corners=smoothstep(3.92,4.,abs(world.z));
 vec3 pigment=mix(vec3(.46,.54,.61),mix(vec3(.42,.086,.059),vec3(.052,.21,.39),step(0.,world.z)),corners);
 float mask=clamp(stripe*.63+centre*.29+corners*.56,0.,1.)*smoothstep(.11,.7,baked.g+fabric);
 result=mix(result,pigment*(.85+fabric),mask);
 gl_FragColor=vec4(result,1.);
}`
// Project the feet, pelvis and upper body into blurred footprints using a single instanced draw.
function shadowField(){
 const quad=new T.PlaneGeometry(1,1)
 const shader=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:`varying vec2 st; varying float density;
   void main(){
     st=uv*2.-1.;
     density=instanceMatrix[2].y;
     gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,
   fragmentShader:`varying vec2 st; varying float density;
   void main(){
     float f=max(0.,1.-dot(st,st));
     gl_FragColor=vec4(.008,.009,.012,density*f*f*f);
   }`
 })
 const mesh=new T.InstancedMesh(quad,shader,24)
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const matrix=new T.Matrix4()
 let i=0
 function ellipse(x,z,w,h,angle,alpha){
   const c=Math.cos(angle),s=Math.sin(angle)
   matrix.set(w*c,-h*s,0,x, 0,0,alpha,.002, -w*s,-h*c,0,z, 0,0,0,1)
   mesh.setMatrixAt(i++,matrix)
 }
 function update(match){
   i=0
   for(const [k,p] of match.poses.entries()){
     const yaw=match.f[k].yaw
     for(const b of p.boots){
       const x=b.x+.056*Math.sin(yaw),z=b.z+.056*Math.cos(yaw)
       ellipse(x,z,.33,.65,yaw,b.y>.101?.44:.96)
       ellipse(x+.05,z+.038,.58,.92,yaw,.48)
     }
     ellipse(p.hip.x+.09,p.hip.z+.11,1.08,1.67,yaw,.44)
     ellipse(p.body.x+.28,p.body.z+.37,1.43,1.79,yaw,.39)
     ellipse(p.head.x+.39,p.head.z+.46,1.19,1.25,yaw,.22)
     ellipse(p.hip.x-.31,p.hip.z-.22,1.64,1.36,yaw,.26)
   }
   mesh.instanceMatrix.needsUpdate=true
 }
 return {mesh,update}
}
export function arena(scene,cage,maps){
 const floor=new T.ShaderMaterial({vertexShader:matVertex,fragmentShader:matFragment,side:T.DoubleSide,
   uniforms:{grain:{value:maps.Grain},cloth:{value:maps.Cloth},detail:{value:1}}})
 const shade=shadowField()
 scene.add(shade.mesh,cage)
 cage.traverse(o=>{
   if(!o.isMesh)return
   const m=o.material,name=m.name
   if(name==='Canvas')o.material=floor
   else if(name==='Fence'){
     o.material=new T.MeshBasicMaterial({map:maps.Wire,color:0x66747f,alphaTest:.32,side:T.BackSide})
   }else{
     o.material=new T.ShaderMaterial({
       uniforms:{tint:{value:m.color},grain:{value:maps.Grain}},
       vertexShader:`varying float depth;varying vec3 n;varying vec2 t;void main(){depth=-(modelViewMatrix*vec4(position,1.)).z;n=normalMatrix*normal;t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
       fragmentShader:`uniform vec3 tint;uniform sampler2D grain;varying float depth;varying vec3 n;varying vec2 t;
       void main(){
         if(depth<.58)discard;
         float fold=texture2D(grain,t*2.).g-.5;
         float key=max(dot(normalize(n+vec3(.08*fold,.21*fold,0.)),vec3(-.46,.84,.29)),.0);
         float stitch=step(.55,fract(t.y*67.))*(1.-smoothstep(.004,.009,abs(fract(t.x*2.)-.5)));
         vec3 c=sqrt(tint)*(.28+.74*key+.47*fold)+.12*stitch+vec3(.18,.21,.23)*pow(key,12.);
         gl_FragColor=vec4(c,1.);
       }`})
   }
 })
 return (m,d)=>{shade.update(m);floor.uniforms.detail.value=d}
}
