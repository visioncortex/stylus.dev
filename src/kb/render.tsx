import { renderToStaticMarkup, renderToString } from "react-dom/server";
import Footer from "../components/Footer";
import { KbArticle, KbIndex } from "../components/Kb";
import Nav from "../components/Nav";
import { KB_BASE, SITE, articleUrl, articles, sections, type Article } from "./content";
import { KB } from "./copy";

/**
 * Server side of the knowledge base, shared by the dev server (vite.config.ts)
 * and the build (scripts/prerender.mjs). Both fill kb/template.html with what
 * renderKbPage returns; the template carries the client entry, which brings
 * the nav and footer to life.
 */

type Options = { drafts: boolean };
export type KbPage = { head: string; body: string };

/** Every page's path. */
export function kbPaths({ drafts }: Options): string[] {
  return [KB_BASE, ...articles(drafts).map((a) => articleUrl(a.slug))];
}

/** For sitemap.xml: each page with the date it last changed. */
export function kbSitemap({ drafts }: Options): { loc: string; lastmod: string }[] {
  const list = articles(drafts);
  const newest = list.map((a) => a.updated).sort().at(-1)!;
  return [
    { loc: SITE + KB_BASE, lastmod: newest },
    ...list.map((a) => ({ loc: SITE + articleUrl(a.slug), lastmod: a.updated })),
  ];
}

/** The page at a URL path, or null if there is none. */
export function renderKbPage(path: string, { drafts }: Options): KbPage | null {
  const match = /^\/kb(?:\/([^/]*))?$/.exec(path.replace(/(\/index)?\.html$/, "").replace(/\/$/, ""));
  if (!match) return null;
  const list = articles(drafts);
  const grouped = sections(list);

  if (!match[1]) {
    return {
      head: head({
        title: KB.title,
        description: KB.description,
        url: SITE + KB_BASE,
        type: "website",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: KB.title,
          description: KB.description,
          url: SITE + KB_BASE,
        },
      }),
      body: shell(renderToStaticMarkup(<KbIndex sections={grouped} />)),
    };
  }

  const article = list.find((a) => a.slug === match[1]);
  if (!article) return null;
  return {
    head: head({
      title: `${article.title} · Stylus`,
      description: article.description,
      url: SITE + articleUrl(article.slug),
      type: "article",
      image: article.image,
      extra: [
        article.draft ? `<meta name="robots" content="noindex" />` : "",
        `<meta property="article:published_time" content="${article.published}" />`,
        `<meta property="article:modified_time" content="${article.updated}" />`,
      ],
      jsonLd: articleJsonLd(article),
    }),
    body: shell(renderToStaticMarkup(<KbArticle article={article} sections={grouped} />)),
  };
}

/** Puts a page into kb/template.html (raw in dev, built in production). */
export function fillTemplate(template: string, page: KbPage): string {
  for (const marker of ["<!--kb:head-->", "<!--kb:body-->"]) {
    if (!template.includes(marker)) throw new Error(`kb/template.html has lost ${marker}`);
  }
  // Functions, so a "$" in the page is not read as a replacement pattern.
  return template.replace("<!--kb:head-->", () => page.head).replace("<!--kb:body-->", () => page.body);
}

/* ------------------------------------------------------------------ */

/**
 * The nav and footer are mounted by src/kb.tsx, since they react to the
 * visitor's platform and consent. Their markup is rendered here too, so the
 * page reads complete before any script runs. The article in between is
 * plain HTML and never touched by React in the browser.
 */
function shell(main: string) {
  return [
    `<div id="kb-nav">${renderToString(<Nav />)}</div>`,
    main,
    `<div id="kb-footer">${renderToString(<Footer />)}</div>`,
  ].join("\n");
}

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function head(page: {
  title: string;
  description: string;
  url: string;
  type: "website" | "article";
  image?: string;
  extra?: string[];
  jsonLd: object;
}) {
  const card = SITE + (page.image ?? "/og-card.jpg");
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${esc(page.url)}" />`,
    `<meta property="og:type" content="${page.type}" />`,
    `<meta property="og:site_name" content="Stylus" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${esc(page.url)}" />`,
    `<meta property="og:image" content="${esc(card)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(page.extra ?? []),
    // JSON in a script element ends at the first "</", so escape every "<".
    `<script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

function articleJsonLd(a: Article) {
  const url = SITE + articleUrl(a.slug);
  const org = { "@type": "Organization", name: "Vision Cortex", url: "https://www.visioncortex.org" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: a.title,
        description: a.description,
        url,
        mainEntityOfPage: url,
        datePublished: a.published,
        dateModified: a.updated,
        image: SITE + (a.image ?? "/og-card.jpg"),
        inLanguage: "en",
        author: org,
        publisher: org,
        about: { "@type": "SoftwareApplication", name: "Stylus", url: `${SITE}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Stylus", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: KB.name, item: SITE + KB_BASE },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
    ],
  };
}
