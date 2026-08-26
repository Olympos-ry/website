// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.olympos.example', // TODO: set the real internal hostname once deployed
  integrations: [
    starlight({
      title: 'Olympos ry — Internal Docs',
      description:
        'Observatory hardware manuals, imaging trains, software configs and service history. Private site — not for public sharing.',
      social: {
        github: 'https://github.com/olympos-ry', // TODO: fix org URL
      },
      sidebar: [
        {
          label: 'Hardware',
          items: [
            { label: 'Overview', slug: 'hardware' },
            {
              label: 'C11',
              items: [
                { label: 'Overview', slug: 'hardware/c11' },
                { label: 'Imaging train', slug: 'hardware/c11/imaging-train' },
                { label: 'Software', slug: 'hardware/c11/software' },
                { label: 'Operations', slug: 'hardware/c11/operations' },
                { label: 'Service log', slug: 'hardware/c11/service-log' },
              ],
            },
            {
              label: 'AZT-8 (700mm)',
              items: [
                { label: 'Overview', slug: 'hardware/azt8' },
                { label: 'Service log', slug: 'hardware/azt8/service-log' },
              ],
            },
          ],
        },
        {
          label: 'General',
          items: [
            { label: 'Network overview', slug: 'general/network' },
            { label: 'Observatory access & keys', slug: 'general/access' },
            { label: 'Backups', slug: 'general/backups' },
          ],
        },
      ],
    }),
  ],
});
