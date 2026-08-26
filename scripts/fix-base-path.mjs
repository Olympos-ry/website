#!/usr/bin/env node
// TEMPORARY, see the BASE_PATH comment in astro.config.mjs.
//
// Astro's own generated asset paths (Starlight nav, /_astro/* chunks, sitemap) already come out
// of `astro build` correctly prefixed with `base`. This script fixes up the ones Astro doesn't
// know about: hand-written absolute `href="/..."` / `src="/..."` paths in blog posts and docs
// pages, which are just literal strings to Astro. Run after `astro build`, with BASE_PATH set
// to the same value used in astro.config.mjs (e.g. `/website`).
//
// Delete this script (and its call in .github/workflows/deploy-pages.yml) once a custom domain
// is configured and BASE_PATH is no longer needed.

import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const basePath = process.env.BASE_PATH;
if (!basePath) {
  console.log('fix-base-path: BASE_PATH not set, nothing to do.');
  process.exit(0);
}

const baseName = basePath.replace(/^\/|\/$/g, ''); // "website"
const distDir = fileURLToPath(new URL('../dist', import.meta.url));

// Matches href="/..." or src="/..." that ISN'T already prefixed with the base path, so
// already-correct Astro-generated paths (e.g. /website/_astro/foo.js) are left untouched.
const pattern = new RegExp(`(href|src)="\\/(?!${baseName}\\/)`, 'g');
const replacement = `$1="${basePath}/`;

function walk(dir) {
  let count = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      count += walk(full);
    } else if (entry.endsWith('.html')) {
      const original = readFileSync(full, 'utf8');
      const fixed = original.replace(pattern, replacement);
      if (fixed !== original) {
        writeFileSync(full, fixed);
        count++;
      }
    }
  }
  return count;
}

const changed = walk(distDir);
console.log(`fix-base-path: rewrote paths in ${changed} file(s) under dist/ using base "${basePath}".`);
