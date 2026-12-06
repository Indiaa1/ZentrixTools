import React, { useEffect } from 'react';
import { CATEGORY_MAP, CategorySlug } from './data/categories';
import { SITE_CONFIG, normalizeTrailingSlash } from './data/site';
import { CORE_TOOL_MAP } from './data/toolsRegistry';
import { Link, RouterProvider, useRouter } from './router/RouterContext';
import { getRouteSeo } from './seo/seoBuilder';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CalculatorPage } from './pages/CalculatorPage';
import { CategoryPage } from './pages/CategoryPage';
import { AllToolsPage } from './pages/AllToolsPage';
import {
  AboutPage,
  ContactPage,
  CookiePolicyPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsOfServicePage,
} from './pages/LegalPages';

function syncClientDocumentHead(pathname: string) {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(pathname);
  document.title = seo.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta(
    'meta[name="robots"]',
    'name',
    'robots',
    seo.noindex ? 'noindex, nofollow' : 'index, follow'
  );
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonical);
  setMeta('meta[property="og:image"]', 'property', 'og:image', SITE_CONFIG.ogImage);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', seo.canonical);

  // Replace JSON-LD scripts cleanly on client navigation
  document.head
    .querySelectorAll('script[type="application/ld+json"]')
    .forEach((node) => node.remove());

  for (const schema of seo.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

function NotFoundView() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
      <div className="text-sm font-mono font-semibold text-[#1D4ED8]">404</div>
      <h1 className="text-3xl font-display font-bold text-[#0F172A]">Calculator page not found</h1>
      <p className="text-base text-slate-600">
        The URL you requested does not match an active ZentrixTools calculator. Browse our 19 live
        tools or search from the header bar.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors"
        >
          Back to Homepage
        </Link>
        <Link
          to="/all-tools/"
          className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}

function RouteView() {
  const { pathname } = useRouter();
  const path = normalizeTrailingSlash(pathname);

  useEffect(() => {
    syncClientDocumentHead(path);
  }, [path]);

  if (path === '/') return <HomePage />;
  if (path === '/all-tools/') return <AllToolsPage />;
  if (path === '/about/') return <AboutPage />;
  if (path === '/contact/') return <ContactPage />;
  if (path === '/privacy-policy/') return <PrivacyPolicyPage />;
  if (path === '/terms-of-service/') return <TermsOfServicePage />;
  if (path === '/cookie-policy/') return <CookiePolicyPage />;
  if (path === '/disclaimer/') return <DisclaimerPage />;

  if (path.startsWith('/category/')) {
    const slug = path.replace(/^\/category\//, '').replace(/\/$/, '') as CategorySlug;
    const cat = CATEGORY_MAP[slug];
    if (cat) return <CategoryPage category={cat} />;
  }

  const toolSlug = path.replace(/^\//, '').replace(/\/$/, '');
  const tool = CORE_TOOL_MAP[toolSlug];
  if (tool) return <CalculatorPage tool={tool} />;

  return <NotFoundView />;
}

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Layout>
        <RouteView />
      </Layout>
    </RouterProvider>
  );
}
