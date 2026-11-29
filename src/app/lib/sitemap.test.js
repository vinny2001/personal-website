import buildSitemap from './sitemap';

const routes = [
  { path: '/', noindex: false },
  { path: '/blog/', lastmod: '2026-06-17', noindex: false },
  { path: '/blog/a&b/', lastmod: '2026-06-17', noindex: false },
  { path: '/blog/draft/', lastmod: '2026-11-01', noindex: true },
];

describe('buildSitemap', () => {
  const xml = buildSitemap(routes, 'https://example.com');

  it('is a sitemaps.org urlset', () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset')).toBe(true);
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml.trimEnd().endsWith('</urlset>')).toBe(true);
  });

  it('lists indexable routes as absolute URLs, with lastmod when known', () => {
    expect(xml).toContain('<loc>https://example.com/</loc>\n  </url>');
    expect(xml).toContain(
      '<loc>https://example.com/blog/</loc>\n    <lastmod>2026-06-17</lastmod>'
    );
  });

  it('leaves out noindex routes and escapes XML', () => {
    expect(xml).not.toContain('/blog/draft/');
    expect(xml).toContain('<loc>https://example.com/blog/a&amp;b/</loc>');
    expect(xml.match(/<url>/g)).toHaveLength(3);
  });
});
