# stylus.dev

The landing page and knowledge base for [Stylus](https://github.com/visioncortex/stylus), the
agentic vector graphic designer.

Built with Vite + React + TypeScript and deployed to GitHub Pages on every push
to `main` by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
the same setup as vtracer.app.

## Develop

```sh
nvm use          # Node 22, per .nvmrc
npm install
npm run dev
```

## Build

```sh
npm run build    # emits ./dist
npm run preview
```

`bash build.sh` is what CI runs: a clean install plus a production build.

## Notes

- Page copy lives in [`src/site.ts`](src/site.ts) and follows the Stylus
  README, so the two read alike. Download links point at the `VERSION`
  release there; bump it with each release.
- The hero film's chapters are `FILM.chapters` in `src/site.ts`: a start time
  in seconds and a title each. Clicking one seeks the film; the one playing
  fills as the film moves through it. Time before the first chapter counts
  toward it. On narrow screens the chapters become a scrolling strip under
  the film.
- Each feature area runs as a self-playing demo: every clip plays twice, then
  hands over to the next feature. Choosing a feature stops the tour and loops
  that clip. A clip is fetched only when it first plays, which happens only
  while its area is on screen.
- Light and dark follow the system unless the footer's switch picks one. The
  choice is kept in `localStorage` and applied by the script at the top of
  `index.html` before first paint, so there is no flash.
- The painted backdrops behind product shots are CSS gradients pushed through
  one SVG filter (`#paint` in [`src/components/Backdrop.tsx`](src/components/Backdrop.tsx)).
  Each area picks a palette (`tone`), defined in `index.css`.
- Type is [Geist](https://fonts.google.com/specimen/Geist), with Geist Mono
  for timestamps; both load from Google Fonts.
- `scripts/prerender.mjs` runs after the build and bakes the page into
  `dist/index.html`, so it is readable before JavaScript runs; `main.tsx`
  hydrates it. It also writes the knowledge base's pages and `sitemap.xml`.
- The page title and link-preview tags are in `index.html`. The preview image,
  `public/og-card.jpg` (1200 × 630), is the Stylus repo's
  `assets/purrfect-cup-brand-exploration.png` set on the hero's lilac
  backdrop; it is made by hand, not by the media script.

## Knowledge base

One Markdown file per article in [`content/kb/`](content/kb): `<slug>.md`
becomes `/kb/<slug>`, listed at `/kb/`. The design is vtracer.app's.

- Front matter is `key: value` lines: `title`, `description` (160 characters
  at most), `section` (an id from `SECTIONS` in
  [`src/kb/copy.ts`](src/kb/copy.ts)), `order`, `published`, and optionally
  `updated`, `image` (the social card) and `draft: true` (dev server only).
- Start sections at `##`. `## Install it {#install}` fixes a heading's id, so
  rewording it doesn't break links.
- `![Alt text](/preview/?file=<id> "Caption")` alone on a line embeds a Stylus
  project, with a link to it in the full viewer, `/viewer/?file=<id>`. Projects
  are `public/projects/<id>.xsvg`, listed in [`src/projects.ts`](src/projects.ts).
- An image alone on a line becomes a figure, its title the caption. An `.mp4`
  becomes a silent loop, with `<name>-poster.jpg` for reduced motion.
- `![What to capture](placeholder "Caption")` holds a place for a missing
  screenshot. The build fails while one is left in a published article, and
  on links to missing articles, headings or figures.

Screenshots go in `assets/screenshots/` and recordings in
`assets/recordings/` (`.mov` files stay out of git).
[`scripts/kb-figures.py`](scripts/kb-figures.py) crops and numbers the
screenshots and encodes the recordings into `public/kb/`. Marker positions are
in its `FIGURES` list. It needs Pillow and ffmpeg.

A long recording can be cut into several clips: list them in `PARTS`.
To keep only part of the window, add a crop to `CROPS`.

Typesetting examples are `.xsvg` files in `assets/examples/`, drawn by the same
script. That part needs macOS, `resvg` and the `xsvg` command.

Articles describe what the app does, so check them against each release.

## Analytics and cookies

Google Tag Manager (`GTM-57L7WZFM`) loads only after the visitor chooses
Accept in the cookie banner, as on vtracer.app; until then nothing is fetched
from Google. The container's own tag reports to the GA4 stream "Stylus Web"
(`G-KE3S2S26MC`), so GA is not loaded separately. Ad signals stay off.

The choice is kept in `localStorage`, and Cookie settings in the footer brings
the banner back. Declining turns GA off and deletes its `_ga` cookies. All of
it is in [`src/consent.ts`](src/consent.ts) and
[`src/components/ConsentBanner.tsx`](src/components/ConsentBanner.tsx).

## Domain

The custom domain is set in the repo's Settings → Pages. GitHub ignores
`public/CNAME` for Actions deployments, so that file only records the domain.

stylus.dev's DNS is on Cloudflare, with records set to DNS only (grey cloud)
so GitHub can issue the certificate:

| Type | Name | Content |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `visioncortex.github.io` |

## Media

The videos and posters in `public/video/` and `public/demos/`, and
`public/icon.png`, are made by
[`scripts/encode-media.sh`](scripts/encode-media.sh) from a checkout of
visioncortex/stylus (`../stylus-public` by default). It needs ffmpeg.

- The hero film is `assets/brand design.mp4`, kept at the recording's size
  and 50 fps at CRF 20: about 12.5 MB for two minutes.
- Most feature clips are the five-second MP4s cut for the Stylus README in
  `assets/demos/`. That repo ignores `*.mp4`, so they have to exist in your
  checkout.
- Six clips are cut from their recordings instead: sketch to vector and
  generative fill (sped up 2.5×), plus linked graphic and live effect,
  extract subject, redraw with agent and vectorize with VTracer, whose ranges
  follow `assets/demos.txt` (`2-30`, `1-8 62-64`, `2-12 60-75` and
  `1-4 60-64`, in seconds), joined and squeezed into five seconds.
