// Only a scored head contact reaches this path. Keep visual state independent
// of scoring and AI, and derive particle positions solely from the match clock.
export function imprint(match,attacker,hand,quality){
  const defender=1-attacker,def=match.f[defender],gloveIndex=hand===1?0:1
  const head=match.poses[defender].head
  const glove=match.poses[attacker].gloves[gloveIndex]
  const contact=glove.clone().sub(head).normalize()
  const left=contact.x*Math.cos(def.yaw)-contact.z*Math.sin(def.yaw)
  const cheek=left>0?0:1
  const marks=def.cheeks??=[0,0]
  marks[cheek]=Math.min(1,marks[cheek]+quality*.163)
  const cut=marks[cheek]>.48
  if(cut){
    const stains=match.f[attacker].stains??=[0,0]
    stains[gloveIndex]=Math.min(1,stains[gloveIndex]+.47)
  }
  const events=match.contacts??=[]
  if(events.length>=18)events.shift()
  const position=head.clone().addScaledVector(contact,.11)
  events.push({position,t:match.time,cut,yaw:def.yaw,side:cheek===0?1:-1})
}

export function flight(event,k,now,out){
  const seed=event.t*73+k*17
  const sideways=event.side*(.37+.39*Math.cos(seed)+.54)
  const speed=.52*Math.sin(seed*3)
  const up=.22+.73*Math.sin(3.78*seed)
  const {position:p,yaw}=event
  const t=Math.max(0,now-event.t)
  const end=(up+Math.sqrt(up*up+19.62*p.y))/9.81
  const u=Math.min(t,end),s=Math.sin(yaw),c=Math.cos(yaw)
  out.set(p.x+u*(sideways*c+speed*s),Math.max(.004,p.y+u*(up-4.905*u)),p.z+u*(speed*c-sideways*s))
  return t>=end
}
