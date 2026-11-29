import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { navLinks } from 'config/navigation';

import App, { AppProviders, AppShell } from './app/App';

/** The shell at a given URL (App itself uses BrowserRouter, which reads jsdom's `/`). */
const renderAt = (url) =>
  render(
    <AppProviders>
      <MemoryRouter initialEntries={[url]}>
        <AppShell />
      </MemoryRouter>
    </AppProviders>
  );

test('renders the primary nav with every route, linked by its trailing-slash URL', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main' });
  expect(nav).toBeInTheDocument();
  navLinks.forEach(({ label, to }) => {
    const links = screen.getAllByRole('link', { name: label });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute('href', to);
    expect(to.endsWith('/')).toBe(true);
  });
});

test('renders a single <main> landmark', () => {
  render(<App />);
  expect(screen.getAllByRole('main')).toHaveLength(1);
});

test('a deep link renders its page and marks its nav entry current', () => {
  renderAt('/about/');
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /About/ })).toHaveAttribute('aria-current', 'page');
});

test('sets a trailing-slash canonical and og:url for the current route', async () => {
  renderAt('/blog/aws-summit-nyc-2026');
  const url = 'https://www.vincenzodaria.com/blog/aws-summit-nyc-2026/';
  await waitFor(() =>
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', url)
  );
  expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute('content', url);
});
