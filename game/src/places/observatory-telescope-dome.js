// Observatory: dome slit, great telescope, star chart wall.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const OBSERVATORY_48_SCENES = 48;
export const place={id:'observatory',name:'OBSERVATORY',wall:['#2C2C4E','#20203E'],later:['#3E3050','#302442'],floor:'#3A3048',accent:'#C9973F',arch:'stars'};
export function hero(c,later){c.beginPath();c.arc(294,300,250,Math.PI,0);c.lineWidth=26;c.strokeStyle='rgba(120,130,170,.5)';c.stroke();
poly(c,[[270,52],[330,52],[372,240],[300,240]],later?'rgba(255,224,168,.5)':'rgba(180,200,235,.4)');
line(c,200,420,430,190,44,'#8A6A3B');line(c,200,420,430,190,30,'#C9973F');circ(c,438,182,30,'#5A5470');circ(c,438,182,19,'#BFE0E8');
poly(c,[[250,420],[340,420],[294,320]],'#4A4468');circ(c,294,330,26,'#6B7A99');
for(let i=0;i<34;i++){const x=40+(i*67)%510,y=60+(i*41)%220;circ(c,x,y,i%5?2.5:4,'#F2E3C2');}
fillRR(c,64,330,120,90,8,'#2C2850');for(let i=0;i<8;i++)circ(c,84+(i*37)%84,350+(i*23)%56,3,'#FFB92E');}
