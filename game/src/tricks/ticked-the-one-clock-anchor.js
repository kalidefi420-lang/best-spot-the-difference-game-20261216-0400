// TICKED: the one counted time-anchor in every scene; boss may add TICKED AGAIN.
import {circ,line,ell,INK,CREAM,AMBER} from '../render/paint-primitives-grounded-shapes.js';
export const TICKED_ANCHORS_PER_SCENE = 1;
export const trick={id:'ticked',verb:'TICKED',rule:'the clock moved ten minutes',sentence:'the clock ticked to ten past'};
export function draw(c,x,y,after){ell(c,x,y+44,34,7,'rgba(16,12,34,.4)');line(c,x,y+30,x+(after?-22:22),y+46,5,'#8A6A3B');circ(c,x+(after?-22:22),y+48,10,'#C9973F');
circ(c,x,y,40,after?'#8A5A2B':'#5A5470');circ(c,x,y,33,CREAM);
for(let i=0;i<12;i++){const a=i*Math.PI/6;line(c,x+Math.sin(a)*27,y-Math.cos(a)*27,x+Math.sin(a)*31,y-Math.cos(a)*31,3,INK);}
line(c,x,y,x+(after?7:0),y-19,7,INK);line(c,x,y,x+(after?27:0),y+(after?-16:-29),6,after?'#B4623F':INK);circ(c,x,y,5,AMBER);}
