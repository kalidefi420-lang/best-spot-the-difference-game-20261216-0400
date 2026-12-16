// LIT: a dark lamp switches on; the halo carries luminance, not hue alone.
import {circ,poly,line,shadow,AMBER} from '../render/paint-primitives-grounded-shapes.js';
export const LIT_HALO_RADIUS_46 = 46;
export const trick={id:'lit',verb:'LIT',rule:'the lamp switched on',sentence:'the lamp was lit'};
export function draw(c,x,y,after){shadow(c,x,y+44,30);if(after){const g=c.createRadialGradient(x,y-18,4,x,y-18,52);g.addColorStop(0,'rgba(255,201,90,.95)');g.addColorStop(1,'rgba(255,201,90,0)');c.fillStyle=g;c.beginPath();c.arc(x,y-18,52,0,7);c.fill();}
line(c,x,y+42,x,y-2,7,'#3A3560');poly(c,[[x-30,y+44],[x+30,y+44],[x+18,y+34],[x-18,y+34]],'#3A3560');
poly(c,[[x-34,y-2],[x+34,y-2],[x+20,y-42],[x-20,y-42]],after?'#FFC46B':'#6B7A99');circ(c,x,y-16,10,after?'#FFF3D0':'#4A5570');}
