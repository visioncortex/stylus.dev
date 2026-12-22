// Bakes the landing page into the built index.html, so it is readable (and
// indexable) before any JavaScript runs, and writes the knowledge base's
// pages. Runs after `vite build`; main.tsx hydrates the landing page's markup
// instead of rendering from scratch.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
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

  // One page per published article in content/kb/, each the built
  // kb/template.html filled in. /kb/ is kb/index.html and /kb/<slug> is
  // kb/<slug>.html, which GitHub Pages serves slashless.
  const kb = await server.ssrLoadModule("/src/kb/render.tsx");
  const template = await readFile("dist/kb/template.html", "utf8");
  await rm("dist/kb/template.html");
  await mkdir("dist/kb", { recursive: true });
  for (const path of kb.kbPaths({ drafts: false })) {
    const file = path.endsWith("/") ? `dist${path}index.html` : `dist${path}.html`;
    await writeFile(file, kb.fillTemplate(template, kb.renderKbPage(path, { drafts: false })));
    console.log(`rendered ${file}`);
  }

  await writeFile(
    "dist/sitemap.xml",
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      `  <url><loc>${SITE}/</loc></url>`,
      ...kb
        .kbSitemap({ drafts: false })
        .map(({ loc, lastmod }) => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`),
      "</urlset>",
      "",
    ].join("\n"),
  );
  console.log("wrote dist/sitemap.xml");
} finally {
  await server.close();
}
