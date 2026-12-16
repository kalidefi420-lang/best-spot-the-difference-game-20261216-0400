// HUD: headline + arithmetic badge, mode chips, giant LEFT pill, sand spine. No sidebar.
import {fillRR,text,circ,ell,poly,line,AMBER,CREAM,FRAME} from './paint-primitives-grounded-shapes.js';
import {fmtLight} from '../systems/the-sand-is-the-clock.js';
export const HEADLINE_40PX = 40;
export function drawHeadline(c, placeName){
  c.fillStyle=FRAME;c.fillRect(0,0,1280,800);
  const title='SAME '+placeName+', TEN MINUTES LATER';
  text(c,title,22,33,title.length>34?30:36,CREAM,'left');
  fillRR(c,850,10,414,44,22,'#2C2850');
  text(c,'12×48=576 · ×10=5,760 · +4 BOSS=8,064',1057,33,20,AMBER,'center');
}
export function drawModeStrip(c, chips, active){
  chips.forEach((chip,i)=>{
    const x=16+i*316;
    fillRR(c,x,66,300,36,18,i===active?'#8A5A2B':'#2C2850');
    text(c,chip,x+150,85,19,i===active?'#FFF3D0':CREAM,'center');
  });
}
export function drawSandSpine(c, light, maxLight, foundCount){
  fillRR(c,606,112,68,496,16,'#2C2850');
  const frac=Math.max(0,Math.min(1,light/maxLight));
  // hourglass bulbs
  poly(c,[[620,132],[660,132],[644,262],[636,262]],'rgba(216,228,234,.28)');
  poly(c,[[636,282],[644,282],[660,412],[620,412]],'rgba(216,228,234,.28)');
  const topH=118*frac;
  poly(c,[[624,262-topH],[656,262-topH],[644,262],[636,262]],AMBER);
  const botH=118*(1-frac);
  poly(c,[[636,282],[644,282],[656,282+botH],[624,282+botH]],'#E8A33D');
  line(c,640,262,640,300,3,AMBER);
  text(c,'LIGHT',640,440,15,CREAM,'center');
  text(c,fmtLight(light),640,466,25,AMBER,'center');
  for(let i=0;i<10;i++){circ(c,640,492+i*11,4.5,i<foundCount?AMBER:'#4A4468');}
}
export function drawLeftRow(c, left, leftFrom, score, chain, bankText){
  text(c,'SCORE '+score.toLocaleString()+' · CHAIN ×'+chain,22,648,26,CREAM,'left');
  fillRR(c,490,616,300,64,32,AMBER);
  if(leftFrom!=null){
    text(c,String(leftFrom),566,649,40,'#8A6A3B','center');
    line(c,548,632,584,666,5,'#B43B4A');
    text(c,'→ '+left+' LEFT',676,649,42,'#241A05','center');
  } else text(c,left+' LEFT',640,649,44,'#241A05','center');
  text(c,bankText,1258,648,25,AMBER,'right');
}
export function drawLogRow(c, chips){
  let x=16;
  for(const chip of chips.slice(0,4)){
    c.font='800 17px system-ui,Segoe UI,Arial,sans-serif';const w=Math.min(400,c.measureText(chip).width+36);
    fillRR(c,x,690,w,36,18,'#2C2850');text(c,chip,x+18,709,18,CREAM,'left');x+=w+12;
    if(x>900)break;
  }
}
export function drawForecastRow(c, lineText, lensText){
  fillRR(c,16,736,1248,50,16,'#241F3A');
  text(c,lineText,34,762,21,CREAM,'left');
  if(lensText)text(c,lensText,1246,762,19,AMBER,'right');
}
