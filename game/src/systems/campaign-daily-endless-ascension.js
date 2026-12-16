// Four modes: campaign atlas, daily seed, endless streak, ascension 0-10 modifiers.
export const MODES_4 = ['CAMPAIGN','DAILY','ENDLESS','ASCENSION'];
export function modeLight(mode, tier){return mode==='DAILY'?150:mode==='ENDLESS'?120:mode==='ASCENSION'?180-tier*6:180;}
export function dailyIndex(dateStr){let h=0;for(const ch of dateStr)h=(h*31+ch.charCodeAt(0))>>>0;return h%576;}
export function ascensionLabel(tier){return 'ASCENSION '+tier+' / 10';}
