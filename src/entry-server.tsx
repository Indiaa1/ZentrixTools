import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getRouteSeo, renderSeoHeadHtml } from './seo/seoBuilder';

export function renderRoute(pathname: string): {
  appHtml: string;
  headHtml: string;
  isNotFound: boolean;
} {
  const seo = getRouteSeo(pathname);
  const headHtml = renderSeoHeadHtml(pathname);
  const appHtml = renderToString(<App initialPath={pathname} />);

  return {
    appHtml,
    headHtml,
    isNotFound: Boolean(seo.noindex),
  };
}
