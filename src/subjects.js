// The two-person detector sometimes emits two skeletons for a single close
// subject. Only resolve them when one independently detected face anchors
// BOTH nose landmarks and both shoulder centres overlap horizontally.
export function resolveOverlap(poses,faces,width,height){
  if(poses.length!==2||faces.length!==1||!width||!height)return poses
  const {originX,originY,width:w,height:h}=faces[0].boundingBox
  const cx=originX+w*.5,cy=originY+h*.5
  if(!(w>0&&h>0))return poses
  const rank=poses.map(({p})=>{
    const dx=(p[0].x*width-cx)/w,dy=(p[0].y*height-cy)/h
    const mid=(p[11].x+p[12].x)*width*.5
    const span=Math.abs(p[11].x-p[12].x)*width/w
    const drop=((p[11].y+p[12].y)*.5-p[0].y)*height/h
    const score=Math.hypot(dx,dy)+.45*Math.abs(drop-.78)+.32*Math.abs(span-1.64)
    return {mid,score,near:Math.abs(dx)<.76&&Math.abs(dy)<.92&&Math.abs(mid-cx)<w*1.18}
  })
  if(!rank.every(a=>a.near)||Math.abs(rank[0].mid-rank[1].mid)>w*.84)return poses
  const best=rank[0].score<rank[1].score?0:1
  return rank[best].score<1.1?[poses[best]]:poses
}
