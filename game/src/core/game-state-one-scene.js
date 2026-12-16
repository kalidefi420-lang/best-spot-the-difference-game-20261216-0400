// One scene of state: found set, pot, chain, light, lens charges, log, boss flags.
export const STARTING_CHAIN_X1 = 1;
export function freshState(placeIdx, variant, mode, light){
  return {placeIdx,variant,mode,found:new Set(),rings:new Map(),log:[],misses:0,
    score:0,pot:0,banked:0,burned:0,chain:1,light,maxLight:light,
    bossFired:false,bankLock:0,lensCharges:3,lensTime:0,lensHeld:false,
    hintStage:0,hintTarget:null,called:null,over:false,cleared:false,burst:null,flash:null};
}
export function leftCount(state, scene){
  const total=state.bossFired?14:10;return total-state.found.size;
}
