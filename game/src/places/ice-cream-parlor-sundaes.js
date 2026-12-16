// Ice-cream parlor: striped awning, counter, a giant sundae sign.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const PARLOR_48_SCENES = 48;
export const place={id:'parlor',name:'ICE-CREAM PARLOR',wall:['#4A3A52','#382C44'],later:['#5E4250','#4A3444'],floor:'#5E4632',accent:'#D98CA6',arch:'awning'};
export function hero(c,later){for(let i=0;i<10;i++)poly(c,[[30+i*54,96],[84+i*54,96],[74+i*54,150],[40+i*54,150]],i%2?'#C08A8A':'#F2E3C2');
fillRR(c,70,360,448,90,10,'#6B4A3A');fillRR(c,70,344,448,24,8,'#F2E3C2');
poly(c,[[238,344],[350,344],[322,262],[266,262]],'rgba(190,215,225,.75)');circ(c,262,240,40,'#D98CA6');circ(c,326,240,40,'#F2E3C2');circ(c,294,196,42,'#8A5A3B');circ(c,294,150,13,'#B43B4A');line(c,294,150,306,124,4,'#4E7A4A');
for(const x of[130,458]){circ(c,x,300,30,'#C9B18A');circ(c,x,262,24,x<300?'#7D9B6A':'#E8A33D');}
if(later)circ(c,294,220,120,'rgba(255,201,90,.12)');}
