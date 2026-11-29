import { navLinks } from 'config/navigation';
import { posts } from 'features/blog/posts';

import { buildRouteManifest, notFoundRoute, outputFileFor, routeManifest } from './routeManifest';

const links = [{ to: '/' }, { to: '/about/' }, { to: '/blog/' }];
const postList = [
  { slug: 'newer', date: '2026-06-17' },
  { slug: 'older', date: '2024-01-15', updated: '2025-03-02' },
  { slug: 'draft', date: '2026-11-01', draft: true },
];

describe('outputFileFor', () => {
  it('maps a trailing-slash path to its directory index', () => {
    expect(outputFileFor('/')).toBe('index.html');
    expect(outputFileFor('/about/')).toBe('about/index.html');
    expect(outputFileFor('/blog/x/')).toBe('blog/x/index.html');
  });
});

describe('buildRouteManifest', () => {
  const manifest = buildRouteManifest(links, postList);
  const byPath = Object.fromEntries(manifest.map((r) => [r.path, r]));

  it('lists every nav page, then every post (drafts included)', () => {
    expect(manifest.map((r) => r.path)).toEqual([
      '/',
      '/about/',
      '/blog/',
      '/blog/newer/',
      '/blog/older/',
      '/blog/draft/',
    ]);
    expect(byPath['/blog/older/'].file).toBe('blog/older/index.html');
  });

  it('dates posts by `updated ?? date`, and /blog/ by its newest published post', () => {
    expect(byPath['/blog/newer/'].lastmod).toBe('2026-06-17');
    expect(byPath['/blog/older/'].lastmod).toBe('2025-03-02');
    expect(byPath['/blog/'].lastmod).toBe('2026-06-17'); // the later draft doesn't count
    expect(byPath['/about/'].lastmod).toBeUndefined();
  });

  it('marks drafts noindex', () => {
    expect(byPath['/blog/draft/'].noindex).toBe(true);
    expect(byPath['/blog/newer/'].noindex).toBe(false);
    expect(byPath['/'].noindex).toBe(false);
  });
});

describe('routeManifest (the real site)', () => {
  it('covers every nav link and every post, with unique trailing-slash paths', () => {
    const paths = routeManifest.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
    paths.forEach((p) => expect(p).toMatch(/^\/(.*\/)?$/));
    navLinks.forEach(({ to }) => expect(paths).toContain(to));
    posts.forEach(({ slug }) => expect(paths).toContain(`/blog/${slug}/`));
  });

  it('renders the 404 page to 404.html at a path no route claims', () => {
    expect(notFoundRoute).toMatchObject({ file: '404.html', noindex: true });
    expect(routeManifest.map((r) => r.path)).not.toContain(notFoundRoute.path);
  });
});
