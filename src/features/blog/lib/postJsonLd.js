import { absoluteUrl, postPath } from 'config/paths';
import site from 'config/site';

/** Absolute, canonical URL of a post: `https://…/blog/<slug>/`. */
export const postUrl = (slug) => absoluteUrl(postPath(slug));

/**
 * schema.org BlogPosting for a post's `meta`, linked to the site-wide Person
 * (`#person`, declared in index.html) as author and publisher.
 */
const postJsonLd = (meta) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: meta.title,
  description: meta.excerpt,
  datePublished: meta.date,
  dateModified: meta.updated ?? meta.date,
  url: postUrl(meta.slug),
  mainEntityOfPage: postUrl(meta.slug),
  image: `${site.url}${meta.image ?? '/images/og-image.png'}`,
  keywords: meta.tags?.join(', '),
  articleSection: meta.category,
  inLanguage: 'en-US',
  author: { '@id': `${site.url}/#person` },
  publisher: { '@id': `${site.url}/#person` },
});

export default postJsonLd;
