import { MotionConfig } from 'motion/react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';

import Footer from 'components/layout/Footer/Footer';
import Navbar from 'components/layout/Navbar/Navbar';
import SkipLink from 'components/layout/SkipLink';

import AppRoutes from './AppRoutes';

/**
 * Providers shared by the browser app and the prerenderer (`entry-server.jsx`).
 * `helmetContext` is only passed on the server, to collect each route's <head> tags.
 * `reducedMotion="user"` tones every animation down per the OS setting.
 */
export const AppProviders = ({ helmetContext, children }) => (
  <HelmetProvider context={helmetContext}>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </HelmetProvider>
);

/** Everything inside the router. The router itself differs: Browser here, Static on the server. */
export const AppShell = () => (
  <>
    <SkipLink />
    <Navbar />
    <AppRoutes />
    <Footer />
  </>
);

/** Browser app: real URLs (`/about/`), each prerendered to its own index.html at build time. */
const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </AppProviders>
);

export default App;
