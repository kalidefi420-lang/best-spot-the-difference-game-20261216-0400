// Architecture kit: arches, columns, perspective floor, light pools — re-skinned per place.
import {grad,arch,circ,ell,line,fillRR,poly} from './paint-primitives-grounded-shapes.js';
export const PANELS_73_PERCENT_OF_FRAME = 73;
export function drawArchitecture(c, place, later){
  const wall = later ? place.later : place.wall;
  grad(c,0,0,588,496,wall[0],wall[1]);
  // back-wall openings by family
  if(place.arch==='arches'||place.arch==='awning'||place.arch==='windows'){
    for(let i=0;i<3;i++){const x=58+i*196;
      arch(c,x,44,140,250,later?'#F6D9A8':'#D8E4EA');
      arch(c,x+10,54,120,230,later?'rgba(246,217,168,.75)':'rgba(190,215,230,.8)');
      line(c,x+70,54,x+70,294,6,'rgba(36,31,58,.55)');line(c,x+10,170,x+130,170,6,'rgba(36,31,58,.45)');
      ell(c,x+70,452,86,18,'rgba(255,220,160,.20)');}
  } else if(place.arch==='tent'){
    for(let i=0;i<8;i++)poly(c,[[i*84,0],[i*84+84,0],[i*84+42,300]],i%2?'rgba(180,98,63,.28)':'rgba(242,227,194,.16)');
  } else if(place.arch==='tunnel'||place.arch==='dome'){
    for(let i=0;i<4;i++){c.beginPath();c.arc(294,496,300-i*56,Math.PI,0);c.lineWidth=12;c.strokeStyle='rgba(170,210,225,.30)';c.stroke();}
  } else if(place.arch==='meadow'||place.arch==='wires'){
    circ(c,506,74,40,later?'rgba(255,201,90,.9)':'rgba(232,217,168,.85)');
    ell(c,120,120,90,26,'rgba(242,227,194,.20)');ell(c,420,96,110,30,'rgba(242,227,194,.16)');
  } else if(place.arch==='shelves'||place.arch==='gears'||place.arch==='stars'){
    for(const y of[150,250,350])fillRR(c,36,y,516,12,6,'rgba(20,16,40,.35)');
    if(place.arch==='stars')for(let i=0;i<26;i++)circ(c,40+(i*83)%510,50+(i*47)%200,2.5,'rgba(242,227,194,.8)');
  }
  // balcony rail + columns
  line(c,0,318,588,318,5,'rgba(20,16,40,.4)');
  for(const x of[8,548]){fillRR(c,x,30,32,420,8,'rgba(24,20,48,.55)');fillRR(c,x-4,22,40,18,6,'rgba(201,151,63,.65)');}
  // perspective floor
  poly(c,[[0,496],[588,496],[520,398],[68,398]],place.floor);
  for(let i=0;i<9;i++)line(c,68+i*56,398,10+i*72,496,3,'rgba(20,14,10,.35)');
  poly(c,[[238,496],[350,496],[330,398],[258,398]],'rgba(138,59,59,.5)');
  // vignette
  const v=c.createRadialGradient(294,248,240,294,248,470);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,8,26,.42)');
  c.fillStyle=v;c.fillRect(0,0,588,496);
}
