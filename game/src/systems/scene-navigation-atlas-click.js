// Navigation: arrows walk 576 scenes, atlas click jumps place, N is next scene.
export const SCENE_WALK_576 = 576;
export function nextSceneIndex(placeIdx, variant, step){
  const idx=((placeIdx*48+variant+step)%576+576)%576;
  return {placeIdx:Math.floor(idx/48),variant:idx%48};
}
