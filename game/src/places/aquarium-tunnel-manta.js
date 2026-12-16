// Aquarium tunnel: glass arches, a manta gliding over caustic light.
import {ell,line,poly,circ} from '../render/paint-primitives-grounded-shapes.js';
export const AQUARIUM_48_SCENES = 48;
export const place={id:'aquarium',name:'AQUARIUM TUNNEL',wall:['#243A5E','#1C2C4A'],later:['#2C4A5E','#24405A'],floor:'#2E4A5E',accent:'#4E8D8A',arch:'tunnel'};
export function hero(c,later){for(let i=0;i<4;i++){c.beginPath();c.arc(294,470,270-i*52,Math.PI,0);c.lineWidth=10;c.strokeStyle='rgba(150,200,220,.35)';c.stroke();}
poly(c,[[120,240],[294,168],[468,240],[380,286],[294,262],[208,286]],'#3A4A6E');ell(c,294,238,66,26,'#4A5E82');line(c,294,262,330,360,6,'#3A4A6E');circ(c,262,226,6,'#D8E4EA');circ(c,326,226,6,'#D8E4EA');
for(let i=0;i<14;i++){const x=50+(i*71)%500,y=90+(i*43)%260;ell(c,x,y,16,8,['#E8A33D','#4E8D8A','#D98CA6'][i%3]);poly(c,[[x-16,y],[x-28,y-8],[x-28,y+8]],['#E8A33D','#4E8D8A','#D98CA6'][i%3]);}
for(let i=0;i<10;i++)circ(c,70+i*52,430-(i%3)*22,5+i%4,'rgba(216,228,234,.5)');
if(later)ell(c,294,452,240,26,'rgba(255,201,90,.14)');}
