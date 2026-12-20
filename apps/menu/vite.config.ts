import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages, Cloudflare Pages
// or any sub-folder without changes.
export default defineConfig({
  base: './',
  build: { outDir: 'dist' },
});
