# Personal Website — Claude Code Guide

## Project Overview
Vincenzo D'Aria's personal website — a multi-page React app (client-side routed) deployed to GitHub Pages via `gh-pages`.

- **Live URL:** https://www.vincenzodaria.com (custom domain via `public/CNAME`; GitHub Pages)
- **Stack:** React 18, React Router v6 (`BrowserRouter`, clean trailing-slash URLs, every route prerendered at build time), Vite 8, Tailwind CSS 3 (preflight on), Motion (`motion/react`), Lucide (`lucide-react`) for UI icons, FontAwesome brands for logos only. Tests run on Vitest.
- **Content is 100% static** — no API, no data fetching. Everything editable lives in `src/content/` and `src/config/`.

## Design system ("Editorial")
- Paper/ink palette + one blue accent (`#2563eb` light / `#58a6ff` dark); tokens are CSS custom properties in `src/index.css`, exposed to Tailwind as `paper`, `paper-raised`, `paper-sunken`, `ink`, `ink-soft`, `ink-muted`, `rule`, `accent`, `accent-hover`, `accent-wash`. Bare `border` draws the hairline colour.
- **Theme:** `data-theme="light|dark"` on `<html>`, set pre-paint by the inline script in `index.html` and toggled by `hooks/useTheme` (circular View-Transition reveal). Tokens flip under `:root[data-theme='dark']` — don't use Tailwind `dark:` utilities.
- **Type:** `font-display` Instrument Serif (400 + italic only — never bold), `font-sans` Inter Tight, `font-mono` JetBrains Mono. Global classes: `.kicker` (mono label), `.link-draw` (underline draws in), `.prose-editorial` (long-form copy).
- **Type scale (mobile-first, in `src/index.css`):** serif headings use `.type-section` (h2: 44px → 48px), `.type-item` (h3: roles, posts, goals — 22px → 30px → 34px), `.type-item-sm` (compact post titles — 20px → 24px); plain list entries (Now lines, skills) use sans `.type-list` (17px); body copy stays sans 16–17px; metadata is `.kicker` (mono, `--ink-muted`, kept ≥ ~6:1 contrast). Tap targets ≥ 44px (`ArrowLink` carries an invisible hit area). Don't hand-size serif headings with `text-*` utilities — each level must stay a visible step apart on a phone. Every section header carries `.section-rule` (heavy ink rule above) so section breaks never look like the hairlines between items.
- **Motion:** tasteful only — reveals, staggers, hover nudges, layout animations; nothing loops forever. Timing lives in `components/motion/presets.js`; `<MotionConfig reducedMotion="user">` is global.
- **Icons:** Lucide with `aria-hidden="true"` + `strokeWidth={1.75}`. Lucide has no brand logos — those come from FontAwesome via `content/socials.js`.

## Project Structure
Organized along "bulletproof-react" lines, scaled down for a static site:

```
src/
  app/
    App.jsx                # AppProviders (Helmet > MotionConfig) + AppShell (SkipLink, Navbar, AppRoutes, Footer); App = both around BrowserRouter
    AppRoutes.jsx          # route table + animated page transitions (scrolls to top between pages)
    NotFoundPage.jsx       # `*` route (prerendered to build/404.html)
    lib/                   # routeManifest (every prerendered URL), sitemap (sitemap.xml builder)
  config/
    site.js                # name, canonical url
    paths.js               # EVERY in-app URL: `paths.about` …, `postPath(slug)`, `withTrailingSlash`, `absoluteUrl`
    navigation.js          # `navLinks` (Navbar, mobile menu, footer index, "№ 0X" page kickers, route manifest) + `navLinkFor`
  content/                 # ← EDIT SITE CONTENT HERE
    hero.js  now.js  home.js          # homepage intro, "Now" list, featured-section titles/order
    about.js  skills.js  experience.js  certifications.js
    goals.js               # goals (status + optional blog link) + goals page copy
    contact.js             # /contact copy, form categories (chips), "What I'm drawn to" interests
    socials.js             # GitHub / LinkedIn / Credly (no email — by design)
    publications.js
    blog/
      featured.js          # `featuredSlugs` — 1–3 slugs shown in the homepage "Writing" section
      categories.js        # ordered category groups for the /blog page
      page.js              # /blog page copy
  components/              # shared, presentational
    layout/                # Container, Navbar/ (+ MobileMenu, ThemeToggle), Footer/, SkipLink
    motion/                # Reveal / RevealGroup / RevealItem, PageTransition, presets
    seo/PageMeta.jsx       # per-route <head> tags (Helmet)
    ui/                    # PageHeader, SectionHeader, ArrowLink, Tag, SocialLinks, ComingSoon
  features/                # one folder per route; each has routes/, components/, lib/ as needed
    home/                  # /         Hero, NowCard, HomeSection, useTypewriter
    about/                 # /about    Bio, FactList, SkillIndex
    work/                  # /work     CompanyGroup, RoleEntry, CurrentRole (home teaser), lib/dates + roles
    goals/                 # /goals    GoalFilter, GoalList, ProgressMeter, GoalsSnapshot (home teaser)
    contact/               # /contact  EmailJS form + interests aside (footer stays slim)
    blog/                  # /blog, /blog/:slug   PostRow, PostList, ReadingProgress, FeaturedPosts (home teaser)
      posts/
        <slug>.jsx         # ONE FILE PER POST: `export const meta` + default body component
        index.js           # registry — exports `posts`, `postsBySlug`, `postMetaBySlug`
  hooks/                   # useTheme, useScrolled
  utils/                   # links (linkProps/isExternal), dates (formatDate/formatMonthYear), text (truncate), legacyHash (/#/x → /x/)
  index.jsx  index.css     # browser entry (legacy-hash redirect, then createRoot) + design tokens / global primitives
  entry-server.jsx         # prerender entry: `render(url)` → { html, head } via StaticRouter + Helmet context
scripts/
  prerender.mjs            # post-build: writes build/<path>/index.html for every route, 404.html, sitemap.xml
index.html                 # Vite entry HTML (project root, not public/) — fonts, favicon, pre-paint theme script
public/
  CNAME                    # custom domain — must ship with every deploy
  favicon.svg              # SOURCE logo; favicon.ico, apple-touch-icon.png, logo192/512.png are rendered from it
  robots.txt  manifest.json   # (sitemap.xml is generated at build time — don't add one here)
  images/                  # static assets (keep photos ≤ 1600px on the long edge); og-image.png = 1200×630 social card
vite.config.mjs            # client build → build/, SSR build → .ssr/ (temp), absolute-import aliases, Vitest config
tailwind.config.js         # maps Tailwind utilities to the CSS tokens
eslint.config.mjs          # ESLint flat config
```

**File extensions:** any file containing JSX must be `.jsx` (Vite/rolldown will not
parse JSX out of a `.js` file). Plain-logic modules stay `.js`.

## Key Architectural Notes
- **Routing:** `BrowserRouter` with real URLs that **always end in a slash**: `/`, `/about/`, `/work/`, `/goals/`, `/blog/`, `/blog/<slug>/`, `/contact/` (+ `*`). This matches how GitHub Pages serves `build/<path>/index.html` (it 301s `/about` → `/about/`). Route patterns in `app/AppRoutes.jsx` stay slash-less (`/about`, `/blog/:slug`); matching tolerates the slash. **Never hand-write an internal URL**: use `paths.*` / `postPath(slug)` from `config/paths.js` (nav, content `to:` fields, ArrowLinks, PostRow, goal and publication links all do).
- **Prerender pipeline** (`npm run build`): (1) `vite build` → `build/`; (2) `vite build --ssr src/entry-server.jsx` → `.ssr/entry-server.mjs` (gitignored, never deployed); (3) `node scripts/prerender.mjs` renders each entry of `app/lib/routeManifest` (built from `navLinks` + the posts registry, drafts included) into a copy of `build/index.html`. The markup goes into `#root` and the route's Helmet tags replace the static `data-rh="true"` defaults; the result is written to `build/<path>/index.html`. It also writes `build/404.html` (NotFound, noindex; GitHub Pages serves it for unknown paths and the SPA boots from it) and `build/sitemap.xml` (non-draft routes, `lastmod` from post dates), then deletes `.ssr/`. The browser entry uses `createRoot` (a fresh client render over the prerendered markup), **not** `hydrateRoot`: dates, tenure, the footer year and the theme legitimately differ from build time.
- **SSR-safety:** components render in Node during the build. Never touch `window`/`document`/`localStorage`/`matchMedia` during render (module scope, `useState` initialisers, render bodies). Guard with `typeof document !== 'undefined'` or move the access into an effect/handler. `src/entry-server.test.jsx` (node environment) catches regressions.
- **Legacy hash links:** `utils/legacyHash` rewrites `/#/about` → `/about/` with `history.replaceState` before React mounts, so old shared links keep working.
- **SEO:** site-wide defaults (Open Graph image, JSON-LD `WebSite` + `Person`) live in `index.html` with the `https://www.vincenzodaria.com` origin. Per route, `<PageMeta>` emits `<title>`, description, robots, `og:*`/`twitter:*` title/description/type, `og:url` and `<link rel="canonical">` (`site.url` + the trailing-slash pathname; no canonical on noindex pages), plus optional JSON-LD (posts: `BlogPosting` via `features/blog/lib/postJsonLd`). Any static tag in `index.html` that `PageMeta` also sets **must carry `data-rh="true"`**, or it'll be duplicated. If the logo changes, re-render the raster icons from `favicon.svg`.
- **Goals:** in-progress (`wip`) goals render muted with a hatched wash — no link affordances; only `done` goals with a `link` are clickable. The filter's `scratchpad` option (next year's list) shows `<ComingSoon>`.
- **"Not done yet" UX:** `components/ui/ComingSoon` (hatched "More on this soon!" panel, global `.hatched` class) — used by draft posts and the goals scratchpad. Reuse it for any unfinished section.
- **Contact form:** `/contact` sends via EmailJS (no backend; the email address is never rendered). Keys live in `.env.local` (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`; see `.env.example`) and must be present when running `npm run deploy`. The email's HTML template is `docs/emailjs-template.html`. Without keys, dev simulates success.
- **Page anatomy:** `<PageMeta>` + `<PageHeader>` (the page's only `<h1>`, kicker auto-numbered from `navLinks`) + `<Container>` blocks. The shell already provides `<main>`, the footer, and scroll-to-top — pages must not. Home is the exception: its Hero holds the `<h1>`.
- **Home teasers** (`CurrentRole`, `GoalsSnapshot`, `FeaturedPosts`) live in their own features and render inner content only (no `<section>`/heading/"view all" link — `HomePage` wraps them). They size themselves by container query, not viewport.
- **Absolute imports** are rooted at `src/` via `resolve.alias` in `vite.config.mjs` (`app`, `components`, `config`, `content`, `features`, `hooks`, `utils`). Add a new top-level `src/` folder to that alias list. Within a feature, use relative paths.
- **Scroll reveals:** wrap with `Reveal` / `RevealGroup` + `RevealItem` from `components/motion/Reveal` (`as`, `delay`, `stagger`, `immediate`).
- **Blog slugs** are the shared key across the `/blog/:slug` route, `meta.slug`, the `posts/index.js` registry, `featuredSlugs`, and each goal's optional `link`. The post **filename must equal `meta.slug`**.

## Common edits
- **Add a page:** add its path to `config/paths.js`, a `navLinks` entry in `config/navigation.js` (that alone adds it to the prerender manifest and the sitemap), and a `<Route>` in `app/AppRoutes.jsx`; render `<PageMeta>` + `<PageHeader>` in it. A page outside the nav must be added to `buildRouteManifest` in `app/lib/routeManifest.js` instead.
- **Add a blog post:** create `src/features/blog/posts/<slug>.jsx` (copy an existing one — `export const meta` with `slug/title/date/category/excerpt/tags/readingTime`, plus the default body component returning a fragment), then add one import + one `modules` entry in `src/features/blog/posts/index.js`. That's all: the build prerenders `/blog/<slug>/` and adds it to the sitemap (unless `draft`). Link to it with `postPath(slug)`. Give `<img>` real `width`/`height` + `loading="lazy"`.
- **Feature posts on the homepage:** edit `featuredSlugs` in `src/content/blog/featured.js` (1–3 slugs, array order = display order).
- **Blog page sections:** edit `src/content/blog/categories.js` (order + blurbs). A post whose `category` isn't listed still appears, under its own trailing heading.
- **Goals:** edit `src/content/goals.js` — `icon` is a Lucide component, `status: 'wip' | 'done'`, optional `link: '<blog-slug>'`. Bump `goalsYear` for a new year.
- **Draft posts:** set `draft: true` in a post's `meta` — it's listed on /blog with a "Draft" tag, renders a "More on this soon!" panel instead of its body (the outline stays in source), and is never featured on Home. Remove the flag once the write-up is finished.
- **Certifications:** `src/content/certifications.js` (`badgeId` = Credly badge id). /about embeds Credly's official badge iframe (no third-party script); also update `hasCredential` in `index.html`'s JSON-LD.
- **"Now" list:** edit `src/content/now.js` (each entry: Lucide `icon`, `label`, optional `cite`, `text`) and bump `updated`; `visibleCount` entries show before the "Show all" toggle.
- **Publications:** `src/content/publications.js` (shown beside Certifications on /about).
- **Experience:** `src/content/experience.js` — `start`/`end` are `'YYYY-MM'` (`end: null` = current role).
- **Rename a nav label / reorder pages:** `src/config/navigation.js` (page numbers follow the order).

## Commands
```bash
npm start          # Vite dev server at http://localhost:3000 (alias: npm run dev)
npm run build      # Client build + SSR build + prerender → /build (one index.html per route, 404.html, sitemap.xml)
npm run preview    # Serve the production build locally (deep links like /about/ load their prerendered page)
npm test           # Vitest (single run); npm run test:watch for watch mode
npm run lint       # ESLint flat config (eslint.config.mjs) over src/ and scripts/ — js/react/hooks/jsx-a11y/import + prettier
npm run format     # Prettier over src/**/*.{js,jsx,css} and scripts/**/*.mjs
npm run deploy     # Builds then publishes /build to the gh-pages branch
```

## Deployment
`npm run deploy` pushes `/build` to the `gh-pages` branch, which GitHub Pages serves. Always deploy (not just build) to publish.

## Conventions
- Functional components only; plain JavaScript/JSX (no TypeScript, no PropTypes). JSX files use the `.jsx` extension.
- Tailwind utilities first (token colours only); co-located CSS (globally scoped, hand-namespaced BEM-ish, using the CSS vars) only for what utilities can't express — pseudo-elements, container queries, drop caps.
- HTML5 semantics: one `<h1>` per page, labelled `<section aria-labelledby>`, real lists, `<time dateTime>`, `<article>` for entries; buttons for actions, links for navigation.
- External links use `target="_blank" rel="noopener noreferrer"` — `linkProps(href)` / `ArrowLink` handle it.
- Static data lives in `src/content/` — don't hard-code lists/copy inside components. Pure derived logic goes in `features/<x>/lib/` with unit tests.
