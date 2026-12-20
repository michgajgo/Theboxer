const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const valid=p=>p&&Number.isFinite(p.x+p.y+p.z)&&(p.visibility??1)>.56&&p.x>.008&&p.x<.992&&p.y>.005&&p.y<.995
const avg=(a,b)=>(a+b)/2
// The face is a few pose landmarks, never an identity embedding. Both eyes
// must be visible for tilt. A disappearing ear must not snap the head.
function faceAxes(p,aspect){
  if(![2,5].every(i=>valid(p[i])))return {}
  const eyeX=avg(p[2].x,p[5].x),eyeY=avg(p[2].y,p[5].y)
  const width=Math.abs(p[2].x-p[5].x)*aspect
  if(width<.018)return {}
  const tilt=Math.atan2(p[2].y-p[5].y,width)
  const nod=(p[0].y-eyeY)/width
  const ears=[7,8].every(i=>valid(p[i]))
  const mid=ears?avg(p[7].x,p[8].x):eyeX
  const yaw=(p[0].x-mid)*aspect/width
  return {tilt,nod,yaw,ears,width}
}
function baseline(points){
  const result={}
  for(const key of ['tilt','nod','yaw','width']){
    const ok=points.filter(f=>Number.isFinite(f.axes[key]))
    if(ok.length>=points.length*.75)result[key]=ok.reduce((sum,f)=>sum+f.axes[key],0)/ok.length
  }
  result.ears=points.every(f=>f.axes.ears)
  return result
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
export const idle=()=>({guard:false,side:0,forward:0,arms:[],attack:null,label:'중립'})
export class Tracker{
  constructor(){this.clearProfile();this.reset()}
  clearProfile(){this.lastLead=null;this.profile=[{},{}]}
  reset(){this.lengths=[[],[]];this.raisedLeg=0;this.pulse=0;this.base=null;this.stable=[];this.last=0;this.flush()}
  flush(){this.beats=[];this.runUntil=0;this.turnSince=0;this.turnSign=0;this.history=[];this.locks=[false,false];this.cool=0}
  reject(hint){this.reset();return {hint}}
  read(poses,t,aspect=4/3){
    if(poses.length!==1)return this.reject(poses.length?'한 명만 화면 안에':'화면 중앙에 서세요')
    let {p,w=[]}=poses[0]
    const visible=i=>p[i]&&Number.isFinite(p[i].x+p[i].y)&&(p[i].visibility??1)>.32&&p[i].x>=0&&p[i].x<=1&&p[i].y>=0&&p[i].y<=1
    const depth=[11,12].every(j=>w[j]&&Number.isFinite(w[j].x+w[j].y+w[j].z))
    // The nose alone is often occluded by a high guard. Two eyes are
    // enough for the head anchor, never for inferring an invisible hand.
    if(!visible(0)&&visible(2)&&visible(5)){
      const l=p[2],r=p[5]
      p=p.slice()
      p[0]={x:avg(l.x,r.x),y:avg(l.y,r.y)+Math.abs(l.x-r.x)*aspect*.52}
    }
    if(!visible(0))return this.reject('얼굴이 보이게')
    if(![11,12].every(visible))return this.reject('양쪽 어깨가 보이게')
    const x=avg(p[11].x,p[12].x),y=avg(p[11].y,p[12].y)
    if(t-this.last>340)this.reset()
    // Keep the same ruler when hips cross the lower edge of the image.
    const visibleHip=[23,24].every(i=>valid(p[i]))
    const span=Math.abs(p[11].x-p[12].x)*aspect
    const shoulder=depth?(w[12].z-w[11].z)/Math.max(.22,dist(w[11],w[12])):0
    const width=span/Math.sqrt(1-Math.min(.47,shoulder*shoulder))
    if(span<.055||y-p[0].y<.012)return this.reject('조금 더 가까이')
    const torso=visibleHip?avg(p[23].y,p[24].y)-y:0
    const cropped=this.base?.cropped??this.stable[0]?.cropped??(torso<.14)
    const ruler=this.base??this.stable[0]
    const scaled=width*(ruler?ruler.size/ruler.width:1.23)
    const size=cropped||torso<.14?scaled:torso
    this.last=t
    const arms=[0,1].map(i=>{
      const j=i+11,s=w[j],e=w[j+2],h=w[j+4],sign=i===0?1:-1
      if(![j+2,j+4].every(k=>valid(p[k]))||!depth||!e||!h)return null
      const len=dist(s,e)+dist(e,h)
      if(!Number.isFinite(len)||len<.32||len>1.2)return null
      const confidence=Math.min(...[j,j+2,j+4].map(k=>p[k].visibility??1))
      // Unitless, per-side arm length relative to shoulder span. Ignore
      // foreshortened estimates and keep the median robust to a single spike.
      const ratio=len/Math.max(.22,dist(w[11],w[12])),samples=this.lengths[i]
      if(confidence>.8&&ratio>1.05&&ratio<2.34&&samples.length<21)samples.push(ratio)
      let reach=1
      if(samples.length>=3){
        const median=[...samples].sort((a,b)=>a-b)[samples.length>>1]
        reach=clamp(median/1.55,.86,1.14)
      }
      // Mirroring is CSS-only. 11,13,15 always belong to the user's anatomical left.
      return {sign,x:(p[j+4].x-x)*aspect/size,up:(y-p[j+4].y)/size,
        depth:(s.z-h.z)/len,elbow:(s.z-e.z)/len,bend:dist(s,h)/len,
        wide:(p[j+2].x-x)*aspect/size*sign,elbowUp:(y-p[j+2].y)/size,
        turn:(w[12-i].z-s.z)/len,
        confidence,reach,speed:0}
    })
    const knees=[25,26].every(k=>valid(p[k]))?(p[26].y-p[25].y)/size:null
    // Depth comes from pose world coordinates, not the mirrored preview.
    const face=(p[0].x-x)*aspect/size
    const hipDepth=visibleHip&&[23,24].every(k=>Number.isFinite(w[k]?.x+w[k]?.y+w[k]?.z))
    const hips=hipDepth
      ?(w[24].z-w[23].z)/Math.max(.16,dist(w[23],w[24])):0
    const head=p[0].y,axes=faceAxes(p,aspect)
    if(!this.base){
      // A raised hand may indicate stance but is never an entry requirement.
      const delta=arms.every(Boolean)?arms[0].up-arms[1].up:0
      const vote=Math.abs(delta)>.16&&Math.max(arms[0].up,arms[1].up)>-.06?Math.sign(delta):0
      const a=this.stable[0]
      if(a&&(Math.abs(a.x-x)>.14||Math.abs(y-a.y)>.14||Math.abs(head-a.head)>.12))this.stable=[]
      this.stable.push({x,width,cropped,size,vote,t,knees,face,head,shoulder,hips,y,axes})
      if(this.stable.length<3||t-this.stable[0].t<160)return {hint:'상반신 확인 중'}
      const lead=this.lastLead||(this.stable.reduce((sum,f)=>sum+f.vote,0)<0?-1:1)
      const mean=k=>this.stable.reduce((v,s)=>v+s[k],0)/this.stable.length
      this.base={cropped,width:mean('width'),axes:baseline(this.stable),x:mean('x'),size:mean('size'),lead,face:mean('face'),head:mean('head'),
        shoulder:mean('shoulder'),hips:mean('hips'),y:mean('y'),knees:this.stable.every(a=>a.knees!=null)?mean('knees'):null};this.lastLead=lead
    }
    const b=this.base,input=idle()
    input.lead=b.lead
    input.arms=arms
    const previous=this.history.at(-1)
    if(previous&&t-previous.t>=12&&t-previous.t<125){
      for(const [j,a] of arms.entries()){
        const old=previous.arms[j]
        if(!a||!old||Math.min(old.confidence,a.confidence)<.8)continue
        const ds=Math.hypot(a.depth-old.depth,(a.x-old.x)*.8,(a.up-old.up)*.8)
        a.speed=clamp((ds-.018)*1000/(t-previous.t),0,12)
      }
    }
    const axis=(v,d)=>Math.sign(v)*clamp((Math.abs(v)-d)*6,0,1)
    input.side=axis((x-b.x)*aspect/b.size,.105)
    input.forward=axis(size/b.size-1,.055)*1.4
    // Optional knee pulses when both knees were reliably visible at calibration.
    if(knees!=null&&b.knees!=null){
      const lift=knees-b.knees
      if(Math.abs(lift)<.085)this.raisedLeg=0
      if(Math.abs(lift)>.19&&!this.raisedLeg){
        this.raisedLeg=Math.sign(lift);this.pulse=t+265
        this.stepDirection=this.raisedLeg*b.lead
      }
      if(t<this.pulse&&Math.abs(input.forward)<.15)input.forward=this.stepDirection*.73
    }
    const lean=clamp((face-b.face)*3.1,-1,1)
    const offset=(key,scale)=>Number.isFinite(axes[key]+b.axes[key])?clamp((axes[key]-b.axes[key])*scale,-1,1):0
    input.tilt=offset('tilt',2.5)
    input.nod=offset('nod',2.1)
    input.gaze=clamp(lean*.84+(b.axes.ears===axes.ears?offset('yaw',2.65)*.7:0),-1,1)
    const twist=depth?shoulder-b.shoulder:0,hipYaw=hipDepth?hips-b.hips:0
    input.turn=clamp((twist*.65+hipYaw*.35)*1.7,-1,1)
    input.sway=clamp(lean*1.35+input.tilt*.37+input.side*.29,-1,1)
    const recede=axes.width&&b.axes.width?1-axes.width/b.axes.width:0
    input.pull=clamp((-input.forward*.54+clamp((recede-.05)*4)*.63)*(1-Math.abs(input.gaze)*.65))
    const drop=(head-b.head)*.66+(y-b.y)*.34
    input.duck=clamp((drop/b.size-.096)*5.3)
    if(input.duck>.26&&input.forward<0)input.forward*=1-input.duck
    // An ordinary punching shoulder turn must not spin the camera.
    const upperOnly=b.cropped||!hipDepth
    const steer=upperOnly?Math.abs(twist)>.28&&arms.every(a=>a&&a.bend<.84&&a.depth<.68):
      Math.abs(twist)>.24&&twist*hipYaw>.044&&Math.abs(hipYaw)>.115
    if(upperOnly)input.turn=clamp(twist*1.48,-1,1)
    if(!steer||t<this.cool)this.turnSince=0
    else if(!this.turnSince||Math.sign(twist)!==this.turnSign){
      this.turnSign=Math.sign(twist);this.turnSince=t
    }
    // Shoulder and hips agreeing can steer sooner. A single shoulder
    // drive or an arm extending out of guard cannot trigger fast steering.
    const settled=arms.every(a=>a&&a.confidence>.8&&a.speed<1.6&&a.bend<.8)
    const deliberate=settled&&Math.abs(twist)>.35&&(upperOnly?Math.abs(input.gaze)>.22:Math.abs(hipYaw)>.16)
    const dwell=deliberate?(upperOnly?146:105):(upperOnly?235:185)
    input.orbit=this.turnSince&&t-this.turnSince>=dwell?input.turn:0
    if(input.orbit){
      // Angle a step into a circle, keeping the boxer facing the opponent.
      input.side=clamp(input.side+.45*input.orbit,-1,1)
    }
    input.guard=arms.every(a=>a&&a.up>-.005&&a.up<.74&&Math.abs(a.x)<clamp(.61*span/size,.44,.57)&&a.bend<.88&&a.depth<.66&&a.wide<.84&&a.elbowUp<-.04)
    input.label=input.duck>.4&&Math.abs(input.sway)>.38?'위빙':input.duck>.47?'더킹':input.pull>.46?'풀백':Math.abs(input.sway)>.53?'슬립':input.guard?'가드':Math.abs(input.side)+Math.abs(input.forward)>.18?'이동':'중립'
    if(arms.some(a=>!a)){
      this.beats=[];this.runUntil=0;this.history=[];input.orbit=0;this.turnSince=0;input.label='미확정'
      return {input}
    }
    // Alternating compact arm pumps. Neither an extension nor a high guard
    // qualifies. The player stays in place, even in a tight camera crop.
    const pumping=!input.guard&&input.duck<.31&&!input.orbit&&arms.every(a=>
      a.bend<.82&&a.up<.19&&a.elbowUp<-.08&&a.depth<.57&&a.confidence>.69)
    if(pumping){
      const d=arms[0].up-arms[1].up,sign=Math.sign(d)
      const previous=this.beats.at(-1)
      if(Math.abs(d)>.27&&sign!==previous?.sign){
        if(!previous||t-previous.t>480)this.beats=[]
        if(!this.beats.length||t-previous.t>=95)this.beats.push({sign,t})
        if(this.beats.length>=3){this.runUntil=t+380;this.beats.shift()}
      }
      if(t<this.runUntil){
        input.run=true;input.forward=1;input.label='달리기';this.history=[]
        return {input}
      }
    }else{this.beats=[];this.runUntil=0}
    this.history=this.history.filter(f=>t-f.t<=310)
    for(const [i,a] of arms.entries()){
      if(this.locks[i]){
        if(a.bend<.79&&a.depth<.58&&a.x*a.sign>-.05&&a.wide<.69)this.locks[i]=false
        continue
      }
      if(t<this.cool||!this.history.length||a.confidence<.69)continue
      const profile=this.profile[i]
      // Search shortest credible window first. Fast path requires strong visibility
      // at both ends, an elbow drive and a meaningful displacement.
      for(let n=this.history.length-1;n>=0;n--){
        const f=this.history[n],h=f.arms[i],dt=(t-f.t)/1000
        if(dt<.015||h.confidence<.67||h.bend>.885)continue
        const instant=dt<.028
        if(instant&&(!n||Math.min(a.confidence,h.confidence)<.94||h.bend>.73))continue
        const dz=a.depth-h.depth,across=(h.x-a.x)*a.sign,drive=a.elbow-h.elbow
        const lift=a.up-h.up,elbowLift=a.elbowUp-h.elbowUp
        const fast=dt<.065
        if(fast&&(Math.min(h.confidence,a.confidence)<.86||h.bend>.8))continue
        const threshold=instant?1.43:fast?1.23:1
        if(instant&&drive<.112)continue
        const over=h.up>.34&&lift<-.275&&elbowLift>.04&&a.up>-.3&&a.elbowUp>-.21&&
          a.depth>.48&&dz>.145*threshold&&drive>.074&&a.bend>.71&&a.wide>.32&&
          (a.turn-h.turn>.055||drive>.16)&&Math.abs(across)<.64
        const straight=!over&&dz>threshold*(profile.straight??.205)&&dz/dt>1.04&&a.depth>.55&&
          a.bend>.871&&a.bend-h.bend>.1&&drive>.055*threshold&&Math.abs(across)<.7
        const hook=!over&&across>threshold*(profile.hook??.405)&&across/dt>1.85&&a.bend<.87&&
          a.elbowUp>-.25&&a.wide>.24&&a.depth>.22&&(a.turn-h.turn>.048||drive>.075*threshold)&&h.x*a.sign>.26
        const upper=lift>threshold*(profile.uppercut??.43)&&lift/dt>1.7&&elbowLift>.17&&h.up<-.23&&
          a.up>-.22&&a.up<.73&&a.bend<.86&&a.depth>.37&&dz>.085&&drive>.063&&Math.abs(across)<.36
        if(input.guard){
          const other=arms[1-i],prior=f.arms[1-i]
          // Keep a two-hand guard unless there is a clear one-arm rising drive.
          if(!upper||drive<.14||dz<.16||a.depth<.5||Math.abs(other.up-prior.up)>.095||
            Math.abs(other.depth-prior.depth)>.08||Math.min(h.confidence,a.confidence)<.84)continue
        }
        if(Number(straight)+Number(hook)+Number(upper)+Number(over)===1&&a.up>-.97&&a.up<.86){
          const check=hook&&input.forward<-.28&&a.sign===b.lead
          const kind=over?'overhand':check?'check':upper?'uppercut':hook?'hook':a.sign===b.lead?'jab':'cross'
          input.guard=false
          input.attack={kind,hand:a.sign,level:a.up<-.81?'low':a.up<-.29?'body':'head',duration:t-f.t}
          input.label=over?'오버핸드':check?'체크훅':upper?(i?'오른 어퍼컷':'왼 어퍼컷'):hook?(i?'오른훅':'왼훅'):kind==='jab'?'잽':'스트레이트'
          // Session-only bounded adaptation. Ambiguous samples never teach the detector.
          if(!over&&Math.min(h.confidence,a.confidence)>.86){
            const key=straight?'straight':hook?'hook':kind
            const base=straight?.205:hook?.405:.43
            const sample=straight?dz:hook?across:lift
            profile[key]=.83*(profile[key]??base)+.17*clamp(sample*.65,base*.82,base*1.11)
          }
          this.locks[i]=true;this.cool=t+155;this.history=[]
          this.turnSince=0;input.orbit=0;break
        }
        if(!input.guard&&(dz>.18||across>.35||lift>.4))input.label='미확정'
      }
    }
    this.history.push({t,arms})
    return {input}
  }
}
