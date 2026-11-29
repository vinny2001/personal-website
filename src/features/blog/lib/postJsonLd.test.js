import site from 'config/site';

import postJsonLd, { postUrl } from './postJsonLd';

const meta = {
  slug: 'example-post',
  title: 'An Example Post',
  date: '2026-06-17',
  category: 'Research',
  excerpt: 'A short summary.',
  tags: ['AWS', 'AI'],
};

describe('postJsonLd', () => {
  it('describes the post as a BlogPosting authored by the site Person', () => {
    const data = postJsonLd(meta);
    expect(data['@type']).toBe('BlogPosting');
    expect(data.headline).toBe(meta.title);
    expect(data.datePublished).toBe('2026-06-17');
    expect(data.dateModified).toBe('2026-06-17');
    expect(data.url).toBe(postUrl('example-post'));
    expect(data.keywords).toBe('AWS, AI');
    expect(data.author).toEqual({ '@id': `${site.url}/#person` });
  });

  it('uses the post image when given, else the site social card', () => {
    expect(postJsonLd(meta).image).toBe(`${site.url}/images/og-image.png`);
    expect(postJsonLd({ ...meta, image: '/images/x.jpg' }).image).toBe(`${site.url}/images/x.jpg`);
  });
});
