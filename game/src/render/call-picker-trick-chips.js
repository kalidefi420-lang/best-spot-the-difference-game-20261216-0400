// Call picker: press C to cycle the cause you are calling, priced in the forecast strip.
import {TRICKS_12} from '../core/twelve-time-tricks-catalogue.js';
export const CALL_PICKER_12_VERBS = 12;
export function cycleCall(current){
  if(!current)return TRICKS_12[0].trick.id;
  const i=TRICKS_12.findIndex(t=>t.trick.id===current);
  return i>=11?null:TRICKS_12[i+1].trick.id;
}
export function callVerb(id){const t=TRICKS_12.find(t=>t.trick.id===id);return t?t.trick.verb:null;}
