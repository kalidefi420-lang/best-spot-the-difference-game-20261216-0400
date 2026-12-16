// Chain multiplier x1 to x5: consecutive finds pay more, a miss resets to x1.
export const CHAIN_CAP_X5 = 5;
export function chainAfterFind(chain){return Math.min(chain+1,CHAIN_CAP_X5);}
export function chainLabel(chain){return 'CHAIN ×'+chain;}
