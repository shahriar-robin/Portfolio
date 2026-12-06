// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: set to the production URL once the domain is chosen. It feeds the
  // sitemap, robots.txt, canonical links and absolute Open Graph image URLs.
  site: 'https://example.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // ~8 KB gzipped per page: inlining removes the render-blocking CSS request.
    inlineStylesheets: 'always',
  },
});
