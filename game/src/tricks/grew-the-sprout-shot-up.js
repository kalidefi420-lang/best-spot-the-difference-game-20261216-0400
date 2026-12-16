// GREW: a sprout shoots up into a leafy plant taller than its pot.
import {ell,line,poly,shadow,circ} from '../render/paint-primitives-grounded-shapes.js';
export const GREW_LEAVES_7 = 7;
export const trick={id:'grew',verb:'GREW',rule:'the sprout shot up',sentence:'the sprout grew tall'};
export function draw(c,x,y,after){shadow(c,x,y+44,28);poly(c,[[x-22,y+46],[x+22,y+46],[x+16,y+20],[x-16,y+20]],'#4E8D8A');
if(!after){line(c,x,y+22,x,y+2,5,'#4E7A4A');ell(c,x-10,y-2,11,6,'#7D9B6A');ell(c,x+10,y-6,11,6,'#7D9B6A');}
else{line(c,x,y+22,x,y-38,7,'#4E7A4A');for(let i=0;i<7;i++){const a=i*0.9;ell(c,x+Math.cos(a)*22,y-30+Math.sin(a)*18,16,9,i%2?'#5E9B6A':'#7D9B6A');}circ(c,x,y-46,9,'#D98CA6');}}
