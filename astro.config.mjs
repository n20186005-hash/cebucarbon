import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { siteUrl as configuredSite } from './site.config.mjs';

export default defineConfig({
  site: configuredSite,
  trailingSlash: 'always',
  integrations: configuredSite
    ? [
        sitemap({
          filter: (page) => !page.includes('/404') && !page.includes('/offline'),
        }),
      ]
    : [],
  i18n: {
    defaultLocale: 'ceb',
    locales: ['ceb', 'fil', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
