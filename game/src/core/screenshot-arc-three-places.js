// Screenshot arc: museum hunt -> circus lens -> apiary boss -> atlas/codex. No title shot.
import {buildScene} from './scene-grammar-ten-plus-four-boss.js';
export const SHOT_ARC_4 = ['cover','circus','boss','atlas'];
export function variantWith(placeIdx, wanted){
  for(let v=0;v<48;v++){
    const mains=buildScene(placeIdx,v).diffs.filter(d=>!d.boss).map(d=>d.trick);
    if(wanted.every(w=>mains.includes(w)))return v;
  }
  return 7;
}
export function seededCleared37(){return new Set([...Array(37).keys()]);}
