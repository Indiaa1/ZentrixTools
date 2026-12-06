import React from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Calculator,
  CalendarDays,
  ClipboardCheck,
  Coffee,
  Compass,
  DollarSign,
  Dumbbell,
  FileSpreadsheet,
  Flame,
  GraduationCap,
  Landmark,
  PiggyBank,
  ShieldCheck,
  TrendingUp,
  Utensils,
  Wallet,
} from 'lucide-react';

interface ToolVisualSpec {
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  gradient: string;
}

const TOOL_VISUAL_MAP: Record<string, ToolVisualSpec> = {
  'percent-change-calculator': {
    Icon: TrendingUp,
    gradient: 'from-indigo-600 to-violet-600',
  },
  'percent-increase-calculator': {
    Icon: ArrowUpRight,
    gradient: 'from-violet-600 to-purple-600',
  },
  'slope-calculator': {
    Icon: Compass,
    gradient: 'from-blue-600 to-indigo-600',
  },
  'rd-calculator': {
    Icon: PiggyBank,
    gradient: 'from-emerald-600 to-teal-600',
  },
  'cagr-calculator': {
    Icon: BarChart3,
    gradient: 'from-teal-600 to-cyan-600',
  },
  'nsc-calculator': {
    Icon: ShieldCheck,
    gradient: 'from-green-600 to-emerald-600',
  },
  'in-hand-salary-calculator': {
    Icon: Wallet,
    gradient: 'from-emerald-500 to-cyan-600',
  },
  'income-tax-calculator': {
    Icon: FileSpreadsheet,
    gradient: 'from-cyan-600 to-blue-600',
  },
  'bank-certificate-calculator': {
    Icon: Landmark,
    gradient: 'from-teal-600 to-emerald-700',
  },
  'california-paycheck-calculator': {
    Icon: DollarSign,
    gradient: 'from-blue-600 to-teal-600',
  },
  'age-calculator-between-two-dates': {
    Icon: CalendarDays,
    gradient: 'from-amber-500 to-orange-600',
  },
  'age-calculator-for-nda': {
    Icon: Award,
    gradient: 'from-orange-500 to-red-600',
  },
  'experience-calculator': {
    Icon: Briefcase,
    gradient: 'from-amber-600 to-orange-700',
  },
  'tdee-calculator': {
    Icon: Flame,
    gradient: 'from-rose-500 to-orange-500',
  },
  'bench-press-calculator': {
    Icon: Dumbbell,
    gradient: 'from-rose-600 to-pink-600',
  },
  'chipotle-calorie-calculator': {
    Icon: Utensils,
    gradient: 'from-orange-500 to-rose-600',
  },
  'starbucks-calorie-calculator': {
    Icon: Coffee,
    gradient: 'from-emerald-600 to-green-700',
  },
  'attendance-calculator': {
    Icon: ClipboardCheck,
    gradient: 'from-sky-500 to-blue-600',
  },
  'gpa-calculator-vit': {
    Icon: GraduationCap,
    gradient: 'from-blue-600 to-indigo-600',
  },
};

export function ToolIconBadge({
  slug,
  size = 'md',
}: {
  slug: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}) {
  const spec = TOOL_VISUAL_MAP[slug] ?? {
    Icon: Calculator,
    gradient: 'from-blue-600 to-indigo-600',
  };
  const { Icon, gradient } = spec;

  const boxSize = {
    xs: 'w-6 h-6 rounded-md',
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-xl',
  }[size];

  const iconSize = {
    xs: 'w-3.5 h-3.5',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }[size];

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 bg-gradient-to-br ${gradient} text-white shadow-xs ${boxSize}`}
      aria-hidden="true"
    >
      <Icon className={iconSize} />
    </span>
  );
}
