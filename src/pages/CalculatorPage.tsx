import React from 'react';
import { ArrowRight, ChevronRight, Info } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import {
  CORE_TOOL_MAP,
  CoreToolDefinition,
  getPlannedToolsByParent,
} from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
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
  const relatedTools = tool.relatedSlugs
    .map((s) => CORE_TOOL_MAP[s])
    .filter((t): t is CoreToolDefinition => Boolean(t));
  const upcomingSubTools = getPlannedToolsByParent(tool.slug);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      {/* SECTION 1: Breadcrumb + H1 + Concise Intro */}
      <header className="space-y-3 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
          <Link to="/" className="hover:text-[#1D4ED8] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link to={category.path} className="hover:text-[#1D4ED8] transition-colors">
            {category.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-800 font-medium">{tool.shortTitle}</span>
        </nav>

        <h1 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]">
          {tool.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{tool.intro}</p>
      </header>

      {/* SECTIONS 2 & 3: Interactive Calculator Card + Detailed Result & Breakdown */}
      <section aria-label="Interactive Calculator" className="space-y-4">
        {renderCalculatorWidget(tool.slug)}

        {tool.disclaimer && (
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-100/80 border border-slate-200 text-xs sm:text-sm text-slate-600">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-slate-800">Note:</strong> {tool.disclaimer}{' '}
              <Link to="/disclaimer/" className="text-[#1D4ED8] hover:underline">
                Read full disclaimer
              </Link>
              .
            </p>
          </div>
        )}
      </section>

      {/* SECTION 4: How It Works (Exact Formula & 2 Realistic Worked Examples) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
            How the {tool.shortTitle} Formula Works
          </h2>
          <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-medium text-slate-500 mb-1.5">{tool.formulaTitle}</div>
            <div className="font-mono text-sm sm:text-base font-semibold text-[#0F172A] overflow-x-auto">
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
                className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3"
              >
                <div className="text-xs font-medium text-slate-500">Example {idx + 1}</div>
                <h4 className="text-base font-display font-semibold text-[#0F172A]">{ex.title}</h4>
                <p className="text-xs sm:text-sm font-mono text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-200">
                  {ex.inputs}
                </p>
                <ol className="space-y-1.5 text-sm text-slate-600 list-decimal pl-5">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ol>
                <div className="pt-2 border-t border-slate-200 text-sm font-semibold text-[#1D4ED8] font-mono">
                  {ex.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQs + Related Calculators & Parent Hub */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* FAQs */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200">
            {tool.faqs.map((faq, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <h3 className="text-base font-display font-semibold text-[#0F172A]">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Calculators & Category Hub */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-display font-bold text-[#0F172A]">Related Calculators</h2>
            <div className="divide-y divide-slate-100">
              {relatedTools.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="group flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                      {rel.title}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{rel.summary}</p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200">
              <Link
                to={category.path}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
              >
                Explore all {category.name} calculators
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {upcomingSubTools.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5">
              <h3 className="text-sm font-display font-semibold text-slate-900">
                Planned Specialized Sub-Tools
              </h3>
              <p className="text-xs text-slate-500">
                Upcoming focused calculators linked to this suite in our Phase-2 expansion:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {upcomingSubTools.map((sub) => (
                  <li key={sub.slug} className="flex items-start gap-2">
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span>
                      <strong className="font-medium text-slate-800">{sub.title}</strong> —{' '}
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
