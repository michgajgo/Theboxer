// The crowd buses stay muted while waiting for the first stable camera pose.
export function sound(audio){
  if(!audio)return Object.assign(()=>{},{active(){}})
  const {sampleRate:sr}=audio
  const master=audio.createGain(),out=audio.createDynamicsCompressor()
  out.threshold.value=-14;out.knee.value=8;out.ratio.value=5;out.attack.value=.003;out.release.value=.17
  master.gain.value=0;master.connect(out).connect(audio.destination)
  const room=audio.createConvolver(),tail=audio.createGain()
  const ir=audio.createBuffer(2,Math.floor(sr*.86),sr)
  for(let c=0;c<2;c++){
    const channel=ir.getChannelData(c)
    let smooth=0
    for(let i=Math.floor(.03*sr);i<channel.length;i++){
      smooth=.68*smooth+.32*(Math.random()*2-1)
      channel[i]=smooth*Math.exp(-i*7.4/sr)
    }
    for(const t of [.036,.057,.097,.116])channel[Math.floor(sr*(t+c*.0027))]+=.7
  }
  room.buffer=ir;room.connect(tail).connect(master);tail.gain.value=.23
  const noise=audio.createBuffer(1,Math.floor(sr*.93),sr)
  const samples=noise.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  let active=false,crowd,roar,lastCheer=-10,ended=false
  const ambience=audio.createGain();ambience.connect(master);ambience.gain.value=.068
  async function load(name){
    const r=await fetch('./audio/'+name+'.mp3')
    if(!r.ok)throw Error(name)
    return audio.decodeAudioData(await r.arrayBuffer())
  }
  function startCrowd(){
    if(!active||!crowd||ended)return
    const s=audio.createBufferSource()
    s.buffer=crowd;s.loop=true;s.connect(ambience);s.start()
    crowd=null
  }
  load('stands').then(buffer=>{crowd=buffer;startCrowd()}).catch(()=>{})
  load('roar').then(buffer=>roar=buffer).catch(()=>{})
  function cheer(power){
    const t=audio.currentTime
    if(!roar||!active||t-lastCheer<(power>.52?.32:1.6))return
    lastCheer=t
    const s=audio.createBufferSource(),g=audio.createGain()
    s.buffer=roar;s.playbackRate.value=.93+Math.random()*.16
    g.gain.value=power;s.connect(g).connect(master);s.start(t+.1)
  }
  function envelope(source,volume,attack,decay,at,pan){
    const gain=audio.createGain(),ear=audio.createStereoPanner()
    gain.gain.setValueAtTime(.00001,at);gain.gain.linearRampToValueAtTime(volume,at+attack)
    gain.gain.exponentialRampToValueAtTime(.00001,at+decay)
    ear.pan.value=pan;source.connect(gain).connect(ear);ear.connect(master);ear.connect(room)
  }
  function burst(hz,volume,decay,attack=.002,slide=.58,pan=0,delay=0){
    const at=audio.currentTime+delay,source=audio.createBufferSource(),filter=audio.createBiquadFilter()
    filter.type='bandpass';filter.Q.value=.86
    filter.frequency.setValueAtTime(hz,at);filter.frequency.exponentialRampToValueAtTime(hz*slide,at+decay)
    source.buffer=noise;source.connect(filter)
    envelope(filter,volume,attack,decay,at,pan)
    source.start(at,Math.random()*.23,decay)
  }
  function tone(freq,volume,decay,slide=1,delay=0){
    const at=audio.currentTime+delay,osc=audio.createOscillator()
    osc.frequency.setValueAtTime(freq,at);osc.frequency.exponentialRampToValueAtTime(freq*slide,at+decay)
    envelope(osc,volume,.003,decay,at,0);osc.start(at);osc.stop(at+decay+.01)
  }
  function bell(delay){
    burst(4600,.26,.105,.001,.35,0,delay)
    for(const [i,hz] of [718,720.7,1156,1526,2087,2873,3790].entries())tone(hz,.105/(1+i*.49),2.9-i*.31,.999,delay)
  }
  function emit(event,data){
    const p=.93+Math.random()*.15
    if(event==='bell')bell(0)
    if(event==='swing'){
      burst(440*p,.13,.23,.059,3.2,data*.46)
      burst(1490*p,.066,.32,.031,.56,data*.13,.025)
    }
    if(event==='step'){burst(1540*p,.081,.21,.016);tone(108*p,.04,.104,.54)}
    if(event==='hit'){
      const weight=Math.min(1,data*.69)
      tone(156*p,.36*weight,.23,.37)
      burst(674*p,.79*weight,.173);burst(3850*p,.46,.091)
      burst(294*p,.7*weight,.24,.007,.76,0,.017)
      if(weight>.64)cheer(.12*weight)
    }
    if(event==='block'){burst(1210,.5,.167);burst(4800,.21,.08);tone(207,.12,.103,.48)}
    if(event==='count'){
      cheer(.56)
      burst(178,.88,.56,.011,.5,0,.32);tone(114,.23,.41,.4,.34)
    }
    if(event==='warning'||event==='break'){burst(2400,.15,.135);burst(1620,.13,.1,.003,.57,0,.13)}
    if(event==='result'){
      ended=true;cheer(.68)
      if(['KO','TKO'].includes(data.method)){bell(.12);bell(.48);bell(.84)}
      ambience.gain.setTargetAtTime(0,audio.currentTime+4,1)
      master.gain.setTargetAtTime(0,audio.currentTime+6,.6)
    }
  }
  emit.active=on=>{
    active=on
    master.gain.setTargetAtTime(on?1:0,audio.currentTime,.018)
    if(on)startCrowd()
  }
  return emit
}
