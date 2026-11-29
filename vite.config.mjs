/// <reference types="vitest" />
import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Absolute imports are rooted at `src/` (matches the old jsconfig.json baseUrl
// and eslint's import resolver `moduleDirectory`). Keep this list in sync with
// the top-level folders under src/.
const srcDir = (p) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  // Served from the domain root (custom domain www.vincenzodaria.com via public/CNAME).
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      app: srcDir('app'),
      components: srcDir('components'),
      config: srcDir('config'),
      content: srcDir('content'),
      features: srcDir('features'),
      hooks: srcDir('hooks'),
      utils: srcDir('utils'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  // Two builds (see `npm run build`): the client app → build/ (deployed), and
  // `--ssr src/entry-server.jsx` → .ssr/ (the prerenderer's server bundle; never
  // deployed, deleted by scripts/prerender.mjs once it has written build/**/index.html).
  build: isSsrBuild
    ? {
        outDir: '.ssr',
        emptyOutDir: true,
        copyPublicDir: false,
        // .mjs so Node loads it as ESM (package.json has no "type": "module").
        rolldownOptions: { output: { entryFileNames: '[name].mjs' } },
      }
    : {
        // Keep the output dir the gh-pages deploy script already points at.
        outDir: 'build',
      },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: true,
  },
}));
