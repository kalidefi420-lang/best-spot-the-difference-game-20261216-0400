// FILLED: an empty jar fills with amber honey to the brim.
import {fillRR,ell,circ,shadow} from '../render/paint-primitives-grounded-shapes.js';
export const FILLED_TO_THE_BRIM = true;
export const trick={id:'filled',verb:'FILLED',rule:'the jar filled with honey',sentence:'the jar filled up'};
export function draw(c,x,y,after){shadow(c,x,y+44,32);fillRR(c,x-28,y-38,56,82,14,'rgba(190,215,225,.5)');
if(after){fillRR(c,x-24,y-28,48,68,10,'#E8A33D');ell(c,x,y-28,24,7,'#FFC46B');circ(c,x-10,y+6,6,'#FFD98A');circ(c,x+12,y+22,5,'#FFD98A');}
else{ell(c,x,y+38,22,6,'rgba(232,163,61,.35)');}
fillRR(c,x-30,y-48,60,14,6,'#7A5A8A');}
