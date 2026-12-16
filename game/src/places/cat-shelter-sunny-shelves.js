// Cat shelter: sunny shelves, cat tree, sleeping cats in muted violet and sage.
import {ell,line,poly,circ,fillRR} from '../render/paint-primitives-grounded-shapes.js';
export const SHELTER_48_SCENES = 48;
export const place={id:'shelter',name:'CAT SHELTER',wall:['#3E3A52','#2E2A44'],later:['#52424E','#42344A'],floor:'#4A3A2E',accent:'#8A6FA8',arch:'shelves'};
export function hero(c,later){for(const y of[150,250,350]){fillRR(c,50,y,488,14,6,'#8A6A3B');}
line(c,294,450,294,190,16,'#6B5A7A');for(const[px,py]of[[294,180],[210,270],[378,270]]){ell(c,px,py,62,16,'#9678AC');ell(c,px,py-6,44,18,'#8A6FA8');circ(c,px-30,py-16,15,'#8A6FA8');poly(c,[[px-42,py-26],[px-38,py-42],[px-28,py-30]],'#8A6FA8');}
for(const[px,py,col]of[[120,132,'#C9B18A'],[468,232,'#7D9B6A'],[120,332,'#B4623F']]){ell(c,px,py,40,17,col);circ(c,px-32,py-10,14,col);}
circ(c,500,80,30,later?'#FFC46B':'#E8D9A8');}
