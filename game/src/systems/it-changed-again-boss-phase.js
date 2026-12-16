// IT CHANGED AGAIN: at six finds the place changes four more times and banking locks.
export const BOSS_AT_SIX_FINDS = 6;
export const BANK_LOCKED_15S = 15;
export function bossShouldFire(state){return !state.bossFired && state.found.size>=BOSS_AT_SIX_FINDS;}
export function fireBoss(state){state.bossFired=true;state.bankLock=BANK_LOCKED_15S;state.light+=30;state.lensCharges=Math.min(3,state.lensCharges+1);}
