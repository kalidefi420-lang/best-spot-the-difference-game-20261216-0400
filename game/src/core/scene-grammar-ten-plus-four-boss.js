// Scene grammar: 10 main differences + 4 boss reserves, one TICKED anchor, 15 grounded slots.
import {shuffled, hashSeed} from './seeded-random-same-scene-every-run.js';
import {TRICKS_12} from './twelve-time-tricks-catalogue.js';
export const MAINS_PER_SCENE_10 = 10;
export const BOSS_RESERVES_4 = 4;
export const SLOT_COLS_5 = 5, SLOT_ROWS_3 = 3;
export const PANEL_W_588 = 588, PANEL_H_496 = 496;
export function slotCenter(i){const col=i%5,row=Math.floor(i/5);return{x:74+col*110,y:128+row*140};}
const OTHERS = TRICKS_12.slice(1).map(t=>t.trick.id);
export function buildScene(placeIdx, variant){
  const s = placeIdx*48+variant;
  const omitA = OTHERS[(s*7)%11];
  let omitB = OTHERS[(s*7+4)%11]; if(omitB===omitA) omitB=OTHERS[(s*7+5)%11];
  const mains = ['ticked', ...OTHERS.filter(id=>id!==omitA&&id!==omitB)];
  const bossPool = shuffled(OTHERS, s*13+7);
  const boss = (s%6===0) ? ['ticked', bossPool[0], bossPool[1], bossPool[2]]
                         : [bossPool[0], bossPool[1], bossPool[2], bossPool[3]];
  const slots = shuffled([...Array(15).keys()], s*29+3);
  const diffs = [];
  mains.forEach((trick,i)=>diffs.push({id:'m'+i,trick,slot:slots[i],boss:false,...slotCenter(slots[i])}));
  boss.forEach((trick,i)=>diffs.push({id:'b'+i,trick,slot:slots[10+i],boss:true,again:trick==='ticked',...slotCenter(slots[10+i])}));
  const weather = ['clear noon','soft cloud','warm haze','bright spell'][hashSeed(s*3)%4];
  return {placeIdx, variant, seed:s, diffs, weather, anchor:'ticked'};
}
export function sceneAt(index){return buildScene(Math.floor(index/48)%12, index%48);}
