import React from 'react';
import { ArrowRight, Calculator, Check, ShieldCheck, Smartphone } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { CATEGORY_THEMES } from '../data/categoryThemes';
import { CORE_TOOLS, getCoreToolsByCategory } from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { CategoryIcon } from '../components/BrandLogo';
import { ToolIconBadge } from '../components/ToolIcon';
import { LiveToolSearch } from '../components/Layout';

export function HomePage() {
  const quickAccessTools = CORE_TOOLS.filter((t) => t.quickAccess);

  const trustHighlights = [
    {
      icon: Calculator,
      gradient: 'from-indigo-600 to-violet-600',
      surface: 'bg-indigo-50/50 border-indigo-200/80',
      title: 'Transparent Formulas',
      desc: 'Every page shows the exact mathematical equation, unit assumptions, and two worked examples so you can verify every result.',
    },
    {
      icon: ShieldCheck,
      gradient: 'from-emerald-600 to-teal-600',
      surface: 'bg-emerald-50/50 border-emerald-200/80',
      title: 'Browser-Side Privacy',
      desc: 'Salary, tax, DOB, and nutrition inputs run locally in your browser—we never store or sell your personal numbers.',
    },
    {
      icon: Smartphone,
      gradient: 'from-sky-500 to-blue-600',
      surface: 'bg-sky-50/50 border-sky-200/80',
      title: 'Mobile-First Precision',
      desc: 'Spacious inputs, tabular numeric breakdowns, and one-click Copy Result actions built to feel crisp on phones and desktops.',
    },
    {
      icon: Check,
      gradient: 'from-amber-500 to-orange-600',
      surface: 'bg-amber-50/50 border-amber-200/80',
      title: 'Maintained Baselines',
      desc: 'Tax slabs, small-savings interest rates, NDA cutoff windows, and nutrition baselines live in clean, updateable config files.',
    },
  ];

  return (
    <div>
      {/* Vibrant Gradient Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/80 border-b border-slate-200/90">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-emerald-200/30 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#0F172A] leading-[1.12]">
              Precision calculators built for{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
                instant, transparent answers
              </span>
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

            {/* Interactive Quick-Access Chips with Unique Tool Icons */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-500 mb-2.5">Popular quick access</div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {quickAccessTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={tool.path}
                    className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-800 bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:border-indigo-400 hover:text-indigo-700 hover:shadow-sm transition-all whitespace-nowrap shrink-0"
                  >
                    <ToolIconBadge slug={tool.slug} size="xs" />
                    <span>{tool.shortTitle}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured / All 19 Phase-1 Core Tools — 3-Column Compact Responsive Grid */}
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap shrink-0"
          >
            Browse full directory
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_TOOLS.map((tool) => {
            const cat = CATEGORY_MAP[tool.categorySlug];
            const theme = CATEGORY_THEMES[tool.categorySlug];
            return (
              <Link
                key={tool.slug}
                to={tool.path}
                className={`group flex flex-col justify-between bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs hover:-translate-y-0.5 hover:shadow-md ${theme.hoverBorder} ${theme.hoverShadow} transition-all duration-200`}
              >
                <div>
                  <div className={`h-1 w-full ${theme.topBar}`} aria-hidden="true" />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <ToolIconBadge slug={tool.slug} size="md" />
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 ${theme.badgeClasses}`}
                      >
                        {cat.shortName}
                      </span>
                    </div>
                    <h3 className="text-base font-display font-bold text-[#0F172A] group-hover:text-indigo-700 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {tool.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-700">
                  <span>Open Tool</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Categorized Directory — 3-Column Colorful Category Hub Grid (Zero Orphan Pages) */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
              Explore by Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Navigate directly to any color-coded calculator hub across math, finance, dates,
              fitness, and university academics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => {
              const tools = getCoreToolsByCategory(cat.slug);
              const theme = CATEGORY_THEMES[cat.slug];
              return (
                <div
                  key={cat.slug}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-2.5">
                        <span
                          className={`w-10 h-10 rounded-xl inline-flex items-center justify-center text-white shadow-xs shrink-0 ${theme.gradientBg}`}
                        >
                          <CategoryIcon iconKey={cat.iconKey} className="w-5 h-5" />
                        </span>
                        <Link
                          to={cat.path}
                          className="text-lg font-display font-bold text-[#0F172A] hover:text-indigo-700 transition-colors"
                        >
                          {cat.name}
                        </Link>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {cat.description}
                      </p>
                      <ul className="space-y-2 border-t border-slate-100 pt-3.5">
                        {tools.map((tool) => (
                          <li key={tool.slug}>
                            <Link
                              to={tool.path}
                              className="group flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-indigo-700 transition-colors py-1"
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <ToolIconBadge slug={tool.slug} size="xs" />
                                <span className="truncate font-medium">{tool.shortTitle}</span>
                              </span>
                              <ArrowRight
                                className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className={`px-6 py-3 border-t border-slate-100 ${theme.softBg}`}>
                    <Link
                      to={cat.path}
                      className={`text-xs font-bold hover:underline inline-flex items-center gap-1 ${theme.textAccent}`}
                    >
                      View {cat.name} hub ({tools.length} live)
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
          {trustHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`border rounded-2xl p-5 space-y-3 ${item.surface}`}
              >
                <span
                  className={`w-10 h-10 rounded-xl inline-flex items-center justify-center text-white bg-gradient-to-br ${item.gradient} shadow-xs`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-display font-bold text-[#0F172A]">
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
