import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const today = new Date().toISOString();

export default defineConfig({
  site: 'https://umbrellacg.com',
  integrations: [
    sitemap({
      // Leave the 404 page and the CMS admin out of the sitemap.
      filter: (page) => !/\/(404|admin)(\/|\.html)?$/.test(page),
      // Pages are built as .html files and canonical tags use .html,
      // so the sitemap lists the same .html addresses.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname !== '/' && !url.pathname.endsWith('.html')) {
          url.pathname = url.pathname.replace(/\/$/, '') + '.html';
        }
        item.url = url.href;
        item.lastmod = today;
        const p = url.pathname;
        item.priority = p === '/' ? 1.0 : /^\/insights\//.test(p) ? 0.6 : 0.8;
        item.changefreq = /insights|tools|calculator/.test(p) ? 'weekly' : 'monthly';
        return item;
      }
    })
  ],
  build: { format: 'file' }
});
