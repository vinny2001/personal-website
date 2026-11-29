const escapeXml = (s) =>
  s.replace(
    /[<>&'"]/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]
  );

/**
 * sitemap.xml for the indexable entries of a route manifest (see
 * routeManifest.js): `noindex` routes (drafts, 404) are left out, and `lastmod`
 * is included when known. `origin` has no trailing slash.
 */
const buildSitemap = (routes, origin) => {
  const urls = routes
    .filter((r) => !r.noindex)
    .map((r) => {
      const lastmod = r.lastmod ? `\n    <lastmod>${escapeXml(r.lastmod)}</lastmod>` : '';
      return `  <url>\n    <loc>${escapeXml(`${origin}${r.path}`)}</loc>${lastmod}\n  </url>`;
    });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
};

export default buildSitemap;
