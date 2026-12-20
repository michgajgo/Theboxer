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
    this.look={yaw:0,pitch:0};this.refSide=1;this.tied=0
    this.time=0;this.round=1;this.input=idle();this.paused=false
    this.history=[];this.stats=stats();this.remaining=this.config.seconds;this.fouls=[0,0]
    this.change('intro')
    this.poses=this.f.map(f=>rig(f,0))
  }
  change(phase){
    this.phase=phase;this.elapsed=0;this.tied=0;this.pending=null
    for(const f of this.f)f.swing=null
    this.brain.reset()
    this.emit(phase)
  }
  pause(){this.paused=true;this.input=idle();this.pending=null;this.brain.reset();for(const f of this.f)f.swing=null}
  resume(){this.paused=false}
  accept(input){
    if(this.paused||this.phase==='end')return
    this.input=input
    if(this.phase==='fight'&&this.remaining>0&&input.attack&&!this.pending&&this.f[0].cool<=.16){
      this.pending={...input.attack,expires:this.time+.17}
    }
  }
  orbit(dx,dy,reset=false){
    if(this.paused||this.phase==='end')return
    const view=this.look
    view.yaw=reset?0:(view.yaw+dx)%(2*Math.PI)
    view.pitch=reset?0:clamp(view.pitch+dy,-.22,.72)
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
  // Referee-only incident, never inferred from camera gestures.
  stopForInjury(injured,cause){
    if(this.paused||this.phase!=='fight'||this.remaining<=0)return
    if(cause==='intentional')return this.finish(injured,'DQ')
    if(cause==='fair')return this.finish(1-injured,'TKO')
    if(!['accidental','delayedIntentional'].includes(cause))return
    if(this.history.length<4)return this.finish(-1,'noDecision')
    if(this.remaining<this.config.seconds)this.history.push(cards(this.stats))
    const ahead=decision(this.history)
    if(ahead<0||cause==='delayedIntentional'&&ahead!==injured)this.finish(-1,'technicalDraw')
    else this.finish(ahead,'technicalDecision')
  }
  startCount(downs){
    this.downs=downs
    this.down=downs[0].index
    this.rise=Math.max(...downs.map(d=>d.rise))
    this.inCorner=false
    if(downs.length===1){
      // The octagon has no red/blue ropes. Pick a distant open neutral sector
      // without crossing the fallen athlete on the way there.
      const fallen=this.f[this.down].pos,other=this.f[1-this.down].pos
      const away=other.clone().sub(fallen).normalize()
      let best=-Infinity
      for(let i=0;i<8;i++){
        const angle=(i+.5)*Math.PI/4
        const p=v(Math.sin(angle)*4.08,0,Math.cos(angle)*4.08)
        const path=p.clone().sub(other)
        const score=p.distanceTo(fallen)+Math.min(0,path.normalize().dot(away)) * 9
        if(score>best){this.neutral=p;best=score}
      }
    }
    this.change('count')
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
    const quality=(s.kind==='jab'?1:s.kind==='cross'?1.65:s.kind==='uppercut'?1.58:1.48)*(hit==='body'?.91:1)
    const r=this.stats[i];r.clean+=quality
    if(f.forward>.05)r.pressure++
    if(f.pos.length()<def.pos.length()||def.swing)r.control++
    def.hurt=1;def.stress+=quality;def.wear+=quality
    this.emit('hit',quality)
    if(def.stress>=6.4){
      r.kd++
      return {index:1-i,rise:def.wear>=30?11:def.wear>17?8.7:5.8}
    }else if(def.wear>=36||def.stress>=5&&def.wear>=23)return {index:1-i,stopped:true}
  }
  control(f,other,x,dt){
    const face=other.pos.clone().sub(f.pos)
    const d=Math.atan2(face.x,face.z)-f.yaw
    f.yaw+=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-4.6*dt,4.6*dt)
    f.hurt=Math.max(0,f.hurt-dt*2.9)
    f.stress=Math.max(0,f.stress-dt*.55)
    f.cool=Math.max(0,f.cool-dt)
    f.sway+=((x.sway??(x.side||0)*.55)-f.sway)*dt*10
    for(const key of ['duck','turn','gaze','feint'])f[key]+=((x[key]||0)-f[key])*(1-Math.exp(-dt*15))
    f.guard+=(Number(!!x.guard&&!f.swing)-f.guard)*dt*17
    const view=x.touch?this.look.yaw:0
    const forward=clamp(x.forward||0,-1,1),side=x.side||0
    f.forward=forward*Math.cos(view)-side*Math.sin(view)
    const motion=v(side,0,forward).clampLength(0,1)
    f.walk=motion.length()
    motion.applyQuaternion(rot(0,f.yaw+view)).multiplyScalar(.99-.52*f.hurt)
    f.velocity.lerp(motion,1-Math.exp(-dt*19))
    f.pos.addScaledVector(f.velocity,dt)
    if(!f.swing&&x.attack&&!f.cool&&f.hurt<.69){
      const duration=({jab:.284,cross:.36,hook:.374,uppercut:.395})[x.attack.kind]+(f.index?.055:0)
      f.swing={...x.attack,duration,age:0,spent:false}
      if(!f.index)this.pending=null
      this.emit('swing')
      f.cool=duration+.048
    }
    if(f.swing)f.swing.age+=dt
  }
  fight(dt){
    const [a,b]=this.f
    const escape=-b.pos.dot(v(1,0,0).applyQuaternion(rot(0,b.yaw)))
    const ai=this.brain.decide(dt,{distance:a.pos.distanceTo(b.pos),attacking:!!a.swing,guard:a.guard>.6,
      hurt:b.hurt>.4,edge:b.pos.length(),escape,recovering:!!b.cool})
    if(!a.swing&&this.input.orbit)this.orbit(dt*this.input.orbit*1.65,0)
    if(this.pending&&this.pending.expires<this.time)this.pending=null
    this.control(a,b,{...this.input,attack:this.pending},dt)
    this.control(b,a,ai,dt)
    const diff=b.pos.clone().sub(a.pos),gap=Math.max(0,.83-diff.length())*.5
    diff.normalize();a.pos.addScaledVector(diff,-gap);b.pos.addScaledVector(diff,gap)
    contain(a.pos);contain(b.pos)
    const before=this.poses
    this.animate(dt)
    const stops=[]
    for(const i of [0,1]){
      if(this.phase!=='fight')break
      const f=this.f[i],s=f.swing
      if(!s)continue
      const hit=contact(f,before[i],this.poses[i],this.f[1-i],before[1-i],this.poses[1-i])
      if(hit){
        const action=this.resolve(i,hit)
        if(action)stops.push(action)
      }
      else if(s.age>s.duration*.715&&!s.spent)this.resolve(i,'miss')
      if(s.age>s.duration)f.swing=null
    }
    // Resolve both gloves in this simulation interval before calling a count.
    if(stops.length&&this.phase==='fight'){
      const tko=stops.filter(s=>s.stopped)
      if(tko.length===2)this.finish(-1,'technicalDraw')
      else if(tko.length)this.finish(1-tko[0].index,'TKO')
      else this.startCount(stops)
    }
    // Prolonged shoulder contact: break cleanly, no wrestling or points during separation.
    this.tied=gap>0&&a.forward+b.forward>.18&&!a.swing&&!b.swing?this.tied+dt:0
    if(this.phase==='fight'&&this.tied>.86)this.change('break')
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
    }else for(const f of [a,b]){f.arms=[];f.guard*=1-dt*7;f.walk=0;f.velocity.set(0,0,0);f.hurt*=1-dt*6
      for(const k of ['sway','turn','duck','gaze','feint'])f[k]*=1-dt*7}
    const directive=refMotion(this.phase,this.elapsed,this.result)
    const axis=b.pos.clone().sub(a.pos).normalize()
    const across=v(axis.z,0,-axis.x)
    const mid=b.pos.clone().lerp(a.pos,.5)
    if(this.phase==='fight'){
      // Follow the outside of the line of engagement. Near a wall, turn the
      // corner past an endpoint before moving onto the other side.
      const radius=a.pos.distanceTo(b.pos)*.5
      const sideRoom=sign=>contain(mid.clone().addScaledVector(across,sign*2.35),4.04).sub(mid).dot(across)*sign
      const sign=this.refSide
      if(sideRoom(sign)<1.51&&sideRoom(-sign)>1.77&&!this.around){
        const clear=k=>mid.clone().addScaledVector(axis,k*(radius+1.23)).length()
        this.around=clear(1)<clear(-1)?1:-1
      }
      let aim=mid.clone().addScaledVector(across,sign*2.15)
      if(this.around){
        aim=mid.clone().addScaledVector(axis,this.around*(radius+1.45))
        if(ref.pos.clone().sub(mid).dot(axis)*this.around>radius+.84){
          this.around=0;this.refSide*=-1
        }
      }
      ref.pos.lerp(contain(aim,4.06),1-Math.exp(-dt*2.5))
      const along=clamp(ref.pos.clone().sub(mid).dot(axis),-radius,radius)
      const near=mid.clone().addScaledVector(axis,along),offset=ref.pos.clone().sub(near)
      if(offset.length()<1.16){
        if(offset.length()<.05)offset.copy(across).multiplyScalar(sign)
        ref.pos.copy(near).addScaledVector(offset.normalize(),1.16)
        contain(ref.pos,4.17)
        if(ref.pos.distanceTo(near)<.89){
          this.refSide=-sign;this.around=0
          ref.pos.copy(contain(mid.clone().addScaledVector(across,-sign*1.64)))
        }
      }
    }else{
      this.around=0;this.refSide=1
      const aim=contain(mid.clone().addScaledVector(across,.58+directive.step*1.34),4.05)
      ref.pos.lerp(aim,1-Math.exp(-dt*4.6))
    }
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
    else if(this.phase==='break'){
      const [a,b]=this.f,apart=a.pos.clone().sub(b.pos)
      this.remaining=Math.max(0,this.remaining-dt)
      if(apart.length()<1.32){
        apart.normalize()
        contain(a.pos.addScaledVector(apart,.67*dt));contain(b.pos.addScaledVector(apart,-.67*dt))
      }
      if(this.remaining<1e-8)this.endRound()
      else if(t>=1.4)this.change('fight')
    }
    else if(this.phase==='count'){
      this.remaining=Math.max(0,this.remaining-dt)
      const downs=this.downs??[{index:this.down,rise:this.rise}]
      if(downs.length===1&&this.neutral){
        const standing=this.f[1-this.down],path=this.neutral.clone().sub(standing.pos)
        const dist=path.length()
        if(this.inCorner&&dist>.25)this.elapsed-=dt
        if(dist<.12)this.inCorner=true
        standing.pos.add(path.clampLength(0,dt*1.42))
        const face=this.f[this.down].pos.clone().sub(standing.pos)
        standing.yaw=Math.atan2(face.x,face.z)
      }
      const count=this.elapsed
      if(count===t&&Math.floor(t)>Math.floor(t-dt))this.emit('number',Math.floor(t))
      for(const {index,rise} of downs)this.f[index].fall=clamp(count*2.4)*clamp(rise-count)
      if(count>=10){
        const stillDown=downs.filter(d=>d.rise>=10)
        if(stillDown.length===2)this.finish(-1,'technicalDraw')
        else if(stillDown.length)this.finish(1-stillDown[0].index,'KO')
      }else if(count>=Math.max(8,this.rise)){
        for(const {index} of downs){
          const f=this.f[index];f.fall=0;f.hurt=0;f.stress=0
        }
        if(this.remaining<1e-8)this.endRound()
        else this.change('fight')
      }
    }else if(this.phase==='rest'){
      for(const f of this.f.slice(0,2)){
        f.stress=0;f.wear=Math.max(0,f.wear-dt*.069)
        f.pos.lerp(v(0,0,(f.index?-1:1)*(this.config.rest-t>4?2.8:.563)),1-Math.exp(-dt*1.45))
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
