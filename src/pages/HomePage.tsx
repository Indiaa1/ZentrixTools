import React from 'react';
import { ArrowRight, Calculator, Check, ShieldCheck, Smartphone } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { CORE_TOOLS, getCoreToolsByCategory } from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { CategoryIcon } from '../components/BrandLogo';
import { LiveToolSearch } from '../components/Layout';

export function HomePage() {
  const quickAccessTools = CORE_TOOLS.filter((t) => t.quickAccess);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#0F172A] leading-[1.12]">
              Precision calculators built for instant, transparent answers
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Real-time calculators for finance, Indian &amp; California taxes, percentages, exact
              calendar ages, fitness, meal nutrition, and academics—complete with formulas and
              worked examples.
            </p>

            {/* Prominent Instant Search Bar */}
            <div className="max-w-xl mx-auto pt-2 text-left">
              <LiveToolSearch
                size="hero"
                inputId="hero-tool-search"
                placeholder="Search any tool — RD, Income Tax, TDEE, Chipotle, NDA Age..."
              />
            </div>

            {/* Interactive Quick-Access Links for Top High-Demand Tools */}
            <div className="pt-2">
              <div className="text-xs font-medium text-slate-500 mb-2.5">Popular quick access</div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {quickAccessTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={tool.path}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    {tool.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured / All 19 Phase-1 Core Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
              Core Online Calculators
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              All 19 verified tools run instantly in your browser with zero sign-up required.
            </p>
          </div>
          <Link
            to="/all-tools/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            Browse full directory
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CORE_TOOLS.map((tool) => {
            const cat = CATEGORY_MAP[tool.categorySlug];
            return (
              <Link
                key={tool.slug}
                to={tool.path}
                className="group flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-5 hover:border-[#1D4ED8]/60 hover:shadow-sm transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-medium text-slate-500">{cat.name}</span>
                    <span className="text-slate-400 group-hover:text-[#1D4ED8] transition-colors">
                      <CategoryIcon iconKey={cat.iconKey} className="w-4 h-4" />
                    </span>
                  </div>
                  <h3 className="text-base font-display font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {tool.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                  <span>Open calculator</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Categorized Directory (All 5 Categories — Zero Orphan Pages) */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
              Explore by Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Navigate directly to any calculator hub across finance, math, calendar dates, health,
              and university academics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => {
              const tools = getCoreToolsByCategory(cat.slug);
              return (
                <div
                  key={cat.slug}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="p-2 rounded-lg bg-white border border-slate-200 text-[#1D4ED8]">
                        <CategoryIcon iconKey={cat.iconKey} className="w-4 h-4" />
                      </span>
                      <Link
                        to={cat.path}
                        className="text-lg font-display font-bold text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{cat.description}</p>
                    <ul className="space-y-2 border-t border-slate-200/80 pt-3.5">
                      {tools.map((tool) => (
                        <li key={tool.slug}>
                          <Link
                            to={tool.path}
                            className="flex items-center justify-between text-sm text-slate-700 hover:text-[#1D4ED8] transition-colors py-0.5"
                          >
                            <span>{tool.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-200/80">
                    <Link
                      to={cat.path}
                      className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      View {cat.name} hub ({tools.length} live)
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why ZentrixTools / Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
            Built for accuracy and clarity
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Every calculator shows the underlying mathematical formula, handles edge cases cleanly,
            and respects your privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Calculator,
              title: 'Transparent Formulas',
              desc: 'Every page documents the exact formula, unit assumptions, and two realistic worked examples so you can verify every figure.',
            },
            {
              icon: ShieldCheck,
              title: 'Browser-Side Privacy',
              desc: 'Salary, tax, DOB, and nutrition inputs are computed locally in your browser—we never store or sell your personal numbers.',
            },
            {
              icon: Smartphone,
              title: 'Mobile-First Precision',
              desc: 'Spacious inputs, tabular numeric tables, and one-click Copy Result actions built to work seamlessly on phones and desktops.',
            },
            {
              icon: Check,
              title: 'Maintained Baselines',
              desc: 'Tax slabs, small-savings interest rates, NDA cutoff windows, and restaurant nutrition profiles live in structured, updateable configs.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <Icon className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
                <h3 className="text-base font-display font-semibold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
