import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

import { absoluteUrl } from 'config/paths';
import site from 'config/site';
import { truncate } from 'utils/text';

const INDEX = 'index, follow, max-image-preview:large';
const NOINDEX = 'noindex, follow';

/**
 * Per-route <head> tags. They replace the static defaults in index.html (which
 * carry `data-rh` so Helmet swaps them instead of duplicating them).
 *
 *   title       page name; rendered as "Title — Site". Omit on the homepage to
 *               get "Site — tagline".
 *   description trimmed to ~155 chars at a word boundary for search snippets.
 *   type        og:type ('website' | 'article').
 *   noindex     keep thin or placeholder pages (drafts, 404s) out of search.
 *   jsonLd      optional structured-data object, emitted as JSON-LD.
 *
 * og:url is the current route's absolute, trailing-slash URL; so is the
 * canonical link, except on noindex pages (a canonical there would contradict
 * the noindex — and the 404 page is served at arbitrary URLs).
 */
const PageMeta = ({ title, description, type = 'website', noindex = false, jsonLd }) => {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`;
  const desc = truncate(description);
  const url = absoluteUrl(useLocation().pathname);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="robots" content={noindex ? NOINDEX : INDEX} />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta property="og:type" content={type} />
      {desc && <meta name="description" content={desc} />}
      {desc && <meta property="og:description" content={desc} />}
      {desc && <meta name="twitter:description" content={desc} />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default PageMeta;
