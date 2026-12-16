// Find-log: every ring named in a sentence with its price; misses recorded too.
export const LOG_CHIPS_SHOWN_4 = 4;
export function logChip(entry){return entry.verb+' +'+entry.paid+' · '+entry.sentence;}
export function missChip(n){return '#'+n+' MISS · clicked empty space −10s';}
