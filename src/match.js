import {actor,rig,refMotion,v,rot,clamp} from './rig.js'
import {stats,cards,decision} from './score.js'
import {Rival} from './ai.js'
import {idle} from './pose.js'
export const settings={rounds:3,seconds:180,rest:60,intro:3.35}
export function contain(p,limit=4.13){
  for(let i=0;i<8;i++){
    const n=v(Math.sin(i*Math.PI/4),0,Math.cos(i*Math.PI/4))
    p.addScaledVector(n,-Math.max(0,n.dot(p)-limit))
  }
  return p
}
// First time of contact of two moving spheres during one simulation substep.
export function sweep(a,b,c,d,r){
  const offset=a.clone().sub(c),delta=b.clone().sub(d).sub(offset)
  const k=offset.lengthSq()-r*r
  if(k<=0)return 0
  const m=delta.lengthSq(),n=offset.dot(delta),disc=n*n-m*k
  if(m<1e-10||disc<0)return Infinity
  const t=(-n-Math.sqrt(disc))/m
  return t<0||t>1?Infinity:t
}
export function contact(f,before,now,other,oldDef,def){
  const s=f.swing
  if(!s||s.spent||s.age<s.duration*.25||s.age>s.duration*.715)return
  const to=other.pos.clone().sub(f.pos)
  if(to.length()>1.52||to.normalize().dot(v(0,0,1).applyQuaternion(rot(0,f.yaw)))<.78)return
  const j=s.hand===1?0:1,a=before.gloves[j],b=now.gloves[j]
  let nearest=Infinity,hit
  function check(prev,cur,r,type){
    const t=sweep(a,b,prev,cur,r+.098)
    if(t<nearest){nearest=t;hit=type}
  }
  if(other.guard>.46)for(let k=0;k<2;k++){
    check(oldDef.gloves[k],def.gloves[k],.111,'block')
    check(oldDef.elbows[k].clone().lerp(oldDef.gloves[k],.55),def.elbows[k].clone().lerp(def.gloves[k],.55),.072,'block')
  }
  check(oldDef.head,def.head,.124,'head')
  check(oldDef.body,def.body,.184,'body')
  if(s.level==='low')check(oldDef.hip,def.hip,.144,'low')
  return hit
}
export class Match{
  constructor(emit=()=>{},config={},random=Math.random){
    this.config={...settings,...config};this.emit=emit;this.brain=new Rival(random)
    this.f=[actor(0),actor(1),actor(2)]
    this.f[2].pos.x=-.57
    this.time=0;this.round=1;this.input=idle();this.paused=false
    this.history=[];this.stats=stats();this.remaining=this.config.seconds;this.fouls=[0,0]
    this.change('intro')
    this.poses=this.f.map(f=>rig(f,0))
  }
  change(phase){
    this.phase=phase;this.elapsed=0;this.pending=null
    for(const f of this.f)f.swing=null
    this.brain.reset()
    this.emit(phase)
  }
  pause(){this.paused=true;this.input=idle();this.pending=null;this.brain.reset();for(const f of this.f)f.swing=null}
  resume(){this.paused=false}
  accept(input){
    if(this.paused||this.phase==='end')return
    this.input=input
    if(this.phase==='fight'&&this.remaining>0&&input.attack&&!this.f[0].swing)this.pending=input.attack
  }
  finish(winner,method){
    if(this.phase==='end')return
    this.result={winner,method};this.change('end');this.emit('result',this.result)
  }
  endRound(){
    this.history.push(cards(this.stats));this.emit('bell')
    if(this.round>=this.config.rounds){
      const winner=decision(this.history);this.finish(winner,winner<0?'draw':'decision')
    }else this.change('rest')
  }
  foul(i,kind='low'){
    if(this.phase!=='fight'||this.paused||this.remaining<=0)return
    if(kind==='disqualify')return this.finish(1-i,'DQ')
    this.stats[i].deduct+=kind==='intentionalInjury'?2:(this.fouls[i]++>0?1:0)
    this.change('warning')
  }
  resolve(i,hit){
    const f=this.f[i],def=this.f[1-i],s=f.swing
    if(this.paused||this.phase!=='fight'||this.remaining<=0||!s||s.spent)return
    s.spent=true
    if(hit!=='miss'){s.stopAt=s.extension;s.stopTime=s.age/s.duration}
    if(hit==='low')return this.foul(i)
    if(hit==='block'||hit==='miss'){
      if(hit==='block'||Math.abs(def.sway)>.3)this.stats[1-i].defense++
      this.emit(hit);return
    }
    const quality=(s.kind==='jab'?1:s.kind==='cross'?1.65:1.48)*(hit==='body'?.91:1)
    const r=this.stats[i];r.clean+=quality
    if(f.forward>.05)r.pressure++
    if(f.pos.length()<def.pos.length()||def.swing)r.control++
    def.hurt=1;def.stress+=quality;def.wear+=quality
    this.emit('hit',quality)
    if(def.stress>=6.4){
      r.kd++;this.down=1-i
      this.rise=def.wear>=30?11:def.wear>17?8.7:5.8
      this.change('count')
    }else if(def.wear>=36||def.stress>=5&&def.wear>=23)this.finish(i,'TKO')
  }
  control(f,other,x,dt){
    const face=other.pos.clone().sub(f.pos)
    const d=Math.atan2(face.x,face.z)-f.yaw
    f.yaw+=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-4.6*dt,4.6*dt)
    f.hurt=Math.max(0,f.hurt-dt*2.9)
    f.stress=Math.max(0,f.stress-dt*.55)
    f.cool=Math.max(0,f.cool-dt)
    f.sway+=((x.sway??(x.side||0)*.55)-f.sway)*dt*10
    f.guard+=(Number(!!x.guard&&!f.swing)-f.guard)*dt*17
    f.forward=clamp(x.forward||0,-1,1)
    const motion=v(x.side||0,0,f.forward).clampLength(0,1)
    f.walk=motion.length()
    f.pos.addScaledVector(motion.applyQuaternion(rot(0,f.yaw)),dt*(.89-.46*f.hurt))
    if(!f.swing&&x.attack&&!f.cool&&f.hurt<.69){
      const duration=({jab:.31,cross:.39,hook:.41})[x.attack.kind]+(f.index?.09:0)
      f.swing={...x.attack,duration,age:0,spent:false}
      this.emit('swing')
      f.cool=duration+.075
    }
    if(f.swing)f.swing.age+=dt
  }
  fight(dt){
    const [a,b]=this.f
    const ai=this.brain.decide(dt,{distance:a.pos.distanceTo(b.pos),attacking:!!a.swing,guard:a.guard>.6,hurt:b.hurt>.4})
    this.control(a,b,{...this.input,attack:this.pending},dt);this.pending=null
    this.control(b,a,ai,dt)
    const diff=b.pos.clone().sub(a.pos),gap=Math.max(0,.83-diff.length())*.5
    diff.normalize();a.pos.addScaledVector(diff,-gap);b.pos.addScaledVector(diff,gap)
    contain(a.pos);contain(b.pos)
    const before=this.poses
    this.animate(dt)
    for(const i of [0,1]){
      if(this.phase!=='fight')break
      const f=this.f[i],s=f.swing
      if(!s)continue
      const hit=contact(f,before[i],this.poses[i],this.f[1-i],before[1-i],this.poses[1-i])
      if(hit)this.resolve(i,hit)
      else if(s.age>s.duration*.715&&!s.spent)this.resolve(i,'miss')
      if(s.age>s.duration)f.swing=null
    }
    this.remaining=Math.max(0,this.remaining-dt)
    if(this.remaining<1e-8&&!['count','end'].includes(this.phase))this.endRound()
  }
  animate(dt){
    const [a,b,ref]=this.f
    a.lead=this.input.lead||a.lead
    if(this.phase==='fight'||this.phase==='intro'){
      for(const j of [0,1]){
        const target=this.input.arms[j],last=a.arms[j]
        if(!target||!last)a.arms[j]=target?{...target}:null
        else for(const k of ['x','up','depth'])last[k]+=(target[k]-last[k])*(1-Math.exp(-44*dt))
      }
    }else for(const f of [a,b]){f.arms=[];f.guard*=1-dt*7;f.walk=0;f.hurt*=1-dt*6}
    const directive=refMotion(this.phase,this.elapsed,this.result)
    const axis=b.pos.clone().sub(a.pos).normalize()
    const across=v(axis.z,0,-axis.x)
    const mid=b.pos.clone().lerp(a.pos,.5)
    const aim=contain(mid.clone().addScaledVector(across,.58+directive.step*1.34),4.05)
    ref.pos.lerp(aim,1-Math.exp(-dt*4.6))
    const dir=(this.phase==='count'?this.f[this.down].pos:mid).clone().sub(ref.pos)
    ref.yaw=Math.atan2(dir.x,dir.z)
    const prev=this.poses
    this.poses=this.f.map((f,i)=>rig(f,this.time,dt,i===2?directive:{victory:this.result?.winner===i?clamp(this.elapsed-1):0}))
    if(this.phase==='fight'){
      for(let i=0;i<2;i++)for(let foot=0;foot<2;foot++){
        if(prev[i].boots[foot].y>.082&&this.poses[i].boots[foot].y<=.082)this.emit('step')
      }
    }
  }
  step(dt){
    this.elapsed+=dt;this.time+=dt
    if(this.phase==='fight'){
      if(this.remaining<=0)return this.endRound()
      return this.fight(Math.min(dt,this.remaining))
    }
    const t=this.elapsed
    if(this.phase==='intro'&&t>=this.config.intro){this.change('fight');this.emit('bell')}
    else if(this.phase==='warning'&&t>=2.4)this.change('fight')
    else if(this.phase==='count'){
      this.remaining=Math.max(0,this.remaining-dt)
      const f=this.f[this.down],standing=this.f[1-this.down]
      if(Math.floor(t)>Math.floor(t-dt))this.emit('number',Math.floor(t))
      f.fall=clamp(t*2.4)*clamp(this.rise-t)
      const away=standing.pos.clone().sub(f.pos).normalize()
      if(t<3)contain(standing.pos.addScaledVector(away,.88*dt))
      if(t>=10)this.finish(1-this.down,'KO')
      else if(t>=Math.max(8,this.rise)){
        f.fall=0;f.hurt=0;f.stress=0
        if(this.remaining<1e-8)this.endRound()
        else this.change('fight')
      }
    }else if(this.phase==='rest'){
      for(const f of this.f.slice(0,2)){
        f.stress=0;f.wear=Math.max(0,f.wear-dt*.069)
        f.pos.lerp(v(0,0,(f.index?-1:1)*(this.config.rest-t>4?2.8:.66)),1-Math.exp(-dt*1.45))
        f.yaw=f.index?0:Math.PI
      }
      if(t>=this.config.rest){this.round++;this.remaining=this.config.seconds;this.stats=stats();this.change('intro')}
    }
    this.animate(dt)
  }
  tick(seconds){
    if(this.paused)return
    for(let left=seconds;left>1e-9;left-=1/90)this.step(Math.min(left,1/90))
  }
}
