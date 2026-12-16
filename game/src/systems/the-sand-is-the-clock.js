// The sand is the clock: LIGHT drains, finds pour +3s back, a miss spills -10s.
export const LIGHT_START_180S = 180;
export const FIND_POURS_PLUS_3S = 3;
export const MISS_SPILLS_MINUS_10S = 10;
export const BOSS_POURS_PLUS_30S = 30;
export function fmtLight(sec){sec=Math.max(0,Math.ceil(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
export function drainRate(lensHeld){return lensHeld?2:1;}
