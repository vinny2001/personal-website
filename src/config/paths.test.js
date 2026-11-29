import { navLinkFor } from './navigation';
import { absoluteUrl, paths, postPath, withTrailingSlash } from './paths';
import site from './site';

describe('paths', () => {
  it('are all trailing-slash', () => {
    Object.values(paths).forEach((p) => expect(p.endsWith('/')).toBe(true));
    expect(postPath('my-post')).toBe('/blog/my-post/');
  });

  it('normalises to a trailing slash and builds absolute URLs', () => {
    expect(withTrailingSlash('/about')).toBe('/about/');
    expect(withTrailingSlash('/about/')).toBe('/about/');
    expect(withTrailingSlash('/')).toBe('/');
    expect(absoluteUrl('/blog/x')).toBe(`${site.url}/blog/x/`);
    expect(absoluteUrl('/')).toBe(`${site.url}/`);
  });
});

describe('navLinkFor', () => {
  it.each([
    ['/', 'Home'],
    ['/about/', 'About'],
    ['/about', 'About'],
    ['/blog/some-post/', 'Blog'],
    ['/blogger/', undefined],
    ['/nope/', undefined],
  ])('%s → %s', (pathname, label) => {
    expect(navLinkFor(pathname)?.label).toBe(label);
  });
});
