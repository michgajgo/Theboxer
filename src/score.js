// Judges prefer different aspects of the same observable round.
const panels=[[1,.11,.14,.22],[1,.21,.10,.12],[1,.14,.22,.09]]
export const stats=()=>[0,1].map(()=>({clean:0,pressure:0,control:0,defense:0,kd:0,deduct:0}))
export function cards(round){
  return panels.map(weights=>{
    const [a,b]=round.map(r=>['clean','pressure','control','defense'].reduce((s,k,i)=>s+weights[i]*r[k],0))
    const diff=a-b,kd=round[0].kd-round[1].kd
    const winner=Math.sign(kd||diff)
    const dominant=Math.abs(diff)>10&&Math.max(a,b)>2.6*Math.min(a,b)
    let gap=winner?1+Math.abs(kd):0
    if(dominant)gap=Math.max(1,gap+Math.sign(diff)*winner)
    return [10-(winner<0?gap:0)-round[0].deduct,10-(winner>0?gap:0)-round[1].deduct]
  })
}
export function decision(history){
  const totals=[0,1,2].map(j=>history.reduce((d,r)=>d+r[j][0]-r[j][1],0))
  const votes=[totals.filter(d=>d>0).length,totals.filter(d=>d<0).length]
  return votes[0]>=2?0:votes[1]>=2?1:-1
}
