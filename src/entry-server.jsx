/**
 * Server entry for the build-time prerender (scripts/prerender.mjs). Built by
 * `vite build --ssr` into `.ssr/` (never deployed), then imported from Node.
 * Nothing here runs in the browser.
 */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';

import { AppProviders, AppShell } from './app/App';

export { notFoundRoute, routeManifest } from './app/lib/routeManifest';
export { default as buildSitemap } from './app/lib/sitemap';
export { default as site } from './config/site';

/**
 * Renders the app at `url` to static markup.
 * Returns `{ html, head }`: the #root contents, and the route's Helmet tags as
 * HTML strings (`title`, `meta`, `link`, `script`) to put in <head>.
 */
export const render = (url) => {
  const helmetContext = {};
  const html = renderToString(
    <AppProviders helmetContext={helmetContext}>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </AppProviders>
  );

  const { helmet } = helmetContext;
  const head = {
    title: helmet.title.toString(),
    meta: helmet.meta.toString(),
    link: helmet.link.toString(),
    script: helmet.script.toString(),
  };
  return { html, head };
};
