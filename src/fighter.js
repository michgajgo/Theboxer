import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Baked per vertex. Shade the entire rig with a single draw and a small uniform palette.
function surface(part,official,skin){
  const {color,name:n}=part.material,g=part.geometry
  const c=n==='Hair'?skin:color
  const {color:occ,position:p}=g.attributes
  const type=n.endsWith('Glove')?2:n.endsWith('Skin')||n.endsWith('Lip')?1:
    n.endsWith('Top')?3:n.endsWith('Trunks')?4:n==='Hair'?1:n.endsWith('Belt')||n==='Piping'?6:
    n==='Boot'||n==='Ink'?7:n==='Eye'||n==='Iris'||n==='Pupil'||n==='Pin'?8:0
  const a=new Float32Array(p.count*4)
  for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
    const shadow=occ?.getX(i)??1
    let r=1,b=1,k=1
    if(type===1){
      const mask=(cx,cy,w,h)=>Math.exp(-(((x-cx)/w)**2+((y-cy)/h)**2))
      if(y>1.545&&z>.04){
        const eye=mask(.032,1.739,.027,.014)
        const cheek=mask(.05,1.708,.025,.022)
        const jaw=mask(.044,1.642,.07,.033)
        r+=.19*cheek-.14*jaw;k-=.10*cheek;b-=.09*cheek
        const stubble=1-(official?.11:.25)*jaw-.28*eye
        r*=stubble;k*=stubble;b*=stubble
      }
      if(y>1.6&&z<.076){
        const fade=1-.6*T.MathUtils.smoothstep(y+(.074-z)*.4,1.68,1.79)
        r*=fade;k*=fade;b*=fade
      }
    }
    if(!official&&(type===3||type===4)){
      const fold=1+Math.sin(y*131+x*13)*.048+Math.sin(z*100-y*48)*.03
      r*=fold;k*=fold;b*=fold
    }
    a.set([r*c.r*shadow,k*c.g*shadow,b*c.b*shadow,type],4*i)
  }
  g.deleteAttribute('color')
  g.setAttribute('finish',new T.BufferAttribute(a,4))
  return g
}
const vertexShader=`
attribute vec4 skinWeight,skinIndex,finish;
uniform mat4 joints[19];
uniform vec3 handA,handB;
varying vec4 surface;
varying vec3 N,V,rest;
varying vec2 coord;
float shade(vec3 d){
  d.y*=.63;
  return max(0.,1.-dot(d,d)*7.4)*smoothstep(-.13,.05,d.y);
}
void main(){
  ivec4 j=ivec4(skinIndex);
  mat4 m=skinWeight.x*joints[j.x]+skinWeight.y*joints[j.y]+skinWeight.z*joints[j.z]+skinWeight.w*joints[j.w];
  vec3 world=(m*vec4(position,1.)).xyz;
  // Preserve forearm volume near the elbow during a tight guard. Linear
  // blending shortens the local radius where the two bone weights meet.
  if(abs(abs(position.x)-.52)<.172&&position.y>1.27&&position.y<1.65){
    vec3 radial=vec3(0.,position.y-1.475,position.z-.015);
    vec3 bent=mat3(m)*radial;
    float falloff=1.-smoothstep(.065,.172,abs(abs(position.x)-.52));
    float ratio=clamp(length(radial)/max(length(bent),.006)-1.,0.,.56);
    world+=bent*(ratio*.84+.074)*falloff;
  }
  vec4 view=viewMatrix*vec4(world,1.);
  N=mat3(viewMatrix)*mat3(m)*normal;
  V=-view.xyz;
  rest=position;
  surface=finish;
  // Local occlusion and falloff from the overhead fixtures. Compute
  // position-dependent terms once per vertex, not for every fragment.
  surface.rgb*=1.-.245*smoothstep(3.5,23.,dot(world.xz,world.xz));
  surface.rgb*=.62+.38*smoothstep(.018,.24,world.y);
  if(finish.w==1.||finish.w==3.)surface.rgb*=1.-.54*max(shade(handA-world),shade(handB-world));
  if(finish.w==3.){
    float chin=smoothstep(1.385,1.53,position.y)*(1.-smoothstep(.04,.174,abs(position.x)));
    surface.rgb*=1.-.37*chin;
  }
  coord=uv;
  gl_Position=projectionMatrix*view;
}`
const fragmentShader=`
uniform sampler2D grain;
uniform float detail,sweat,fill,eyes,bearded,flinch;
uniform vec4 marks;
varying vec4 surface;
varying vec3 N,V,rest;
varying vec2 coord;
float sat(float x){return clamp(x,0.,1.);}
float gleam(vec3 n,vec3 h,float gloss){
  float a=sat(dot(n,h));float r=a*a;r*=r;r*=r;r*=r;
  float tight=r*r;tight*=tight;
  return mix(r,tight*tight,gloss);
}
vec3 finishLight(vec3 x){
  x=max(x,vec3(0.));
  return sqrt(clamp((x*(2.12*x+.17))/(x*(1.91*x+.84)+.152),0.,1.));
}
void main(){
  // Camera inside the player's brow. Cull only the player's head and collar.
  if(eyes>.5&&rest.y>1.47&&abs(rest.x)<.22)discard;
  vec3 n=normalize(N),v=normalize(V);
  float id=surface.a;
  vec3 base=surface.rgb;
  float rough=.65,shine=.038,wrap=0.,fuzz=.038;
  vec3 glint=vec3(1.);
  float fleck=0.,scalp=0.,whiskers=0.;
  bool official=fill<.9;
  bool south=!official&&bearded<.5;
  if(id>.5&&id<1.5&&rest.y>1.59){
    // In rest space so that the fade follows the head through the entire animation.
    float x=abs(rest.x);
    float side=smoothstep(-.024,.094,rest.z);
    float border=1.637+side*.12+.036*smoothstep(.054,.13,rest.z);
    border+=.019*smoothstep(.042,.086,x)*(1.-side);
    float ear=smoothstep(.077,.093,x)*(1.-smoothstep(.01,.047,abs(rest.z-.034)));
    float soft=.012+.066*(1.-side);
    float temple=smoothstep(.045,.077,x);
    border+=.009*temple+.006*bearded+.0025*sin(69.*rest.x);
    if(official)border+=.029*side+.008*temple-.032*(1.-side);
    if(south)border+=.016*(1.-side)+.009*sin(rest.x*33.)*side;
    if(bearded>.9)border+=.035*(1.-side);
    scalp=smoothstep(border-.014,border+soft,rest.y)*(1.-ear);
    // Stubble softens at the cheek line and stops at the lips.
    float jaw=1.-smoothstep(1.635,1.658+.7*x,rest.y);
    float lip=1.-smoothstep(.021,.031,length(vec2(x,(rest.y-1.658)*2.6)));
    float moustache=(1.-smoothstep(.002,.009,abs(rest.y-1.67+.22*x)))*(1.-smoothstep(.015,.037,x));
    whiskers=(1.-lip)*max(moustache,jaw)*smoothstep(.038,.106,rest.z)*smoothstep(1.57,1.616,rest.y);
    if(south){
      float edge=1.686+.46*x-.024*smoothstep(.0,.026,x);
      float shortBeard=(1.-smoothstep(edge-.016,edge+.014,rest.y))*smoothstep(.04,.075,rest.z);
      whiskers=max(whiskers,shortBeard*(1.-lip)*smoothstep(1.603,1.642,rest.y));
    }else if(official){
      whiskers=.89*moustache*smoothstep(.103,.14,rest.z);
      float folds=abs(sin(256.*rest.y+32.*x));
      base*=1.-.16*(1.-smoothstep(.0,.22,folds))*smoothstep(1.764,1.797,rest.y)*side;
    }else whiskers*=1.-smoothstep(.018,.047,x);
    float orbit=1.-smoothstep(.008,.029,length(vec2(x-.035,(rest.y-1.73)*1.45)));
    float cheekbone=1.-smoothstep(.008,.032,length(vec2(x-.053,(rest.y-1.706)*1.3)));
    base*=1.-.29*orbit-.13*cheekbone;
    float damage=(rest.x>0.?marks.x:marks.y)*smoothstep(.063,.117,rest.z);
    base=mix(base,base*vec3(.74,.32,.41),damage*(cheekbone+.47*orbit));
    if(damage>.48){
      // A short, irregular abrasion and a small trace below the brow.
      float nick=rest.y-1.746+.30*(x-.052)+.00075*sin(x*612.);
      float trace=abs(x-.056+.093*nick+.0005*sin(385.*nick));
      float edge=(1.-smoothstep(.001,.0026,abs(nick)))*(1.-smoothstep(.007,.013,abs(x-.053)));
      float drip=(1.-smoothstep(.00025,.0016,trace))*smoothstep(-.034*damage,-.012*damage,nick)*step(nick,.0);
      base=mix(base,vec3(.175,.009,.008),max(edge,.76*drip)*(.39+.55*damage));
    }
    base*=1.-.3*(1.-smoothstep(.0,.004,abs(rest.y-1.659)))*(1.-smoothstep(.011,.026,x))*step(.128,rest.z);
  }
  float grainHeight=0.;
  if(detail>.5){
    vec3 noise=texture2D(grain,coord*(id>1.5&&id<2.5?1.1:4.7)).rgb-.5;
    grainHeight=noise.r;
    if(id>.5&&id<1.5){
      float skinNoise=texture2D(grain,coord*1.7).r-.5;
      grainHeight=noise.r*.62+skinNoise*.38;
      scalp=clamp(scalp+scalp*(1.-scalp)*noise.r*3.,0.,1.);
      base*=1.+.55*skinNoise+.38*noise.r;
      float beard=(1.-smoothstep(1.645,1.685,rest.y))*smoothstep(1.57,1.615,rest.y)*smoothstep(.04,.105,rest.z);
      base*=1.-beard*smoothstep(.025,.13,noise.r)*.46;
      float cheek=smoothstep(1.625,1.702,rest.y)*smoothstep(.065,.115,rest.z);
      float temple=1.-smoothstep(.014,.086,abs(rest.y-1.77));
      base*=1.-temple*.13;
      base+=vec3(.028,.003,.001)*cheek*(1.-scalp);
      fleck=smoothstep(.098,.235,grainHeight)*sweat*(.75+cheek);
      grainHeight+=temple*.064*noise.g;
    }else if(id>1.5&&id<2.5){
      vec3 creases=texture2D(grain,coord*vec2(2.4,1.25)).rgb-.5;
      float line=abs(fract(coord.x*2.+.5)-.5);
      float welts=1.-smoothstep(.004,.018,abs(line-.059));
      float stitch=welts*smoothstep(.36,.65,fract(coord.y*57.));
      float grip=1.-smoothstep(.90,.97,abs(rest.x));
      float pleat=grip*creases.r*.43;
      base*=1.+creases.g*.53+noise.r*.36-.41*welts+.46*stitch+pleat;
      float wear=smoothstep(.96,1.013,abs(rest.x));
      base=mix(base,base*.85+vec3(.036,.026,.018),wear*smoothstep(.03,.22,noise.r));
      float inset=abs(abs(rest.x)-.839+.011*rest.z);
      float welt=1.-smoothstep(.0004,.002,inset);
      base*=1.-.55*welt;
      grainHeight=.85*creases.g+.65*noise.r+.033*stitch-.082*welt;
    }else if(id>2.5&&id<4.5){
      vec3 fold=texture2D(grain,coord*.94).rgb-.5;
      base*=1.+fold.g*.64+noise.b*.51;
      grainHeight=noise.b*.84+fold.g*.71;
      if(id<3.5&&rest.y>1.07){
        float pull=sin(rest.y*81.+abs(rest.x)*44.+fold.r*2.);
        float folds=1.-smoothstep(.02,.11,abs(rest.y-1.14));
        float seam=1.-smoothstep(.0015,.005,abs(abs(rest.x)-.143+.2*(rest.y-1.29)));
        base*=1.+.088*pull*folds-.21*seam;
        grainHeight+=.12*folds*pull-.082*seam;
      }
    }else if(id>4.5&&id<5.5){
      base*=1.08+noise.r*1.38;grainHeight=noise.r*1.7;
    }
    // A small surface gradient gives the leather and fabric real relief.
    vec3 x=dFdx(-V),y=dFdy(-V);
    vec3 r1=cross(y,n),r2=cross(n,x);
    float area=dot(x,r1);
    float intensity=id<1.5?.00042:id<2.5?.00097:.00069;
    vec3 slope=dFdx(grainHeight)*r1+dFdy(grainHeight)*r2;
    n=normalize(n-intensity*sign(area)*slope/max(1.e-6,abs(area))+
      vec3(grainHeight,noise.g,noise.b)*.173);
  }
  if(id>.5&&id<1.5){
    if(rest.y>1.069&&rest.y<1.54){
      float x=abs(rest.x),h=rest.y;
      float center=1.-smoothstep(.0,.017,x);
      float under=1.-smoothstep(.002,.021,abs(h-1.324-.89*(x-.073)*(x-.073)));
      float core=(1.-smoothstep(.06,.11,x))*smoothstep(1.08,1.15,h)*(1.-smoothstep(1.29,1.325,h));
      float ribs=1.-smoothstep(.001,.017,abs(mod(h-1.103+.06*x,.068)-.015));
      float oblique=1.-smoothstep(.001,.014,abs(x-.071-.175*(h-1.13)));
      float front=smoothstep(.024,.088,rest.z);
      base*=1.-front*(.16*under*(1.-smoothstep(.104,.176,x))+.105*core*(ribs+oblique));
      base*=1.-.118*center-.24*(1.-smoothstep(1.069,1.089,h));
    }
    // An original compass rose in bind space on the right shoulder blade.
    if(south&&rest.z<-.014&&rest.y>1.29&&rest.y<1.548){
      vec2 u=(rest.xy-vec2(-.092,1.414))*11.8;
      float r=length(u), a=atan(u.y,u.x);
      float ring=1.-smoothstep(.012,.04,min(abs(r-.79),abs(r-.68)));
      float dial=smoothstep(.54,.75,cos(32.*a))*smoothstep(.52,.62,r)*(1.-smoothstep(.72,.76,r));
      vec2 q=abs(u);
      float blade=max(q.x,q.y)+min(q.x,q.y)*4.;
      float rose=1.-smoothstep(.97,1.035,blade);
      float ray=min(abs(q.x-q.y)*5.+r,4.);
      float cross=1.-smoothstep(.64,.705,ray);
      float ink=max(max(dial,ring),max(.82*cross,rose*(.6+.4*step(0.,sin(4.*a)))));
      base=mix(base,base*vec3(.064,.119,.16),ink*.91);
    }
    if(bearded>.9&&rest.x>.28&&rest.x<.437){
      // Twin angular bands wrap around the upper arm, attached in bind space.
      float u=atan(rest.z-.015,rest.y-1.475);
      float zig=abs(fract(u*1.90986)-.5);
      float h=abs(rest.x-.358+.009*sin(2.*u));
      float ink=1.-smoothstep(.002,.004,min(abs(h-.038),abs(h-.047)));
      ink=max(ink,(1.-smoothstep(.002,.005,abs(h-.049*zig-.004))));
      base*=1.-.81*ink;
    }
    wrap=.154;rough=.52-.19*sweat;shine=.078+.143*sweat+.57*fleck;
    fuzz=.085;glint=vec3(1.,.91,.82);
    vec3 hair=south?vec3(.02,.011,.006):vec3(.009,.006,.004);
    if(official)hair=mix(vec3(.029,.023,.021),vec3(.177,.16,.146),smoothstep(.042,.091,abs(rest.x)));
    base=mix(base,hair*(1.+grainHeight*2.8),scalp);
    whiskers=sat(whiskers*((south?1.:.68)+grainHeight*2.5));
    base=mix(base,south?vec3(.047,.023,.013):vec3(.012,.006,.004),whiskers);
    shine*=1.-whiskers*.78;
    wrap*=1.-scalp;shine*=1.-.91*scalp;fuzz*=1.-.82*scalp;rough+=.32*scalp;
  }else if(id>1.5&&id<2.5){
    rough=.27+grainHeight*.21;shine=.365+.54*grainHeight;fuzz=.042;
    float transfer=rest.x>0.?marks.z:marks.w;
    if(transfer>0.&&abs(rest.x)>.923){
      vec2 hand=vec2(1.003-abs(rest.x),rest.y-1.497);
      float smear=length(vec2(hand.x-.017,hand.y*.49))+.007*sin(rest.z*202.)+.048*grainHeight;
      float dab=length(hand-vec2(.042,.016));
      float coverage=1.-smoothstep(.009,.017,min(smear,dab*1.8));
      base=mix(base,vec3(.139,.006,.008),coverage*min(.94,transfer+.29));
      shine+=.08*coverage;
    }
  }else if(id>2.5&&id<4.5){
    rough=id<3.5?.78:.45;shine=id<3.5?.024:.086;fuzz=.057;
    if(rest.y<1.07&&rest.y>.731&&fill>.9){
      float h=rest.y, x=abs(rest.x);
      float slash=h+.44*x-.21*rest.z;
      float weave=sin(415.*slash)*sin(395.*(h-.45*x));
      float seam=1.-smoothstep(.0006,.003,min(abs(h-1.026),abs(h-.755)));
      float mark=smoothstep(.134,.163,x)*(1.-smoothstep(.003,.005,abs(slash-.917)));
      float flash=step(.46,fract(18.*slash))*smoothstep(.09,.18,x);
      base*=1.+.12*weave+.28*flash-.59*seam;
      base+=vec3(.41,.43,.48)*mark;
      shine+=.054*flash;
    }
    glint=mix(vec3(.75),sqrt(max(vec3(0.),base)),.62);
    float piping=1.-smoothstep(.001,.004,abs(abs(rest.x)-.268));
    float collar=1.-smoothstep(.002,.005,abs(rest.y-1.531));
    base*=1.-.31*max(piping,collar);
    shine+=.019*collar;
  }else if(id>4.5&&id<5.5){
    rough=.77;shine=.019;fuzz=.026;
  }else if(id>5.5&&id<6.5){
    shine=.082;rough=.54;fuzz=.08;
    base*=.88+.12*sin(260.*coord.x);
  }else if(id>6.5&&id<7.5){shine=.083;rough=.39;}
  else if(id>7.5){
    float y=rest.y-(south?1.733:official?1.727:1.735);
    float blink=smoothstep(.57,.98,flinch);
    float lid=smoothstep(.002-.005*blink,.006-.004*blink,abs(y+.001));
    vec3 skin=south?vec3(.43,.213,.135):official?vec3(.29,.137,.074):vec3(.18,.068,.036);
    base=mix(base*.86,skin,lid*blink);
    shine=.115*(1.-lid);rough=.225;
  }
  // Warm overhead key, cool edge light, muted canvas bounce.
  vec3 key=mat3(viewMatrix)*vec3(-.482,.73,.485);
  vec3 back=mat3(viewMatrix)*vec3(.533,.538,-.653);
  vec3 top=mat3(viewMatrix)*vec3(.14,.98,-.14);
  vec3 warm=vec3(1.0,.848,.702),cool=vec3(.58,.774,1.);
  float kd=sat((dot(n,key)+wrap)/(1.+wrap));
  float bd=sat(dot(n,back));
  float f=1.-sat(dot(n,v));f*=f;
  float sky=sat(dot(n,top));
  vec3 direct=warm*kd*1.16+cool*bd*1.19+vec3(.22,.21,.19)*sky;
  vec3 bounce=vec3(.137,.155,.184)*(.78+.22*dot(n,top))*fill;
  vec3 diffuse=base*(bounce+direct);
  diffuse+=vec3(.11,.018,.008)*wrap*sat(.75-abs(dot(n,key)));
  float gloss=1.-rough;
  vec3 spec=warm*gleam(n,normalize(v+key),gloss)*kd+
    cool*gleam(n,normalize(v+back),gloss)*bd*1.56;
  // Reflection of the narrow overhead strip along the shoulders and the leather.
  vec3 refl=reflect(-v,n);
  float strip=sat(dot(refl,top));
  strip*=strip;strip*=strip;strip*=strip;strip*=strip;
  strip*=1.-smoothstep(.012,.035+rough*.38,abs(dot(refl,mat3(viewMatrix)*vec3(0.,.14,.99))));
  float edge=sat(dot(n,vec3(.82,.32,-.49)));
  vec3 lateral=mat3(viewMatrix)*vec3(.975,.2,0.);
  vec3 ringside=mix(vec3(.22,.43,1.),vec3(1.,.23,.11),smoothstep(-.5,.5,dot(n,lateral)));
  vec3 light=diffuse+glint*spec*shine+f*fuzz*(.36+direct);
  light+=cool*(strip*shine*1.46+edge*edge*f*f*.35);
  if(detail>.5&&shine>.06){
    // Rectangular overhead softboxes. Roughness widens the penumbra.
    vec3 env=refl*mat3(viewMatrix);
    vec2 box=abs(vec2(abs(env.x)-.46,env.z+.185)) - vec2(.215,.056);
    float fixture=(1.-smoothstep(.0,.026+rough*.36,max(box.x,box.y)))*smoothstep(.5,.82,env.y);
    light+=cool*fixture*shine*(.27+.52*f)*(1.-rough);
  }
  light+=ringside*f*f*sat(.18+n.y)*(.23+shine*.6);
  light+=warm*wrap*.086*f*(1.-kd);
  light+=vec3(.41,.50,.6)*sat(.17+n.y)*f*f*.17;
  gl_FragColor=vec4(finishLight(light),1.);
}`
export function fighter(model,grain,official){
  const chunks=[]
  let skeleton,north=false,skin
  model.traverse(o=>{if(o.isSkinnedMesh&&o.material.name.endsWith('Skin'))skin=o.material.color})
  model.traverse(o=>{
    if(!o.isSkinnedMesh)return
    north||=o.material.name==='NorthSkin'
    skeleton??=o.skeleton
    chunks.push(surface(o,official,skin))
  })
  const geometry=mergeGeometries(chunks)
  if(!geometry||skeleton.bones.length!==19)throw Error('Unexpected fighter rig')
  const palette=skeleton.bones.map(()=>new T.Matrix4())
  const layout=skeleton.bones.map((joint,i)=>({
    name:joint.name,parent:skeleton.bones.indexOf(joint.parent),
    origin:new T.Vector3().setFromMatrixPosition(skeleton.boneInverses[i].clone().invert())
  }))
  const uniforms={grain:{value:grain},joints:{value:palette},handA:{value:new T.Vector3()},handB:{value:new T.Vector3()},
    marks:{value:new T.Vector4(0,0,0,0)},flinch:{value:0},bearded:{value:official?0:north?1:.15},eyes:{value:0},detail:{value:1},sweat:{value:.46},fill:{value:official?.86:1}}
  const material=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader})
  const mesh=new T.Mesh(geometry,material)
  mesh.frustumCulled=false
  const at=new T.Vector3(),offset=new T.Vector3()
  function apply(p,f,detail,eyes=false){
    uniforms.marks.value.set(f.cheeks?.[0]||0,f.cheeks?.[1]||0,f.stains?.[0]||0,f.stains?.[1]||0)
    uniforms.flinch.value=f.hurt*(1-f.fold)
    uniforms.eyes.value=+eyes
    uniforms.detail.value=detail
    uniforms.sweat.value=official?.18:Math.min(.85,.46+f.wear*.015)
    uniforms.handA.value.copy(p.gloves[0]);uniforms.handB.value.copy(p.gloves[1])
    for(let i=0;i<layout.length;i++){
      const {name,parent,origin}=layout[i],q=p.bones[name]
      if(parent<0)at.copy(p.hip)
      else at.copy(origin).applyMatrix4(palette[parent])
      offset.copy(origin).applyQuaternion(q)
      palette[i].makeRotationFromQuaternion(q).setPosition(at.sub(offset))
    }
  }
  return {mesh,apply}
}
