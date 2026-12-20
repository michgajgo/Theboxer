export function lab(){
 const latency=[],classify=[],periods=[]
 function add(buffer,number){if(buffer.length>=3600)buffer.shift();buffer.push(number)}
 function summary(a){
   const sorted=[...a].sort((x,y)=>x-y)
   return {samples:a.length,median:sorted[Math.floor(a.length*.5)],p95:sorted[Math.ceil(a.length*.95)-1]}
 }
 let last=0
 window.metrics=()=>({cameraCallbackToSubmit:summary(latency),classificationWindow:summary(classify),
   fps:periods.length?1000*periods.length/periods.reduce((x,y)=>x+y):null,...window.drawStats})
 return {submit(t,phase){
   if(phase!=="fight"){last=0;return}
   const now=performance.now()
   if(t)add(latency,now-t)
   if(last&&now-last<500)add(periods,now-last);last=now
 },attack(a){if(a)add(classify,a.duration)}}
}
