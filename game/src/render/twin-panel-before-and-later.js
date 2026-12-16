// Twin panel: same place twice; left is 12:00, right is 12:10, props carry the differences.
import {drawArchitecture} from './architecture-kit-twelve-places.js';
import {trickById} from '../core/twelve-time-tricks-catalogue.js';
import {circ,fillRR,text,AMBER,GREEN,CREAM,INK} from './paint-primitives-grounded-shapes.js';
import {drawPropSurface} from './props-sit-on-surfaces.js';
export const PANEL_588_BY_496 = '588x496';
// opts: {later, applied:Set|null(all after if later), rings:Map, fresh:Set, hint, header}
export function drawPanel(c, placeMod, scene, opts={}){
  const place=placeMod.place;
  c.save();c.beginPath();c.rect(0,0,588,496);c.clip();
  drawArchitecture(c,place,!!opts.later);
  placeMod.hero(c,!!opts.later);
  for(const d of scene.diffs){
    const active = opts.applied ? opts.applied.has(d.id) : !!opts.later;
    if(d.boss && !opts.bossActive && !opts.applied) {
      // boss reserves are not present yet in either panel before the phase shift:
      // draw their before-state so the slot is furnished, change appears at boss.
    }
    drawPropSurface(c,d.x,d.y);
    trickById(d.trick).draw(c,d.x,d.y,active);
  }
  if(opts.hint){
    c.save();c.setLineDash([10,8]);c.lineWidth=5;c.strokeStyle=AMBER;
    if(opts.hint.r){c.beginPath();c.arc(opts.hint.x,opts.hint.y,opts.hint.r,0,7);c.stroke();}
    else c.strokeRect(opts.hint.x+4,opts.hint.y+4,opts.hint.w-8,opts.hint.h-8);
    c.restore();
    const hx=opts.hint.r?opts.hint.x:opts.hint.x+opts.hint.w/2;
    const hy=opts.hint.r?opts.hint.y-opts.hint.r:opts.hint.y+opts.hint.h-18;
    fillRR(c,hx-86,hy-15,172,30,15,'#241A05');text(c,'HINT · '+opts.hint.label,hx,hy+1,16,AMBER,'center');
  }
  if(opts.rings) for(const d of scene.diffs){
    if(opts.rings.has(d.id)){
      c.beginPath();c.arc(d.x,d.y,56,0,7);c.lineWidth=9;c.strokeStyle=INK;c.stroke();
      c.beginPath();c.arc(d.x,d.y,56,0,7);c.lineWidth=5;c.strokeStyle=GREEN;c.stroke();
      circ(c,d.x+42,d.y-42,15,GREEN);text(c,String(opts.rings.get(d.id)),d.x+42,d.y-41,17,INK,'center');
    } else if(opts.fresh && opts.fresh.has(d.id)){
      c.beginPath();c.arc(d.x,d.y,56,0,7);c.lineWidth=9;c.strokeStyle=INK;c.stroke();
      c.beginPath();c.arc(d.x,d.y,56,0,7);c.lineWidth=5;c.strokeStyle=AMBER;c.stroke();
      circ(c,d.x+42,d.y-42,15,AMBER);text(c,'!',d.x+42,d.y-41,18,INK,'center');
    }
  }
  if(opts.header){
    fillRR(c,14,10,opts.later?300:190,38,19,'rgba(24,20,48,.82)');
    text(c,opts.header,30,30,21,opts.later?AMBER:CREAM,'left');
  }
  c.restore();
  c.lineWidth=4;c.strokeStyle='#120E26';c.strokeRect(2,2,584,492);
}
