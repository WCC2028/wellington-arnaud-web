import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.wellington.com.do',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
  trailingSlash: 'never',
  build: {
    format: 'directory'
  },
  vite: {
    build: {
      cssMinify: true
    }
  }
});
