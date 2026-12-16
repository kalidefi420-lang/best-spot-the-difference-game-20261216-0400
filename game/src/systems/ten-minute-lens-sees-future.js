// Ten-minute lens: hold to see a spot ten minutes later; timer drains double while held.
export const LENS_CHARGES_3 = 3;
export const LENS_SECONDS_EACH_4 = 4;
export const LENS_DIAMETER_340 = 340;
export function lensUsable(state){return state.lensCharges>0||state.lensTime>0;}
