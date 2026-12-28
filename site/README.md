# Corruption Accountability — dashboard

The browsable companion to the research pack in this repo. Same findings as the
notebook, arranged as six sections you can link to, published at
**https://research.jawafdehi.org**

It holds **no figures of its own**. Every number is derived from `../dataset/` by
`../gen_site_data.py` and written to `src/data/report.generated.json` at build time,
so the page and the dataset cannot disagree — regenerate rather than edit.

```
dataset/*.csv  ──▶  corpus_data.build_frames()  ──▶  report.generated.json  ──▶  the dashboard
```

## Run it locally

```bash
npm install
npm run data     # derive report.generated.json from ../dataset (needs ../.venv-notebook or pandas)
npm run dev      # http://localhost:5173
```

`npm run data` is only needed after the dataset changes — the generated file is
committed, so a fresh clone runs with `npm install && npm run dev` alone.

### Share a local preview over Cloudflare

```bash
npm run dev          # leave running
npm run tunnel       # in a second shell
```

`cloudflared` prints a `https://<random>.trycloudflare.com` URL that proxies to the
dev server, with hot reload intact. It is a **quick tunnel**: no Cloudflare account,
no API token, no DNS record, and nothing to clean up afterwards — close the process
and the URL dies. The URL is different every run, which is the point; it is for
showing work in progress, not for hosting.

Vite rejects unknown `Host` headers, so `server.allowedHosts` carries
`.trycloudflare.com`. That applies to the dev server only.

> The tunnel makes whatever is on port 5173 reachable by anyone holding the link.
> Treat it as public while it is running.

## Build

```bash
npm run build     # type-check, then build to dist/
npm run preview
```

The site is served at the root of its own domain, so the default base of `/` is
correct everywhere and `BASE_PATH` is not set. It stays as an override only for the
case of hosting under a sub-path again.

## The home page ("/")

`/` is the launch home page, "Where accountability leaks": the vanilla HTML/CSS/JS
page from the design work (`options/7-final` in the design workspace), not a React
page. `src/main.tsx` boots it on a full page load of `/` via `src/home/mount.ts`,
which inserts the page's markup and loads `public/home/*` as plain scripts. It loads
neither React nor Tailwind. Every other path is the React report, as before; the old
landing section is gone, and `/highlights` redirects to `/`. In-app navigation to `/` reloads into the home
page (`src/home/HomeReload.tsx`). `src/home/report-links.ts` adds the "Read the full
report" links above the home page's footer.

Edit the home page here: `public/home/*`, `src/home/markup.generated.ts` and
`scripts/home_build_data.py` are the source. The design workspace is older than this page,
so never copy from it. Two things to keep in step:

- `public/home/header.{js,css}` and `src/home/site-header.{js,css}` are the same header
  for the home page and the report pages. Change both.
- `public/home/findings.js` and `src/home/version.generated.ts` are generated. `npm run build`
  rewrites them.
- Recommendations are written once, in `src/data/recommendations.json`. `/recommendations` shows
  all of them, and the home page shows the ones marked `home`.
- The `<noscript>` block in `index.html` is the page without JavaScript. Update it by hand
  when a headline or evidence sentence changes; the build fails if one is missing.

`public/home/findings.js` holds every figure on the home page. `scripts/home_build_data.py`
builds it from this checkout's `src/data/headline-findings.json` and
`report.generated.json`, and asserts that the chart counts match those figures, so
`npm run build` fails if the two drift apart.

### Share cards and icons

`public/og/*.png` are the link-preview cards (1200 × 630): one for the home page, a
Nepali home card (`home-ne.png`, for posts in Nepali) and one per report page. Each
is a page written by `og/cards.mjs` from the home page's data and copy layers, then
rendered in BrowserOS neo by `og/render_neo.py`, which checks that the fonts loaded,
that no text is under 24 px or overflows, and that each PNG is under 300 KB. Run
`npm run og:render` after any change to the figures (it needs neo). The build runs
`og/heads.mjs`, which writes each route's share tags into its own static HTML
(`dist/appeals.html`, …) so crawlers that don't run JavaScript see them; it stops if
a card PNG is older than its page. `og/icons.py` makes the favicon set from the
official mark.

## Hosting

A **static-asset Worker** on Cloudflare (`wrangler.toml`, project
`corruption-research`), the same deploy model as the main jawafdehi.org frontend.
There is no worker script — Cloudflare serves `dist/` from its edge directly.

```bash
npm run deploy    # wrangler deploy, from a built dist/
```

**`not_found_handling = "single-page-application"` is the point of this setup.** A
single-page app owns its own routes, so `/appeals` is a real page with no file behind
it. Static hosts answer that with a 404.

This ran on GitHub Pages first, and Pages cannot do it honestly: its only SPA
workaround is to serve the app out of `404.html`, which returns the correct page with
an **HTTP 404 status** — bad for search engines and for anything that checks status
codes. The Worker returns a genuine 200. If you ever see deep links 404 again, this
setting is the first thing to check.

## The custom domain

`research.jawafdehi.org` is a **Workers Custom Domain** bound to the
`corruption-research` Worker, with a proxied `AAAA 100::` dummy record so the name
resolves to the Cloudflare edge — the same shape as `give.` and `org-admin-panel.`.
The record is declared in the infra repo at `terraform/cloudflare/dns.tf`
(`aaaa_research`).

⚠️ **That record is read-only.** Cloudflare locks any record owned by a Workers
Custom Domain, so a Terraform apply that tries to change it — even just adding a
comment — fails with `configured as read only` (code 1043). The Terraform block is
kept byte-identical to what Cloudflare holds so the record stays tracked but is never
written to.

## Publishing

`.github/workflows/deploy.yml` runs on a push to `main` that touches the dataset, the
derivation code or this directory. It **regenerates the data file from `dataset/`**
rather than trusting the committed copy, then type-checks, builds and deploys. So
what is published is always derived from the dataset at that commit.

It authenticates with a Cloudflare token scoped to **Workers Scripts: Edit on this
account and nothing else** — it cannot touch DNS and cannot mint further tokens. It
lives in the repo secrets as `CLOUDFLARE_API_TOKEN`, alongside
`CLOUDFLARE_ACCOUNT_ID`. This repo is public, so never put a broader token here.

## Moving these pages into the jawafdehi.org SPA

This is built to be lifted, not rewritten. It deliberately mirrors the main SPA:
React 18, Vite, TypeScript, Tailwind 3, recharts, the `@/` alias, and the same design
tokens in `src/index.css`.

- `src/components/research/*` and `src/components/data-quality/*` are **byte-identical
  copies** of the SPA's components. Nothing to port.
- `src/pages/*` call the real `react-i18next` API — `t("key", "English default")` —
  even though this site is English-only. `vite.config.ts` aliases `react-i18next` to
  a small shim in `src/lib/i18n-shim.ts`. **Drop the alias** (in `vite.config.ts` and
  `tsconfig.json`) and the imports resolve to the real library; the keys are already
  in place and the English defaults become the fallbacks they already are.
- `src/data/research-corruption.ts` exports the same names and types as the SPA's
  module of that name. Only its first lines differ: here `REPORT` is generated, there
  it is a baked literal.

So the move is: copy `src/pages/*`, keep the data module that suits the destination,
and delete the alias.

## Sections

| Route | What it covers |
|---|---|
| `/` | The funnel from complaint to conviction, and who owns each stage where it leaks |
| `/outcomes` | How decided cases end, and why the charge brought predicts the outcome |
| `/over-time` | Charge mix, outcome trend, filing pace and seasonality |
| `/benches` | Conviction rate by justice (bench-grain) and time-to-verdict by cohort |
| `/appeals` | What survives the Supreme Court, and how far it moves the rate |
| `/method` | Corpus definition, the cross-check against the Commission's reports, limits, provenance |

## Rules the copy has to keep

- **Every figure counts cases, not people.** The court records one verdict per case
  and publishes no per-accused outcome, so a per-person conviction rate does not
  exist in this data and must never be implied.
- **Say which conviction definition you are using** — full only, or full plus
  partial. The two answer different questions and the record cannot choose between
  them.
- **The per-justice chart is bench-grain.** Every panel member is credited with the
  panel's outcome. It describes the benches a justice sat on, never that justice's
  own record.
- **Cite in-platform materials**, never external news.
- **Never name internal systems in public copy.** It is "court records from Nepal's
  judiciary", not the pipeline's internal name.
