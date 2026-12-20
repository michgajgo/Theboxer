// The only opponent data allowed here is a delayed, public fight snapshot.
export class Rival {
  constructor(random=Math.random){this.random=random;this.reset()}
  reset(){this.next=.36;this.plan={};this.samples=[];this.cool=1.36}
  decide(dt,visible){
    this.samples.push({...visible,age:0})
    for(const s of this.samples)s.age+=dt
    while(this.samples.length>1&&this.samples[1].age>.26)this.samples.shift()
    this.cool-=dt;this.next-=dt
    if(this.next>0||this.samples[0].age<.18)return {...this.plan,attack:null}
    const {distance,attacking,guard,hurt}=this.samples[0],r=this.random
    this.next=.23+r()*.46
    const evade=attacking&&r()<.62||hurt&&r()<.5
    const block=evade||r()<.22
    const forward=distance>1.25?.68:distance<.89?-.48:evade?-.27:r()*.4-.18
    const swing=!block&&distance<1.36&&this.cool<0&&r()<.71
    if(swing)this.cool=.65+r()*1.65
    this.plan={forward,side:(r()-.5)*.65,guard:block,sway:evade?(r()<.5?-1:1):0}
    const hand=r()<.58?1:-1
    return {...this.plan,attack:swing?{hand,kind:r()<.24?'hook':hand===1?'jab':'cross',level:r()<(guard?.54:.24)?'body':'head'}:null}
  }
}
