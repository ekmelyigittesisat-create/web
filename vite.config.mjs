import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import './scripts/build-pages.mjs';
import { pages } from './scripts/service-pages.mjs';

const file = path => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: [file('index.html'), ...pages.map(p => file(`${p.slug}/index.html`))] } },
});
