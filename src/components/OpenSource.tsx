import { OPEN_SOURCE } from "../site";
import SectionHead from "./SectionHead";
import { ArrowIcon, GitHubIcon } from "./Icons";

export default function OpenSource() {
  return (
    <section className="section" id="open-source">
      <div className="shell">
        <SectionHead title={OPEN_SOURCE.title} note={OPEN_SOURCE.note} />
        <ul className="cards cards-2">
          {OPEN_SOURCE.projects.map((p) => (
            <li key={p.name}>
              <a className="card card-link" href={p.href}>
                <span className="repo">
                  <GitHubIcon size={15} />
                  <code>visioncortex/{p.name}</code>
                </span>
                <span className="repo-role">{p.role}</span>
                <p>{p.body}</p>
                <span className="card-more">
                  View on GitHub <ArrowIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="also also-2">
          {OPEN_SOURCE.points.map((a) => (
            <li key={a.title}>
              <strong>{a.title}</strong> {a.body}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
