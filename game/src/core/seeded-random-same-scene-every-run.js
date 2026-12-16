// Deterministic seeds: scene 37 is scene 37 on every machine, every run.
export const SEED_SPACE_576 = 576;
export function hashSeed(n){let x=(n*2654435761)>>>0;x^=x>>>15;x=(x*2246822519)>>>0;x^=x>>>13;return x>>>0;}
export function rng(seed){let s=hashSeed(seed+1);return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function shuffled(list,seed){const a=[...list],r=rng(seed);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function pick(list,seed){return list[hashSeed(seed)%list.length];}
