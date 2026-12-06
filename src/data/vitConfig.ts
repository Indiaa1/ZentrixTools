// VIT (Vellore Institute of Technology) standard 10-point FFCS grading scale

export interface VitGradeOption {
  grade: 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  points: number;
  label: string;
  description: string;
}

export const VIT_GRADES: VitGradeOption[] = [
  { grade: 'S', points: 10, label: 'S (10)', description: 'Outstanding' },
  { grade: 'A', points: 9, label: 'A (9)', description: 'Excellent' },
  { grade: 'B', points: 8, label: 'B (8)', description: 'Very Good' },
  { grade: 'C', points: 7, label: 'C (7)', description: 'Good' },
  { grade: 'D', points: 6, label: 'D (6)', description: 'Average' },
  { grade: 'E', points: 5, label: 'E (5)', description: 'Pass' },
  { grade: 'F', points: 0, label: 'F (0)', description: 'Fail / Re-register' },
];

export const VIT_GRADE_POINTS: Record<VitGradeOption['grade'], number> = {
  S: 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 5,
  F: 0,
};
