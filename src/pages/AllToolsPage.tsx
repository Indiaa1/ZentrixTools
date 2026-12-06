import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { CATEGORY_THEMES } from '../data/categoryThemes';
import { CORE_TOOLS, PLANNED_SUB_TOOLS } from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { ToolIconBadge } from '../components/ToolIcon';

export function AllToolsPage() {
  const [filterCat, setFilterCat] = useState<'all' | CategorySlug>('all');
  const [search, setSearch] = useState('');

  // Support Google Sitelinks SearchAction (?q=...) on client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    if (initialQ) setSearch(initialQ);
  }, []);

  const q = search.trim().toLowerCase();

  const filteredLive = useMemo(() => {
    return CORE_TOOLS.filter((t) => {
      if (filterCat !== 'all' && t.categorySlug !== filterCat) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [filterCat, q]);

  const filteredPlanned = useMemo(() => {
    return PLANNED_SUB_TOOLS.filter((p) => {
      if (filterCat !== 'all' && p.categorySlug !== filterCat) return false;
      if (!q) return true;
      return p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
    });
  }, [filterCat, q]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500"
        >
          <Link to="/" className="hover:text-indigo-700 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-800 font-semibold">All Tools</span>
        </nav>

        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#0F172A]">
          All ZentrixTools Calculators
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Browse all {CORE_TOOLS.length} live Phase-1 calculators and inspect our{' '}
          {PLANNED_SUB_TOOLS.length} planned Phase-2 specialized sub-tools (
          {CORE_TOOLS.length + PLANNED_SUB_TOOLS.length} tools in catalog).
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterCat('all')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filterCat === 'all'
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((c) => {
            const theme = CATEGORY_THEMES[c.slug];
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setFilterCat(c.slug)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  filterCat === c.slug
                    ? `${theme.gradientBg} text-white shadow-xs`
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {c.shortName}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tools..."
            aria-label="Filter directory tools"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
        </div>
      </div>

      {/* Live Tools — 3-Column Compact Responsive Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-[#0F172A]">
          Live Calculators ({filteredLive.length})
        </h2>
        {filteredLive.length === 0 ? (
          <p className="text-sm text-slate-500 bg-white border border-slate-200 rounded-2xl p-6">
            No live calculators match your filter.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLive.map((tool) => {
              const cat = CATEGORIES.find((c) => c.slug === tool.categorySlug)!;
              const theme = CATEGORY_THEMES[tool.categorySlug];
              return (
                <Link
                  key={tool.slug}
                  to={tool.path}
                  className={`group bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs hover:-translate-y-0.5 hover:shadow-md ${theme.hoverBorder} ${theme.hoverShadow} transition-all duration-200`}
                >
                  <div>
                    <div className={`h-1 w-full ${theme.topBar}`} aria-hidden="true" />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3 mb-3.5">
                        <ToolIconBadge slug={tool.slug} size="md" />
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${theme.badgeClasses}`}
                        >
                          {cat.shortName}
                        </span>
                      </div>
                      <h3 className="text-base font-display font-bold text-[#0F172A] group-hover:text-indigo-700">
                        {tool.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{tool.summary}</p>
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
        )}
      </section>

      {/* Planned Phase-2 Sub-Tools Registry */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-display font-bold text-[#0F172A]">
            Phase-2 Specialized Sub-Tools Registry ({filteredPlanned.length})
          </h2>
          <p className="text-sm text-slate-600">
            Upcoming tools are excluded from search-engine sitemaps until each dedicated calculator
            launches.
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">Sub-Tool Name</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Description</th>
                  <th className="py-3 px-4 font-semibold text-right">Available Now</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPlanned.map((sub) => {
                  const cat = CATEGORIES.find((c) => c.slug === sub.categorySlug)!;
                  const theme = CATEGORY_THEMES[sub.categorySlug];
                  return (
                    <tr key={sub.slug} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 font-semibold text-slate-900">{sub.title}</td>
                      <td className="py-2.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${theme.badgeClasses}`}
                        >
                          {cat.shortName}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 text-xs sm:text-sm">
                        {sub.summary}
                      </td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <Link
                          to={`/${sub.parentSlug}/`}
                          className="text-xs font-bold text-indigo-700 hover:underline"
                        >
                          Parent Tool →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
