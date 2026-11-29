/**
 * Build-time prerender (runs after both Vite builds — see `npm run build`).
 *
 * For every route in the manifest (nav pages + blog posts), renders the app with
 * the SSR bundle in .ssr/ and writes build/<path>/index.html: the built
 * index.html with the route's markup in #root and its own <title>, meta,
 * canonical, Open Graph/Twitter tags and JSON-LD in <head> — so crawlers and
 * link-preview bots get real pages without running JavaScript. Also writes
 * build/404.html (GitHub Pages serves it for unknown paths) and
 * build/sitemap.xml, then deletes .ssr/.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const buildDir = path.join(rootDir, 'build');
const ssrDir = path.join(rootDir, '.ssr');

const { render, routeManifest, notFoundRoute, buildSitemap, site } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.mjs')).href
);

// Static defaults in index.html that Helmet owns (marked data-rh="true"); each
// route's Helmet output replaces them, so none may survive into the page.
const HELMET_DEFAULTS = /[ \t]*<(?:meta|link)\b[^>]*\bdata-rh="true"[^>]*>[ \t]*\r?\n?/g;
const TITLE = /<title>[\s\S]*?<\/title>/;
const EMPTY_ROOT = '<div id="root"></div>';

const template = await readFile(path.join(buildDir, 'index.html'), 'utf8');
if (!template.includes(EMPTY_ROOT) || !TITLE.test(template)) {
  throw new Error(
    'build/index.html is not a fresh Vite build (no empty #root or <title>). Run `npm run build`.'
  );
}
const shell = template.replace(HELMET_DEFAULTS, '');

/** The page for one URL. Replacement callbacks, so `$` in content is never special. */
const renderPage = (url) => {
  const { html, head } = render(url);
  const headTags = [head.title, head.meta, head.link, head.script].filter(Boolean).join('\n    ');
  return shell
    .replace(TITLE, () => headTags)
    .replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`);
};

const write = async (file, contents) => {
  const out = path.join(buildDir, file);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, contents);
  return file;
};

const written = [];
for (const route of [...routeManifest, notFoundRoute]) {
  written.push(await write(route.file, renderPage(route.path)));
}
written.push(await write('sitemap.xml', buildSitemap(routeManifest, site.url)));

await rm(ssrDir, { recursive: true, force: true });

console.log(`prerendered ${written.length} files into build/:`);
written.forEach((f) => console.log(`  ${f}`));
