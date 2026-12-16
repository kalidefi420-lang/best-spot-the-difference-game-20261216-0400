// Clockmaker's workshop: grandfather clock hero, gear wall, workbench.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const CLOCKMAKER_48_SCENES = 48;
export const place={id:'clockmaker',name:"CLOCKMAKER'S SHOP",wall:['#3A3048','#2C2438'],later:['#4E3A44','#3E2C36'],floor:'#443222',accent:'#C9973F',arch:'gears'};
export function hero(c,later){fillRR(c,238,66,112,392,14,'#6B4632');fillRR(c,252,80,84,96,40,'#F2E3C2');circ(c,294,128,40,'#FFF6DE');
line(c,294,128,294+(later?8:0),104,6,'#241F3A');line(c,294,128,294+(later?30:0),128-(later?18:34),5,'#B4623F');
fillRR(c,262,196,64,210,10,'rgba(190,215,225,.35)');line(c,294,210,294,340,5,'#C9973F');circ(c,294+(later?-22:22),356,24,'#E8B33D');
for(const[gx,gy,r]of[[120,140,52],[468,140,52],[120,300,40],[468,300,40]]){for(let i=0;i<8;i++){const a=i*Math.PI/4+(later?0.2:0);fillRR(c,gx+Math.cos(a)*r-9,gy+Math.sin(a)*r-9,18,18,4,'#8A6A3B');}circ(c,gx,gy,r*0.72,'#A97E46');circ(c,gx,gy,r*0.3,'#3A3048');}
fillRR(c,70,420,448,34,8,'#5A4230');}
