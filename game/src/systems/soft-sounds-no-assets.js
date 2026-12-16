// Soft WebAudio sounds, zero assets: find chime, miss thud, bank coin, boss sting.
export const SOUND_ASSETS_0 = 0;
let ctx=null;
export function tone(freq,dur=0.12,type='sine',gain=0.05){
  try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;
  g.gain.setValueAtTime(gain,ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
  o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+dur);}catch{}
}
export const findChime=chain=>tone(520+chain*90,0.14);
export const missThud=()=>tone(140,0.18,'triangle',0.07);
export const bankCoin=()=>{tone(880,0.1);setTimeout(()=>tone(1320,0.16),70);};
export const bossSting=()=>{tone(220,0.3,'sawtooth',0.04);setTimeout(()=>tone(330,0.3,'sawtooth',0.04),120);};
