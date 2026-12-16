// Pixel proof: every one of 8,064 counted changes must change real rendered pixels.
export const PROVEN_CHANGES_8064 = 8064;
export const MIN_CHANGED_PIXELS_FLOOR = 300;
export function countChanged(before, after, width, cx, cy, r){
  let inside=0;
  for(let y=Math.max(0,cy-r);y<Math.min(496,cy+r);y++)
    for(let x=Math.max(0,cx-r);x<Math.min(width,cx+r);x++){
      if(Math.hypot(x-cx,y-cy)>r)continue;
      const i=(y*width+x)*4;
      if(Math.abs(before[i]-after[i])+Math.abs(before[i+1]-after[i+1])+Math.abs(before[i+2]-after[i+2])>24)inside++;
    }
  return inside;
}
