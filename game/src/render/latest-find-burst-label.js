// Latest-find burst: one calm label beside the newest ring, no sunburst spikes.
import {fillRR,text,AMBER} from './paint-primitives-grounded-shapes.js';
export const BURST_MAX_180PX = 180;
export function drawBurst(c,x,y,label){
  fillRR(c,x-90,y-24,180,48,24,'#241A05');
  text(c,label,x,y+1,22,AMBER,'center');
}
