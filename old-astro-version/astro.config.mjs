// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: set to the real domain once the site has one
  site: 'https://example.com',
  // The CSS is small, so put it straight in the page instead of a separate blocking file.
  build: { inlineStylesheets: 'always' },
});
