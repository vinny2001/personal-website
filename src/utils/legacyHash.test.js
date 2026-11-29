import { cleanUrlFromHash, redirectLegacyHash } from './legacyHash';

describe('cleanUrlFromHash', () => {
  it.each([
    ['#/', '/'],
    ['#/about', '/about/'],
    ['#/about/', '/about/'],
    ['#/blog/aws-summit-nyc-2026', '/blog/aws-summit-nyc-2026/'],
    ['#/blog/x?ref=li', '/blog/x/?ref=li'],
    ['#//work', '/work/'],
  ])('%s → %s', (hash, expected) => {
    expect(cleanUrlFromHash({ hash })).toBe(expected);
  });

  it('keeps the outer query string when the hash has none', () => {
    expect(cleanUrlFromHash({ hash: '#/goals', search: '?utm_source=x' })).toBe(
      '/goals/?utm_source=x'
    );
  });

  it('ignores plain anchors and empty hashes', () => {
    expect(cleanUrlFromHash({ hash: '#main' })).toBeNull();
    expect(cleanUrlFromHash({ hash: '' })).toBeNull();
  });
});

describe('redirectLegacyHash', () => {
  it('replaces (not pushes) the history entry with the clean URL', () => {
    const history = { state: { k: 1 }, replaceState: vi.fn() };
    expect(redirectLegacyHash({ hash: '#/contact', search: '' }, history)).toBe('/contact/');
    expect(history.replaceState).toHaveBeenCalledWith({ k: 1 }, '', '/contact/');
  });

  it('does nothing for a clean URL', () => {
    const history = { state: null, replaceState: vi.fn() };
    expect(redirectLegacyHash({ hash: '', search: '' }, history)).toBeNull();
    expect(history.replaceState).not.toHaveBeenCalled();
  });
});
