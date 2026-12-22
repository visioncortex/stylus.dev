import type { ReactNode } from "react";
import { KB_BASE, articleUrl, type Article, type Section } from "../kb/content";
import { KB, formatDate } from "../kb/copy";

/**
 * Sidebar plus content column. Below the tablet breakpoint the sidebar moves
 * under the article, so a phone opens on the article itself, with the
 * breadcrumb at the top for the way back.
 */
function KbLayout({ sections, current, children }: { sections: Section[]; current?: string; children: ReactNode }) {
  return (
    <main className="kb">
      <div className="shell kb-shell">
        <div className="kb-main">{children}</div>
        <nav className="kb-side" aria-label={KB.name}>
          <a className="kb-side-home" href={KB_BASE} aria-current={current ? undefined : "page"}>
            {KB.name}
          </a>
          {sections.map((s) => (
            <div className="kb-side-group" key={s.id}>
              <p className="kb-side-title">{s.name}</p>
              <ul>
                {s.articles.map((a) => (
                  <li key={a.slug}>
                    <a href={articleUrl(a.slug)} aria-current={a.slug === current ? "page" : undefined}>
                      {a.title}
                      {a.draft ? <span className="kb-draft">draft</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </main>
  );
}

export function KbIndex({ sections }: { sections: Section[] }) {
  return (
    <KbLayout sections={sections}>
      <header className="kb-head">
        <h1 className="kb-title">{KB.name}</h1>
        <p className="kb-lede">{KB.description}</p>
      </header>
      {sections.map((s) => (
        <section className="kb-index-section" key={s.id}>
          <h2>{s.name}</h2>
          <ul className="kb-cards">
            {s.articles.map((a) => (
              <li key={a.slug}>
                <a href={articleUrl(a.slug)}>
                  <span className="kb-card-title">{a.title}</span>
                  <span className="kb-card-desc">{a.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </KbLayout>
  );
}

export function KbArticle({ article, sections }: { article: Article; sections: Section[] }) {
  // Previous and next in sidebar order, across section boundaries.
  const flat = sections.flatMap((s) => s.articles);
  const i = flat.findIndex((a) => a.slug === article.slug);
  const prev = flat[i - 1];
  const next = flat[i + 1];

  return (
    <KbLayout sections={sections} current={article.slug}>
      <article>
        <header className="kb-head">
          <nav className="kb-crumbs" aria-label="Breadcrumb">
            <a href={KB_BASE}>{KB.name}</a>
            <span aria-hidden="true">/</span>
            <span>{sections.find((s) => s.id === article.section)!.name}</span>
          </nav>
          <h1 className="kb-title">{article.title}</h1>
          <p className="kb-updated">
            {article.updated === article.published ? "Published" : "Updated"}{" "}
            <time dateTime={article.updated}>{formatDate(article.updated)}</time>
          </p>
        </header>
        <div className="kb-prose" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>
      {prev || next ? (
        <nav className="kb-pager" aria-label="More articles">
          {prev ? (
            <a className="kb-pager-prev" href={articleUrl(prev.slug)}>
              <span className="kb-pager-label">Previous</span>
              {prev.title}
            </a>
          ) : null}
          {next ? (
            <a className="kb-pager-next" href={articleUrl(next.slug)}>
              <span className="kb-pager-label">Next</span>
              {next.title}
            </a>
          ) : null}
        </nav>
      ) : null}
    </KbLayout>
  );
}
