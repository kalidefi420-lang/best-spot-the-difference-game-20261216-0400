// Evidence sentences: past-tense, priced, generated from the mutation record itself.
export const EVIDENCE_SENTENCES_6 = 6;
export function evidenceLine(n, verb, sentence, paid){
  return n+'. '+verb+' — '+sentence+' (+'+paid+')';
}
export function bossEvidenceLine(){return 'IT CHANGED AGAIN — four more things changed (+30s sand)';}
export function missEvidenceLine(n){return n+'. MISS — clicked empty space, pot burned, −10s';}
