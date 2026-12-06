export type CategorySlug =
  | 'math-percentage'
  | 'finance-salary-tax'
  | 'date-age-experience'
  | 'fitness-nutrition'
  | 'education-academics';

export interface CategoryInfo {
  slug: CategorySlug;
  path: string;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconKey: 'percent' | 'landmark' | 'calendar' | 'activity' | 'graduation';
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'math-percentage',
    path: '/category/math-percentage/',
    name: 'Math & Percentage',
    shortName: 'Math',
    description:
      'Solve percentage changes, percentage increases, reverse percentage lookups, and coordinate geometry slopes with exact formulas.',
    seoTitle: 'Math & Percentage Calculators — Percent Change, Increase & Slope | ZentrixTools',
    seoDescription:
      'Free math and percentage calculators including Percent Change, Percent Increase, and Slope Calculator with step-by-step formulas and worked examples.',
    iconKey: 'percent',
  },
  {
    slug: 'finance-salary-tax',
    path: '/category/finance-salary-tax/',
    name: 'Finance, Salary & Tax',
    shortName: 'Finance',
    description:
      'Estimate investment maturity (RD, CAGR, NSC, CD), compare Indian Old vs New tax regimes, calculate in-hand CTC salary, and model California paychecks.',
    seoTitle: 'Finance, Salary & Tax Calculators — RD, CAGR, NSC, Tax & Paycheck | ZentrixTools',
    seoDescription:
      'Calculate RD maturity, CAGR, NSC interest, Indian in-hand salary, income tax (Old vs New regime), Bank CD yield, and California net paychecks.',
    iconKey: 'landmark',
  },
  {
    slug: 'date-age-experience',
    path: '/category/date-age-experience/',
    name: 'Date, Age & Experience',
    shortName: 'Date & Age',
    description:
      'Compute exact calendar intervals between two dates, verify UPSC NDA exam age eligibility cutoffs, and sum multi-company work experience.',
    seoTitle: 'Date, Age & Work Experience Calculators — Exact Age & NDA Cutoff | ZentrixTools',
    seoDescription:
      'Calculate exact age between two dates, verify UPSC NDA age eligibility cutoffs, and combine multi-company work experience in years, months, and days.',
    iconKey: 'calendar',
  },
  {
    slug: 'fitness-nutrition',
    path: '/category/fitness-nutrition/',
    name: 'Fitness & Nutrition',
    shortName: 'Fitness',
    description:
      'Determine daily calorie needs (TDEE & BMR), estimate your 1RM bench press training zones, and customize Chipotle or Starbucks meal nutrition.',
    seoTitle: 'Fitness & Nutrition Calculators — TDEE, Bench Press, Chipotle & Starbucks | ZentrixTools',
    seoDescription:
      'Calculate daily TDEE calories, 1RM bench press training weights, and custom Chipotle bowl or Starbucks drink calories, macros, and caffeine.',
    iconKey: 'activity',
  },
  {
    slug: 'education-academics',
    path: '/category/education-academics/',
    name: 'Education & Academics',
    shortName: 'Education',
    description:
      'Track college attendance targets (75% rule, classes needed, safe leaves) and compute VIT semester GPA and cumulative 10-point CGPA.',
    seoTitle: 'Education & Academic Calculators — Attendance & VIT GPA/CGPA | ZentrixTools',
    seoDescription:
      'Calculate college attendance percentage, classes needed for 75% eligibility, safe bunks, and VIT 10-point semester GPA and cumulative CGPA.',
    iconKey: 'graduation',
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryInfo> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.slug] = cat;
    return acc;
  },
  {} as Record<CategorySlug, CategoryInfo>
);
