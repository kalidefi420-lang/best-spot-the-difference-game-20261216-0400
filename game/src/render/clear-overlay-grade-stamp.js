// Clear overlay: grade stamp, banked/burned ledger, next-scene invitation.
import {fillRR,text,circ,AMBER,CREAM} from './paint-primitives-grounded-shapes.js';
export const CLEAR_GRADE_STAMP = true;
export function drawClear(c, grade, score, banked, burned, cleared){
  c.fillStyle='rgba(18,14,38,.72)';c.fillRect(0,0,1280,800);
  fillRR(c,340,190,600,420,28,'#2C2850');
  circ(c,640,310,74,AMBER);circ(c,640,310,60,'#241A05');text(c,grade,640,314,76,AMBER,'center');
  text(c,cleared?'SCENE CLEARED':'THE SAND RAN OUT',640,436,36,CREAM,'center');
  text(c,'SCORE '+score.toLocaleString()+' · BANKED '+banked.toLocaleString()+' · BURNED '+burned.toLocaleString(),640,486,24,CREAM,'center');
  text(c,'Press N for the next place · A for the atlas',640,540,22,'#C9B18A','center');
}
