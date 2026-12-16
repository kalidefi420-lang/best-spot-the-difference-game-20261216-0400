// Hint narrows, never points: quadrant, sixth, then a ring around — never on — the change.
export const HINT_PRESS_MINUS_50 = 50;
export const HINT_STAGES_3 = 3;
export function hintRegion(diff, stage){
  if(stage===1) return {x:diff.x<294?0:294,y:diff.y<248?0:248,w:294,h:248,label:'QUADRANT'};
  if(stage===2) return {x:Math.floor(diff.x/196)*196,y:diff.y<248?0:248,w:196,h:248,label:'SIXTH'};
  return {x:diff.x+34,y:diff.y-28,r:72,label:'AROUND, NEVER ON'};
}
export function pressHint(state){
  if(state.hintStage>=3) return false;
  const fromPot=Math.min(state.pot,HINT_PRESS_MINUS_50);
  state.pot-=fromPot; state.score-=(HINT_PRESS_MINUS_50-fromPot);
  state.hintStage++; if(state.hintStage===3) state.chain=Math.max(1,state.chain-1);
  return true;
}
