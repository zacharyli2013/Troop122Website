import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rawBase = process.env.VITE_BASE ?? '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const siteUrl = (process.env.VITE_SITE_URL ?? 'https://troop122.org').replace(/\/+$/, '');

export default defineConfig({
  // "/" locally; "/Troop122Website/" for the GitHub Pages project site.
  base,
  define: {
    __BASE_PATH__: JSON.stringify(base),
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [react()],
  build: {
    target: 'es2020',
  },
  server: {
    port: 5173,
  },
});
