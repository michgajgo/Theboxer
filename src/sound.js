export function sound(audio){
  // Reuse a short noise buffer. Choose a different section for each leather impact.
  const noise=audio?.createBuffer(1,Math.floor(audio.sampleRate*.65),audio.sampleRate)
  if(noise){
    const samples=noise.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  }
  function burst(hz,volume,decay,attack=.002,slide=.58){
    if(!audio)return
    const at=audio.currentTime,source=audio.createBufferSource(),gain=audio.createGain()
    const filter=audio.createBiquadFilter()
    filter.type='bandpass';filter.Q.value=.8
    filter.frequency.setValueAtTime(hz,at);filter.frequency.exponentialRampToValueAtTime(hz*slide,at+decay)
    gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(volume,at+attack)
    gain.gain.exponentialRampToValueAtTime(.0001,at+decay)
    source.buffer=noise;source.connect(filter).connect(gain).connect(audio.destination)
    source.start(at,Math.random()*.23,decay)
  }
  function tone(freq,volume,decay,slide=1){
    if(!audio)return
    const at=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain()
    osc.frequency.setValueAtTime(freq,at);osc.frequency.exponentialRampToValueAtTime(freq*slide,at+decay)
    gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(volume,at+.005)
    gain.gain.exponentialRampToValueAtTime(.0001,at+decay)
    osc.connect(gain).connect(audio.destination);osc.start(at);osc.stop(at+decay+.01)
  }
  function say(text){
    if(!window.speechSynthesis)return
    speechSynthesis.cancel()
    const voice=new SpeechSynthesisUtterance(text);voice.lang='ko-KR';voice.rate=1.08
    const local=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('ko'))
    if(local)voice.voice=local
    speechSynthesis.speak(voice)
  }
  return (event,data)=>{
    if(event==='bell')for(const [i,hz] of [749,1134,1491,2077,2763].entries())tone(hz,.15/(i+1),2.25-i*.28)
    if(event==='swing')burst(530,.14,.22,.054,3.4)
    if(event==='step'){burst(1250,.062,.14,.016);tone(107,.034,.082,.56)}
    if(event==='hit'){
      const weight=Math.min(1,data*.69),pitch=1+Math.random()*.12
      tone(138*pitch,.32*weight,.23,.36)
      burst(560,.84*weight,.165);burst(3070*pitch,.43,.078)
    }
    if(event==='block'){burst(1110,.52,.135);burst(4800,.22,.064);tone(211,.12,.096,.48)}
    if(event==='break')say('브레이크')
    if(event==='warning')say('스톱. 벨트 아래입니다.')
    if(event==='number')say(['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉','열'][data])
    if(event==='result'){
      const reason={KO:'케이오',TKO:'티 케이 오',decision:'판정',technicalDecision:'기술 판정',DQ:'실격'}[data.method]
      say(data.winner<0?({noDecision:'무판정',technicalDraw:'기술 무승부'}[data.method]||'무승부'):(data.winner===0?'청 코너, 당신의 ':'홍 코너, 상대의 ')+reason+' 승리')
    }
  }
}
