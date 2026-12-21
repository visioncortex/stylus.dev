// Bakes the landing page into the built index.html, so it is readable (and
// indexable) before any JavaScript runs. Runs after `vite build`; main.tsx
// hydrates the markup instead of rendering from scratch.
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const SITE = "https://stylus.dev";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { render } = await server.ssrLoadModule("/src/prerender.tsx");
  const file = "dist/index.html";
  const html = await readFile(file, "utf8");
  const mount = '<div id="root"></div>';
  if (!html.includes(mount)) throw new Error(`no mount point in ${file}`);
  await writeFile(file, html.replace(mount, `<div id="root">${render()}</div>`));
  console.log(`prerendered ${file}`);

  await writeFile(
    "dist/sitemap.xml",
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      `  <url><loc>${SITE}/</loc></url>`,
      "</urlset>",
      "",
    ].join("\n"),
  );
  console.log("wrote dist/sitemap.xml");
} finally {
  await server.close();
}
