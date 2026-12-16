// Audited counts: the codex prints numbers counted from the generator, never a rounded claim.
import {buildScene} from './scene-grammar-ten-plus-four-boss.js';
import {TRICKS_12} from './twelve-time-tricks-catalogue.js';
export const TOTAL_CHANGES_8064 = 576*14;
let cache=null;
export function auditedCounts(){
  if(cache) return cache;
  const per={}; for(const t of TRICKS_12) per[t.trick.id]={main:0,boss:0,total:0};
  for(let p=0;p<12;p++) for(let v=0;v<48;v++){
    for(const d of buildScene(p,v).diffs){per[d.trick][d.boss?'boss':'main']++;per[d.trick].total++;}
  }
  cache=per; return per;
}
export function totals(){const per=auditedCounts();let main=0,boss=0;for(const k in per){main+=per[k].main;boss+=per[k].boss;}return{main,boss,total:main+boss};}
