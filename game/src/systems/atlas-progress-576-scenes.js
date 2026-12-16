// Atlas progress: cleared scenes persist locally; 37 of 576 shown on the cover chip.
export const ATLAS_SCENES_576 = 576;
export function loadCleared(){try{return new Set(JSON.parse(localStorage.getItem('ten-minutes-cleared')||'[]'));}catch{return new Set();}}
export function saveCleared(set){try{localStorage.setItem('ten-minutes-cleared',JSON.stringify([...set]));}catch{}}
export function clearedInPlace(set,placeIdx){let n=0;for(let v=0;v<48;v++)if(set.has(placeIdx*48+v))n++;return n;}
