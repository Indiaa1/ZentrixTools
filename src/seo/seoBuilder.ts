import { CATEGORIES, CATEGORY_MAP, CategorySlug } from '../data/categories';
import { SITE_CONFIG, buildCanonicalUrl, normalizeTrailingSlash } from '../data/site';
import { CORE_TOOLS, CORE_TOOL_MAP } from '../data/toolsRegistry';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  noindex?: boolean;
  jsonLd: Record<string, unknown>[];
}

export const LEGAL_ROUTES: Record<
  string,
  { title: string; seoTitle: string; seoDescription: string; breadcrumb: string }
> = {
  '/about/': {
    title: 'About ZentrixTools',
    seoTitle: 'About ZentrixTools — Transparent, Fast Online Calculators',
    seoDescription:
      'Learn about ZentrixTools, our mission to build fast, transparent, zero-clutter calculators for finance, math, dates, fitness, nutrition, and academics.',
    breadcrumb: 'About',
  },
  '/contact/': {
    title: 'Contact ZentrixTools',
    seoTitle: 'Contact ZentrixTools — Support, Corrections & Calculator Requests',
    seoDescription:
      'Get in touch with the ZentrixTools team to report a formula question, suggest a new calculator, or request updated tax and nutrition baselines.',
    breadcrumb: 'Contact',
  },
  '/privacy-policy/': {
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy — Browser-Side Calculation Privacy | ZentrixTools',
    seoDescription:
      'Read how ZentrixTools protects your privacy. Calculator inputs run directly in your browser and are never sold to third parties.',
    breadcrumb: 'Privacy Policy',
  },
  '/terms-of-service/': {
    title: 'Terms of Service',
    seoTitle: 'Terms of Service — Acceptable Use & Limitations | ZentrixTools',
    seoDescription:
      'Review the ZentrixTools Terms of Service covering acceptable use, intellectual property, informational disclaimers, and liability limitations.',
    breadcrumb: 'Terms of Service',
  },
  '/cookie-policy/': {
    title: 'Cookie Policy',
    seoTitle: 'Cookie Policy — Essential, Preference & Analytics Cookies | ZentrixTools',
    seoDescription:
      'Understand how ZentrixTools uses essential, preference, and optional analytics cookies and how you can manage cookie settings in your browser.',
    breadcrumb: 'Cookie Policy',
  },
  '/disclaimer/': {
    title: 'Disclaimer',
    seoTitle: 'Disclaimer — Financial, Tax, NDA & Nutrition Estimates | ZentrixTools',
    seoDescription:
      'Important informational disclaimers for ZentrixTools finance, income tax, paycheck, UPSC NDA, Chipotle, Starbucks, and VIT academic calculators.',
    breadcrumb: 'Disclaimer',
  },
};

export function getRouteSeo(rawPathname: string): RouteSeoMetadata {
  const path = normalizeTrailingSlash(rawPathname);
  const canonical = buildCanonicalUrl(path);

  // 1. Homepage
  if (path === '/') {
    return {
      title: SITE_CONFIG.defaultTitle,
      description: SITE_CONFIG.defaultDescription,
      canonical,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: `${SITE_CONFIG.canonicalOrigin}/`,
          logo: {
            '@type': 'ImageObject',
            url: SITE_CONFIG.logoUrl,
            width: 512,
            height: 512,
          },
          contactPoint: {
            '@type': 'ContactPoint',
            email: SITE_CONFIG.supportEmail,
            contactType: 'customer support',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_CONFIG.brandName,
          url: `${SITE_CONFIG.canonicalOrigin}/`,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${SITE_CONFIG.canonicalOrigin}/all-tools/?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    };
  }

  // 2. All Tools Directory
  if (path === '/all-tools/') {
    return {
      title: 'All Online Calculators Directory — 19 Live Tools & Roadmap | ZentrixTools',
      description:
        'Browse every live ZentrixTools calculator across Math, Finance & Tax, Date & Age, Fitness & Nutrition, and Education, plus upcoming Phase-2 tools.',
      canonical,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'All Calculators — ZentrixTools',
          url: canonical,
          description:
            'Complete categorized directory of ZentrixTools online calculators for math, finance, salary, tax, age, nutrition, and academics.',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.canonicalOrigin}/` },
            { '@type': 'ListItem', position: 2, name: 'All Tools', item: canonical },
          ],
        },
      ],
    };
  }

  // 3. Category Hub Pages
  if (path.startsWith('/category/')) {
    const slug = path.replace(/^\/category\//, '').replace(/\/$/, '') as CategorySlug;
    const cat = CATEGORY_MAP[slug];
    if (cat) {
      return {
        title: cat.seoTitle,
        description: cat.seoDescription,
        canonical,
        ogType: 'website',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${cat.name} Calculators`,
            url: canonical,
            description: cat.seoDescription,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.canonicalOrigin}/` },
              { '@type': 'ListItem', position: 2, name: cat.name, item: canonical },
            ],
          },
        ],
      };
    }
  }

  // 4. Legal & Company Pages
  if (LEGAL_ROUTES[path]) {
    const info = LEGAL_ROUTES[path];
    return {
      title: info.seoTitle,
      description: info.seoDescription,
      canonical,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: info.title,
          url: canonical,
          description: info.seoDescription,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.canonicalOrigin}/` },
            { '@type': 'ListItem', position: 2, name: info.breadcrumb, item: canonical },
          ],
        },
      ],
    };
  }

  // 5. Phase-1 Core Calculator Pages
  const toolSlug = path.replace(/^\//, '').replace(/\/$/, '');
  const tool = CORE_TOOL_MAP[toolSlug];
  if (tool) {
    const cat = CATEGORY_MAP[tool.categorySlug];
    return {
      title: tool.seoTitle,
      description: tool.seoDescription,
      canonical,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': ['SoftwareApplication', 'WebApplication'],
          name: tool.title,
          url: canonical,
          image: SITE_CONFIG.logoUrl,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          description: tool.seoDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.brandName,
            url: `${SITE_CONFIG.canonicalOrigin}/`,
            logo: SITE_CONFIG.logoUrl,
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.canonicalOrigin}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: cat.name,
              item: buildCanonicalUrl(cat.path),
            },
            { '@type': 'ListItem', position: 3, name: tool.title, item: canonical },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: tool.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  // 6. 404 Not Found
  return {
    title: 'Page Not Found — ZentrixTools',
    description: 'The requested calculator or page could not be found on ZentrixTools.',
    canonical: buildCanonicalUrl('/'),
    ogType: 'website',
    noindex: true,
    jsonLd: [],
  };
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSeoHeadHtml(pathname: string): string {
  const seo = getRouteSeo(pathname);
  const titleEsc = escapeHtmlAttr(seo.title);
  const descEsc = escapeHtmlAttr(seo.description);
  const urlEsc = escapeHtmlAttr(seo.canonical);
  const ogImgEsc = escapeHtmlAttr(SITE_CONFIG.ogImage);

  const lines: string[] = [
    `<title>${titleEsc}</title>`,
    `<meta name="description" content="${descEsc}" />`,
    seo.noindex
      ? `<meta name="robots" content="noindex, nofollow" />`
      : `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${urlEsc}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE_CONFIG.brandName)}" />`,
    `<meta property="og:title" content="${titleEsc}" />`,
    `<meta property="og:description" content="${descEsc}" />`,
    `<meta property="og:url" content="${urlEsc}" />`,
    `<meta property="og:image" content="${ogImgEsc}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${titleEsc}" />`,
    `<meta name="twitter:description" content="${descEsc}" />`,
    `<meta name="twitter:image" content="${ogImgEsc}" />`,
  ];

  for (const schema of seo.jsonLd) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    );
  }

  return lines.join('\n    ');
}

export function getAllLiveCanonicalPaths(): string[] {
  return [
    '/',
    '/all-tools/',
    ...CATEGORIES.map((c) => c.path),
    ...CORE_TOOLS.map((t) => t.path),
    ...Object.keys(LEGAL_ROUTES),
  ];
}

export function generateSitemapXml(): string {
  const lastmod = SITE_CONFIG.lastUpdatedIso;
  const paths = getAllLiveCanonicalPaths();
  const entries = paths.map((p) => {
    const priority =
      p === '/'
        ? '1.0'
        : p.startsWith('/category/') || p === '/all-tools/'
          ? '0.8'
          : LEGAL_ROUTES[p]
            ? '0.5'
            : '0.9';
    const changefreq = LEGAL_ROUTES[p] ? 'monthly' : 'weekly';
    return `  <url>
    <loc>${buildCanonicalUrl(p)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
}

export function generateRobotsTxt(): string {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_CONFIG.canonicalOrigin}/sitemap.xml
`;
}
