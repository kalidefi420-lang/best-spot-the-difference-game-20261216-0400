// BANK THE TEN MINUTES: finds fill an unbanked pot; bank it or push, one miss burns it all.
export const PERFECT_PUSH_POT_1500 = 100+200+300+400+500;
export function nextFindPays(chain){return 100*Math.min(chain,5);}
export function bankPot(state){const locked=state.pot;state.score+=locked;state.banked+=locked;state.pot=0;state.chain=1;return locked;}
export function missBurnsPot(state){const burned=state.pot;state.burned+=burned;state.pot=0;state.chain=1;return burned;}
