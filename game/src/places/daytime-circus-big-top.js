// Daytime circus: striped big-top, ring floor, trapeze and bunting in muted rust/teal.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const CIRCUS_48_SCENES = 48;
export const place={id:'circus',name:'DAYTIME CIRCUS',wall:['#4A3550','#33263E'],later:['#5E3A4A','#6B4450'],floor:'#6B4A2E',accent:'#4E8D8A',arch:'tent'};
export function hero(c,later){for(let i=0;i<9;i++){poly(c,[[294,58],[40+i*64,300],[104+i*64,300]],i%2?'rgba(180,98,63,.5)':'rgba(242,227,194,.34)');}
ell(c,294,428,238,44,'#8A6A3B');ell(c,294,422,210,36,'#C9A86A');ell(c,294,422,150,24,'#A97E46');
line(c,294,58,294,150,5,'#241F3A');poly(c,[[294,58],[348,72],[294,92]],'#B4623F');
line(c,150,120,150,250,4,'#241F3A');line(c,438,120,438,250,4,'#241F3A');line(c,118,250,182,250,7,'#C9973F');line(c,406,250,470,250,7,'#C9973F');
circ(c,294,300,52,'rgba(78,141,138,.55)');circ(c,294,300,38,'rgba(242,227,194,.5)');
for(let i=0;i<12;i++){const x=50+i*44,y=140+Math.sin(i)*14;poly(c,[[x,y],[x+24,y],[x+12,y+26]],['#B4623F','#4E8D8A','#C9B18A'][i%3]);}
if(later)circ(c,294,300,60,'rgba(255,185,46,.18)');}
