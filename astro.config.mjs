// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Public URL of the site. Used for canonical URLs, Open Graph tags and the sitemap.
 * Change it when you add a custom domain, or override it with the SITE_URL
 * environment variable in Cloudflare Pages (Settings → Environment variables).
 */
const SITE_URL = process.env.SITE_URL ?? 'https://portfolio.azza-garsaa.workers.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
