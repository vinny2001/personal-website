import { navLinks } from 'config/navigation';
import { paths, postPath } from 'config/paths';
import { posts } from 'features/blog/posts';

/** `/` → `index.html`, `/about/` → `about/index.html`. */
export const outputFileFor = (path) => `${path.replace(/^\//, '')}index.html`;

/**
 * Every URL the build prerenders: the nav pages plus one page per post.
 *
 * Each entry: `{ path, file, lastmod?, noindex }`
 *   path     canonical trailing-slash URL path (`/blog/<slug>/`)
 *   file     where the prerendered HTML goes, relative to build/
 *   lastmod  'YYYY-MM-DD' for the sitemap — a post's `updated ?? date`; /blog/
 *            takes its newest published post's
 *   noindex  draft posts: prerendered (the link works) but kept out of the sitemap
 */
export const buildRouteManifest = (links, postList) => {
  const published = postList.filter((p) => !p.draft);
  const lastmodOf = (p) => p.updated ?? p.date;
  const newest = published.map(lastmodOf).sort().at(-1);

  const pages = links.map(({ to }) => ({
    path: to,
    file: outputFileFor(to),
    lastmod: to === paths.blog ? newest : undefined,
    noindex: false,
  }));

  const postPages = postList.map((p) => ({
    path: postPath(p.slug),
    file: outputFileFor(postPath(p.slug)),
    lastmod: lastmodOf(p),
    noindex: Boolean(p.draft),
  }));

  return [...pages, ...postPages];
};

/** The site's route manifest, from `navLinks` + the posts registry. */
export const routeManifest = buildRouteManifest(navLinks, posts);

/**
 * GitHub Pages serves `404.html` for any unknown path. It's rendered at a path
 * no route claims (so the `*` route answers), and the SPA boots from it too.
 */
export const notFoundRoute = { path: '/404/', file: '404.html', noindex: true };
