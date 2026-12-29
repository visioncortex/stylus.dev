import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      // The knowledge base has no HTML file per page: each is rendered from
      // content/kb/*.md into kb/template.html, at build time by
      // scripts/prerender.mjs and here on request. Drafts show in dev only.
      name: "knowledge-base",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const clean = req.url?.replace(/[?#].*$/, "") ?? "";
          if (!/^\/kb(?:\/|$)/.test(clean)) return next();
          try {
            const { renderKbPage, fillTemplate } = await server.ssrLoadModule("/src/kb/render.tsx");
            const page = renderKbPage(clean, { drafts: true });
            // Not a page: an image under public/kb/, or a 404.
            if (!page) return next();
            const template = await readFile(resolve(import.meta.dirname, "kb/template.html"), "utf8");
            const html = await server.transformIndexHtml(req.url!, fillTemplate(template, page));
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
          } catch (error) {
            server.ssrFixStacktrace(error as Error);
            next(error);
          }
        });
        // Nothing in the browser imports the Markdown, so HMR never sees it
        // change; reload the page instead.
        const content = resolve(import.meta.dirname, "content/kb");
        const reload = (file: string) => {
          if (file.startsWith(content)) server.ws.send({ type: "full-reload" });
        };
        server.watcher.on("change", reload);
        server.watcher.on("add", reload);
        server.watcher.on("unlink", reload);
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        // One project filling the window: embedded in articles, and in full.
        preview: resolve(import.meta.dirname, "preview/index.html"),
        viewer: resolve(import.meta.dirname, "viewer/index.html"),
        // The knowledge base's page shell, which prerender fills once per
        // article and then deletes.
        "kb/template": resolve(import.meta.dirname, "kb/template.html"),
      },
    },
  },
  server: {
    // Honour the port the launcher hands us, so a stray process on 5173
    // doesn't quietly steal the preview.
    port: Number(process.env.PORT) || 5173,
    strictPort: Boolean(process.env.PORT),
  },
});
