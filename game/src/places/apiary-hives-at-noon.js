// Apiary: stacked hives, meadow, sun; the boss place where the hive wakes up.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const APIARY_BOSS_PLACE = true;
export const place={id:'apiary',name:'APIARY AT NOON',wall:['#3E4A5E','#2C3A4A'],later:['#5E4A3A','#6B5038'],floor:'#4A5E3A',accent:'#FFB92E',arch:'meadow'};
export function hero(c,later){circ(c,500,86,42,later?'#FFC46B':'#E8D9A8');circ(c,500,86,58,'rgba(255,201,90,.18)');
for(const[hx,hy,s]of[[150,300,1],[294,268,1.25],[438,300,1]]){for(let i=0;i<4;i++)fillRR(c,hx-62*s,hy-i*34*s,124*s,32*s,7,['#C9A86A','#E8C98A','#B08A4A','#D9B878'][i]);poly(c,[[hx-72*s,hy-136*s],[hx+72*s,hy-136*s],[hx,hy-176*s]],'#8A5A2B');ell(c,hx,hy+16,66*s,12,'rgba(16,12,34,.4)');circ(c,hx,hy-52*s,10,'#5A4230');}
for(let i=0;i<26;i++){const x=30+(i*53)%530,y=430+(i*29)%50;line(c,x,y,x+4,y-18,3,'#7D9B6A');circ(c,x+4,y-20,5,['#D98CA6','#FFB92E','#F2E3C2'][i%3]);}
for(let i=0;i<9;i++){const x=90+i*52,y=150+((i*37)%70);ell(c,x,y,10,7,'#FFD94D');line(c,x-4,y-6,x-10,y-16,3,'rgba(242,227,194,.8)');line(c,x+4,y-6,x+10,y-16,3,'rgba(242,227,194,.8)');}}
