import { CHANGELOG, HERO, VERSION } from "../site";
import Film from "./Film";
import { DownloadIcon } from "./Icons";
import { useDownload } from "../useDownload";

export default function Hero() {
  const download = useDownload();

  return (
    <section className="hero">
      <div className="shell">
        <h1 className="hero-title">{HERO.title}</h1>
        <p className="hero-sub">{HERO.sub}</p>
        <div className="hero-cta">
          <a className="btn btn-primary" href={download.href}>
            {download.label}
            <DownloadIcon />
          </a>
          <a className="btn btn-ghost" href="#download">
            All platforms
          </a>
        </div>
        <p className="hero-meta">
          Version {VERSION} for macOS, Windows and Linux · <a href={CHANGELOG}>Release notes</a>
        </p>
      </div>
      <div className="shell shell-wide">
        <Film />
      </div>
    </section>
  );
}
