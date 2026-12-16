// Tram interior: window row, hanging straps, long bench, city sliding past.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const TRAM_48_SCENES = 48;
export const place={id:'tram',name:'TRAM AT NOON',wall:['#3A4258','#2C3448'],later:['#52424A','#42323E'],floor:'#4A3A30',accent:'#4E8D8A',arch:'windows'};
export function hero(c,later){for(let i=0;i<4;i++){fillRR(c,44+i*138,84,116,170,18,later?'#FFE0A8':'#BFE0E8');poly(c,[[44+i*138,254],[100+i*138,170],[160+i*138,254]],'rgba(90,110,140,.55)');}
line(c,30,286,558,286,8,'#C9973F');for(let i=0;i<6;i++){const x=80+i*88;line(c,x,286,x,330,5,'#241F3A');c.beginPath();c.arc(x,344,15,0,7);c.lineWidth=6;c.strokeStyle='#B4623F';c.stroke();}
fillRR(c,60,392,468,54,12,'#7A4A3A');fillRR(c,60,368,468,30,10,'#96604A');
for(const x of[150,294,438]){circ(c,x,352,20,'#C9B18A');ell(c,x,392,30,24,['#4E8D8A','#8A6FA8','#B4623F'][x%3]);}}
