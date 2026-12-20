import {evade,defenses,range,strike,attackGroup} from './tactics.js'
import data from './sparring.json' with {type:'json'}

// Only confirmed, visible actions enter the rival's delayed observation window.
// Offline trials provide a starting estimate. The current bout can change it.
export class Rival {
  constructor(random=Math.random){
    this.random=random;this.high=.28;this.pressure=.24
    this.memory=new Map();this.outcomes=[];this.pattern={};this.lastAttack=null
    this.reset()
  }
  reset(){
    this.lane=0;this.lastMiss=null;this.next=.22;this.plan={};this.samples=[];this.cool=1.1
    this.response=.158+this.random()*.095
    this.combo=[];this.beat=0;this.exit=0;this.counter=0;this.angle=1
    this.maneuver=null;this.lastAttack=null;this.repetition=0
  }
  remember(choice,reward){
    if(choice)this.outcomes.push({...choice,reward,wait:this.response})
  }
  learn(dt){
    for(let i=this.outcomes.length-1;i>=0;i--){
      const o=this.outcomes[i]
      if((o.wait-=dt)>0)continue
      const key=o.context+'/'+o.move
      const old=this.memory.get(key)??data.weights[o.context]?.[o.move]??.5
      this.memory.set(key,old+.27*(o.reward-old))
      this.outcomes.splice(i,1)
    }
  }
  choose(context,moves,bias={}){
    const row=data.weights[context]||{}
    const values=moves.map(move=>{
      const q=this.memory.get(context+'/'+move)??row[move]??.45
      // A nonzero exploration probability avoids repeating the same answer.
      return (.11+q*q)*(bias[move]??1)*(this.previous===move?.69:1)
    })
    let draw=this.random()*values.reduce((a,b)=>a+b,0)
    const index=values.findIndex(v=>(draw-=v)<=0)
    const move=moves[Math.max(0,index)]
    this.previous=move
    return {context,move}
  }
  defend(s,corner,anticipate){
    const r=this.random,group=anticipate?this.lastAttack:attackGroup(s.kind,s.level)
    const context='defense/'+range(s.distance)+'/'+group
    const bias={guard:s.hurt?3:.8,slip:group==='straight'?2.2:.65,weave:group==='hook'?3:.56,
      pull:corner?.04:1,angle:corner?3:1,cover:group==='body'?3:.77}
    const choice=this.choose(context,defenses,bias)
    const dir=corner?this.angle:(s.hand||this.angle)*(r()<.79?1:-1)
    this.maneuver={choice,dir,t:0,duration:choice.move==='weave'?.41:.235+r()*.123}
    this.angle=dir
    this.counter=.74;this.next=.11;this.combo=[]
  }
  defenseFrame(dt){
    const m=this.maneuver
    m.t+=dt
    const action=evade(m.choice.move,m.dir,Math.min(1,m.t/m.duration))
    if(m.t>=m.duration){this.maneuver=null;this.next=0}
    return {...action,defense:m.choice}
  }
  decide(dt,visible){
    this.learn(dt)
    this.samples.push({...visible,age:0})
    for(const sample of this.samples)sample.age+=dt
    while(this.samples.length>1&&this.samples[1].age>=this.response)this.samples.shift()
    this.cool-=dt;this.next-=dt;this.beat-=dt;this.exit-=dt;this.counter-=dt
    const s=this.samples[0],r=this.random
    if(s.age<this.response)return {}
    const {distance:d,attacking,guard,hurt,edge,escape,recovering}=s
    // Estimate the intercept angle from observed steps. Cut off lateral
    // escapes at the fence instead of following the last known position.
    this.lane+=((s.lateral||0)-this.lane)*(1-Math.exp(-dt*6.2))
    const trapped=s.foeEdge>3.16&&edge<3.35
    if(s.outcome==='miss'&&s.sequence!==this.lastMiss){
      this.lastMiss=s.sequence
      if(d<1.42&&!hurt&&r()<.85){
        this.counter=.54;this.exit=0;this.next=0
      }
    }
    this.high+=(Number(guard)-this.high)*dt*.52
    this.pressure+=(Number(attacking)-this.pressure)*dt*.71
    if(attacking&&s.sequence!==this.sequence){
      this.sequence=s.sequence
      const group=attackGroup(s.kind,s.level)
      this.repetition=group===this.lastAttack?Math.min(5,this.repetition+1):0
      this.lastAttack=group
    }
    if(this.maneuver)return this.defenseFrame(dt)
    if(this.next>0&&(!this.combo.length||this.beat>0))return this.plan
    this.next=.074+r()*.112
    const corner=edge>3.25
    if(corner&&Math.abs(escape)>.15)this.angle=Math.sign(escape)
    if(hurt||d>1.52)this.combo=[]
    // Expect a repeated attack only after seeing it in the actual fight.
    const anticipate=this.repetition>=2&&d<1.28&&this.counter<=0&&r()<.075*this.repetition
    if(!recovering&&d<1.45&&(hurt||anticipate||attacking&&!s.outcome&&this.counter<.28&&r()<.57+this.pressure*.35)){
      this.defend(s,corner,anticipate)
      return this.defenseFrame(dt)
    }
    const posture=guard?'guard':s.defense||'open'
    const context='attack/'+range(d)+'/'+posture
    if(this.combo.length&&this.beat<=0&&!recovering){
      const move=this.combo.shift(),attack={...strike(move),choice:{context,move}}
      this.plan={forward:d>1.09?.76:move==='K'?-.35:d<.93?-.13:.08,side:.11*this.angle}
      this.beat=(attack.kind==='jab'?.38:.455)+r()*.105
      if(!this.combo.length){this.exit=this.beat+.53;this.cool=this.exit+.18+r()*.66}
      return {...this.plan,attack}
    }
    if(this.combo.length)return this.plan
    if(d>1.39){
      if(r()<.17)this.angle*=-1
      const cut=Math.min(.83,Math.max(-.83,this.lane*(trapped?1.18:.86)))
      const sprint=d>2.46&&!hurt&&Math.abs(cut)<.58
      return this.plan={forward:d>1.8?.94:.72,run:sprint,side:cut+this.angle*.15,guard:!sprint&&(attacking||r()<.42)}
    }
    if(this.exit>0&&this.counter<=0){
      return this.plan={forward:corner?.15:d<1.05?-.57:-.08,side:this.angle*.81,guard:!recovering}
    }
    const punish=this.counter>0&&(!attacking||s.outcome==='miss')
    if((this.cool<=0||punish)&&!recovering&&r()<.86){
      if(!corner)this.angle=r()<.5?-1:1
      const moves=d<1.02?['L','U','H','C','B','O']:d>1.21?['J','C','O','T','B']:['J','C','B','H','U','K','O','L']
      const bias={J:d>1.17?3.7:1.4,C:punish||s.foeHurt?3:1,K:this.pressure>.29?3:.62,U:s.defense==='weave'?4.9:d<1.06?1.8:.9,
        B:1+this.high*2,L:.89+this.high,O:posture==='guard'?1.6:.72}
      const {move}=this.choose(context,moves,bias)
      const body=guard||r()<.13+.47*this.high
      const next={J:body?'B':'C',C:body?'L':'H',O:body?'L':'H',K:'C',B:'H',U:body?'L':'H',H:body?'B':'U',L:'U',T:'C'}
      this.combo=[move]
      if(r()<(punish?.72:.81))this.combo.push(next[move])
      if(this.combo.length===2&&r()<.48)this.combo.push(next[this.combo[1]])
      // A double jab closes distance. Switch levels when a high guard persists.
      if(move==='J'&&d>1.156&&r()<.44)this.combo=['J','J',body?'B':'C']
      if(trapped&&guard&&d<1.08)this.combo=['L','U','H']
      if(punish&&d>1.12&&!guard)this.combo=['C','H']
      const fake=!punish&&!s.foeHurt&&r()<.32
      this.beat=fake?.24:.018;this.counter=0
      return this.plan={forward:d>1.14?.65:.03,feint:fake?1:0,side:this.angle*.12}
    }
    if(trapped&&!corner&&!hurt&&d>1.12)return this.plan={forward:.29,guard:true,side:this.lane*.6}
    return this.plan={forward:corner?.52:d<1?-.52:d>1.16?.48:.01,side:this.angle*.48,guard:r()<.51,sway:this.angle*.23}
  }
}
