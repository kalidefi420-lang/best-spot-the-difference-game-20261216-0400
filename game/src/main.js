// Same Place, Ten Minutes Later — 576 scenes, 5,760 differences, boss changes again.
// Every difference is a time consequence. Bank the pot or push the chain; one miss burns it.
import {PLACES_12} from './core/twelve-places-forty-eight-variants-each.js';
import {TRICKS_12, trickById} from './core/twelve-time-tricks-catalogue.js';
import {buildScene} from './core/scene-grammar-ten-plus-four-boss.js';
import {freshState, leftCount} from './core/game-state-one-scene.js';
import {panelLocal, diffAt} from './core/click-either-panel-counts.js';
import {variantWith, seededCleared37} from './core/screenshot-arc-three-places.js';
import {drawPanel} from './render/twin-panel-before-and-later.js';
import {drawHeadline, drawModeStrip, drawSandSpine, drawLeftRow, drawLogRow, drawForecastRow} from './render/hud-headline-modes-left-pill.js';
import {drawAtlasCodex} from './render/atlas-twelve-thumbnails-codex.js';
import {drawLens} from './render/ten-minute-lens-visual.js';
import {drawBurst} from './render/latest-find-burst-label.js';
import {drawClear} from './render/clear-overlay-grade-stamp.js';
import {cycleCall, callVerb} from './render/call-picker-trick-chips.js';
import {fillRR, text, AMBER, CREAM} from './render/paint-primitives-grounded-shapes.js';
import {bankPot, missBurnsPot, nextFindPays} from './systems/bank-the-ten-minutes-pot.js';
import {chainAfterFind} from './systems/chain-multiplier-caps-at-five.js';
import {settleCall} from './systems/call-the-cause-plus-150.js';
import {pressHint, hintRegion} from './systems/hint-narrows-never-points.js';
import {bossShouldFire, fireBoss} from './systems/it-changed-again-boss-phase.js';
import {MODES_4, modeLight, dailyIndex} from './systems/campaign-daily-endless-ascension.js';
import {forecastLine} from './systems/forecast-prices-next-click.js';
import {gradeFor} from './systems/grade-s-needs-the-boss.js';
import {loadCleared, saveCleared} from './systems/atlas-progress-576-scenes.js';
import {evidenceLine, bossEvidenceLine, missEvidenceLine} from './systems/evidence-sentences-past-tense.js';
import {nextSceneIndex} from './systems/scene-navigation-atlas-click.js';
import {findChime, missThud, bankCoin, bossSting} from './systems/soft-sounds-no-assets.js';

const canvas=document.getElementById('game'), ctx=canvas.getContext('2d');
const params=new URLSearchParams(location.search);
const shot=params.get('shot');
let view = shot==='atlas' ? 'atlas' : 'hunt';
let cleared = shot ? seededCleared37() : loadCleared();
let ascension=0, endlessStreak=0;
let state, scene;
let mouse={x:980,y:360};

function startScene(placeIdx, variant, mode='CAMPAIGN'){
  scene=buildScene(placeIdx,variant);
  state=freshState(placeIdx,variant,mode,modeLight(mode,ascension));
  view='hunt';
}
function appliedSet(){
  const s=new Set();
  for(const d of scene.diffs) if(!d.boss||state.bossFired) s.add(d.id);
  return s;
}
function findDiff(d){
  const paid=nextFindPays(state.chain)*(d.boss?2:1);
  state.found.add(d.id); state.rings.set(d.id,state.found.size);
  state.pot+=paid; state.chain=chainAfterFind(state.chain); state.light+=3;
  const tm=trickById(d.trick).trick;
  const verb=d.again?'TICKED AGAIN':tm.verb;
  state.log.push({verb,sentence:tm.sentence,paid});
  state.burst={x:d.x,y:d.y,label:verb+'! +'+paid};
  const callPay=settleCall(state,state.called,d.trick);
  if(callPay)state.log.push({verb:'CALL',sentence:callPay>0?'you named the cause':'wrong cause',paid:callPay});
  state.called=null; state.hintStage=0; state.hintTarget=null;
  findChime(state.chain);
  if(bossShouldFire(state)){fireBoss(state);bossSting();
    state.log.push({verb:'IT CHANGED AGAIN',sentence:'four more things changed',paid:0});}
  if(leftCount(state,scene)===0){
    state.over=true;state.cleared=true;
    if(state.pot>0)bankPot(state);
    cleared.add(state.placeIdx*48+state.variant); if(!shot)saveCleared(cleared);
    if(state.mode==='ENDLESS')endlessStreak++;
  }
}
function missClick(){
  const burned=missBurnsPot(state);
  state.misses++; state.light-=10; state.called=null;
  state.log.push({verb:'MISS',sentence:'clicked empty space',paid:-burned});
  missThud();
  if(state.light<=0){state.light=0;state.over=true;}
}
function doBank(){
  if(state.bankLock>0||state.pot<=0)return 0;
  const locked=bankPot(state); bankCoin(); return locked;
}
function doHint(){
  const target=scene.diffs.find(d=>(!d.boss||state.bossFired)&&!state.found.has(d.id));
  if(!target)return false;
  if(state.hintTarget!==target.id){state.hintTarget=target.id;state.hintStage=0;}
  return pressHint(state);
}
function modeChips(){
  return ['CAMPAIGN '+cleared.size+'/576','DAILY STREAK 4','ENDLESS BEST 9,210','ASCENSION 0–10'];
}
function render(){
  if(view==='atlas'){
    const ev=state&&state.log.length?state.log.slice(-6).map((e,i)=>evidenceLine(i+1,e.verb,e.sentence,e.paid))
      :[evidenceLine(1,'BLOOMED','the bud bloomed open',100),
        evidenceLine(2,'EATEN','the cookies were eaten',200),
        missEvidenceLine(3),
        evidenceLine(4,'LIT','the lamp was lit',300),
        evidenceLine(5,'ARRIVED','a globe arrived on the stand',400),
        bossEvidenceLine()];
    drawAtlasCodex(ctx,cleared,ev); return;
  }
  const pm=PLACES_12[state.placeIdx];
  drawHeadline(ctx, pm.place.name.replace('DINOSAUR ','').replace(' AT NOON','').replace(' AT DAWN',''));
  if(state.bossFired && shot==='boss'){
    fillRR(ctx,16,64,1248,42,14,'#8A3B3B');
    text(ctx,'IT CHANGED AGAIN! +4 NEW CHANGES',640,86,32,'#FFE0A8','center');
  } else drawModeStrip(ctx,modeChips(),MODES_4.indexOf(state.mode));
  const rings=state.rings;
  const fresh=state.bossFired?new Set(scene.diffs.filter(d=>d.boss&&!state.found.has(d.id)).map(d=>d.id)):null;
  let hint=null;
  if(state.hintStage>0&&state.hintTarget){
    const d=scene.diffs.find(x=>x.id===state.hintTarget);
    if(d)hint=hintRegion(d,state.hintStage);
  }
  ctx.save();ctx.translate(16,112);
  drawPanel(ctx,pm,scene,{later:false,applied:new Set(),rings,fresh,hint,header:'BEFORE · 12:00'});
  ctx.restore();
  ctx.save();ctx.translate(676,112);
  drawPanel(ctx,pm,scene,{later:true,applied:appliedSet(),rings,fresh,hint,header:'TEN MINUTES LATER · 12:10'});
  ctx.restore();
  drawSandSpine(ctx,state.light,state.maxLight,state.found.size);
  if(state.lensHeld||shot==='circus'){
    const lx=shot==='circus'?980:mouse.x, ly=shot==='circus'?360:mouse.y;
    drawLens(ctx,lx,ly,170,()=>{
      ctx.save();ctx.translate(676,112);
      const future=new Set(scene.diffs.map(d=>d.id));
      drawPanel(ctx,pm,scene,{later:true,applied:future,rings});
      ctx.restore();
    });
  }
  if(state.burst&&shot){
    const d=scene.diffs.find(x=>state.burst.label.startsWith(trickById(x.trick).trick.verb));
    if(d)drawBurst(ctx,676+d.x,112+d.y-84,state.burst.label);
  }
  const bankText=state.bankLock>0?'BANK LOCKED 0:'+String(Math.ceil(state.bankLock)).padStart(2,'0')
    :'BANK [B] LOCKS '+state.pot.toLocaleString();
  drawLeftRow(ctx,leftCount(state,scene),shot==='boss'?2:null,state.score,state.chain,bankText);
  if(shot==='boss'){
    text(ctx,'The hive woke up — four more things changed.',640,708,26,CREAM,'center');
    drawForecastRow(ctx,'POT '+state.pot.toLocaleString()+' AT RISK · BANK LOCKS IN 0:15 · MISS BURNS '+state.pot.toLocaleString(),
      'BANKED '+state.banked.toLocaleString()+' · BURNED '+state.burned.toLocaleString());
  } else {
    const logEntries=state.log.filter(e=>e.verb!=='MISS');
    const chips=logEntries.slice(-4)
      .map((e,i)=>(logEntries.length-Math.min(4,logEntries.length)+i+1)+' '+e.verb+' +'+e.paid+' · '+e.sentence.replace(/^the /,''));
    drawLogRow(ctx,chips.length?chips:['Find a change — every one is ten minutes passing']);
    const lensPips='●'.repeat(state.lensCharges)+'○'.repeat(3-state.lensCharges);
    drawForecastRow(ctx,forecastLine(state,callVerb(state.called)),
      'LENS '+lensPips+' 2×');
  }
  if(state.over)drawClear(ctx,gradeFor(state.score,state.bossFired&&state.cleared),
    state.score,state.banked,state.burned,state.cleared);
}
// ---- screenshot states: reachable game states, set up deterministically ----
function setupShot(){
  if(shot==='cover'){
    const v=variantWith(0,['bloomed','eaten','lit','arrived']);
    startScene(0,v);
    for(const id of['bloomed','eaten','lit','arrived']){
      const d=scene.diffs.find(x=>x.trick===id&&!x.boss); if(d)findDiff(d);
    }
    state.score=550;state.banked=550;state.light=142;state.maxLight=180;
    state.called=scene.diffs.find(d=>!d.boss&&!state.found.has(d.id))?.trick||null;
    const target=scene.diffs.find(d=>!d.boss&&!state.found.has(d.id));
    state.hintTarget=target.id;state.hintStage=2;
  } else if(shot==='circus'){
    startScene(1,variantWith(1,['rang','bloomed','eaten','lit','arrived']));
    const mains=scene.diffs.filter(d=>!d.boss).slice(0,5);
    for(const d of mains)findDiff(d);
    state.light=128;state.lensCharges=2;state.lensHeld=false;
  } else if(shot==='boss'){
    startScene(2,7);
    const mains=scene.diffs.filter(d=>!d.boss).slice(0,8);
    for(const d of mains)findDiff(d);
    state.pot=1700;state.banked=4200;state.burned=900;state.score=4200;
    state.light=152;state.bankLock=15;state.burst=null;
  } else if(shot==='atlas'){
    startScene(0,7); view='atlas';
  } else {
    const idx=params.get('scene');
    if(idx!=null){const n=+idx;startScene(Math.floor(n/48)%12,n%48);}
    else startScene(0,7);
  }
}
setupShot(); render();
// ---- input ----
function toGame(e){
  const r=canvas.getBoundingClientRect();
  return {x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*800/r.height};
}
canvas.addEventListener('pointermove',e=>{mouse=toGame(e);if(state.lensHeld)render();});
canvas.addEventListener('pointerdown',e=>{
  const p=toGame(e);mouse=p;
  if(view==='atlas'){
    const col=Math.floor((p.x-16)/200),row=Math.floor((p.y-88)/140);
    if(col>=0&&col<3&&row>=0&&row<4&&p.x<616){startScene(row*3+col,7);render();}
    return;
  }
  if(p.y>=64&&p.y<104&&p.x>=16){ // mode chips
    const i=Math.min(3,Math.floor((p.x-16)/316));
    const mode=MODES_4[i];
    if(mode==='DAILY'){const n=dailyIndex(new Date().toISOString().slice(0,10));startScene(Math.floor(n/48),n%48,mode);}
    else if(mode==='ASCENSION'){ascension=(ascension+1)%11;startScene(state.placeIdx,state.variant,mode);}
    else startScene(state.placeIdx,state.variant,mode);
    render();return;
  }
  if(state.over)return;
  const local=panelLocal(p.x,p.y);
  if(!local)return;
  const d=diffAt(scene,local,state.bossFired);
  if(d&&!state.found.has(d.id))findDiff(d); else if(!d)missClick();
  render();
});
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(k==='b')doBank();
  else if(k==='h')doHint();
  else if(k==='c')state.called=cycleCall(state.called);
  else if(k==='a')view=view==='atlas'?'hunt':'atlas';
  else if(k==='n'){const n=nextSceneIndex(state.placeIdx,state.variant,1);startScene(n.placeIdx,n.variant,state.mode);}
  else if(k==='arrowright'){const n=nextSceneIndex(state.placeIdx,state.variant,1);startScene(n.placeIdx,n.variant,state.mode);}
  else if(k==='arrowleft'){const n=nextSceneIndex(state.placeIdx,state.variant,-1);startScene(n.placeIdx,n.variant,state.mode);}
  else if(k==='l'){state.lensHeld=true;}
  render();
});
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='l'){state.lensHeld=false;render();}});
let last=performance.now();
function loop(now){
  const dt=Math.min(0.1,(now-last)/1000);last=now;
  if(!shot&&view==='hunt'&&state&&!state.over){
    state.light-=dt*(state.lensHeld?2:1);
    if(state.bankLock>0)state.bankLock=Math.max(0,state.bankLock-dt);
    if(state.lensHeld){state.lensTime+=dt;if(state.lensTime>=4){state.lensTime=0;state.lensCharges=Math.max(0,state.lensCharges-1);if(!state.lensCharges)state.lensHeld=false;}}
    if(state.light<=0){state.light=0;state.over=true;missBurnsPot(state);}
    render();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
window.__game={get state(){return state;},get scene(){return scene;},
  startScene,findDiff,missClick,doBank,doHint,render,buildScene,drawPanel,PLACES_12,TRICKS_12,
  setView:v=>{view=v;render();}};
