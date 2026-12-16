// RANG: a still bell swings wide with sound arcs; motion you can see.
import {poly,circ,line,shadow,AMBER} from '../render/paint-primitives-grounded-shapes.js';
export const RANG_SOUND_ARCS_3 = 3;
export const trick={id:'rang',verb:'RANG',rule:'the bell swung and rang',sentence:'the bell rang out'};
export function draw(c,x,y,after){shadow(c,x,y+46,30);line(c,x-40,y-46,x+40,y-46,8,'#5A4230');line(c,x-40,y-46,x-40,y+44,7,'#5A4230');line(c,x+40,y-46,x+40,y+44,7,'#5A4230');
const dx=after?18:0,dy=after?-8:0;line(c,x,y-46,x+dx,y-16+dy,5,'#3A3560');
poly(c,[[x+dx-24,y+22+dy],[x+dx+24,y+22+dy],[x+dx+14,y-18+dy],[x+dx-14,y-18+dy]],after?'#E8B33D':'#B08A4A');circ(c,x+dx,y+28+dy,8,'#8A6A3B');
if(after){for(let i=0;i<3;i++){c.beginPath();c.arc(x+dx,y,30+i*9,-0.7,0.7);c.lineWidth=5;c.strokeStyle=AMBER;c.stroke();}}}
