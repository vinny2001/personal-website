import { withTrailingSlash } from 'config/paths';

/**
 * The clean URL for an old HashRouter link, or null if `hash` isn't one.
 *   `#/about`           → `/about/`
 *   `#/blog/x?ref=li`   → `/blog/x/?ref=li`
 *   `#/` (with `?utm=…` before the hash) → `/?utm=…`
 * Plain in-page anchors (`#main`) are left alone.
 */
export const cleanUrlFromHash = ({ hash, search = '' }) => {
  if (!hash || !hash.startsWith('#/')) return null;
  const [, pathname, hashSearch, fragment = ''] = hash.slice(1).match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const path = withTrailingSlash(pathname.replace(/\/{2,}/g, '/'));
  return `${path}${hashSearch ?? search}${fragment}`;
};

/**
 * Run before React mounts: swaps a legacy `/#/…` URL for its clean path in place
 * (no reload, no extra history entry) so old shared links keep working.
 */
export const redirectLegacyHash = (location = window.location, history = window.history) => {
  const next = cleanUrlFromHash(location);
  if (next) history.replaceState(history.state, '', next);
  return next;
};
