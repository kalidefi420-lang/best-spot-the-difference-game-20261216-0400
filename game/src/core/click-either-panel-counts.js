// Click either panel: a difference found on the left counts exactly like the right.
export const PANEL_LEFT_X_16 = 16;
export const PANEL_RIGHT_X_676 = 676;
export const PANEL_Y_112 = 112;
export function panelLocal(x,y){
  if(y<PANEL_Y_112||y>PANEL_Y_112+496)return null;
  if(x>=16&&x<604)return{x:x-16,y:y-112,panel:'before'};
  if(x>=676&&x<1264)return{x:x-676,y:y-112,panel:'later'};
  return null;
}
export function diffAt(scene, local, bossFired){
  let best=null,bestD=58;
  for(const d of scene.diffs){
    if(d.boss&&!bossFired)continue;
    const dist=Math.hypot(d.x-local.x,d.y-local.y);
    if(dist<bestD){bestD=dist;best=d;}
  }
  return best;
}
