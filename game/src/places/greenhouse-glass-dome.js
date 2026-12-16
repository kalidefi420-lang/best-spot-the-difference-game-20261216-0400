// Greenhouse: glass dome ribs, giant leaves, terracotta rows.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const GREENHOUSE_48_SCENES = 48;
export const place={id:'greenhouse',name:'GREENHOUSE DOME',wall:['#2E4A44','#223A36'],later:['#44523A','#36442E'],floor:'#4A3E2C',accent:'#7D9B6A',arch:'dome'};
export function hero(c,later){for(let i=0;i<5;i++){c.beginPath();c.arc(294,470,280-i*54,Math.PI,0);c.lineWidth=7;c.strokeStyle='rgba(190,225,210,.4)';c.stroke();}
for(let i=0;i<9;i++){const a=Math.PI*(0.12+i*0.095);line(c,294,470,294+Math.cos(a)*280,470-Math.sin(a)*280,4,'rgba(190,225,210,.28)');}
line(c,294,450,294,250,12,'#4E7A4A');for(let i=0;i<8;i++){const a=i*0.8;ell(c,294+Math.cos(a)*86,262+Math.sin(a)*56,58,24,i%2?'#5E9B6A':'#7D9B6A');}
for(const x of[110,200,388,478]){poly(c,[[x-34,452],[x+34,452],[x+24,404],[x-24,404]],'#B4623F');ell(c,x,392,34,20,'#5E9B6A');}
if(later)circ(c,294,120,90,'rgba(255,201,90,.14)');}
