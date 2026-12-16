// Call the cause: name the trick before clicking; right +150, wrong -450, no spam.
export const CALL_RIGHT_PLUS_150 = 150;
export const CALL_WRONG_MINUS_450 = 450;
export function settleCall(state, called, actual){
  if(!called) return 0;
  if(called===actual){state.score+=CALL_RIGHT_PLUS_150;return CALL_RIGHT_PLUS_150;}
  state.score=Math.max(0,state.score-CALL_WRONG_MINUS_450);return -CALL_WRONG_MINUS_450;
}
