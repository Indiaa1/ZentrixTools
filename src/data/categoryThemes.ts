import { CategorySlug } from './categories';

export interface CategoryTheme {
  gradientBg: string;
  topBar: string;
  softBg: string;
  softBorder: string;
  badgeClasses: string;
  textAccent: string;
  hoverBorder: string;
  hoverShadow: string;
  ringColor: string;
}

export const CATEGORY_THEMES: Record<CategorySlug, CategoryTheme> = {
  'math-percentage': {
    gradientBg: 'bg-gradient-to-br from-indigo-600 to-violet-600',
    topBar: 'bg-gradient-to-r from-indigo-500 to-violet-500',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClasses: 'bg-indigo-50 text-indigo-700 border border-indigo-200/80',
    textAccent: 'text-indigo-700',
    hoverBorder: 'hover:border-indigo-300',
    hoverShadow: 'hover:shadow-indigo-100/80',
    ringColor: 'focus-visible:outline-indigo-600',
  },
  'finance-salary-tax': {
    gradientBg: 'bg-gradient-to-br from-emerald-600 to-teal-600',
    topBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClasses: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
    textAccent: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
    hoverShadow: 'hover:shadow-emerald-100/80',
    ringColor: 'focus-visible:outline-emerald-600',
  },
  'date-age-experience': {
    gradientBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    badgeClasses: 'bg-amber-50 text-amber-800 border border-amber-200/80',
    textAccent: 'text-amber-700',
    hoverBorder: 'hover:border-amber-300',
    hoverShadow: 'hover:shadow-amber-100/80',
    ringColor: 'focus-visible:outline-amber-600',
  },
  'fitness-nutrition': {
    gradientBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
    topBar: 'bg-gradient-to-r from-rose-500 to-pink-500',
    softBg: 'bg-rose-50/70',
    softBorder: 'border-rose-200',
    badgeClasses: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    textAccent: 'text-rose-700',
    hoverBorder: 'hover:border-rose-300',
    hoverShadow: 'hover:shadow-rose-100/80',
    ringColor: 'focus-visible:outline-rose-600',
  },
  'education-academics': {
    gradientBg: 'bg-gradient-to-br from-sky-500 to-blue-600',
    topBar: 'bg-gradient-to-r from-sky-500 to-blue-500',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    badgeClasses: 'bg-sky-50 text-sky-700 border border-sky-200/80',
    textAccent: 'text-sky-700',
    hoverBorder: 'hover:border-sky-300',
    hoverShadow: 'hover:shadow-sky-100/80',
    ringColor: 'focus-visible:outline-sky-600',
  },
};
