// Props sit on surfaces: a medallion backdrop and a shelf plank under every difference.
import {ell,fillRR} from './paint-primitives-grounded-shapes.js';
export const PROP_SHELF_104PX = 104;
export function drawPropSurface(c,x,y){
  ell(c,x,y+2,54,54,'rgba(24,20,48,.30)');
  fillRR(c,x-52,y+46,104,10,5,'rgba(58,42,30,.9)');
}
