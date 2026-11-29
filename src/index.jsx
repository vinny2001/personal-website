import React from 'react';
import ReactDOM from 'react-dom/client';

import { redirectLegacyHash } from 'utils/legacyHash';

import App from './app/App';

import './index.css';

// Old `/#/about` links → `/about/` before the router reads the URL.
redirectLegacyHash();

// The page arrives prerendered (scripts/prerender.mjs). createRoot re-renders over
// that markup rather than hydrating it: dates, tenure, the footer year and the
// theme legitimately differ from build time, and hydration would flag them.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
