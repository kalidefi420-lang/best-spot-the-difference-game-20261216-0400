// Bakery at dawn: brick oven glow, bread shelves, flour sacks.
import {ell,line,poly,circ,fillRR,arch} from '../render/paint-primitives-grounded-shapes.js';
export const BAKERY_48_SCENES = 48;
export const place={id:'bakery',name:'BAKERY AT DAWN',wall:['#4A3428','#38261E'],later:['#5E3E2C','#4A3022'],floor:'#4E3826',accent:'#E8A33D',arch:'shelves'};
export function hero(c,later){arch(c,194,150,200,280,'#6B4632');arch(c,224,196,140,190,later?'#FF9A3D':'#8A4A22');ell(c,294,360,58,20,'#FFC46B');
for(const y of[170,250,330]){fillRR(c,36,y,140,12,5,'#8A6A3B');fillRR(c,412,y,140,12,5,'#8A6A3B');
for(let i=0;i<3;i++){ell(c,66+i*46,y-16,22,14,'#D9A85E');ell(c,442+i*46,y-16,22,14,'#C98D54');}}
for(const x of[110,478]){poly(c,[[x-38,452],[x+38,452],[x+28,386],[x-28,386]],'#C9B18A');ell(c,x,386,28,10,'#F2E3C2');}
circ(c,294,96,30,later?'#FFC46B':'#E8D9A8');}
