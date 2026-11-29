import { Briefcase, House, Mail, PenLine, Target, UserRound } from 'lucide-react';

import { paths, withTrailingSlash } from './paths';

/**
 * Primary site navigation — single source of truth for the Navbar, the mobile
 * menu, the footer index, the "№ 02 — About" kicker on each PageHeader, and the
 * prerender route manifest. Order = display order (and drives each page's number).
 */
export const navLinks = [
  { to: paths.home, label: 'Home', icon: House },
  { to: paths.about, label: 'About', icon: UserRound },
  { to: paths.work, label: 'Work', icon: Briefcase },
  { to: paths.goals, label: 'Goals', icon: Target },
  { to: paths.blog, label: 'Blog', icon: PenLine },
  { to: paths.contact, label: 'Contact', icon: Mail },
].map((link, i) => ({ ...link, number: String(i + 1).padStart(2, '0') }));

/** The nav entry a pathname belongs to (`/blog/some-post/` → Blog). Tolerates a missing trailing slash. */
export const navLinkFor = (pathname) => {
  const path = withTrailingSlash(pathname);
  return navLinks.find(({ to }) => (to === paths.home ? path === to : path.startsWith(to)));
};
