# AGENTS.md

Instructions for AI coding agents (Claude, ChatGPT, Gemini, or anyone else picking this up cold)
working in this repo. This is the Olympos ry club website — public home page + news/blog, plus a
technical documentation section built with [Astro Starlight](https://starlight.astro.build/),
mounted at `/docs/`. See `README.md` for human-facing setup/deploy instructions — this file is
about how to behave when editing content or code here.

## Quick start (read this even with zero prior context)

```sh
nvm use              # or: nvm install, first time — Node version is pinned in .nvmrc
npm install
npm run dev           # preview at the printed localhost URL
npm run build         # production build, must succeed before you open a PR
```

Before doing anything else:

1. Run `git status` and `git log --oneline -5` — someone (human or agent) may already have
   work in progress. Don't assume a clean slate.
2. Run `gh pr list` (if the `gh` CLI is available) to see if there's already an open PR that
   overlaps with what you're about to do.
3. Skim the current site structure with `find src/content -maxdepth 3 -type d` and read one
   example of whatever you're about to touch (an existing hardware page, an existing blog post)
   before writing a new one — conventions here are enforced by example, not by a linter.

## Git workflow — read this before touching git

- **Never commit or push directly to `main`.** Always create a branch first
  (`git checkout -b <descriptive-name>`), commit there, push that branch, and open a pull
  request (`gh pr create`). This applies even for small fixes and even if you technically have
  push access to `main`.
- **Always open a PR for review — don't merge it yourself.** The point of the PR is for a human
  to look at the diff before it goes live (this site auto-deploys to GitHub Pages on push to
  `main`, so anything merged is immediately public). Open the PR, write a clear description of
  what changed and why, and stop there unless you were explicitly told to merge.
- Give branches and PRs descriptive names/titles tied to the actual change (`docs-suomeksi`,
  `fix-hero-banner-path`) — not `agent-branch-1` or similar.
- Don't force-push, don't rewrite history on a branch someone else might have pulled, and don't
  use destructive git commands (`reset --hard`, `clean -f`) without checking `git status` first.
- If you're picking up work from a previous session/agent (including yourself with a fresh
  context), check `git branch -a` and `gh pr list` before starting something new — you may be
  able to continue an in-progress branch instead of starting over.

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
- **Only commit images/media you actually have rights to use.** Photos from stock sites (Getty,
  etc.), especially watermarked preview/comp downloads, are not licensed for use here even
  temporarily — a watermark is the site telling you it isn't cleared for use. If you need a
  reference image for local layout/crop comparison that you don't have rights to publish, name
  it `something-DO-NOT-COMMIT.ext` (already gitignored via the `*-DO-NOT-COMMIT.*` pattern) and
  never remove that suffix. Prefer generating an original placeholder (SVG, procedural art) over
  using an unlicensed photo — see `public/images/site/hero-placeholder.svg` for an example of
  one built specifically to avoid this problem.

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
  feedback — "tehdään tämä suomeksi" — `/docs` was English-only before that; a separate PR
  handles the actual page-by-page translation, so don't be surprised if some `/docs` pages are
  still English until that lands — bring anything you touch into Finnish as part of your own
  edit either way). Write new content in Finnish; don't mix languages within a page. **Never
  translate product/brand names or model numbers** — Celestron, C11, XLT, ScopeDome, N.I.N.A.,
  QHY268M, QHYCFW3, ZWO OAG, Paramount MyT, Starizona HD Coma Corrector, TSOAG27, AZT-8, Home
  Assistant, WeatherXM, Meade LXD-75, Coronado PST, Tailscale, GitHub, indi-allsky, Raspberry
  Pi, IMX477, M48/T2 (thread standards), etc. all stay as-is inside Finnish sentences. This
  matches the public blog (`src/content/blog/**`) and homepage, which were already Finnish
  since that's the club's real public-facing language.
- Starlight's own UI chrome (search placeholder, "on this page", etc.) doesn't have an official
  Finnish translation built in (`locales.root.lang: 'fi'` in `astro.config.mjs` sets the content
  language correctly, but some chrome strings may fall back to English or a raw key). That's a
  cosmetic gap in Starlight itself, not a mistake in the docs content — don't try to patch
  individual instances; if it's worth fixing, it's a proper `src/content/i18n/fi.json`
  Starlight translation file, not per-page hacks.
- **Blog posts** (`src/content/blog/*.md`) need frontmatter: `title`, `date` (YYYY-MM-DD),
  `image` (path under `/images/blog/...`, optional), `imageAlt`, `excerpt` (one sentence,
  shown on the listing page). Look at an existing post for the exact shape before adding one —
  the schema is enforced in `src/content.config.ts`.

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
- Before opening a PR: run `npm run build` locally and make sure it succeeds with no errors.
  This repo has no automated CI check that blocks merges yet, so a broken build only gets caught
  in review (or after it's live) unless you verify it yourself first.
