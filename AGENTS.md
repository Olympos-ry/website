# AGENTS.md

Instructions for AI agents (Claude, etc.) working in this repo. This is the Olympos ry club
website — public home page + news/blog, plus a technical documentation section built with
[Astro Starlight](https://starlight.astro.build/), mounted at `/docs/`. See `README.md` for
human-facing setup/deploy instructions — this file is about how to behave when editing content
or code here.

## What this repo is

The club's public website (home page, news/blog — replaces the old static `olympos-website`
repo's content, though that repo hasn't been retired) plus a `/docs` section: hardware manuals,
imaging trains, software configs, and per-instrument service history.

## Hard rules

- **This entire site, `/docs` included, is deployed publicly to GitHub Pages.** There is no
  auth or gating — GitHub Pages can't do that. `/docs` was originally scoped as members-only
  (network layout, access codes) but is being published as-is for now, by explicit decision, on
  the basis that it contains no real secrets. Don't assume it's still private, but also don't
  treat that decision as irreversible or add anything to `/docs` on the assumption "it's fine,
  it's public now" — real secrets are still never allowed there (see next rule), and if the
  privacy stance changes back, `/docs` will need real access control again since nothing here
  provides that.
- **Never write real secrets into this repo.** No passwords, API keys, tokens, or Wi-Fi PSKs —
  not even in a "members only" or "private" page. Those belong in a password manager. Raw
  device config exports belong in the separate, encrypted `olympos-config-backups` repo, not
  here — see `src/content/docs/docs/general/backups.mdx`.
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

- Every piece of hardware lives under `src/content/docs/docs/hardware/<name>/` with at least
  `index.md` (spec sheet) and `service-log.md`. Telescopes also get `imaging-train.md`,
  `software.md`, and `operations.md` (use the C11 folder as that template); simpler standalone
  equipment (the allsky camera, the SQM meter) just uses the `index.md` + `service-log.md` pair
  — don't add an `imaging-train.md` for something with no optical train.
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
- **The whole site, `/docs` included, is Finnish only** (changed 2026-08-26 after member
  feedback — "tehdään tämä suomeksi" — `/docs` was English-only before that). Write new docs
  content in Finnish; don't mix languages within a page. **Never translate product/brand names
  or model numbers** — Celestron, C11, XLT, ScopeDome, N.I.N.A., QHY268M, QHYCFW3, ZWO OAG,
  Paramount MyT, Starizona HD Coma Corrector, TSOAG27, AZT-8, Home Assistant, WeatherXM, Meade
  LXD-75, Coronado PST, Tailscale, GitHub, indi-allsky, Raspberry Pi, IMX477, M48/T2 (thread
  standards), etc. all stay as-is inside Finnish sentences. This matches the public blog
  (`src/content/blog/**`) and homepage, which were already Finnish since that's the club's real
  public-facing language — the whole site is now consistently one language.
- Starlight's own UI chrome (search placeholder, "on this page", etc.) doesn't have an official
  Finnish translation built in (`locales.root.lang: 'fi'` in `astro.config.mjs` sets the content
  language correctly, but some chrome strings may fall back to English or a raw key). That's a
  cosmetic gap in Starlight itself, not a mistake in the docs content — don't try to patch
  individual instances; if it's worth fixing, it's a proper `src/content/i18n/fi.json`
  Starlight translation file, not per-page hacks.

## Working with this codebase

- Node version is pinned in `.nvmrc` (currently 24, LTS). Don't add a Node version shim or
  downgrade dependencies to work around an older local Node — that's the user's environment to
  manage; if `.nvmrc` needs to change, that's a deliberate decision for the user to make, not
  something to infer.
- Prefer editing existing `.md`/`.mdx` files over restructuring `astro.config.mjs` or the
  collection schema (`src/content.config.ts`) unless asked.
- This repo has no CMS, database, or auth of its own, and deploys to GitHub Pages (static
  hosting only). Don't add client-side gating (JS password prompts, etc.) — it wouldn't provide
  real security and isn't what this site is for. If access control is ever needed again, that's
  a hosting-level decision (e.g. moving off GitHub Pages) for the user to make, not something to
  patch around in the app.
- **`BASE_PATH` / `scripts/fix-base-path.mjs` are temporary**, needed only because GitHub Pages
  serves this repo at `/website/` rather than a domain root — see the comment in
  `astro.config.mjs`. Don't build new features around this mechanism, and don't "helpfully"
  hardcode `/website/` into new content — keep writing plain root-relative paths (`/blog/`,
  `/images/...`) the same as existing pages do; the fix-up script handles the prefix at build
  time. Once a custom domain is configured, this whole mechanism gets deleted.
