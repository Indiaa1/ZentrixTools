import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  generateRobotsTxt,
  generateSitemapXml,
} from './src/seo/seoBuilder.ts';
import { normalizeTrailingSlash } from './src/data/site.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function injectHtml(template: string, headHtml: string, appHtml: string): string {
  const withHead = template.replace(
    /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
    `<!--SEO_HEAD_START-->\n    ${headHtml}\n    <!--SEO_HEAD_END-->`
  );
  return withHead.replace('<!--SSR_OUTLET-->', appHtml);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');

  // Always serve fresh sitemap.xml & robots.txt
  app.get('/sitemap.xml', (_req, res) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).send(generateSitemapXml());
  });

  app.get('/robots.txt', (_req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).send(generateRobotsTxt());
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      const rawPath = req.path;

      // Let static file requests pass through
      if (/\.[a-zA-Z0-9]+$/.test(rawPath)) {
        return next();
      }

      // Enforce clean trailing-slash canonical URLs on direct visits
      const normalized = normalizeTrailingSlash(rawPath);
      if (rawPath !== normalized) {
        const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        return res.redirect(301, `${normalized}${qs}`);
      }

      try {
        const templateRaw = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, templateRaw);
        const ssrModule = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
          renderRoute: (pathname: string) => {
            appHtml: string;
            headHtml: string;
            isNotFound: boolean;
          };
        };

        const { appHtml, headHtml, isNotFound } = ssrModule.renderRoute(normalized);
        const html = injectHtml(transformed, headHtml, appHtml);
        res.status(isNotFound ? 404 : 200).setHeader('Content-Type', 'text/html; charset=utf-8').end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      const rawPath = req.path;
      const normalized = normalizeTrailingSlash(rawPath);
      if (!/\.[a-zA-Z0-9]+$/.test(rawPath) && rawPath !== normalized) {
        const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        return res.redirect(301, `${normalized}${qs}`);
      }

      const rel = normalized === '/' ? 'index.html' : path.join(normalized.replace(/^\/+/, ''), 'index.html');
      const candidate = path.join(distDir, rel);
      if (fs.existsSync(candidate)) {
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.status(200).sendFile(candidate);
      }
      const fallback404 = path.join(distDir, '404.html');
      if (fs.existsSync(fallback404)) {
        return res.status(404).sendFile(fallback404);
      }
      return res.status(404).send('Not Found');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ZentrixTools SSR server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
