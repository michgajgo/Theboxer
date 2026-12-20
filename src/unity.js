import {viewpoint} from './view.js'
const order=['Hips','Spine','Chest','Neck','Head',...['Left','Right'].flatMap(side=>
 ['Shoulder','UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot'].map(k=>side+k))]
export function packet(match,aspect,sequence){
 const {eye,at,fov}=viewpoint(match,aspect)
 const cheer=['count','end'].includes(match.phase)?1:Math.max(match.f[0].hurt,match.f[1].hurt)
 return JSON.stringify({sequence,time:match.time,cheer,eye,target:at,fov,
   actors:match.poses.map(p=>({hip:p.hip,rotations:order.map(k=>{
     const {x,y,z,w}=p.bones[k];return {x,y,z,w}
   })}))})
}
export async function unityRenderer(canvas){
 const base='./unity/Build/'
 await new Promise((resolve,reject)=>{
   const tag=document.createElement('script')
   tag.onload=resolve;tag.onerror=reject;tag.src=base+'Web.loader.js'
   document.head.append(tag)
 })
 const instance=await window.createUnityInstance(canvas,{
   dataUrl:base+'Web.data',frameworkUrl:base+'Web.framework.js',codeUrl:base+'Web.wasm',
   streamingAssetsUrl:'./unity/StreamingAssets',companyName:'Independent',productName:'ShadowRing',
   productVersion:'1.0',devicePixelRatio:Math.min(devicePixelRatio,1.2)
 })
 let seq=0
 return m=>instance.SendMessage('Ring','Receive',packet(m,innerWidth/innerHeight,++seq))
}
