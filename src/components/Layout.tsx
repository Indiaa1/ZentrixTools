import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { CATEGORY_THEMES } from '../data/categoryThemes';
import { SITE_CONFIG } from '../data/site';
import { CORE_TOOLS, PLANNED_SUB_TOOLS } from '../data/toolsRegistry';
import { Link, useRouter } from '../router/RouterContext';
import { CategoryIcon, ZentrixLogoMark } from './BrandLogo';
import { ToolIconBadge } from './ToolIcon';

interface SearchResultItem {
  id: string;
  iconSlug: string;
  title: string;
  subtitle: string;
  path: string;
  isLive: boolean;
}

export function LiveToolSearch({
  placeholder = 'Search calculators (e.g. RD, TDEE, Tax, NDA, VIT GPA)...',
  inputId = 'header-tool-search',
  size = 'compact',
}: {
  placeholder?: string;
  inputId?: string;
  size?: 'compact' | 'hero';
}) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return CORE_TOOLS.slice(0, 6).map((t) => ({
        id: t.slug,
        iconSlug: t.slug,
        title: t.title,
        subtitle: CATEGORY_MAP[t.categorySlug].name,
        path: t.path,
        isLive: true,
      }));
    }

    const liveMatches: SearchResultItem[] = CORE_TOOLS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortTitle.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q)) ||
        CATEGORY_MAP[t.categorySlug].name.toLowerCase().includes(q)
    ).map((t) => ({
      id: t.slug,
      iconSlug: t.slug,
      title: t.title,
      subtitle: CATEGORY_MAP[t.categorySlug].name,
      path: t.path,
      isLive: true,
    }));

    const plannedMatches: SearchResultItem[] = PLANNED_SUB_TOOLS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((p) => ({
        id: `planned-${p.slug}`,
        iconSlug: p.parentSlug,
        title: p.title,
        subtitle: `Upcoming · Opens related ${CORE_TOOLS.find((c) => c.slug === p.parentSlug)?.shortTitle ?? 'calculator'}`,
        path: `/${p.parentSlug}/`,
        isLive: false,
      }));

    return [...liveMatches, ...plannedMatches].slice(0, 8);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selectItem = (item: SearchResultItem) => {
    setOpen(false);
    setQuery('');
    navigate(item.path);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      selectItem(results[activeIndex]);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        Search ZentrixTools calculators
      </label>
      <div className="relative flex items-center">
        <Search
          className={`pointer-events-none absolute left-3.5 ${
            size === 'hero' ? 'w-5 h-5 text-indigo-500' : 'w-4 h-4 text-slate-400'
          }`}
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all ${
            size === 'hero'
              ? 'h-13 pl-11 pr-10 text-base border-indigo-200/90 shadow-md shadow-indigo-100/60'
              : 'h-10 pl-10 pr-8 text-sm border-slate-300/90'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(true);
            }}
            aria-label="Clear search"
            className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl shadow-slate-200/70 overflow-hidden z-50"
        >
          {results.length === 0 ? (
            <div className="px-4 py-4 text-sm text-slate-500">
              No calculators matched “{query}”. Try RD, Tax, TDEE, Slope, Age, or VIT GPA.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {results.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={idx === activeIndex}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectItem(item)}
                    className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      idx === activeIndex ? 'bg-indigo-50/90' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ToolIconBadge slug={item.iconSlug} size="sm" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 truncate">{item.subtitle}</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 whitespace-nowrap shrink-0">
                      {item.isLive ? 'Open' : 'Related'}
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useRouter();
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCatMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const closeOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', closeOutside);
    return () => document.removeEventListener('mousedown', closeOutside);
  }, []);

  const popularFooterTools = [
    'percent-change-calculator',
    'rd-calculator',
    'income-tax-calculator',
    'in-hand-salary-calculator',
    'california-paycheck-calculator',
    'tdee-calculator',
    'chipotle-calorie-calculator',
    'age-calculator-between-two-dates',
  ]
    .map((slug) => CORE_TOOLS.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Glass Header with Colorful Top Spectrum Accent */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-indigo-600 via-sky-500 via-emerald-500 via-amber-500 to-rose-500"
        />
        <div className="max-w-7xl mx-auto h-15 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo + Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 rounded-md"
          >
            <ZentrixLogoMark className="w-8 h-8 shrink-0" />
            <span className="text-lg font-display font-extrabold tracking-tight text-[#0F172A]">
              Zentrix<span className="text-indigo-600">Tools</span>
            </span>
          </Link>

          {/* Zone 2: Center Live Calculator Search Bar */}
          <div className="hidden md:block flex-1 max-w-md">
            <LiveToolSearch inputId="nav-live-search" placeholder="Search 19+ calculators..." />
          </div>

          {/* Zone 3: Category Navigation + All Tools */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 shrink-0"
          >
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={catMenuOpen}
                onClick={() => setCatMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
              >
                Categories
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${catMenuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {catMenuOpen && (
                <div className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/70 p-2.5 z-50 space-y-1">
                  {CATEGORIES.map((cat) => {
                    const theme = CATEGORY_THEMES[cat.slug];
                    return (
                      <Link
                        key={cat.slug}
                        to={cat.path}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <span
                          className={`mt-0.5 w-8 h-8 rounded-lg inline-flex items-center justify-center text-white shrink-0 shadow-xs ${theme.gradientBg}`}
                        >
                          <CategoryIcon iconKey={cat.iconKey} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900">{cat.name}</div>
                          <div className="text-xs text-slate-500 line-clamp-1">{cat.description}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/category/finance-salary-tax/"
              className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              Finance &amp; Tax
            </Link>
            <Link
              to="/category/fitness-nutrition/"
              className="hover:text-rose-700 transition-colors whitespace-nowrap shrink-0"
            >
              Fitness
            </Link>
            <Link
              to="/category/date-age-experience/"
              className="hover:text-amber-700 transition-colors whitespace-nowrap shrink-0"
            >
              Date &amp; Age
            </Link>
            <Link
              to="/all-tools/"
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg shadow-xs hover:from-indigo-700 hover:to-blue-700 transition-all whitespace-nowrap shrink-0"
            >
              All Tools
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4 shadow-lg">
            <div className="md:hidden">
              <LiveToolSearch inputId="mobile-live-search" placeholder="Search calculators..." />
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-400 px-2 pb-1">Categories</div>
              {CATEGORIES.map((cat) => {
                const theme = CATEGORY_THEMES[cat.slug];
                return (
                  <Link
                    key={cat.slug}
                    to={cat.path}
                    className="flex items-center gap-3 px-2.5 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-50"
                  >
                    <span
                      className={`w-7 h-7 rounded-lg inline-flex items-center justify-center text-white shrink-0 ${theme.gradientBg}`}
                    >
                      <CategoryIcon iconKey={cat.iconKey} className="w-3.5 h-3.5" />
                    </span>
                    {cat.name}
                  </Link>
                );
              })}
              <Link
                to="/all-tools/"
                className="block mt-2.5 px-3 py-2.5 text-center text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl hover:from-indigo-700 hover:to-blue-700"
              >
                Browse All Tools
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* 4-Column Professional Footer */}
      <footer className="mt-16 bg-white border-t border-slate-200">
        <div
          aria-hidden="true"
          className="h-0.5 w-full bg-gradient-to-r from-indigo-500/40 via-emerald-500/40 to-rose-500/40"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Column 1: Brand */}
            <div className="space-y-3">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <ZentrixLogoMark className="w-7 h-7" />
                <span className="text-base font-display font-extrabold text-[#0F172A]">
                  Zentrix<span className="text-indigo-600">Tools</span>
                </span>
              </Link>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fast, transparent, browser-side calculators for finance, tax, math, date intervals,
                fitness, nutrition, and academics—engineered for clarity worldwide.
              </p>
              <p className="text-xs text-slate-500">
                Support:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="font-mono text-indigo-700 hover:underline"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </p>
              <p className="text-xs text-slate-500 pt-0.5">
                © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
              </p>
            </div>

            {/* Column 2: Popular Calculators */}
            <div>
              <h2 className="text-sm font-display font-bold text-slate-900 mb-3">
                Popular Calculators
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                {popularFooterTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      to={tool.path}
                      className="hover:text-indigo-700 transition-colors"
                    >
                      {tool.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Categories */}
            <div>
              <h2 className="text-sm font-display font-bold text-slate-900 mb-3">Categories</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link to={cat.path} className="hover:text-indigo-700 transition-colors">
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/all-tools/" className="font-semibold text-indigo-700 hover:underline">
                    View All Tools
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Company & Legal */}
            <div>
              <h2 className="text-sm font-display font-bold text-slate-900 mb-3">
                Company &amp; Legal
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <Link to="/about/" className="hover:text-indigo-700 transition-colors">
                    About ZentrixTools
                  </Link>
                </li>
                <li>
                  <Link to="/contact/" className="hover:text-indigo-700 transition-colors">
                    Contact &amp; Feedback
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy/" className="hover:text-indigo-700 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-of-service/" className="hover:text-indigo-700 transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/cookie-policy/" className="hover:text-indigo-700 transition-colors">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer/" className="hover:text-indigo-700 transition-colors">
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="hover:text-indigo-700 transition-colors"
                  >
                    XML Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
