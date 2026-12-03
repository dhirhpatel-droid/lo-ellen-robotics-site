// Only used by scripts/make-plain-site.mjs to make the plain-HTML copy of the site.
import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://example.com',
  outDir: './.plain-build',
  compressHTML: false,
  scopedStyleStrategy: 'class',
  build: { inlineStylesheets: 'never', format: 'file' },
  vite: { build: { minify: false, cssMinify: false } },
});
