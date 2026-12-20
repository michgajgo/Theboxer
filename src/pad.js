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
  let pointer=null,center,dx=0,dy=0,hook=1
  const down=k=>[...held.values()].includes(k)
  function update(key){
    const x=pointer===null?Number(down('ArrowRight'))-Number(down('ArrowLeft')):dx
    const y=pointer===null?Number(down('ArrowDown'))-Number(down('ArrowUp')):dy
    const scale=24/Math.max(1,Math.hypot(x,y))
    knob.style.transform='translate('+x*scale/.51+'%,'+y*scale/.51+'%)'
    stick.classList.toggle('active',pointer!==null||!!(x||y))
    for(const [k,b] of buttons)b.classList.toggle('active',down(k))
    const input={...idle(),...stickAxes(x,y),guard:down('A'),lead:1}
    if(key==='X'||key==='Y'||key==='Z'){
      input.attack={kind:{X:'jab',Y:'cross',Z:'hook'}[key],hand:key==='Z'?hook:key==='X'?1:-1,level:'head'}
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
    held.clear();pointer=null;dx=dy=0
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
    if(!buttons.has(key)&&!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(key))return
    e.preventDefault()
    if(e.repeat||held.has(e.code))return
    const repeat=down(key)
    held.set(e.code,key);update(repeat?null:key)
  })
  window.addEventListener('keyup',e=>release(e.code))
  return {clear,show(enabled){clear();root.hidden=!enabled}}
}
