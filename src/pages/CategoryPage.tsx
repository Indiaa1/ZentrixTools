import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CATEGORIES, CategoryInfo } from '../data/categories';
import { CATEGORY_THEMES } from '../data/categoryThemes';
import { getCoreToolsByCategory, getPlannedToolsByCategory } from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { CategoryIcon } from '../components/BrandLogo';
import { ToolIconBadge } from '../components/ToolIcon';

export function CategoryPage({ category }: { category: CategoryInfo }) {
  const theme = CATEGORY_THEMES[category.slug];
  const liveTools = getCoreToolsByCategory(category.slug);
  const plannedTools = getPlannedToolsByCategory(category.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Category Hero Banner */}
      <header className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            <Link to="/" className="hover:text-indigo-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-slate-800 font-semibold">{category.name}</span>
          </nav>

          <div className="flex items-center gap-4">
            <span
              className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center text-white shadow-sm shrink-0 ${theme.gradientBg}`}
            >
              <CategoryIcon iconKey={category.iconKey} className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#0F172A]">
                {category.name} Calculators
              </h1>
              <div className="mt-1 text-xs font-medium text-slate-500">
                <span>{liveTools.length} live calculators</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{plannedTools.length} upcoming Phase-2 tools</span>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {category.description}
          </p>
        </div>
      </header>

      {/* Live Core Calculators — 3-Column Compact Responsive Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-[#0F172A]">Live Calculators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {liveTools.map((tool) => (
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
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${theme.badgeClasses}`}
                    >
                      {category.shortName}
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
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Phase-2 Specialized Sub-Tools */}
      {plannedTools.length > 0 && (
        <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#0F172A]">
              Upcoming {category.name} Sub-Tools (Phase 2 Roadmap)
            </h2>
            <p className="text-sm text-slate-600">
              These specialized sub-tools are registered in our roadmap and will roll out
              progressively. In the meantime, you can perform these calculations using the linked
              parent calculator.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {plannedTools.map((sub) => (
              <div
                key={sub.slug}
                className={`p-4 rounded-xl border ${theme.softBg} ${theme.softBorder} flex flex-col justify-between gap-2`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold">Upcoming</span>
                    <Link
                      to={`/${sub.parentSlug}/`}
                      className={`font-semibold hover:underline ${theme.textAccent}`}
                    >
                      Use parent tool
                    </Link>
                  </div>
                  <h3 className="mt-1.5 text-sm font-display font-bold text-slate-900">
                    {sub.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{sub.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Other Categories */}
      <section className="space-y-4">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">
          Other Calculator Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherCategories.map((cat) => {
            const cTheme = CATEGORY_THEMES[cat.slug];
            return (
              <Link
                key={cat.slug}
                to={cat.path}
                className={`bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs hover:-translate-y-0.5 hover:shadow-md ${cTheme.hoverBorder} transition-all`}
              >
                <div className={`h-1 w-full ${cTheme.topBar}`} aria-hidden="true" />
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-8 h-8 rounded-lg inline-flex items-center justify-center text-white shrink-0 ${cTheme.gradientBg}`}
                    >
                      <CategoryIcon iconKey={cat.iconKey} className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-display font-bold text-[#0F172A]">
                      {cat.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{cat.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
