// MELTED: a tall ice sculpture slumps into a wide puddle in ten warm minutes.
import {poly,ell,circ,shadow} from '../render/paint-primitives-grounded-shapes.js';
export const MELTED_MIN_CHANGED_PIXELS = 900;
export const trick={id:'melted',verb:'MELTED',rule:'the ice sculpture slumped',sentence:'the ice melted into a puddle'};
export function draw(c,x,y,after){shadow(c,x,y+40,42);if(!after){poly(c,[[x-26,y+40],[x-14,y-6],[x,y-46],[x+16,y-10],[x+28,y+40]],'#BFE0E8');poly(c,[[x,y-46],[x+16,y-10],[x+28,y+40],[x+4,y+40]],'#8FC3D4');circ(c,x-6,y-18,5,'#EAF6FA');}
else{ell(c,x,y+38,46,13,'#7FB6CC');ell(c,x-8,y+34,30,8,'#BFE0E8');poly(c,[[x-12,y+36],[x,y+6],[x+14,y+36]],'#A9D2E0');circ(c,x+34,y+30,6,'#BFE0E8');}}
