import site from './site';

/**
 * Canonical in-app paths: every one ends in a slash, matching how GitHub Pages
 * serves the prerendered `build/<path>/index.html` files (it 301s `/about` →
 * `/about/`). Link with these, never with hand-written strings.
 */
export const paths = {
  home: '/',
  about: '/about/',
  work: '/work/',
  goals: '/goals/',
  blog: '/blog/',
  contact: '/contact/',
};

/** `/blog/<slug>/` */
export const postPath = (slug) => `${paths.blog}${slug}/`;

/** `/about` → `/about/` (leaves `/` and already-slashed paths alone). */
export const withTrailingSlash = (pathname = '/') =>
  pathname.endsWith('/') ? pathname : `${pathname}/`;

/** Absolute, canonical URL of an in-app path: `site.url` + the trailing-slash path. */
export const absoluteUrl = (pathname = '/') => `${site.url}${withTrailingSlash(pathname)}`;
