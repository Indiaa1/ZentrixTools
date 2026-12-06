import React from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Info } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { CATEGORY_THEMES } from '../data/categoryThemes';
import {
  CORE_TOOL_MAP,
  CoreToolDefinition,
  getPlannedToolsByParent,
} from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { ToolIconBadge } from '../components/ToolIcon';
import {
  PercentChangeCalculator,
  PercentIncreaseCalculator,
  SlopeCalculator,
} from '../components/calculators/MathCalculators';
import {
  BankCertificateCalculator,
  CagrCalculator,
  NscCalculator,
  RdCalculator,
} from '../components/calculators/FinanceSavingsCalculators';
import {
  CaliforniaPaycheckCalculator,
  InHandSalaryCalculator,
  IncomeTaxCalculator,
} from '../components/calculators/FinanceTaxPayrollCalculators';
import {
  AgeBetweenDatesCalculator,
  AgeNdaCalculator,
  ExperienceCalculator,
} from '../components/calculators/DateAgeCalculators';
import {
  BenchPressCalculator,
  ChipotleCalorieCalculator,
  StarbucksCalorieCalculator,
  TdeeCalculator,
} from '../components/calculators/FitnessNutritionCalculators';
import {
  AttendanceCalculator,
  GpaVitCalculator,
} from '../components/calculators/EducationCalculators';

function renderCalculatorWidget(slug: string): React.ReactNode {
  switch (slug) {
    case 'percent-change-calculator':
      return <PercentChangeCalculator />;
    case 'percent-increase-calculator':
      return <PercentIncreaseCalculator />;
    case 'slope-calculator':
      return <SlopeCalculator />;
    case 'rd-calculator':
      return <RdCalculator />;
    case 'cagr-calculator':
      return <CagrCalculator />;
    case 'nsc-calculator':
      return <NscCalculator />;
    case 'in-hand-salary-calculator':
      return <InHandSalaryCalculator />;
    case 'income-tax-calculator':
      return <IncomeTaxCalculator />;
    case 'bank-certificate-calculator':
      return <BankCertificateCalculator />;
    case 'california-paycheck-calculator':
      return <CaliforniaPaycheckCalculator />;
    case 'age-calculator-between-two-dates':
      return <AgeBetweenDatesCalculator />;
    case 'age-calculator-for-nda':
      return <AgeNdaCalculator />;
    case 'experience-calculator':
      return <ExperienceCalculator />;
    case 'tdee-calculator':
      return <TdeeCalculator />;
    case 'bench-press-calculator':
      return <BenchPressCalculator />;
    case 'chipotle-calorie-calculator':
      return <ChipotleCalorieCalculator />;
    case 'starbucks-calorie-calculator':
      return <StarbucksCalorieCalculator />;
    case 'attendance-calculator':
      return <AttendanceCalculator />;
    case 'gpa-calculator-vit':
      return <GpaVitCalculator />;
    default:
      return null;
  }
}

export function CalculatorPage({ tool }: { tool: CoreToolDefinition }) {
  const category = CATEGORY_MAP[tool.categorySlug];
  const theme = CATEGORY_THEMES[tool.categorySlug];
  const relatedTools = tool.relatedSlugs
    .map((s) => CORE_TOOL_MAP[s])
    .filter((t): t is CoreToolDefinition => Boolean(t));
  const upcomingSubTools = getPlannedToolsByParent(tool.slug);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* SECTION 1: Colorful Header Banner + Breadcrumb + H1 + Concise Intro */}
      <header className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            <Link to="/" className="hover:text-indigo-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <Link to={category.path} className="hover:text-indigo-700 transition-colors">
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-slate-800 font-semibold">{tool.shortTitle}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <ToolIconBadge slug={tool.slug} size="lg" />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={category.path}
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${theme.badgeClasses}`}
                >
                  {category.name}
                </Link>
              </div>
              <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#0F172A]">
                {tool.title}
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {tool.intro}
          </p>
        </div>
      </header>

      {/* SECTIONS 2 & 3: Interactive Calculator Card + Detailed Result & Breakdown */}
      <section aria-label="Interactive Calculator" className="space-y-4">
        {renderCalculatorWidget(tool.slug)}

        {tool.disclaimer && (
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-amber-950">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-amber-950">Note:</strong> {tool.disclaimer}{' '}
              <Link to="/disclaimer/" className="text-indigo-700 font-semibold hover:underline">
                Read full disclaimer
              </Link>
              .
            </p>
          </div>
        )}
      </section>

      {/* SECTION 4: How It Works (Exact Formula & 2 Realistic Worked Examples) */}
      <section className="bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
        <div className={`h-1 w-full ${theme.topBar}`} aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
              How the {tool.shortTitle} Formula Works
            </h2>
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 shadow-xs space-y-1.5">
              <div className="text-xs font-semibold text-indigo-300">{tool.formulaTitle}</div>
              <div className="font-mono text-sm sm:text-base font-semibold text-white overflow-x-auto">
                {tool.formulaExpression}
              </div>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-600 list-disc pl-5">
              {tool.formulaNotes.map((note, idx) => (
                <li key={idx} className="leading-relaxed">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-4">
            <h3 className="text-lg sm:text-xl font-display font-bold text-[#0F172A]">
              Step-by-Step Worked Examples
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {tool.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-xl border ${theme.softBg} ${theme.softBorder} space-y-3`}
                >
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white border ${theme.softBorder} ${theme.textAccent}`}
                  >
                    Example {idx + 1}
                  </span>
                  <h4 className="text-base font-display font-bold text-[#0F172A]">{ex.title}</h4>
                  <p className="text-xs sm:text-sm font-mono text-slate-800 bg-white px-3.5 py-2.5 rounded-lg border border-slate-200">
                    {ex.inputs}
                  </p>
                  <ol className="space-y-1.5 text-sm text-slate-700 list-decimal pl-5">
                    {ex.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                  <div className="pt-2.5 border-t border-slate-200/80 text-sm font-bold text-indigo-700 font-mono">
                    {ex.result}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Modern Accordion FAQs + Related Calculators & Parent Hub */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Accordion FAQs (crawlable native details/summary) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl shadow-xs p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {tool.faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-xl border border-slate-200 bg-slate-50/50 open:bg-white open:border-indigo-200 open:shadow-2xs transition-all"
              >
                <summary className="flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer list-none font-display font-semibold text-sm sm:text-base text-[#0F172A] hover:text-indigo-700">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-indigo-600"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-4 pb-4 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Related Calculators & Category Hub */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4">
            <h2 className="text-lg font-display font-bold text-[#0F172A]">Related Calculators</h2>
            <div className="divide-y divide-slate-100">
              {relatedTools.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="group flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <ToolIconBadge slug={rel.slug} size="sm" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {rel.title}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{rel.summary}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200">
              <Link
                to={category.path}
                className={`inline-flex items-center gap-1.5 text-sm font-bold hover:underline ${theme.textAccent}`}
              >
                Explore all {category.name} calculators
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {upcomingSubTools.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">
              <h3 className="text-sm font-display font-bold text-slate-900">
                Planned Specialized Sub-Tools
              </h3>
              <p className="text-xs text-slate-500">
                Upcoming focused calculators linked to this suite in our Phase-2 expansion:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {upcomingSubTools.map((sub) => (
                  <li key={sub.slug} className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold" aria-hidden="true">·</span>
                    <span>
                      <strong className="font-semibold text-slate-800">{sub.title}</strong> —{' '}
                      <span className="text-slate-500">{sub.summary}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </article>
  );
}
