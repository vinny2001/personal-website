# Personal Website

Vincenzo D'Aria's personal site: a multi-page React app (Vite + React Router) with an editorial
design, deployed to GitHub Pages at **https://www.vincenzodaria.com**.

**Pages:** Home · About · Work · Goals · Blog · Contact

**Stack:** React 18, React Router 6 (`BrowserRouter`, clean URLs, prerendered), Vite 8, Tailwind CSS 3, Motion, Lucide icons
(FontAwesome for brand logos), Vitest.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Dev server at http://localhost:3000 |
| `npm run build` | Production build → `build/`, with every route prerendered to static HTML |
| `npm run preview` | Serve the production build locally |
| `npm test` | Test suite (Vitest) |
| `npm run lint` | ESLint |
| `npm run format` | Prettier over `src/**/*.{js,jsx,css}` and `scripts/**/*.mjs` |
| `npm run deploy` | Build, then publish `build/` to the `gh-pages` branch |

## Editing content

All copy and data is static and lives under `src/content/` and `src/config/`:

| File | What it controls |
| --- | --- |
| `content/hero.js`, `now.js`, `home.js` | Home intro, the "Now" list, and the home sections' titles and order |
| `content/about.js`, `skills.js`, `certifications.js`, `publications.js` | `/about`: bio, facts, skills index, Credly badges, publications |
| `content/experience.js` | `/work` timeline (`start`/`end` as `'YYYY-MM'`; `end: null` = current role) |
| `content/goals.js` | `/goals` and the home snapshot (`status: 'wip' \| 'done'`, optional blog `link`) |
| `content/blog/featured.js`, `categories.js`, `page.js` | Featured posts on Home, `/blog` grouping, and page copy |
| `features/blog/posts/<slug>.jsx` | One file per post (`meta` + body); register it in `posts/index.js` |
| `content/contact.js`, `socials.js` | `/contact` copy, form categories and interests; social links |
| `config/navigation.js` | Nav labels and page order (also sets each page's "№ 0X" number) |
| `config/paths.js` | Every in-app URL (`paths.about`, `postPath(slug)`): link with these |
| `config/site.js` | Name and canonical URL |

## Contact form (EmailJS)

The `/contact` form sends through [EmailJS](https://www.emailjs.com/), so no backend or published
email address is needed. Copy `.env.example` to `.env.local`, fill in the three IDs, and paste
`docs/emailjs-template.html` into the EmailJS template (setup steps are in its header comment).
`npm run deploy` builds locally, so `.env.local` must be present when you deploy.

## Hosting and SEO

- The custom domain is set by `public/CNAME` (`www.vincenzodaria.com`). It ships with every
  deploy so GitHub Pages keeps the domain.
- **Clean URLs, prerendered.** Every page has a real, trailing-slash URL (`/about/`,
  `/blog/<slug>/`), matching how GitHub Pages serves directory indexes. `npm run build` runs the
  client build, then an SSR build of `src/entry-server.jsx`, then `scripts/prerender.mjs`. That
  script renders every route in the manifest (nav pages + blog posts) to
  `build/<path>/index.html`, so each page ships its own `<title>`, description, canonical,
  Open Graph/Twitter tags and JSON-LD without JavaScript. The app then re-renders on top in the
  browser. It also writes `build/404.html` (served by GitHub Pages for unknown paths; the app
  boots from it too) and `build/sitemap.xml` (indexable routes only, with `lastmod`). There is no
  hand-edited sitemap.
- Old hash links (`/#/about`) are rewritten to `/about/` in the browser before the app mounts.
- Site-wide defaults (Open Graph image, JSON-LD `WebSite` + `Person`) live in `index.html`. The
  per-page tags come from `<PageMeta>` and replace the defaults marked `data-rh="true"`.
- Check a build locally with `npm run build && npm run preview` (deep links such as
  `http://localhost:4173/about/` load the prerendered page).
- Icons: `public/favicon.svg` is the source. `favicon.ico`, `apple-touch-icon.png`, and
  `logo192/512.png` are rendered from it. The social preview is `public/images/og-image.png`
  (1200×630).

See [`CLAUDE.md`](./CLAUDE.md) for the full project structure, design system, and architecture notes.
