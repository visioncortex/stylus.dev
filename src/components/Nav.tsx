import { useEffect, useState } from "react";
import { REPO } from "../site";
import { GitHubIcon } from "./Icons";
import { useDownload } from "../useDownload";

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  const download = useDownload();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={stuck ? "nav stuck" : "nav"}>
      <div className="shell nav-inner">
        <a className="brand" href="/">
          <img src="/icon.png" alt="" width={24} height={24} />
          <span>Stylus</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#agentic">Features</a>
          <a href="#open-source">Open source</a>
          <a href="#get-started">Get started</a>
          <a href="#download">Download</a>
        </nav>
        <div className="nav-actions">
          <a className="btn btn-ghost btn-sm nav-github" href={REPO} aria-label="Stylus on GitHub">
            <GitHubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a className="btn btn-primary btn-sm" href={download.href}>
            Download
          </a>
        </div>
      </div>
    </header>
  );
}
