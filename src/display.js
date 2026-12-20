// Repeated touches in iPadOS native fullscreen can trigger an OS anti-phishing
// warning. Use only the visible browser viewport on that platform.
export function display(getView){
  const tools=document.querySelector('#tools'),lens=document.querySelector('#lens')
  const full=document.querySelector('#fullscreen'),message=document.querySelector('#displayNote')
  const labels={shoulder:'어깨 너머',eyes:'1인칭',wide:'3인칭 전신'}
  const options=Object.keys(labels),zoom=document.querySelector('#zoom')
  const inline=/iPad|iPhone|iPod/.test(navigator.userAgent)||
    (navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform+' '+navigator.userAgent))
  let i=0,notice,focus=false
  const isFull=()=>document.fullscreenElement||document.webkitFullscreenElement
  function sync(){
    const active=focus||!!isFull()
    const label=inline?(active?'집중 모드 종료':'집중 모드'):(active?'전체화면 종료':'전체화면')
    full.setAttribute('aria-label',label);full.title=label
    full.setAttribute('aria-pressed',String(active))
    full.querySelector('path').setAttribute('d',active?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M9 3H3v6m18 0V3h-6M3 15v6h6m6 0h6v-6')
  }
  async function fullscreen(){
    const root=document.documentElement
    if(inline){
      focus=!focus
      root.classList.toggle('focus',focus)
      sync()
      return
    }
    try{
      if(isFull())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
      else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
    }catch{
      message.textContent='이 브라우저에서는 전체화면을 열 수 없습니다. Safari에서는 페이지 메뉴에서 도구 막대를 가려 보세요.'
      message.hidden=false;clearTimeout(notice)
      notice=setTimeout(()=>message.hidden=true,5200)
    }
    sync()
  }
  function lensMode(mode){
    const view=getView()
    if(!view?.setView)return
    i=options.indexOf(mode)
    view.setView(mode)
    lens.querySelector('span').textContent=labels[mode]
    lens.setAttribute('aria-label','시점 전환 · 현재 '+labels[mode])
    for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===mode))
  }
  function magnify(factor){
    const current=getView()?.zoom?.(factor)
    if(!current)return
    zoom.value=Math.round(current*100)
    document.querySelector('#magnification').textContent=Number(current.toFixed(2))+'×'
  }
  function cycle(){lensMode(options[(i+1)%options.length])}
  zoom.oninput=()=>magnify(Number(zoom.value)/100/getView().zoom(1))
  for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>lensMode(b.dataset.view)
  full.onclick=fullscreen;lens.onclick=cycle
  for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,sync)
  sync()
  const tip=document.querySelector('#appleTip')
  if(tip)tip.hidden=!inline
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||tools.hidden||e.repeat||document.querySelector('dialog').open)return
    if(e.code==='KeyF')fullscreen()
    else if(e.code==='KeyV')cycle()
    else if(e.code==='Equal'||e.code==='Minus')magnify(e.code==='Equal'?1.1:1/1.1)
    else return
    e.preventDefault()
  })
  return {
    visible(show){
      const enabled=!!getView()?.setView
      tools.hidden=!show||!enabled
      document.querySelector('#lenses').hidden=!enabled
      if(show&&enabled){lensMode(options[i]);magnify(1)}
      if(!show)message.hidden=true
    },magnify
  }
}
