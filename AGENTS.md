# AGENTS.md

Instructions for AI agents (Claude, etc.) working in this repo. This is the Olympos ry
observatory documentation site, built with [Astro Starlight](https://starlight.astro.build/).
See `README.md` for human-facing setup/deploy instructions — this file is about how to behave
when editing content or code here.

## What this repo is

Technical reference for the observatory: hardware manuals, imaging trains, software configs,
and per-instrument service history. It is **not** a marketing site and not the main
`olympos-website` repo.

## Hard rules

- **This site is private.** Do not add anything that assumes public visibility (analytics,
  SEO tags, sitemaps meant for indexing, social share cards pointing outsiders here). Never
  suggest making it public without the user raising it first.
- **Never write real secrets into this repo.** No passwords, API keys, tokens, or Wi-Fi PSKs —
  not even in a "members only" or "private" page. Those belong in a password manager. Raw
  device config exports belong in the separate, encrypted `olympos-config-backups` repo, not
  here — see `src/content/docs/general/backups.md`.
- **Never invent numbers.** Specs, measurements, backfocus figures, hostnames, IP addresses,
  key holder names, dates — if you don't have a real source (a message from a member, an
  existing page, a spec sheet the user pasted in), write `_TODO_` and say so out loud in your
  reply. This documentation exists so people can trust it; a plausible-looking guess is worse
  than a visible gap. If numbers don't add up (e.g. a backfocus stack that doesn't sum to the
  target), flag the discrepancy explicitly rather than silently adjusting one value to make it
  fit.
- **Don't resolve open items on your own authority.** If a service log has an open checkbox
  ("verify OAG-L thickness"), don't check it off based on inference — only mark it done when the
  user gives you the actual answer.

## Content conventions

- Every instrument lives under `src/content/docs/hardware/<name>/` with this structure:
  `index.md` (spec sheet), `imaging-train.md`, `software.md`, `operations.md`,
  `service-log.md`. Use the C11 folder as the template for a new instrument.
- **Service logs**: newest entry at the top, under an `## Open items` checklist that's also
  kept newest/most-urgent-first. Entries are short (a sentence or two) with a date and
  initials — `### YYYY-MM-DD — Initials`. Don't rewrite or delete past entries; append.
- When a component or config changes (e.g. a part swap, a spacer change), update the relevant
  spec/imaging-train page **and** add a service log entry in the same edit — they should never
  drift apart.
- New pages must be added to the `sidebar` array in `astro.config.mjs` or they won't be
  navigable.
- Keep prose technical and terse — the audience is club members who are themselves technical.
  Don't add beginner explanations of what an OAG or backfocus is.

## Working with this codebase

- Node version is pinned in `.nvmrc` (currently 24, LTS). Don't add a Node version shim or
  downgrade dependencies to work around an older local Node — that's the user's environment to
  manage; if `.nvmrc` needs to change, that's a deliberate decision for the user to make, not
  something to infer.
- Prefer editing existing `.md`/`.mdx` files over restructuring `astro.config.mjs` or the
  collection schema (`src/content.config.ts`) unless asked.
- This repo intentionally has no CMS, database, or auth of its own — privacy is enforced at the
  server (basic auth via nginx, see `deploy/nginx-example.conf`), not in the app. Don't add
  client-side gating (JS password prompts, etc.) as a substitute for that.
