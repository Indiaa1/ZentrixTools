// Cloudflare Worker entry for https://zentrixtools.fsite.workers.dev
// Serves pre-rendered static HTML pages from ./dist with clean trailing-slash redirects and optimal caching.

interface AssetsBinding {
  fetch: (request: Request | string) => Promise<Response>;
}

interface WorkerEnv {
  ASSETS: AssetsBinding;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // Enforce canonical trailing slashes on HTML page routes (exclude root and file extensions)
    const hasExtension = /\/[^/]+\.[a-zA-Z0-9]+$/.test(pathname);
    if (pathname !== '/' && !pathname.endsWith('/') && !hasExtension) {
      url.pathname = `${pathname}/`;
      return Response.redirect(url.toString(), 301);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);

    // Security & SEO headers
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

    if (pathname.startsWith('/assets/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (pathname === '/sitemap.xml' || pathname === '/robots.txt') {
      headers.set('Cache-Control', 'public, max-age=3600');
    } else if (headers.get('content-type')?.includes('text/html')) {
      headers.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
