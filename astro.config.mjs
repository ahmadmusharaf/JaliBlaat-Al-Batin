// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://jaliblaathafar.com',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'ar',
        locales: {
          ar: 'ar',
          en: 'en',
        },
      },
      serialize(item) {
        if (item.url === 'https://jaliblaathafar.com/' || item.url === 'https://jaliblaathafar.com/en/') {
          item.changefreq = 'weekly';
          item.priority = 1.0;
        } else if (item.url.includes('/services/') || item.url.includes('/pricing/')) {
          item.changefreq = 'weekly';
          item.priority = 0.9;
        } else if (item.url.includes('/service-areas/') || item.url.includes('/our-work/')) {
          item.changefreq = 'monthly';
          item.priority = 0.85;
        } else {
          item.changefreq = 'monthly';
          item.priority = 0.7;
        }
        item.lastmod = new Date();
        return item;
      },
    }),
  ],
});
