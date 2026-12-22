import { CHANGELOG, GETTING_STARTED, REPO, VTRACER } from "../site";
import { OPEN_CONSENT } from "../consent";
import ConsentBanner from "./ConsentBanner";
import ThemeSwitch from "./ThemeSwitch";

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["Features", "/#agentic"],
      ["Download", "/#download"],
      ["Release notes", CHANGELOG],
    ],
  },
  {
    title: "Learn",
    links: [
      ["Getting started", GETTING_STARTED],
      ["Knowledge base", "/kb/"],
      ["Troubleshooting", "/kb/troubleshooting"],
    ],
  },
  {
    title: "Open source",
    links: [
      ["xsvg", "https://github.com/visioncortex/xsvg"],
      ["xsvg-kit", "https://github.com/visioncortex/xsvg-kit"],
      ["VTracer", "https://github.com/visioncortex/vtracer"],
    ],
  },
  {
    title: "Vision Cortex",
    links: [
      ["VTracer App", VTRACER],
      ["Stylus App", REPO],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <a className="brand" href="/">
            <img src="/icon.png" alt="" width={24} height={24} />
            <span>Stylus</span>
          </a>
          <div className="footer-cols">
            {COLUMNS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-legal">
            <span>© {new Date().getFullYear()} Vision Cortex</span>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT))}
            >
              Cookie settings
            </button>
          </span>
          <ThemeSwitch />
        </div>
      </div>
      <ConsentBanner />
    </footer>
  );
}
