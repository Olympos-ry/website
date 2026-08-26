# Olympos ry — Internal Docs

Technical documentation for the observatory: hardware manuals, imaging trains, software setup,
and service history. Built with [Astro Starlight](https://starlight.astro.build/).

This site is **private**. It's deployed behind HTTP basic auth (see `deploy/nginx-example.conf`)
and should never be linked from public pages. It does not contain real secrets — those belong in
a password manager, and raw config file exports belong in the separate, encrypted
`olympos-config-backups` repo (see [Backups](/general/backups/) on the site itself).

## Requirements

Node.js 24 (LTS) — see `.nvmrc`. With `nvm`: `nvm use` (or `nvm install` first time).

## Local development

```sh
npm install
npm run dev
```

Then open the printed `localhost` URL.

## Adding a page

1. Add a `.md` or `.mdx` file under `src/content/docs/`.
2. Add it to the `sidebar` array in `astro.config.mjs`.
3. If you touched a piece of hardware, add an entry to that instrument's `service-log.md`
   (newest entry on top — see the template comment in any existing service log).

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and rsyncs
`dist/` to the server over SSH. Configure these repo secrets:

| Secret | Meaning |
|---|---|
| `DEPLOY_HOST` | Server hostname/IP |
| `DEPLOY_USER` | SSH user |
| `DEPLOY_SSH_KEY` | Private key for a deploy-only SSH key (add the matching public key to the server's `authorized_keys`, restricted to that user) |
| `DEPLOY_PATH` | Absolute path on the server to sync into (e.g. `/var/www/olympos-docs`) |

Server side, put an nginx (or similar) vhost in front of that path with HTTP basic auth — see
`deploy/nginx-example.conf` for a starting point.

## Structure

```
src/content/docs/
  index.mdx              # home page
  hardware.md            # hardware section landing page
  hardware/
    c11/                 # one folder per instrument
      index.md
      imaging-train.md
      software.md
      operations.md
      service-log.md
    azt8/
      index.md
      service-log.md
  general/
    network.md
    access.md
    backups.md
```

To document a new instrument, copy the `c11/` folder, fill it in, and add the new pages to the
sidebar in `astro.config.mjs`.
