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
// Read displacement after contact and cage limits. A blocked step cannot
// keep projecting the next landing out through a fence. This also animates
// the official, who follows a position target rather than controller input.
function travelVelocity(f,dt){
  if(!f.gait)f.gait={previous:f.pos.clone(),velocity:f.velocity.clone()}
  const {previous,velocity}=f.gait
  if(dt>0){
    const move=v().subVectors(f.pos,previous)
    if(move.lengthSq()>.64){f.feet=[];velocity.set(0,0,0)}
    else velocity.lerp(move.multiplyScalar(1/dt).clampLength(0,2.55),1-Math.exp(-dt*24))
  }
  previous.copy(f.pos)
  return velocity
}
function feet(f,targets,velocity,pace,dt){
  const steps=f.feet
  for(let i=0;i<2;i++){
    if(!steps[i])steps[i]={point:targets[i].clone(),time:1,pitch:0,yaw:f.yaw}
  }
  const still=pace<.08,ref=f.index===2
  let j=steps.findIndex(s=>s.time<1)
  if(j<0){
    const d0=steps[0].point.distanceTo(targets[0]),d1=steps[1].point.distanceTo(targets[1])
    const limit=still?.071:f.retreat>.1?.086:.062
    if(Math.max(d0,d1)<=limit){f.stride=0;return}
    j=f.nextFoot
    if(f.retreat<.1&&((j===0?d0:d1)<limit*.46 || (j===0?d1-d0:d0-d1)>.21))j=1-j
    const s=steps[j],running=clamp((pace-.92)/1.33)
    s.time=0;s.from=s.point.clone();s.startYaw=s.yaw
    // Slow shuffles spend ~260ms in swing. Shorten as the athlete
    // accelerates, with a quicker cadence for turns in the pocket.
    s.duration=still?.157:clamp(.292-.067*pace-.02*running-.044*f.run*(1-running)+(ref?.024:0),.147,.302)
    s.target=targets[j].clone()
    s.height=(ref?.042:.051)+running*.047
    s.direction=f.forward<0?-1:1
    f.nextFoot=1-j
  }
  const step=steps[j]
  step.time=clamp(step.time+dt/step.duration)
  const u=step.time,wave=Math.sin(Math.PI*u)
  // Adjust an airborne step while accelerating, but commit to its
  // contact point before touchdown. The support foot never follows it.
  if(u<.86){
    const prediction=targets[j].clone()
    prediction.addScaledVector(velocity,step.duration*(1.43-u))
    step.target.lerp(prediction,u<=dt/step.duration?1:(1-smooth((u-.46)/.4))*(1-Math.exp(-dt*25)))
  }
  const travel=step.from.distanceTo(step.target)
  const lift=step.height*clamp(travel/.28,.42,1)
  step.point.lerpVectors(step.from,step.target,smooth(u))
  step.point.y+=lift*wave*wave
  step.pitch=.28*wave*wave*Math.cos(Math.PI*u)*step.direction*clamp(travel/.2)
  const angle=f.yaw-step.startYaw
  step.yaw=step.startYaw+Math.atan2(Math.sin(angle),Math.cos(angle))*smooth(u)
  f.stride=(j===0?1:-1)*wave
}
export function rig(f,t,dt=0,directive={}){
  const ref=f.index===2,sm=f.swing,fall=f.fall,breath=Math.sin(t*3.6+f.index*2)
  // Anticipation and recoil are independent of the score event. The
  // defender's head absorbs the impulse over several simulation substeps.
  f.recoil=(f.recoil??0)+(f.hurt-(f.recoil??0))*(dt?1-Math.exp(-dt*48):1)
  const shock=f.recoil*(1-fall),fold=f.fold*shock
  const bounce=ref?0:(1-fall)*(1-f.retreat)*(.012*Math.sin(7.6*t+f.index*2)+.006*Math.sin(14.1*t))
  const clock=sm?sm.age/sm.duration:0
  const extension=sm?.stopAt!=null
    ?sm.stopAt*smooth((1-clock)/(1-sm.stopTime))
    :sm?smooth((clock-.1)/.47)*smooth((1-clock)/.43):0
  if(sm)sm.extension=extension
  const hand=sm?.hand||0
  const wind=sm?Math.sin(Math.PI*clamp(clock/.29))**2*(sm.kind==='jab'?.28:1):0
  const q=rot(0,f.yaw),twist=ref?0:-(f.index===1?.29:.355)*f.lead*(1-extension)-.89*hand*extension+.097*hand*wind
  const rising=sm?.kind==='uppercut',over=sm?.kind==='overhand',check=sm?.kind==='check'
  const pivot=check?Math.sin(Math.PI*clock)**2:0
  const pull=f.pull*(1-extension)
  const load=rising?smooth(clock/.22)*smooth((.52-clock)/.3):0
  const dip=.34*fold+f.duck*(1-extension)+.46*load+(over?.38*extension:0)
  const velocity=travelVelocity(f,dt),pace=velocity.length()
  const moving=clamp(1.2*pace)*(1-fall)
  const rush=f.run*moving*(1-extension)
  const gait=moving*(1-.8*extension)
  const back=f.retreat,relax=back*(1-fall),travel=f.walk*back
  // Stay in the boxing stance while retreating. Shorten the stance and
  // let the trailing foot move first, keeping the chin over the hips.
  const reverse=clamp(-f.forward)*f.walk*(1-back)*(1-fall)
  const lateral=clamp(f.walk-Math.abs(f.forward))*rush
  const drive=rush*(1-.86*reverse-.48*lateral)
  if(reverse>.2&&f.feet.every(s=>s.time>=1)&&!f.reversing)f.nextFoot=f.lead===1?1:0
  f.reversing=reverse>.2
  const spacing=.2+.1*fall-.068*relax-.04*reverse-.036*moving-.094*rush
  const targets=[1,-1].map(s=>local(f.pos,q,s*(ref?.133:.175-.043*relax-.026*rush),.078,
    ref?.036*s:f.lead*s*spacing-.12*fall))
  feet(f,targets,velocity,pace,dt)
  const weight=gait*f.stride
  const spring=weight*f.stride
  const shift=.014*breath-.038*weight+f.sway*.045+.064*pivot*f.lead
  const hip=local(f.pos,q,shift, (ref?.975:.913)+bounce+.009*breath-.475*fall-.024*gait+.021*spring-.04*shock-.267*dip+.014*travel*Math.abs(f.stride)+rush*(.019*spring-.024)-.021*wind,.042*extension-.025*wind+.019*f.feint+.023*relax-.073*pull)
  const roll=(1-extension)*(1-fall)*(1-f.hurt)*(.032*Math.sin(t*2.34+f.index*3)+.024*breath)
  const torso=rot(.115+.17*drive+.032*reverse+.16*extension+.55*fall-.23*shock+.41*fold+.31*roll+.226*dip+.065*f.feint+.025*relax-.228*pull,(1-.57*relax)*twist+.074*f.stride*travel+.105*f.stride*drive+.051*weight-.103*f.stride*reverse+.23*f.turn*(1-extension)-.14*f.feint-.19*f.lead*pivot,-f.sway*.52+(over?.21*sm.hand*extension:0)+.12*shock*f.impact+roll)
  if(ref)torso.copy(rot(.028+.038*moving,.09*weight,-.036*weight))
  const chestQ=q.clone().multiply(torso)
  const pelvisQ=q.clone().multiply(rot(-.012*spring,twist*.48-.055*weight-.056*rush*f.stride-.31*pivot*f.lead+.1*f.turn-.069*hand*wind,-.042*weight))
  // Preserve the planted ankle when a long step would otherwise hit the
  // IK reach clamp. Lower the pelvis within a limited knee flexion range.
  const baseHeight=hip.y
  for(let i=0;i<2;i++){
    const thigh=local(hip,pelvisQ,i?-.116:.116,-.006,0),ankle=f.feet[i].point
    const reachSq=.901**2-(thigh.x-ankle.x)**2-(thigh.z-ankle.z)**2
    const excess=thigh.y-ankle.y-Math.sqrt(Math.max(0,reachSq))
    if(excess>0)hip.y=Math.max(baseHeight-.09,hip.y-excess)
  }
  const spineQ=pelvisQ.clone().slerp(chestQ,.72)
  // A compressed supporting knee extends over time. Limit the rise on
  // accelerated changes of direction without delaying a duck or impact.
  if(dt>0&&f.gait.hipY!=null)hip.y=Math.min(hip.y,f.gait.hipY+dt*1.25)
  f.gait.hipY=hip.y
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
    // Brief ball-of-foot swivel into a punch, then plant again.
    const toe=front<0?.28:.09
    bones[key+'Foot']=rot(f.feet[j].pitch,f.feet[j].yaw+s*.15+twist*extension*toe)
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
      if(!active){
        // Blue's lead hand probes outside. Red works from a high rear guard.
        const free=(1-g)*(1-extension)*(1-relax)
        rest.z+=free*(f.index===0&&front>0?.052:0)
        rest.y+=free*(f.index===1&&front<0?.048:-.009)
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
      rest.z-=(.121*drive-.053*reverse)*f.stride*s+.034*weight*s
      rest.y-=.25*dip+.21*relax
      rest.z+=.051*travel*s*f.stride-.023*relax
      rest.z-=.12*pull
      rest.z+=.044*dip+(front>0?.11*f.feint:0)
    }
    if(active){
      const hook=sm.kind==='hook'||check,high=sm.level==='low'?.892:sm.level==='body'?1.235:1.586
      const point=v(s*(hook?.065:.017),high,hook?.838:rising?.863:1.006)
      rest.lerp(point,extension)
      rest.z-=.041*wind
      rest.x+=s*.034*wind
      if(sm.level==="low")rest.y-=.22*Math.sin(Math.PI*extension)
      const arc=Math.sin(extension*Math.PI)
      if(hook){rest.x+=s*(check?.219:.275)*arc;rest.y+=.047*arc}
      if(over){rest.x+=s*.173*arc;rest.y+=.31*arc;rest.z-=.077*arc}
      if(rising){rest.x+=s*.055*arc;rest.y-=.255*arc;rest.z+=.092*arc}
    }
    if(ref){
      rest.copy(directive.hands?.[j]??v(s*.33,.97,.17))
      const free=clamp((1.37-rest.y)*3)
      rest.z-=s*.107*weight*free
      rest.y+=.036*spring*free
    }
    if(!ref&&directive.victory)rest.lerp(v(.32*s,2.11,.16),directive.victory)
    if(!ref){
      rest.y-=(front>0?1.29:.84)*fall+.09*shock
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
    // Turn the fist only around the forearm axis, leaving the measured
    // glove centre and elbow path unchanged during contact.
    bones[key+'Hand']=active?lower.clone().multiply(rot((rising?-.44:over?.52:.32)*s*extension,0,0)):lower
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
