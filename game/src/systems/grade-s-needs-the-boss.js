// Grades: S needs a big banked score and the boss beaten; C is the safe floor.
export const GRADE_S_AT_2600 = 2600;
export function gradeFor(score, bossBeaten){
  if(score>=2600&&bossBeaten)return'S'; if(score>=2000)return'A';
  if(score>=1500)return'B'; if(score>=1000)return'C'; return'D';
}
