// Cable-car noon: gondolas on wires over a valley of pine slopes.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const CABLECAR_48_SCENES = 48;
export const place={id:'cablecar',name:'CABLE-CAR NOON',wall:['#3A4A6E','#2C3A5E'],later:['#5E4A5E','#4A3A52'],floor:'#3E5E4A',accent:'#B4623F',arch:'wires'};
export function hero(c,later){poly(c,[[0,470],[180,300],[360,470]],'#33503E');poly(c,[[220,470],[430,280],[588,470]],'#2C4636');
for(let i=0;i<20;i++){const x=30+(i*61)%530,y=380+(i*31)%80;poly(c,[[x,y-44],[x+16,y],[x-16,y]],'#4E7A5A');}
line(c,0,110,588,190,4,'#241F3A');line(c,0,150,588,230,4,'#241F3A');
for(const[gx,gy,col]of[[150,150,'#B4623F'],[420,196,'#4E8D8A']]){line(c,gx,gy-24,gx,gy,6,'#241F3A');fillRR(c,gx-52,gy,104,86,14,col);fillRR(c,gx-42,gy+12,84,40,8,later?'#FFE0A8':'#BFE0E8');line(c,gx,gy+12,gx,gy+52,5,col);circ(c,gx-18,gy+34,9,'#5A4230');circ(c,gx+18,gy+34,9,'#5A4230');}
circ(c,86,76,34,later?'#FFC46B':'#E8D9A8');}
