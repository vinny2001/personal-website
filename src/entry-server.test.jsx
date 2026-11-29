// @vitest-environment node
// Node, not jsdom: proves the app renders with no window/document, as in the prerender.
import { render } from './entry-server';

test('runs without a DOM', () => {
  expect(typeof window).toBe('undefined');
  expect(typeof document).toBe('undefined');
});

test('render() returns the route markup and its <head> tags', () => {
  const { html, head } = render('/blog/aws-summit-nyc-2026/');

  expect(html).toMatch(/<h1[^>]*>AWS Summit NYC 2026: The Year Agentic AI Grew Up<\/h1>/);
  expect(head.title).toContain('AWS Summit NYC 2026: The Year Agentic AI Grew Up — Vincenzo D');
  expect(head.link).toContain(
    'rel="canonical" href="https://www.vincenzodaria.com/blog/aws-summit-nyc-2026/"'
  );
  expect(head.meta).toContain('property="og:type" content="article"');
  expect(head.script).toContain('"@type":"BlogPosting"');
});

test('render() of a top-level page carries its own title and h1', () => {
  const { html, head } = render('/about/');
  expect(html).toMatch(/<h1[^>]*>/);
  expect(head.title).toMatch(/^<title[^>]*>About — /);
});

test('render() of a draft post is noindex with no canonical', () => {
  const { head } = render('/blog/aws-developer-associate/');
  expect(head.meta).toContain('name="robots" content="noindex, follow"');
  expect(head.link).not.toContain('canonical');
});
