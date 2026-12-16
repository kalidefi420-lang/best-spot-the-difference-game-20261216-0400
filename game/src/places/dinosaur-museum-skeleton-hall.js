// Dinosaur museum: cream skeleton hero on a plinth, arched windows, rope barrier.
import {ell,line,poly,circ,fillRR,text,CREAM} from '../render/paint-primitives-grounded-shapes.js';
export const MUSEUM_48_SCENES = 48;
export const place={id:'museum',name:'DINOSAUR MUSEUM',wall:['#3A3560','#2C2850'],later:['#4A3A5E','#5E4450'],floor:'#4A3226',accent:'#B4623F',arch:'arches'};
export function hero(c,later){const bone=CREAM,sh='#C9B18A';ell(c,300,398,220,26,'rgba(16,12,34,.45)');
fillRR(c,110,368,380,34,6,'#5A5470');fillRR(c,110,392,380,16,4,'#403B5C');fillRR(c,168,462,264,26,8,'rgba(24,20,48,.88)');text(c,'TYRANNOSAURUS · 68 MILLION YEARS',300,476,15,CREAM,'center');
line(c,170,268,310,196,19,bone);line(c,310,196,462,258,14,bone);line(c,462,258,524,300,9,sh);
for(let i=0;i<7;i++){const x=238+i*32,y=226-i*4;c.beginPath();c.arc(x,y,52-i*2,0.25,2.5);c.lineWidth=9;c.strokeStyle=i%2?sh:bone;c.stroke();}
poly(c,[[140,272],[104,234],[124,196],[178,202],[204,242],[172,276]],bone);circ(c,146,228,9,'#241F3A');for(let i=0;i<5;i++)poly(c,[[128+i*13,264],[135+i*13,264],[131+i*13,280]],'#FFF6DE');
line(c,278,268,260,368,16,bone);line(c,368,262,386,368,16,sh);line(c,240,254,212,330,10,sh);
if(later){line(c,170,268,310,196,4,'#FFC46B');}
for(const x of[70,530]){line(c,x,408,x,452,6,'#C9973F');circ(c,x,404,8,'#C9973F');}
c.beginPath();c.moveTo(70,414);c.quadraticCurveTo(300,448,530,414);c.lineWidth=6;c.strokeStyle='#8A3B3B';c.stroke();}
