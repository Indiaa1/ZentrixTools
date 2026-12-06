import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CATEGORIES, CategoryInfo } from '../data/categories';
import { getCoreToolsByCategory, getPlannedToolsByCategory } from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { CategoryIcon } from '../components/BrandLogo';

export function CategoryPage({ category }: { category: CategoryInfo }) {
  const liveTools = getCoreToolsByCategory(category.slug);
  const plannedTools = getPlannedToolsByCategory(category.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <header className="space-y-3 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
          <Link to="/" className="hover:text-[#1D4ED8] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-800 font-medium">{category.name}</span>
        </nav>

        <div className="flex items-center gap-3">
          <span className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#1D4ED8]">
            <CategoryIcon iconKey={category.iconKey} className="w-5 h-5" />
          </span>
          <h1 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]">
            {category.name} Calculators
          </h1>
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {category.description}
        </p>
        <div className="text-xs text-slate-500">
          <span>{liveTools.length} live calculators</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{plannedTools.length} upcoming Phase-2 tools</span>
        </div>
      </header>

      {/* Live Core Calculators Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-[#0F172A]">Live Calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {liveTools.map((tool) => (
            <Link
              key={tool.slug}
              to={tool.path}
              className="group flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 hover:border-[#1D4ED8]/60 hover:shadow-sm transition-all"
            >
              <div>
                <h3 className="text-lg font-display font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{tool.summary}</p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                <span>Launch calculator</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Phase-2 Specialized Sub-Tools */}
      {plannedTools.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#0F172A]">
              Upcoming {category.name} Sub-Tools (Phase 2 Roadmap)
            </h2>
            <p className="text-sm text-slate-600">
              These specialized sub-tools are registered in our roadmap and will roll out progressively. In the meantime, you can perform these calculations using the linked parent calculator.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {plannedTools.map((sub) => (
              <div
                key={sub.slug}
                className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>Upcoming</span>
                    <Link
                      to={`/${sub.parentSlug}/`}
                      className="text-[#1D4ED8] font-medium hover:underline"
                    >
                      Use parent tool
                    </Link>
                  </div>
                  <h3 className="mt-1 text-sm font-display font-semibold text-slate-900">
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
        <h2 className="text-lg font-display font-bold text-[#0F172A]">Other Calculator Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={cat.path}
              className="bg-white border border-slate-200 rounded-xl p-4 hover:border-[#1D4ED8]/60 transition-colors"
            >
              <div className="text-sm font-display font-semibold text-[#0F172A]">{cat.name}</div>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
