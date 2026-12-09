// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.dhananjaysah.com.np',
  compressHTML: true,
  build: {
    // Small stylesheets are inlined to save a render-blocking request.
    inlineStylesheets: 'auto',
  },
  prefetch: false,
});
