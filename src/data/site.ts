export const SITE_CONFIG = {
  brandName: 'ZentrixTools',
  canonicalOrigin: 'https://zentrixtools.fsite.workers.dev',
  defaultTitle: 'ZentrixTools — Fast, Accurate Online Calculators for Finance, Math & Everyday Life',
  defaultDescription:
    'Free, instant, and transparent online calculators for percent change, RD, CAGR, NSC, income tax, in-hand salary, California paycheck, TDEE, age, NDA eligibility, Chipotle & Starbucks calories, and VIT GPA.',
  ogImage: 'https://zentrixtools.fsite.workers.dev/og-image.png',
  logoUrl: 'https://zentrixtools.fsite.workers.dev/icon-512.png',
  supportEmail: 'cnow20874@gmail.com',
  copyrightYear: 2026,
  lastUpdatedIso: '2026-12-06',
} as const;

export function buildCanonicalUrl(pathname: string): string {
  const clean = normalizeTrailingSlash(pathname);
  return `${SITE_CONFIG.canonicalOrigin}${clean}`;
}

export function normalizeTrailingSlash(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  if (withoutQuery.endsWith('.xml') || withoutQuery.endsWith('.txt')) {
    return withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  }
  const leading = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return leading.endsWith('/') ? leading : `${leading}/`;
}
