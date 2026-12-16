// Fairness: slots spaced 110px, one anchor, boss reserves distinct slots, all winnable.
export const SLOT_SPACING_110PX = 110;
export const HIT_RADIUS_52PX = 52;
export function checkScene(scene){
  const problems=[];
  if(scene.diffs.length!==14)problems.push('diff count '+scene.diffs.length);
  if(scene.diffs.filter(d=>!d.boss&&d.trick==='ticked').length!==1)problems.push('anchor');
  const slots=new Set(scene.diffs.map(d=>d.slot));
  if(slots.size!==14)problems.push('slot collision');
  for(const a of scene.diffs)for(const b of scene.diffs)
    if(a!==b&&Math.hypot(a.x-b.x,a.y-b.y)<110)problems.push('spacing');
  return problems;
}
