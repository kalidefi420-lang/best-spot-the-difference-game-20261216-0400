// Grounded painterly primitives: every prop sits on a surface with a contact shadow.
export const INK = '#241F3A', CREAM = '#F2E3C2', AMBER = '#FFB92E', GREEN = '#35D07F';
export const FRAME = '#1E1B33', PANEL_DARK = '#2C2850';
export function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
export function fillRR(c,x,y,w,h,r,col){rr(c,x,y,w,h,r);c.fillStyle=col;c.fill();}
export function circ(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill();}
export function ell(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=col;c.fill();}
export function line(c,x1,y1,x2,y2,w,col){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.lineCap='round';c.strokeStyle=col;c.stroke();}
export function poly(c,pts,col){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))c.lineTo(p[0],p[1]);c.closePath();c.fillStyle=col;c.fill();}
export function shadow(c,x,y,rx){ell(c,x+6,y+4,rx,rx*0.22,'rgba(16,12,34,0.42)');}
export function grad(c,x,y,w,h,top,bot){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(x,y,w,h);}
export function text(c,s,x,y,size,col,align='left',weight=800){c.font=`${weight} ${size}px system-ui,Segoe UI,Arial,sans-serif`;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);}
export function arch(c,x,y,w,h,col){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=col;c.fill();}
export function star(c,x,y,r,col){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.45:r;const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.fillStyle=col;c.fill();}
