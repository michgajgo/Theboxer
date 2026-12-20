// Only confirmed, visible actions enter the rival's delayed observation window.
const punch=(kind,hand,level='head')=>({kind,hand,level})
export class Rival {
  constructor(random=Math.random){
    this.random=random;this.high=.28;this.pressure=.24;this.reset()
  }
  reset(){
    this.next=.22;this.plan={};this.samples=[];this.cool=1.1
    this.response=.175+this.random()*.115
    this.combo=[];this.beat=0;this.exit=0;this.counter=0;this.angle=1
  }
  decide(dt,visible){
    this.samples.push({...visible,age:0})
    for(const sample of this.samples)sample.age+=dt
    while(this.samples.length>1&&this.samples[1].age>=this.response)this.samples.shift()
    this.cool-=dt;this.next-=dt;this.beat-=dt;this.exit-=dt;this.counter-=dt
    const s=this.samples[0],r=this.random
    if(s.age<this.response)return {}
    this.high+=(Number(s.guard)-this.high)*dt*.52
    this.pressure+=(Number(s.attacking)-this.pressure)*dt*.71
    if(this.next>0&&(!this.combo.length||this.beat>0))return this.plan
    this.next=.09+r()*.12
    const {distance:d,attacking,guard,hurt,edge,escape,recovering}=s
    const corner=edge>3.25
    if(corner&&Math.abs(escape)>.15)this.angle=Math.sign(escape)
    if(hurt||d>1.52)this.combo=[]
    // Commit the next strike once. Avoid issuing commands while the arm is recovering.
    if(this.combo.length&&this.beat<=0&&!recovering){
      const attack=this.combo.shift()
      this.plan={forward:d>1.09?.72:d<.93?-.17:.08,side:.11*this.angle}
      this.beat=(attack.kind==='jab'?.43:.53)+r()*.11
      if(!this.combo.length){this.exit=this.beat+.53;this.cool=this.exit+.21+r()*.77}
      return {...this.plan,attack}
    }
    if(this.combo.length)return this.plan
    if(d>1.39){
      if(r()<.23)this.angle*=-1
      return this.plan={forward:d>1.8?.92:.69,side:this.angle*.31,guard:r()<.42}
    }
    if(!recovering&&(hurt||attacking&&r()<.54+this.pressure*.37)){
      this.next=.23+r()*.15
      this.counter=.74
      return this.plan={forward:corner?.13:-.31,guard:hurt||r()<.49,duck:r()<.31?.9:.05,
        side:this.angle*(corner?.88:.53),sway:this.angle*.92}
    }
    if(this.exit>0&&this.counter<=0){
      return this.plan={forward:corner?.15:d<1.05?-.57:-.08,side:this.angle*.81,guard:!recovering}
    }
    const punish=this.counter>0&&!attacking
    if((this.cool<=0||punish)&&!recovering&&r()<.86){
      if(!corner)this.angle=r()<.5?-1:1
      const body=r()<.13+.47*this.high+(guard?.35:0)
      const jab=punch('jab',1),cross=punch('cross',-1,body?'body':'head')
      const hook=punch('hook',1,body?'head':'body'),upper=punch('uppercut',-1)
      if(d<.99)this.combo=r()<.55?[upper,hook]:[hook,cross]
      else if(punish)this.combo=r()<.53?[cross,hook]:[cross]
      else if(d>1.22)this.combo=r()<.47?[jab,jab,cross]:[jab,cross]
      else this.combo=r()<.35?[jab]:r()<.53?[jab,cross,hook]:[cross,hook]
      const fake=!punish&&r()<.32
      this.beat=fake?.24:.018;this.counter=0
      return this.plan={forward:d>1.14?.65:.03,feint:fake?1:0,side:this.angle*.12}
    }
    return this.plan={forward:corner?.52:d<1?-.52:d>1.16?.48:.01,side:this.angle*.48,guard:r()<.51,sway:this.angle*.23}
  }
}
