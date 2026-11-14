# seggo-site

The landing page and docs for [Seggo](PLAN.md#what-seggo-is). Built with
Astro and Starlight as a fully static site.

- Landing pages: `src/pages/` (`/`, `/privacy/`, `/download/`)
- Docs: `src/content/docs/docs/` (served under `/docs/`)
- Brand tokens: `src/styles/tokens.css`
- Plan and task list: [PLAN.md](PLAN.md). Instructions for AI tools:
  [AGENTS.md](AGENTS.md).

## Run it

Needs Node 22 or newer.

```sh
npm install        # once
npm run dev        # http://localhost:4321
npm run build      # writes the static site to dist/
npm run preview    # serves dist/
```

## Deploy

Static output in `dist/`. On Vercel, import the repo and keep the defaults
(`vercel.json` sets the Astro framework, `npm run build` and `dist`). The live
site is https://seggo.bozomalabs.com (set in `astro.config.mjs` as `site`).
`vercel.json` also sends visits to `seggo.vercel.app` to the same path on
that domain with a permanent (308) redirect.
