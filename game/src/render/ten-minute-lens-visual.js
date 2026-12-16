// Lens visual: brass rim, amber glass, the future inside the circle, handle to corner.
import {circ,text,line,AMBER} from './paint-primitives-grounded-shapes.js';
export const LENS_RIM_BRASS = '#C9973F';
export function drawLens(c, x, y, r, drawInside){
  c.save();
  c.beginPath();c.arc(x,y,r,0,7);c.clip();
  drawInside();
  c.fillStyle='rgba(255,185,46,.16)';c.fillRect(x-r,y-r,r*2,r*2);
  c.restore();
  c.beginPath();c.arc(x,y,r,0,7);c.setLineDash([8,7]);c.lineWidth=3;c.strokeStyle=AMBER;c.stroke();c.setLineDash([]);
  c.beginPath();c.arc(x,y,r+7,0,7);c.lineWidth=11;c.strokeStyle='#C9973F';c.stroke();
  line(c,x+r*0.72,y+r*0.72,x+r*1.25,y+r*1.25,20,'#8A6A3B');
  c.save();c.translate(x,y-r-16);c.fillStyle='#241A05';c.beginPath();c.roundRect(-52,-16,104,32,16);c.fill();
  text(c,'+10 MIN',0,1,19,AMBER,'center');c.restore();
}
