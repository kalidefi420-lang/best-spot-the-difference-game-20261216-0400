// Daily seed: one scene per calendar day, same for everyone, streak counts clears.
export const DAILY_ONE_SCENE_PER_DAY = true;
export function todayKey(d=new Date()){return d.toISOString().slice(0,10);}
export function streakLabel(days){return 'DAILY STREAK '+days;}
