// LEFT: the cat was sitting here; ten minutes later only pawprints remain.
import {circ,ell,poly,shadow} from '../render/paint-primitives-grounded-shapes.js';
export const LEFT_PAWPRINTS_4 = 4;
export const trick={id:'left',verb:'LEFT',rule:'the cat walked away',sentence:'the cat left pawprints'};
export function draw(c,x,y,after){shadow(c,x,y+42,38);ell(c,x,y+36,40,13,'#7A5A8A');ell(c,x,y+32,34,10,'#9678AC');
if(!after){ell(c,x,y+8,24,28,'#8A6FA8');circ(c,x,y-28,19,'#8A6FA8');poly(c,[[x-17,y-40],[x-12,y-52],[x-2,y-44]],'#8A6FA8');poly(c,[[x+17,y-40],[x+12,y-52],[x+2,y-44]],'#8A6FA8');circ(c,x-7,y-30,3,'#241F3A');circ(c,x+7,y-30,3,'#241F3A');ell(c,x+30,y+26,16,7,'#8A6FA8');}
else{for(let i=0;i<4;i++){ell(c,x-24+i*17,y+24-(i%2)*10,7,5,'#4A3A5E');}}}
