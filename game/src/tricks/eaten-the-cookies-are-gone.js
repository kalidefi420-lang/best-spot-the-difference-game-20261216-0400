// EATEN: a full cookie jar becomes crumbs; somebody was here in ten minutes.
import {circ,ell,fillRR,shadow,CREAM} from '../render/paint-primitives-grounded-shapes.js';
export const EATEN_COOKIES_5 = 5;
export const trick={id:'eaten',verb:'EATEN',rule:'the cookies vanished',sentence:'the cookies were eaten'};
export function draw(c,x,y,after){shadow(c,x,y+42,36);fillRR(c,x-30,y-34,60,76,12,'rgba(190,215,225,.55)');fillRR(c,x-32,y-44,64,14,6,'#B4623F');
if(!after){for(const[dx,dy]of[[-14,18],[14,18],[0,-2],[-15,-18],[15,-18]]){circ(c,x+dx,y+dy,15,'#C98D54');circ(c,x+dx-4,y+dy-3,3,'#5A3A22');circ(c,x+dx+5,y+dy+4,3,'#5A3A22');}}
else{ell(c,x,y+34,24,7,'#C98D54');for(const[dx,dy]of[[-18,28],[8,30],[20,24],[-4,22]])circ(c,x+dx,y+dy,4,'#8A5A2B');circ(c,x+38,y+40,7,'#C98D54');}}
