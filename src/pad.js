import {idle} from './pose.js'

// Local +X is the athlete's anatomical left. The player is seen from behind.
export function stickAxes(x,y){
  const length=Math.hypot(x,y),magnitude=Math.min(1,Math.max(0,(length-.13)/.87))
  const scale=length?magnitude/length:0
  return {side:-x*scale,forward:-y*scale}
}
export function controller(root,send){
  const stick=root.querySelector('#stick'),knob=root.querySelector('#knob')
  const buttons=new Map([...root.querySelectorAll('button')].map(b=>[b.dataset.key,b]))
  const held=new Map()
  let pointer=null,center,dx=0,dy=0,hook=1,sprint=false
  const down=k=>[...held.values()].includes(k)
  function update(key){
    const x=pointer===null?Number(down('ArrowRight'))-Number(down('ArrowLeft')):dx
    const y=pointer===null?Number(down('ArrowDown'))-Number(down('ArrowUp')):dy
    const scale=24/Math.max(1,Math.hypot(x,y))
    knob.style.transform='translate('+x*scale/.51+'%,'+y*scale/.51+'%)'
    stick.classList.toggle('active',pointer!==null||!!(x||y))
    for(const [k,b] of buttons)b.classList.toggle('active',down(k))
    const input={...idle(),touch:true,...stickAxes(x,y),guard:down('A'),lead:1,steer:Number(down('E'))-Number(down('Q'))}
    // Separate engage/release radii prevent thumb jitter at the rim.
    sprint=!input.guard&&Math.hypot(x,y)>=(sprint?.81:.94)
    input.run=sprint
    if(input.guard){
      // Holding A makes the stick control head movement. Diagonals weave
      // under an attack; a back pull leaves more room for a counter.
      const {side,forward}=input
      input.sway=side;input.duck=Math.max(0,forward)
      input.pull=Math.max(0,-forward)
      input.side*=.43
      input.forward*=.82
    }
    if(key==='X'||key==='Y'||key==='Z'){
      input.attack={kind:{X:'jab',Y:'cross',Z:'hook'}[key],hand:key==='Z'?hook:key==='X'?1:-1,level:input.guard&&key!=='Z'?'body':'head'}
      if(input.guard&&key==='Z')input.attack.kind='uppercut'
      if(key==='Y'&&!input.guard&&input.forward>.53)input.attack.kind='overhand'
      if(key==='Z'&&!input.guard&&input.forward<-.48)input.attack.kind='check'
      if(key==='Z')hook=-hook
    }
    send(input)
  }
  function move(e){
    if(pointer!==e.pointerId)return
    dx=(e.clientX-center.x)/center.radius
    dy=(e.clientY-center.y)/center.radius
    update()
  }
  function release(id){
    if(id===pointer){pointer=null;dx=dy=0}
    else if(!held.delete(id))return
    update()
  }
  function clear(){
    held.clear();pointer=null;dx=dy=0;sprint=false
    knob.style.transform='';stick.classList.remove('active')
    for(const b of buttons.values())b.classList.remove('active')
  }
  root.addEventListener('contextmenu',e=>e.preventDefault())
  root.addEventListener('pointerdown',e=>{
    if(e.button!==0||root.hidden)return
    const el=e.target.closest('#stick,button')
    if(!el)return
    e.preventDefault()
    if(el===stick&&pointer!==null)return
    el.setPointerCapture(e.pointerId)
    if(el===stick){
      const r=stick.getBoundingClientRect()
      center={x:r.left+r.width/2,y:r.top+r.height/2,radius:r.width*.32}
      pointer=e.pointerId
      move(e)
    }else{
      const key=el.dataset.key,repeat=down(key)
      held.set(e.pointerId,key)
      update(repeat?null:key)
    }
  })
  stick.addEventListener('pointermove',move)
  for(const name of ['pointerup','pointercancel','lostpointercapture']){
    root.addEventListener(name,e=>release(e.pointerId))
  }
  window.addEventListener('keydown',e=>{
    if(root.hidden||e.altKey||e.metaKey||e.ctrlKey)return
    const key=e.code.startsWith('Key')?e.code.slice(3):e.code
    if(!buttons.has(key)&&!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Q','E'].includes(key))return
    e.preventDefault()
    if(e.repeat||held.has(e.code))return
    const repeat=down(key)
    held.set(e.code,key);update(repeat?null:key)
  })
  window.addEventListener('keyup',e=>release(e.code))
  return {clear,show(enabled){clear();root.hidden=!enabled}}
}

// Canvas pointers never include the movement stick or attack buttons.
export function orbitControl(canvas,rotate,magnify){
  const pointers=new Map()
  let tap,span=0
  function distance(){
    const [a,b]=pointers.values()
    return Math.hypot(a.x-b.x,a.y-b.y)
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||pointers.size>=2)return
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,length:0,t:e.timeStamp})
    if(pointers.size===2){
      span=distance();tap=null
      for(const p of pointers.values())p.pinch=true
    }
  })
  canvas.addEventListener('pointermove',e=>{
    const drag=pointers.get(e.pointerId)
    if(!drag)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    drag.length+=Math.hypot(dx,dy);drag.x=e.clientX;drag.y=e.clientY
    if(pointers.size===2){
      const next=distance()
      if(next>9&&span>9)magnify(next/span)
      span=next
    }else if(!drag.pinch&&drag.length>3)rotate(-dx*5.6/canvas.clientWidth,dy*1.4/canvas.clientHeight,false)
  })
  canvas.addEventListener('pointerup',e=>{
    const drag=pointers.get(e.pointerId)
    if(!drag)return
    if(!drag.pinch&&drag.length<9&&e.timeStamp-drag.t<270){
      if(tap&&drag.t-tap.t<350&&Math.hypot(drag.x-tap.x,drag.y-tap.y)<46){
        rotate(0,0,true);tap=null
      }else tap=drag
    }else tap=null
    pointers.delete(e.pointerId)
  })
  canvas.addEventListener('wheel',e=>{
    e.preventDefault()
    magnify(Math.exp(-e.deltaY*(e.deltaMode===1?.033:.0017)))
  },{passive:false})
  for(const name of ['pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{
    if(pointers.delete(e.pointerId))tap=null
  })
  return ()=>{pointers.clear();tap=null}
}
