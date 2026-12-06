import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import {
  generateRobotsTxt,
  generateSitemapXml,
  getAllLiveCanonicalPaths,
} from '../src/seo/seoBuilder';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const SSR_ENTRY = path.resolve(ROOT_DIR, 'dist-ssr/entry-server.js');

function injectHtml(template: string, headHtml: string, appHtml: string): string {
  const withHead = template.replace(
    /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
    `<!--SEO_HEAD_START-->\n    ${headHtml}\n    <!--SEO_HEAD_END-->`
  );
  return withHead.replace('<!--SSR_OUTLET-->', appHtml);
}

async function run() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('dist/index.html not found. Run `vite build` before prerendering.');
  }
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error('dist-ssr/entry-server.js not found. Run SSR build before prerendering.');
  }

  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
  const ssrModule = (await import(pathToFileURL(SSR_ENTRY).href)) as {
    renderRoute: (pathname: string) => {
      appHtml: string;
      headHtml: string;
      isNotFound: boolean;
    };
  };

  const routes = getAllLiveCanonicalPaths();
  let renderedCount = 0;

  for (const route of routes) {
    const { appHtml, headHtml } = ssrModule.renderRoute(route);
    const fullHtml = injectHtml(template, headHtml, appHtml);

    if (route === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), fullHtml, 'utf-8');
    } else {
      const cleanRel = route.replace(/^\/+/, '').replace(/\/+$/, '');
      const outDir = path.join(DIST_DIR, cleanRel);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf-8');
    }
    renderedCount++;
  }

  // Generate pre-rendered 404.html for Cloudflare Workers & static hosts
  const notFound = ssrModule.renderRoute('/404-not-found/');
  const notFoundHtml = injectHtml(template, notFound.headHtml, notFound.appHtml);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

  // Generate sitemap.xml and robots.txt in both dist/ and public/
  const sitemapXml = generateSitemapXml();
  const robotsTxt = generateRobotsTxt();
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  console.log(
    `Pre-rendered ${renderedCount} canonical HTML routes + 404.html, sitemap.xml, and robots.txt into /dist.`
  );
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
