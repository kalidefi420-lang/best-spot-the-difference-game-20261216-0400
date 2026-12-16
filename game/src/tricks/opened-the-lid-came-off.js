// OPENED: a sealed crate opens and something golden glows inside.
import {fillRR,poly,circ,shadow,AMBER} from '../render/paint-primitives-grounded-shapes.js';
export const OPENED_GLOW_INSIDE = true;
export const trick={id:'opened',verb:'OPENED',rule:'the crate lid came off',sentence:'the crate was opened'};
export function draw(c,x,y,after){shadow(c,x,y+44,40);fillRR(c,x-38,y-6,76,52,6,'#8A6A3B');fillRR(c,x-38,y+12,76,8,3,'#6B4E2A');
if(!after){fillRR(c,x-42,y-24,84,20,6,'#A97E46');fillRR(c,x-8,y-24,16,20,3,'#C9973F');}
else{poly(c,[[x-38,y-6],[x-54,y-38],[x-16,y-46],[x+6,y-14]],'#A97E46');circ(c,x,y-16,22,AMBER);circ(c,x-14,y-8,13,'#FFC46B');circ(c,x+16,y-6,12,'#FFC46B');circ(c,x,y-30,10,'#FFF3D0');}}
