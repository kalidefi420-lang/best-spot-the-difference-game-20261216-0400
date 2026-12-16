// ARRIVED: an empty stand gains a whole globe; absence versus presence.
import {circ,ell,line,poly,shadow} from '../render/paint-primitives-grounded-shapes.js';
export const ARRIVED_GLOBE_RADIUS_34 = 34;
export const trick={id:'arrived',verb:'ARRIVED',rule:'a globe appeared',sentence:'a globe arrived on the stand'};
export function draw(c,x,y,after){shadow(c,x,y+44,32);line(c,x,y+42,x,y+8,8,'#8A6A3B');poly(c,[[x-28,y+46],[x+28,y+46],[x+16,y+34],[x-16,y+34]],'#5A4230');
if(!after){ell(c,x,y+2,26,7,'#6B7A99');}
else{circ(c,x,y-18,34,'#4E8D8A');ell(c,x-12,y-28,15,10,'#7D9B6A');ell(c,x+14,y-8,13,9,'#C9B18A');ell(c,x+4,y-38,10,7,'#7D9B6A');c.beginPath();c.arc(x,y-18,34,0,7);c.lineWidth=3;c.strokeStyle='#241F3A';c.stroke();}}
