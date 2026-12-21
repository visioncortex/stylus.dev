# stylus.dev

The landing page for [Stylus](https://github.com/visioncortex/stylus), the
Cursor for graphic design.

Built with Vite + React + TypeScript, deployed to GitHub Pages on every push to
`main` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Same
shape as vtracer.app.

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
  toward it.
- Each feature area runs as a self-playing demo: every clip plays twice, then
  hands over to the next feature. Choosing a feature stops the tour and loops
  that clip. Clips load only once they first play, which happens only on
  screen.
- Light and dark follow the system unless the footer's switch picks one. The
  choice is kept in `localStorage` and applied by the script at the top of
  `index.html` before first paint, so there is no flash.
- The painted backdrops behind product shots are CSS gradients pushed through
  one SVG filter (`#paint` in [`src/components/Backdrop.tsx`](src/components/Backdrop.tsx)).
  Each area picks a palette (`tone`), defined in `index.css`.
- Display and body type is [Geist](https://fonts.google.com/specimen/Geist),
  with Geist Mono for timestamps; both load from Google Fonts.
- `scripts/prerender.mjs` runs after the build and bakes the page into
  `dist/index.html`, so it is readable before JavaScript runs; `main.tsx`
  hydrates it. It also writes `sitemap.xml`.
- `public/CNAME` pins the custom domain.

## Media

The videos and posters in `public/video/` and `public/demos/` are made by
[`scripts/encode-media.sh`](scripts/encode-media.sh) from the recordings in a
checkout of visioncortex/stylus (`../stylus-public` by default). The hero is
kept at the recording's size and 50 fps at CRF 20, about 12.5 MB for two
minutes. It needs ffmpeg.
