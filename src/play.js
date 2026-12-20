import {unityRenderer} from './unity.js'
import {Match} from './match.js'
import {webRenderer} from './render.js'
import {sound} from './sound.js'
export async function play(canvas,audio){
 const paint=await (UNITY?unityRenderer:webRenderer)(canvas),effects=sound(audio),m=new Match(effects)
 if(DEV){window.matchEngine=m;window.paint=paint}
 return {
  get phase(){return m.phase},
  get finished(){return m.phase==='end'&&m.elapsed>9},
  get done(){return m.phase==='end'},
  setControl:manual=>m.setControl(manual),setView:mode=>m.setView(mode),zoom:n=>m.zoom(n),
  orbit:(x,y,reset)=>m.orbit(x,y,reset),reduce:()=>paint.reduce?.(),pause:()=>{effects.active(false);m.pause()},resume:()=>{effects.active(true);m.resume()},input:i=>m.accept(i),
  draw(_,dt){m.delta=dt;m.tick(dt);paint(m)}
 }
}
