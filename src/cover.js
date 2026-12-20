// The lamp pivots at the ceiling. Only the exposure changes on the stationary portrait.
export function cover(root){
  const plate=root.querySelector('.plate')
  const quiet=matchMedia('(prefers-reduced-motion: reduce)')
  let audio,alive=true,light=true,timer
  function spark(on){
    if(!audio||document.hidden||root.hidden)return
    const t=audio.currentTime
    for(const [hz,amp,length] of [[on?1920:1440,.026,.038],[385,.045,.064],[119,on?.025:.012,on?.32:.09]]){
      const o=audio.createOscillator(),g=audio.createGain()
      o.type=hz===119?'triangle':'square'
      o.frequency.value=hz
      o.frequency.exponentialRampToValueAtTime(hz*.81,t+length)
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.0015)
      g.gain.exponentialRampToValueAtTime(.0001,t+length)
      o.connect(g).connect(audio.destination);o.start(t);o.stop(t+length)
    }
  }
  const schedule=[[2350,false],[125,true],[310,false],[95,true],[5400,false],[480,true],[3350,false],[150,true]]
  let i=0
  function run(){
    if(!alive||quiet.matches||document.hidden)return
    const [delay,on]=schedule[i++%schedule.length]
    timer=setTimeout(()=>{
      light=on;plate.classList.toggle('dark',!on);spark(on);run()
    },delay)
  }
  function reset(){
    clearTimeout(timer);light=true;plate.classList.remove('dark');run()
  }
  quiet.addEventListener('change',reset);document.addEventListener('visibilitychange',reset)
  run()
  return {enable(ctx){if(alive&&!audio){audio=ctx;spark(light)}},
    stop(){
      if(!alive)return
      alive=false;root.hidden=true;clearTimeout(timer)
      quiet.removeEventListener('change',reset);document.removeEventListener('visibilitychange',reset)
    }}
}
