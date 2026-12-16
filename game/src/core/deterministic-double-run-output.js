// Deterministic output: seeded scenes, no clock or network in generation, byte-identical runs.
export const DOUBLE_RUN_BYTE_IDENTICAL = true;
export function sceneFingerprint(scene){
  return scene.placeIdx+'/'+scene.variant+':'+scene.diffs.map(d=>d.trick+'@'+d.slot).join(',');
}
