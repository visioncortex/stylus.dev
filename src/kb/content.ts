import { Marked, type Tokens } from "marked";
import { SECTIONS } from "./copy";
import media from "./media.json";
import { findProject } from "../projects";

/**
 * The knowledge base: one Markdown file per article, content/kb/<slug>.md,
 * turned into a static page at /kb/<slug> by scripts/prerender.mjs (and
 * served the same way by the dev server). Nothing here reaches the browser
 * bundle; the pages ship as finished HTML. The design is vtracer.app's.
 */

export const SITE = "https://stylus.dev";
export const KB_BASE = "/kb/";

export function articleUrl(slug: string) {
  return KB_BASE + slug;
}

/**
 * Names that cannot be articles: public/kb/ holds the articles' images and
 * clips, and kb/template.html is the build's page shell.
 */
const RESERVED = new Set(["index", "images", "clips", "template"]);

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** A section id from SECTIONS in copy.ts. */
  section: string;
  /** Position within its section; ties fall back to the title. */
  order: number;
  /** YYYY-MM-DD. */
  published: string;
  /** YYYY-MM-DD; the published date when not given. */
  updated: string;
  /** Social card, root-relative; the site's card when not given. */
  image?: string;
  /** Shown by the dev server, left out of the build. */
  draft: boolean;
  html: string;
};

export type Section = { id: string; name: string; articles: Article[] };

const FILES = import.meta.glob<string>("/content/kb/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const ALL: Article[] = Object.entries(FILES).map(([file, raw]) => parse(file.split("/").at(-1)!, raw));

checkLinks();

/** Published articles, plus drafts when asked (dev). */
export function articles(drafts: boolean): Article[] {
  return ALL.filter((a) => drafts || !a.draft);
}

/** Articles grouped into their sections, each in reading order. */
export function sections(list: Article[]): Section[] {
  return SECTIONS.map(({ id, name }) => ({
    id,
    name,
    articles: list
      .filter((a) => a.section === id)
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title)),
  })).filter((s) => s.articles.length > 0);
}

/**
 * A link to a missing article or heading fails the build. A published
 * article may not link to a draft either, since the draft has no page.
 */
function checkLinks() {
  for (const from of ALL) {
    for (const [, href] of from.html.matchAll(/<a [^>]*href="((?:\/kb\/(?!images\/|clips\/)|#)[^"]*)"/g)) {
      const [path, id] = href.split("#");
      const slug = path.slice(KB_BASE.length);
      if (path && !slug) continue;
      const to = path ? ALL.find((a) => a.slug === slug) : from;
      if (!to || (to.draft && !from.draft) || (id && !to.html.includes(`id="${id}"`))) {
        throw new Error(`content/kb/${from.slug}.md: broken link ${href}`);
      }
    }
  }
}

/* ------------------------------------------------------------- parsing */

/**
 * Front matter is a flat list of `key: value` lines between two `---` lines.
 * Quotes around a value are optional, and # starts a comment line. No
 * nesting, no lists: nothing here needs them, and a YAML parser would be a
 * dependency for nothing.
 */
function parse(name: string, raw: string): Article {
  const slug = name.replace(/\.md$/, "");
  const fail = (msg: string): never => {
    throw new Error(`content/kb/${name}: ${msg}`);
  };

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail("file names are the URL, so use lowercase English words joined by hyphens");
  }
  if (RESERVED.has(slug)) fail(`"${slug}" is reserved`);

  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) fail("missing front matter (a block between two --- lines)");
  const [, head, body] = match!;

  const meta: Record<string, string> = {};
  for (const line of head.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const kv = /^([A-Za-z]+):\s*(.*?)\s*$/.exec(line);
    if (!kv) fail(`cannot read front matter line: ${line}`);
    meta[kv![1]] = kv![2].replace(/^(["'])(.*)\1$/, "$2");
  }

  const required = (key: string) => meta[key] || fail(`front matter needs "${key}"`);
  const date = (key: string) => {
    const value = meta[key];
    if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail(`"${key}" must be YYYY-MM-DD`);
    return value;
  };

  const section = required("section");
  if (!SECTIONS.some((s) => s.id === section)) {
    fail(`unknown section "${section}"; use one of ${SECTIONS.map((s) => s.id).join(", ")}, or add it to SECTIONS in src/kb/copy.ts`);
  }

  const description = required("description");
  // Search results cut descriptions at around 155-160 characters.
  if (description.length > 160) fail(`description is ${description.length} characters; keep it under 160`);
  const published = date("published") || fail('front matter needs "published"');

  const draft = meta.draft === "true";

  return {
    slug,
    title: required("title"),
    description,
    section,
    order: Number(meta.order ?? 100),
    published,
    updated: date("updated") || published,
    image: meta.image,
    draft,
    html: render(body, draft, fail),
  };
}

/* ------------------------------------------------------------ markdown */

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/&[a-z0-9#]+;/g, "")
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/\s+/g, "-") || "section"
  );
}

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/**
 * An image on a line of its own becomes a figure, its title the caption:
 *
 *   ![Alt text](/kb/images/file.webp "Caption shown under the image")
 *
 * A placeholder is an image whose address is the word placeholder; the alt
 * text says what to capture or generate. The dev server shows it as a
 * dashed box, and the build refuses to publish an article that still has
 * one:
 *
 *   ![Screenshot: the export dialog, dark theme](placeholder "Caption")
 *
 * A project from src/projects.ts is embedded by its preview's address, with a
 * link under it to the full viewer:
 *
 *   ![What the project shows](/preview/?file=purrfect-cup "Caption")
 */
function figure({ href, title, text }: Tokens.Image, onPlaceholder: () => void, fail: (msg: string) => never) {
  const caption = title ? `<figcaption>${escapeAttr(title)}</figcaption>` : "";
  if (href === "placeholder") {
    onPlaceholder();
    return `<figure class="kb-figure kb-placeholder"><div class="kb-placeholder-box"><span class="kb-placeholder-tag">Placeholder</span><span>${escapeAttr(text)}</span></div>${caption}</figure>\n`;
  }
  const embed = /^\/preview\/\?file=([a-z0-9-]+)(?:#\d+)?$/.exec(href);
  if (embed) {
    const [, id] = embed;
    if (!findProject(id)) fail(`no project "${id}" in src/projects.ts`);
    const caption = title ? `${escapeAttr(title)} ` : "";
    return `<figure class="kb-figure kb-project"><iframe src="${escapeAttr(href)}" title="${escapeAttr(text)}" loading="lazy" allowfullscreen></iframe><figcaption>${caption}<a href="/viewer/?file=${id}" target="_blank" rel="noopener">Open in viewer <span aria-hidden="true">↗</span></a></figcaption></figure>\n`;
  }
  // Reserving the space keeps links to a section landing on it while the
  // figures above are still loading.
  const size = (media as Record<string, number[]>)[href];
  if (!size) fail(`no figure at ${href}; run scripts/kb-figures.py if it is new`);
  const box = `width="${size[0]}" height="${size[1]}"`;
  if (/\.(mp4|webm)$/.test(href)) {
    // A short clip loops like a GIF; its still, <name>-poster.jpg beside it,
    // stands in for readers who ask for less motion (see kb.css).
    const poster = escapeAttr(href.replace(/\.(mp4|webm)$/, "-poster.jpg"));
    return `<figure class="kb-figure kb-video"><video class="motion" src="${escapeAttr(href)}" poster="${poster}" ${box} aria-label="${escapeAttr(text)}" autoplay muted loop playsinline preload="metadata"></video><img class="still" src="${poster}" ${box} alt="${escapeAttr(text)}" loading="lazy" decoding="async" />${caption}</figure>\n`;
  }
  // Screenshots are shown at about half size, so each opens in full.
  return `<figure class="kb-figure"><a href="${escapeAttr(href)}"><img src="${escapeAttr(href)}" ${box} alt="${escapeAttr(text)}" loading="lazy" decoding="async" /></a>${caption}</figure>\n`;
}

function render(body: string, draft: boolean, fail: (msg: string) => never): string {
  const ids = new Set<string>();
  let placeholders = 0;
  const marked = new Marked({
    gfm: true,
    renderer: {
      paragraph({ tokens }: Tokens.Paragraph) {
        const content = tokens.filter((t) => !(t.type === "text" && !t.raw.trim()));
        if (content.length === 1 && content[0].type === "image") {
          return figure(content[0] as Tokens.Image, () => placeholders++, fail);
        }
        return false;
      },
      // The title is the page's one <h1>, so the body starts at ##. Every
      // ## and ### gets an id, so a section can be linked to directly.
      // A heading can name its id, `## Install the command {#install}`, so
      // that rewording it does not break links to it.
      heading({ tokens, depth }: Tokens.Heading) {
        if (depth === 1) fail('the title is the heading; start sections at "##"');
        let inner = this.parser.parseInline(tokens);
        const named = /\s*\{#([a-z0-9]+(?:-[a-z0-9]+)*)\}\s*$/.exec(inner);
        if (named) inner = inner.slice(0, named.index);
        if (depth > 3) return `<h${depth}>${inner}</h${depth}>\n`;
        let id = named ? named[1] : slugify(inner);
        if (named && ids.has(id)) fail(`two headings name the id "${id}"`);
        for (let n = 2; ids.has(id); n++) id = `${slugify(inner)}-${n}`;
        ids.add(id);
        return `<h${depth} id="${id}"><a class="kb-anchor" href="#${id}">${inner}</a></h${depth}>\n`;
      },
      image({ href, title, text }: Tokens.Image) {
        if (href === "placeholder") fail("put each placeholder on a line of its own");
        const t = title ? ` title="${escapeAttr(title)}"` : "";
        return `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}"${t} loading="lazy" decoding="async" />`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        const t = title ? ` title="${escapeAttr(title)}"` : "";
        // Off-site links open in place like any other; they just should not
        // pass the page's opener along.
        const rel = /^https?:\/\//.test(href) && !href.startsWith(SITE) ? ' rel="noopener"' : "";
        return `<a href="${escapeAttr(href)}"${t}${rel}>${inner}</a>`;
      },
    },
  });
  // <!-- comments --> are notes for writers, never published.
  const html = marked.parse(body.replace(/<!--[\s\S]*?-->/g, ""), { async: false });
  if (placeholders > 0 && !draft) {
    fail(`${placeholders} placeholder(s) left; replace them before publishing`);
  }
  return (
    html
      // Wide tables scroll on their own rather than widening the page.
      .replace(/<table>/g, '<div class="kb-table"><table>')
      .replace(/<\/table>/g, "</table></div>")
  );
}
