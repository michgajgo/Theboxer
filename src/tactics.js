// Both the offline gym and the runtime read these actions.
export const punches={
  J:['jab',1],C:['cross',-1],H:['hook',1],U:['uppercut',-1],
  O:['overhand',-1],K:['check',1],B:['cross',-1,'body'],
  L:['hook',1,'body'],T:['jab',1,'body']
}
export function strike(key){
  const [kind,hand,level='head']=punches[key]
  return {kind,hand,level}
}
export const defenses=['guard','slip','weave','pull','cover','angle']
export function evade(type,dir=1,phase=.5){
  switch(type){
    case 'guard':return {guard:true,forward:-.06,side:.13*dir}
    case 'slip':return {sway:dir,side:.42*dir,turn:-.34*dir}
    case 'weave':return {duck:Math.sin(phase*Math.PI),sway:-dir*Math.cos(phase*Math.PI),side:.56*dir,turn:-.48*dir}
    case 'pull':return {pull:1,forward:-.76,sway:.12*dir}
    case 'cover':return {guard:true,duck:.69,sway:.46*dir,side:.18*dir}
    case 'angle':return {side:.96*dir,forward:-.33,sway:.77*dir,turn:.42*dir}
    default:return {}
  }
}
export const range=d=>d<1.01?'inside':d>1.18?'long':'pocket'
export const attackGroup=(kind,level)=>level==='body'?'body':['hook','check'].includes(kind)?'hook':kind==='uppercut'?'upper':kind==='overhand'?'high':'straight'
