// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
        'Observatory hardware manuals, imaging trains, software configs and service history.',
      social: {
        github: 'https://github.com/Olympos-ry',
      },
      customCss: ['./src/styles/theme.css'],
      sidebar: [
        {
          label: 'Hardware',
          items: [
            { label: 'Overview', slug: 'docs/hardware' },
            {
              label: 'C11',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/c11' },
                { label: 'Imaging train', slug: 'docs/hardware/c11/imaging-train' },
                { label: 'Software', slug: 'docs/hardware/c11/software' },
                { label: 'Operations', slug: 'docs/hardware/c11/operations' },
                { label: 'Service log', slug: 'docs/hardware/c11/service-log' },
              ],
            },
            {
              label: 'AZT-8 (700mm)',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/azt8' },
                { label: 'Service log', slug: 'docs/hardware/azt8/service-log' },
              ],
            },
            {
              label: 'Allsky camera',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/allsky' },
                { label: 'Service log', slug: 'docs/hardware/allsky/service-log' },
              ],
            },
            {
              label: 'SQM meter',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/sqm-meter' },
                { label: 'Service log', slug: 'docs/hardware/sqm-meter/service-log' },
              ],
            },
            {
              label: 'Home Assistant',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/home-assistant' },
                { label: 'Service log', slug: 'docs/hardware/home-assistant/service-log' },
              ],
            },
            {
              label: 'Weather station',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/weather-station' },
                { label: 'Service log', slug: 'docs/hardware/weather-station/service-log' },
              ],
            },
            {
              label: 'Observation platform',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/hardware/observation-platform' },
                { label: 'Service log', slug: 'docs/hardware/observation-platform/service-log' },
              ],
            },
          ],
        },
        {
          label: 'General',
          items: [
            { label: 'Network overview', slug: 'docs/general/network' },
            { label: 'Observatory access & keys', slug: 'docs/general/access' },
            { label: 'Backups', slug: 'docs/general/backups' },
          ],
        },
      ],
    }),
  ],
});
