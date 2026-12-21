import { CHANGELOG, DOWNLOADS, PLATFORMS, LATEST_RELEASE, VERSION } from "../site";
import { usePlatform } from "../useOS";
import { DownloadIcon } from "./Icons";

export default function Download() {
  const { os, pkg } = usePlatform();

  return (
    <section className="section cta" id="download">
      <div className="shell">
        <h2 className="cta-title">Try Stylus now.</h2>
        <ul className="platforms">
          {PLATFORMS.map((p) => {
            const yours = p.os === os;
            return (
              <li key={p.os} className={yours ? "platform yours" : "platform"}>
                <span className="platform-os">{p.os}</span>
                <span className="platform-meta">{yours ? "Your platform" : p.meta}</span>
                {p.os === "Linux" ? (
                  <span className="platform-links">
                    {(["deb", "rpm"] as const).map((k) => (
                      <a
                        key={k}
                        className={k === pkg || (yours && !pkg && k === "deb") ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm"}
                        href={DOWNLOADS[k]}
                      >
                        .{k} <DownloadIcon size={14} />
                      </a>
                    ))}
                  </span>
                ) : (
                  <span className="platform-links">
                    <a className={yours ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm"} href={DOWNLOADS[p.os]}>
                      {p.os === "macOS" ? ".dmg" : ".exe"} <DownloadIcon size={14} />
                    </a>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <p className="cta-meta">
          Version {VERSION} · <a href={CHANGELOG}>Release notes</a> · <a href={LATEST_RELEASE}>Latest release</a>
        </p>
      </div>
    </section>
  );
}
