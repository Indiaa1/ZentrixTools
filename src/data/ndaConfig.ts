// Editable UPSC NDA & NA Examination age eligibility cycles
// Official UPSC rule: Unmarried candidates aged 16.5 to 19.5 years at course commencement

export interface NdaExamCycle {
  id: string;
  name: string;
  examPeriod: string;
  courseCommencement: string; // YYYY-MM-DD (Cutoff date for 16.5 - 19.5 years)
  dobStart: string; // Inclusive earliest DOB (YYYY-MM-DD)
  dobEnd: string; // Inclusive latest DOB (YYYY-MM-DD)
}

export const NDA_EXAM_CYCLES: NdaExamCycle[] = [
  {
    id: 'nda-1-2026',
    name: 'NDA I 2026',
    examPeriod: 'April 2026',
    courseCommencement: '2027-01-02',
    dobStart: '2007-07-02',
    dobEnd: '2010-07-01',
  },
  {
    id: 'nda-2-2026',
    name: 'NDA II 2026',
    examPeriod: 'September 2026',
    courseCommencement: '2027-07-02',
    dobStart: '2008-01-02',
    dobEnd: '2011-01-01',
  },
  {
    id: 'nda-1-2027',
    name: 'NDA I 2027',
    examPeriod: 'April 2027',
    courseCommencement: '2028-01-02',
    dobStart: '2008-07-02',
    dobEnd: '2011-07-01',
  },
  {
    id: 'nda-2-2027',
    name: 'NDA II 2027',
    examPeriod: 'September 2027',
    courseCommencement: '2028-07-02',
    dobStart: '2009-01-02',
    dobEnd: '2012-01-01',
  },
  {
    id: 'nda-1-2028',
    name: 'NDA I 2028',
    examPeriod: 'April 2028',
    courseCommencement: '2029-01-02',
    dobStart: '2009-07-02',
    dobEnd: '2012-07-01',
  },
];
