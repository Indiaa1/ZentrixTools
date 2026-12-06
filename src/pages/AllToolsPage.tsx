import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { CORE_TOOLS, PLANNED_SUB_TOOLS } from '../data/toolsRegistry';
import { Link } from '../router/RouterContext';
import { CategoryIcon } from '../components/BrandLogo';

export function AllToolsPage() {
  const [filterCat, setFilterCat] = useState<'all' | CategorySlug>('all');
  const [search, setSearch] = useState('');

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
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
          <Link to="/" className="hover:text-[#1D4ED8] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-800 font-medium">All Tools</span>
        </nav>

        <h1 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]">
          All ZentrixTools Calculators
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Browse all {CORE_TOOLS.length} live Phase-1 calculators and inspect our{' '}
          {PLANNED_SUB_TOOLS.length} planned Phase-2 specialized sub-tools ({CORE_TOOLS.length + PLANNED_SUB_TOOLS.length}{' '}
          tools in catalog).
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterCat('all')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filterCat === 'all'
                ? 'bg-[#1D4ED8] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setFilterCat(c.slug)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterCat === c.slug
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tools..."
            aria-label="Filter directory tools"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>
      </div>

      {/* Live Tools */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-display font-bold text-[#0F172A]">
            Live Calculators ({filteredLive.length})
          </h2>
        </div>
        {filteredLive.length === 0 ? (
          <p className="text-sm text-slate-500 bg-white border border-slate-200 rounded-xl p-6">
            No live calculators match your filter.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLive.map((tool) => {
              const cat = CATEGORIES.find((c) => c.slug === tool.categorySlug)!;
              return (
                <Link
                  key={tool.slug}
                  to={tool.path}
                  className="group bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-[#1D4ED8]/60 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span>{cat.name}</span>
                      <CategoryIcon iconKey={cat.iconKey} className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8]" />
                    </div>
                    <h3 className="text-base font-display font-semibold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      {tool.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{tool.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                    <span>Open tool</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
            Upcoming tools are excluded from search-engine sitemaps until each dedicated calculator launches.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-medium">Sub-Tool Name</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Description</th>
                  <th className="py-3 px-4 font-medium text-right">Available Now</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPlanned.map((sub) => {
                  const cat = CATEGORIES.find((c) => c.slug === sub.categorySlug)!;
                  return (
                    <tr key={sub.slug} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 font-medium text-slate-900">{sub.title}</td>
                      <td className="py-2.5 px-4 text-xs text-slate-500 whitespace-nowrap">{cat.shortName}</td>
                      <td className="py-2.5 px-4 text-slate-600 text-xs sm:text-sm">{sub.summary}</td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <Link
                          to={`/${sub.parentSlug}/`}
                          className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                        >
                          Parent Tool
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
