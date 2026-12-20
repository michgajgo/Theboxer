// Metres, Y up, +Z forward. Anatomical left is local +X.
import {Vector3, Quaternion, Euler} from 'three'
export const v=(x=0,y=0,z=0)=>new Vector3(x,y,z)
export const rot=(x=0,y=0,z=0)=>new Quaternion().setFromEuler(new Euler(x,y,z,'YXZ'))
export const clamp=(n,l=0,h=1)=>Math.max(l,Math.min(n,h))
const local=(p,q,x,y,z)=>v(x,y,z).applyQuaternion(q).add(p)
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
const align=(a,b)=>new Quaternion().setFromUnitVectors(a,b.clone().normalize())
function solve(start,end,pole,a,b){
  const ray=end.clone().sub(start),d=clamp(ray.length(),Math.abs(a-b)+.01,a+b-.0001)
  ray.normalize()
  end.copy(start).addScaledVector(ray,d)
  const along=(a*a-b*b+d*d)/(2*d)
  const out=pole.addScaledVector(ray,-pole.dot(ray)).normalize()
  return start.clone().addScaledVector(ray,along).addScaledVector(out,Math.sqrt(Math.max(0,a*a-along*along)))
}
export function actor(index){
  return {index,pos:v(0,0,[.563,-.563,0][index]),yaw:[Math.PI,0,1.57][index],lead:1,guard:0,
    forward:0,sway:0,duck:0,retreat:0,nextFoot:0,stride:0,run:0,pull:0,tilt:0,nod:0,turn:0,gaze:0,feint:0,velocity:v(),fall:0,impact:1,fold:0,hurt:0,feet:[],arms:[],swing:null,stress:0,wear:0,cool:0,walk:0}
}
// One support foot stays planted. Predict the next placement from velocity,
// then ease the landing and rotate the sole from heel lift to toe contact.
function feet(f,targets,dt){
  for(let j=0;j<2;j++){
    if(!f.feet[j])f.feet[j]={point:targets[j].clone(),time:1,pitch:0}
  }
  const steps=f.feet
  let j=steps.findIndex(s=>s.time<1)
  if(j<0){
    const drift=steps.map((s,i)=>s.point.distanceTo(targets[i]))
    const limit=f.retreat>.1?.083:.104
    if(Math.max(...drift)<=limit)return
    j=f.nextFoot
    if(drift[j]<limit*.54||drift[1-j]>drift[j]+.16)j=1-j
    const s=steps[j],back=f.retreat>.1||f.forward<-.24
    s.time=0;s.from=s.point.clone()
    s.duration=back?.198-.033*f.walk-.044*f.run:.145-.025*f.walk-.019*f.run
    const ahead=f.velocity.clone().multiplyScalar(s.duration*1.12).clampLength(0,.223+.045*f.run)
    s.target=targets[j].clone().add(ahead)
    s.height=back?.047+.039*f.run:.042+.014*f.walk+.084*f.run
    s.direction=f.forward<0?-1:1
    f.nextFoot=1-j
  }
  const step=steps[j]
  step.time=clamp(step.time+dt/step.duration)
  const wave=Math.sin(Math.PI*step.time)
  step.point.lerpVectors(step.from,step.target,smooth(step.time))
  step.point.y+=step.height*wave
  step.pitch=.255*wave*Math.cos(Math.PI*step.time)*step.direction
  f.stride=(j===0?1:-1)*wave
}
export function rig(f,t,dt=0,directive={}){
  const ref=f.index===2,sm=f.swing,fall=f.fall,breath=Math.sin(t*3.6+f.index*2)
  const shock=f.hurt*(1-fall),fold=f.fold*shock
  const bounce=ref?0:(1-fall)*(1-f.retreat)*(.012*Math.sin(7.6*t+f.index*2)+.006*Math.sin(14.1*t))
  const clock=sm?sm.age/sm.duration:0
  const extension=sm?.stopAt!=null
    ?sm.stopAt*smooth((1-clock)/(1-sm.stopTime))
    :sm?smooth((clock-.1)/.47)*smooth((1-clock)/.43):0
  if(sm)sm.extension=extension
  const q=rot(0,f.yaw),twist=ref?0:-.32*f.lead*(1-extension)-.89*(sm?.hand||0)*extension
  const rising=sm?.kind==='uppercut',over=sm?.kind==='overhand',check=sm?.kind==='check'
  const pivot=check?Math.sin(Math.PI*clock)**2:0
  const pull=f.pull*(1-extension)
  const load=rising?smooth(clock/.22)*smooth((.52-clock)/.3):0
  const dip=.34*fold+f.duck*(1-extension)+.46*load+(over?.38*extension:0)
  const rush=f.run*(1-extension)*(1-fall)
  const back=f.retreat,relax=back*(1-fall),travel=f.walk*back
  // Stay in the boxing stance while retreating. Shorten the stance and
  // let the trailing foot move first, keeping the chin over the hips.
  const reverse=clamp(-f.forward)*f.walk*(1-back)*(1-fall)
  const lateral=clamp(f.walk-Math.abs(f.forward))*rush
  const drive=rush*(1-.86*reverse-.48*lateral)
  if(reverse>.2&&f.feet.every(s=>s.time>=1)&&!f.reversing)f.nextFoot=f.lead===1?1:0
  f.reversing=reverse>.2
  const targets=[1,-1].map(s=>local(f.pos,q,s*(ref?.133:.175-.043*relax),.078,
    ref?.036*s:f.lead*s*(.2+.1*fall-.068*relax-.056*reverse-.024*rush)-.12*fall))
  feet(f,targets,dt)
  const shift=.014*breath-.032*f.walk*f.stride+f.sway*.045+.064*pivot*f.lead
  const hip=local(f.pos,q,shift, (ref?.975:.913)+bounce+.009*breath-.475*fall-.029*f.walk-.04*f.hurt-.267*dip+.014*travel*Math.abs(f.stride)+rush*(.059*Math.abs(f.stride)-.034),.042*extension+.019*f.feint+.023*relax-.073*pull)
  const roll=(1-extension)*(1-fall)*(1-f.hurt)*(.032*Math.sin(t*2.34+f.index*3)+.024*breath)
  const torso=rot(.115+.17*drive+.032*reverse+.16*extension+.55*fall-.23*shock+.41*fold+.31*roll+.226*dip+.065*f.feint+.025*relax-.228*pull,(1-.57*relax)*twist+.074*f.stride*travel+.145*f.stride*drive-.087*f.stride*reverse+.23*f.turn*(1-extension)-.14*f.feint-.19*f.lead*pivot,-f.sway*.52+(over?.21*sm.hand*extension:0)+.12*shock*f.impact+roll)
  if(ref)torso.copy(rot(.028,0,0))
  const chestQ=q.clone().multiply(torso)
  const pelvisQ=q.clone().multiply(rot(0,twist*.48-.088*rush*f.stride-.31*pivot*f.lead+.1*f.turn))
  const spineQ=pelvisQ.clone().slerp(chestQ,.72)
  const headQ=q.clone().multiply(rot(ref?0:.15+.42*fall-.23*shock+.28*fold+.28*f.nod,ref?directive.look||0:twist*.18+.38*f.gaze+.29*shock*f.impact,-.13*f.sway-.25*f.tilt))
  const spine=local(hip,pelvisQ,0,.09,0),chest=local(spine,spineQ,0,.16,0)
  const neck=local(chest,chestQ,0,.35,.015),skull=local(neck,headQ,0,.065,.02)
  const head=local(skull,headQ,0,.067,.045)
  const body=local(chest,chestQ,0,.076,.03)
  const bones={Hips:pelvisQ,Spine:spineQ,Chest:chestQ,Neck:headQ,Head:headQ}
  const gloves=[],boots=[],elbows=[]
  for(let j=0;j<2;j++){
    const s=j?-1:1,key=j?'Right':'Left',front=f.lead*s
    const thigh=local(hip,pelvisQ,.116*s,-.006,0)
    const ankle=f.feet[j].point.clone()
    const knee=solve(thigh,ankle,v(s*.26,0,1).applyQuaternion(q),.435,.47)
    for(const [name,from,to] of [['UpperLeg',thigh,knee],['LowerLeg',knee,ankle]])
      bones[key+name]=align(v(0,-1,0).applyQuaternion(q),to.clone().sub(from)).multiply(q)
    bones[key+'Foot']=q.clone().multiply(rot(f.feet[j].pitch,s*.15+twist*extension*(front<0?.4:.12)))
    boots.push(ankle)
    const shoulder=local(chest,chestQ,.20*s,.235,.015)
    const g=f.guard,arm=f.arms[j],active=sm&&sm.hand===s
    const rest=v(s*(.204-.056*g),1.418+.17*g+.033*front+.021*breath,.281+.05*front+.056*g)
    if(!ref&&!arm){
      // The free hand returns to the jaw while the attacking shoulder rolls.
      if(!active){
        rest.y+=.081*extension+.035*(front<0?1:0)*(1-g)+bounce
        rest.x-=s*.042*extension
      }
      rest.x+=.013*Math.sin(t*4+.83*s)
      rest.z+=.014*Math.sin(t*5+s+f.index)
    }
    if(arm&&!ref){
      const tracked=v(s*clamp(arm.x*s*.45,.105,.39),clamp(1.39+arm.up*.52,1.03,1.72),clamp(.155+arm.depth*.59*(arm.reach??1),.215,.645))
      rest.lerp(tracked,.85-.58*g)
    }
    if(!ref){
      rest.x+=.21*f.sway*(1-extension)
      rest.y-=drive*(.098+.069*s*f.stride)+.022*rush
      rest.z+=(.15*drive-.056*reverse)*f.stride*s
      rest.y-=.25*dip+.21*relax
      rest.z+=.051*travel*s*f.stride-.023*relax
      rest.z-=.12*pull
      rest.z+=.044*dip+(front>0?.11*f.feint:0)
    }
    if(active){
      const hook=sm.kind==='hook'||check,high=sm.level==='low'?.892:sm.level==='body'?1.235:1.586
      const point=v(s*(hook?.065:.017),high,hook?.838:rising?.863:1.006)
      rest.lerp(point,extension)
      if(sm.level==="low")rest.y-=.22*Math.sin(Math.PI*extension)
      const arc=Math.sin(extension*Math.PI)
      if(hook){rest.x+=s*(check?.219:.275)*arc;rest.y+=.047*arc}
      if(over){rest.x+=s*.173*arc;rest.y+=.31*arc;rest.z-=.077*arc}
      if(rising){rest.x+=s*.055*arc;rest.y-=.255*arc;rest.z+=.092*arc}
    }
    if(ref)rest.copy(directive.hands?.[j]??v(s*.33,.97,.17))
    if(!ref&&directive.victory)rest.lerp(v(.32*s,2.11,.16),directive.victory)
    if(!ref){
      rest.y-=(front>0?1.29:.84)*fall+.09*f.hurt
      rest.z+=.18*fall
    }
    const glove=local(f.pos,q,rest.x,rest.y,rest.z)
    const pole=v(s*(.38+(active&&(sm.kind==='hook'||over||check)?2*extension:0)),-1,-.28).applyQuaternion(q)
    const elbow=solve(shoulder,glove,pole,.32,ref?.35:.387)
    const base=v(s,0,0).applyQuaternion(q)
    const upperAxis=elbow.clone().sub(shoulder).normalize()
    const upper=align(base,upperAxis).multiply(q)
    // Transport twist across the elbow instead of solving two independent rolls.
    const lower=align(upperAxis,glove.clone().sub(elbow)).multiply(upper)
    bones[key+'Shoulder']=chestQ
    bones[key+'UpperArm']=upper
    bones[key+'LowerArm']=lower
    bones[key+'Hand']=lower
    gloves.push(glove);elbows.push(elbow)
  }
  return {hip,bones,head,body,gloves,boots,elbows}
}
export function refMotion(phase,time,result){
  let stretch=0,lift=0,point=0,look=0,step=0
  if(phase==='intro'){
    look=Math.sin(time*2.72)*.93*smooth(3-time)
    stretch=.28+.72*smooth(time*2)-smooth((time-2.6)*3)
    step=smooth((time-1.72)*.83)
    lift=.68*smooth((time-2.62)*4)*smooth((3.42-time)*4)
  }else if(phase==='count'){point=.5+.46*Math.cos(time*Math.PI*2)}
  else if(phase==='fight'){step=1;look=.47*Math.sin(time*2.15)}
  else if(phase==='break'){step=.63;stretch=smooth(time*4)*smooth((1.4-time)*3)}
  else if(phase==='end'){
    stretch=smooth(time*3);lift=result?.winner<0?.48:smooth((time-1)*2)
  }else stretch=1
  const hands=[1,-1].map(s=>{
    let x=.31+.4*stretch,y=.99+.48*stretch+.63*lift,z=.17+.24*lift
    if(phase==='end'&&result?.winner>=0){
      const won=(result.winner===0?-1:1)===s
      y=won?1.45+.55*lift:1.42-.43*lift;x=won?.46:.35
    }
    if(phase==='count'&&s===1){x=.22;y=1.27+.61*point;z=.43}
    return v(s*x,y,z)
  })
  return {look,step,hands}
}
