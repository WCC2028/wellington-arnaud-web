import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://wellingtonarnaud.com',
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
