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
          filter: (page) => !page.includes('/404') && !page.includes('/offline') && !page.includes('/national-museum-cebu/') && !page.includes('/casa-gorordo-museum/') && !page.includes('/cebu-metropolitan-cathedral/') && !page.includes('/museo-sugbo/') && !page.includes('/plaza-independencia/') && !page.includes('/jesuit-house-museum/') && !page.includes('/sugbu-chinese-heritage-museum/') && !page.includes('/university-san-carlos-museum/') && !page.includes('/heritage-of-cebu-monument/') && !page.includes('/sto-rosario-parish/') && !page.includes('/mount-carmel-recoletos/') && !page.includes('/san-pedro-calungsod-chapel-cebu/') && !page.includes('/rizal-memorial-library-cebu/') && !page.includes('/cebu-provincial-capitol/') && !page.includes('/fuente-osmena-circle/') && !page.includes('/sergio-osmena-house-cebu/') && !page.includes('/bradford-memorial-church-cebu/') && !page.includes('/sacred-heart-parish-cebu/') && !page.includes('/redemptorist-church-cebu/') && !page.includes('/archdiocesan-museum-cebu/') && !page.includes('/cebu-ocean-park/') && !page.includes('/guadalupe-shrine-cebu/') && !page.includes('/cebu-taoist-temple/') && !page.includes('/taboan-public-market/') && !page.includes('/mabolo-church-cebu/') && !page.includes('/lourdes-shrine-cebu/') && !page.includes('/sto-nino-pasil/') && !page.includes('/san-roque-mambaling/') && !page.includes('/st-therese-lahug/') && !page.includes('/st-arnold-janssen-cebu/') && !page.includes('/san-nicolas-de-tolentino-cebu/'),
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
