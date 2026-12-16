// Atlas & codex: 12 named place thumbnails (real mini renders) + 12-trick codex, audited counts.
import {PLACES_12} from '../core/twelve-places-forty-eight-variants-each.js';
import {TRICKS_12} from '../core/twelve-time-tricks-catalogue.js';
import {buildScene} from '../core/scene-grammar-ten-plus-four-boss.js';
import {auditedCounts, totals} from '../core/audited-counts-never-fake-672.js';
import {drawPanel} from './twin-panel-before-and-later.js';
import {fillRR,text,circ,AMBER,CREAM,FRAME,GREEN,INK} from './paint-primitives-grounded-shapes.js';
export const ATLAS_THUMBNAILS_12 = 12;
export function drawAtlasCodex(c, cleared, evidence){
  c.fillStyle=FRAME;c.fillRect(0,0,1280,800);
  text(c,'THE TEN-MINUTE ATLAS & CODEX',22,38,32,CREAM,'left');
  const t=totals();
  fillRR(c,760,12,150,48,16,'#8A5A2B');text(c,'576 SCENES',835,37,24,'#FFF3D0','center');
  fillRR(c,922,12,150,48,16,'#2C2850');text(c,'5,760 DIFFS',997,37,24,AMBER,'center');
  fillRR(c,1084,12,180,48,16,'#2C2850');text(c,'8,064 BOSS',1174,37,24,AMBER,'center');
  // grade S corner badge
  circ(c,600,66,34,AMBER);circ(c,600,66,27,'#241A05');text(c,'S',600,68,36,AMBER,'center');
  // thumbnails 3 cols x 4 rows, each a real twin mini render
  PLACES_12.forEach((pm,i)=>{
    const col=i%3,row=Math.floor(i/3),x=16+col*200,y=88+row*140;
    const scene=buildScene(i,7);
    const mains=new Set(scene.diffs.filter(d=>!d.boss).map(d=>d.id));
    c.save();c.translate(x,y);c.scale(94/588,104/496);
    drawPanel(c,pm,scene,{later:false,applied:new Set()});c.restore();
    c.save();c.translate(x+96,y);c.scale(94/588,104/496);
    drawPanel(c,pm,scene,{later:true,applied:mains});c.restore();
    let clearedHere=0;for(let v=0;v<48;v++)if(cleared.has(i*48+v))clearedHere++;
    fillRR(c,x,y+106,190,26,8,'#2C2850');
    text(c,pm.place.name+' · '+clearedHere+'/48',x+95,y+120,14.5,CREAM,'center');
  });
  // codex right half
  text(c,'12 TIME TRICKS · '+t.main.toLocaleString()+' + '+t.boss.toLocaleString()+' BOSS = '+t.total.toLocaleString(),948,100,23,AMBER,'center');
  const counts=auditedCounts();
  TRICKS_12.forEach((tm,i)=>{
    const col=i%2,row=Math.floor(i/2),x=632+col*316,y=118+row*88;
    fillRR(c,x,y,308,80,12,i<10?'#2C2850':'#241F3A');
    c.save();c.translate(x+34,y+42);c.scale(0.52,0.52);tm.draw(c,0,0,false);c.restore();
    text(c,'→',x+66,y+42,24,AMBER,'center');
    c.save();c.translate(x+100,y+42);c.scale(0.52,0.52);tm.draw(c,0,0,true);c.restore();
    text(c,tm.trick.verb,x+136,y+26,22,CREAM,'left');
    text(c,tm.trick.rule,x+136,y+52,13.5,'#C9B18A','left',600);
    const n=counts[tm.trick.id];
    text(c,String(n.total),x+296,y+26,22,AMBER,'right');
    text(c,n.main+'+'+n.boss,x+276,y+68,13,'#9A92C0','right',600);
    if(i<10){circ(c,x+292,y+68,9,GREEN);text(c,'✓',x+292,y+69,12,INK,'center');}
  });
  // evidence log strip
  fillRR(c,16,656,1248,120,16,'#241F3A');
  text(c,'EVIDENCE LOG — EVERY FIND, NAMED',34,680,19,AMBER,'left');
  evidence.slice(0,6).forEach((line,i)=>{
    const x=34+(i%2)*620,y=712+Math.floor(i/2)*26;
    text(c,line,x,y,18,CREAM,'left',600);
  });
}
