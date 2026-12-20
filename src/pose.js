const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const valid=p=>p&&Number.isFinite(p.x+p.y+p.z)&&(p.visibility??1)>.56&&p.x>.008&&p.x<.992&&p.y>.005&&p.y<.995
const avg=(a,b)=>(a+b)/2
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
export const idle=()=>({guard:false,side:0,forward:0,arms:[],attack:null,label:'중립'})
export class Tracker{
  constructor(){this.reset()}
  reset(){this.raisedLeg=0;this.pulse=0;this.base=null;this.stable=[];this.last=0;this.flush()}
  flush(){this.history=[];this.locks=[false,false];this.cool=0}
  reject(hint){this.reset();return {hint}}
  read(poses,t,aspect=4/3){
    if(poses.length!==1)return this.reject(poses.length?'한 명만 화면 안에':'화면 중앙에 서세요')
    const {p,w}=poses[0]
    if(![0,11,12,23,24].every(i=>valid(p[i]))||!w)return this.reject('한 걸음 뒤로')
    const x=avg(p[11].x,p[12].x),y=avg(p[11].y,p[12].y)
    const size=avg(p[23].y,p[24].y)-y,span=Math.abs(p[11].x-p[12].x)*aspect
    if(size>.57||p[0].y<.07||span>.6)return this.reject('한 걸음 뒤로')
    if(size<.16||span<.11)return this.reject('조금 더 가까이')
    if(t-this.last>340)this.reset()
    this.last=t
    const arms=[0,1].map(i=>{
      const j=i+11,s=w[j],e=w[j+2],h=w[j+4],sign=i===0?1:-1
      if(![j+2,j+4].every(k=>valid(p[k]))||!s||!e||!h)return null
      const len=dist(s,e)+dist(e,h)
      if(len<.32||len>1.2)return null
      // Mirroring is CSS-only. 11,13,15 always belong to the user's anatomical left.
      return {sign,x:(p[j+4].x-x)*aspect/size,up:(y-p[j+4].y)/size,
        depth:(s.z-h.z)/len,elbow:(s.z-e.z)/len,bend:dist(s,h)/len,
        wide:(p[j+2].x-x)*aspect/size*sign,elbowUp:(y-p[j+2].y)/size,
        turn:(w[12-i].z-s.z)/len,
        confidence:Math.min(...[j,j+2,j+4].map(k=>p[k].visibility??1))}
    })
    const knees=[25,26].every(k=>valid(p[k]))?(p[26].y-p[25].y)/size:null
    if(!this.base){
      if(!arms.every(Boolean))return this.reject('양손이 보이게')
      const delta=arms[0].up-arms[1].up,lead=this.lastLead||(delta>0?1:-1)
      if(!this.lastLead&&(Math.abs(delta)<.17||Math.max(...arms.map(a=>a.up))<-.05||Math.max(...arms.map(a=>a.up))>.72))
        return this.reject('앞손만 턱 높이로')
      if(this.lastLead&&arms.some(a=>a.bend>.9&&a.depth>.57))return this.reject('양손을 몸 가까이')
      const a=this.stable[0]
      if(a&&(Math.abs(a.x-x)>.04||Math.abs(size-a.size)>.045||lead!==a.lead))this.stable=[]
      this.stable.push({x,size,lead,t,knees})
      if(this.stable.length<7||t-this.stable[0].t<850)return {hint:'잠시 그대로'}
      const mean=k=>this.stable.reduce((v,s)=>v+s[k],0)/this.stable.length
      this.base={x:mean('x'),size:mean('size'),lead,knees:this.stable.every(a=>a.knees!=null)?mean('knees'):null};this.lastLead=lead
    }
    const b=this.base,input=idle()
    input.lead=b.lead
    input.arms=arms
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
    input.guard=arms.every(a=>a&&a.up>-.005&&a.up<.74&&Math.abs(a.x)<clamp(.61*span/size,.44,.57)&&a.bend<.88&&a.depth<.66&&a.wide<.84&&a.elbowUp<-.04)
    input.label=input.guard?'가드':Math.abs(input.side)+Math.abs(input.forward)>.18?'이동':'중립'
    if(arms.some(a=>!a)){
      this.history=[];input.label='미확정'
      if(!arms.some(Boolean)){
        return this.reject('양손이 보이게')
      }
      return {input}
    }
    this.history=this.history.filter(f=>t-f.t<=310)
    for(const [i,a] of arms.entries()){
      if(this.locks[i]){
        if(t>this.cool&&a.bend<.79&&a.depth<.58&&a.x*a.sign>-.05&&a.wide<.69)this.locks[i]=false
        continue
      }
      if(input.guard||t<this.cool||this.history.length<2||a.confidence<.69)continue
      for(const f of this.history){
        const h=f.arms[i],dt=(t-f.t)/1000
        if(dt<.065||h.confidence<.64||h.bend>.88)continue
        const dz=a.depth-h.depth,across=(h.x-a.x)*a.sign,drive=a.elbow-h.elbow
        const straight=dz>.205&&dz/dt>1.04&&a.depth>.55&&a.bend>.871&&a.bend-h.bend>.1&&drive>.055&&Math.abs(across)<.7
        const hook=across>.405&&across/dt>1.85&&a.bend<.87&&a.elbowUp>-.25&&a.wide>.24&&
          a.depth>.22&&(a.turn-h.turn>.048||drive>.075)&&h.x*a.sign>.26
        if((straight||hook)&&a.up>-.97&&a.up<.86){
          const kind=hook?'hook':a.sign===b.lead?'jab':'cross'
          input.attack={kind,hand:a.sign,level:a.up<-.81?'low':a.up<-.29?'body':'head',duration:t-f.t}
          input.label=hook?(i?'오른훅':'왼훅'):kind==='jab'?'잽':'스트레이트'
          this.locks[i]=true;this.cool=t+210;this.history=[];break
        }
        if(dz>.18||across>.35)input.label='미확정'
      }
    }
    this.history.push({t,arms})
    return {input}
  }
}
