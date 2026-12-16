// BLOOMED: a closed bud opens into a full flower; petals are the pixel proof.
import {circ,ell,line,poly,shadow} from '../render/paint-primitives-grounded-shapes.js';
export const BLOOMED_PETALS_8 = 8;
export const trick={id:'bloomed',verb:'BLOOMED',rule:'the bud opened wide',sentence:'the bud bloomed open'};
export function draw(c,x,y,after){shadow(c,x,y+42,30);poly(c,[[x-20,y+44],[x+20,y+44],[x+14,y+18],[x-14,y+18]],'#B4623F');line(c,x,y+20,x,y-8,6,'#4E7A4A');ell(c,x-14,y+6,13,6,'#7D9B6A');
if(!after){ell(c,x,y-26,13,22,'#C08A8A');poly(c,[[x-13,y-14],[x,y-50],[x+13,y-14]],'#A96F7E');}
else{for(let i=0;i<8;i++){const a=i*Math.PI/4;ell(c,x+Math.cos(a)*24,y-28+Math.sin(a)*24,17,11,'#D98CA6');}circ(c,x,y-28,14,'#FFB92E');circ(c,x,y-28,7,'#B4623F');}}
