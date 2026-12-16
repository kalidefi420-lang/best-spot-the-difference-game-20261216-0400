// Forecast equation: the next click is priced before you make it, computed live.
import {nextFindPays} from './bank-the-ten-minutes-pot.js';
export const FORECAST_ONE_LINE = true;
export function forecastLine(state, calledVerb){
  const next=nextFindPays(state.chain);
  return 'POT '+state.pot.toLocaleString()+' · NEXT +'+next+' → '+(state.pot+next).toLocaleString()
    +' · MISS BURNS '+state.pot.toLocaleString()
    +' · CALL '+(calledVerb||'CAUSE')+'? +150/−450 · HINT −50 NARROWS';
}
