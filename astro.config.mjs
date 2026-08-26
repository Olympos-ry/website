// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

// Paginated blog listing pages (/blog/, /blog/2/, /blog/3/, ...) shift what's on them as new
// posts get added, so they're marked noindex (see PublicLayout.astro) and excluded from the
// sitemap here — we want search engines to find and index the permanent article pages the
// listings link to, not the listings themselves. Individual posts (/blog/<slug>/) still match
// "/blog/" as a substring, so this specifically requires the rest of the path to be only
// digits (or empty, for page 1) to avoid excluding them.
const isBlogListingPage = (page) => /\/blog\/(\d+)?\/?$/.test(page);

// TEMPORARY: GitHub Pages serves this repo at olympos-ry.github.io/website/, so every
// root-relative link/image path in the site needs a `/website` prefix. Astro's own generated
// asset paths (Starlight nav, /_astro/* chunks, sitemap) already respect `base` automatically —
// but the site also has ~40 blog posts and docs pages with hand-written absolute paths
// (`/blog/`, `/images/...`) that Astro does NOT rewrite. Rather than edit every one of those,
// CI runs `scripts/fix-base-path.mjs` on the built `dist/` after `astro build` (see
// .github/workflows/deploy-pages.yml) to prefix exactly the ones that need it.
//
// Once a custom domain (CNAME) is set up, GitHub Pages serves from the domain root instead —
// at that point, delete BASE_PATH below (or set it to ''), remove the `base` field, and drop
// the fix-base-path step from the workflow.
const BASE_PATH = process.env.BASE_PATH || '';

export default defineConfig({
  site: 'https://olympos-ry.github.io',
  base: BASE_PATH || '/',
  integrations: [
    starlight({
      title: 'Olympos ry',
      description:
        'Havaintokeskuksen laitehuollot, kuvausjunat, ohjelmistoasetukset ja huoltohistoria.',
      locales: {
        root: {
          label: 'Suomi',
          lang: 'fi',
        },
      },
      social: {
        github: 'https://github.com/Olympos-ry',
      },
      customCss: ['./src/styles/theme.css'],
      sidebar: [
        {
          label: 'Laitteisto',
          items: [
            { label: 'Yleiskatsaus', slug: 'docs/hardware' },
            {
              label: 'C11',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/c11' },
                { label: 'Kuvausjuna', slug: 'docs/hardware/c11/imaging-train' },
                { label: 'Ohjelmistot', slug: 'docs/hardware/c11/software' },
                { label: 'Käyttö', slug: 'docs/hardware/c11/operations' },
                { label: 'Huoltoloki', slug: 'docs/hardware/c11/service-log' },
              ],
            },
            {
              label: 'AZT-8 (700mm)',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/azt8' },
                { label: 'Huoltoloki', slug: 'docs/hardware/azt8/service-log' },
              ],
            },
            {
              label: 'Allsky-kamera',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/allsky' },
                { label: 'Huoltoloki', slug: 'docs/hardware/allsky/service-log' },
              ],
            },
            {
              label: 'SQM-mittari',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/sqm-meter' },
                { label: 'Huoltoloki', slug: 'docs/hardware/sqm-meter/service-log' },
              ],
            },
            {
              label: 'Home Assistant',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/home-assistant' },
                { label: 'Huoltoloki', slug: 'docs/hardware/home-assistant/service-log' },
              ],
            },
            {
              label: 'Sääasema',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/weather-station' },
                { label: 'Huoltoloki', slug: 'docs/hardware/weather-station/service-log' },
              ],
            },
            {
              label: 'Havaintotasanne',
              collapsed: true,
              items: [
                { label: 'Yleiskatsaus', slug: 'docs/hardware/observation-platform' },
                { label: 'Huoltoloki', slug: 'docs/hardware/observation-platform/service-log' },
              ],
            },
          ],
        },
        {
          label: 'Yleistä',
          items: [
            { label: 'Verkon yleiskuva', slug: 'docs/general/network' },
            { label: 'Havaintokeskuksen pääsy ja avaimet', slug: 'docs/general/access' },
            { label: 'Varmuuskopiot', slug: 'docs/general/backups' },
            { label: 'Stellarium-horisonttimaskit', slug: 'docs/general/stellarium-horisontit' },
          ],
        },
      ],
    }),
    sitemap({
      filter: (page) => !isBlogListingPage(page),
    }),
  ],
});
