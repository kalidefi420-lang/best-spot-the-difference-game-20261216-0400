// HATCHED: a whole egg becomes a chick standing in its shell.
import {ell,circ,poly,shadow} from '../render/paint-primitives-grounded-shapes.js';
export const HATCHED_CHICK_INSIDE = true;
export const trick={id:'hatched',verb:'HATCHED',rule:'the egg cracked open',sentence:'the egg hatched a chick'};
export function draw(c,x,y,after){shadow(c,x,y+44,34);ell(c,x,y+38,38,12,'#8A6A3B');
if(!after){ell(c,x,y-2,30,42,'#F2E3C2');ell(c,x-10,y-18,10,16,'rgba(255,255,255,.55)');circ(c,x+12,y+12,5,'#C9B18A');}
else{poly(c,[[x-30,y+34],[x-34,y+2],[x-14,y+14],[x,y+2],[x+14,y+14],[x+34,y+2],[x+30,y+34]],'#F2E3C2');circ(c,x,y-24,24,'#FFD94D');circ(c,x-8,y-28,3.5,'#241F3A');circ(c,x+8,y-28,3.5,'#241F3A');poly(c,[[x-7,y-18],[x+7,y-18],[x,y-8]],'#E8842B');ell(c,x-26,y-12,10,16,'#F2C230');ell(c,x+26,y-12,10,16,'#F2C230');}}
