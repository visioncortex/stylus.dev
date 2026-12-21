import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Area } from "../site";
import { useInView, useReducedMotion } from "../useInView";
import Backdrop from "./Backdrop";
import { ArrowIcon } from "./Icons";
import SectionHead from "./SectionHead";

/** How many times a clip plays before the demo moves to the next feature. */
const PLAYS = 2;

/**
 * One area of the product as a self-running demo: the features listed on one
 * side, the clip of the current one on the other. Each clip plays twice and
 * hands over to the next, the bar under its title filling as it goes.
 * Choosing a feature stops the tour there and loops its clip.
 *
 * Every clip is in the page, stacked, so switching crossfades; none is
 * fetched until it first plays, which is only while the demo is on screen.
 */
export default function FeatureArea({ area, flip, children }: { area: Area; flip?: boolean; children?: ReactNode }) {
  const { features } = area;
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [progress, setProgress] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const clips = useRef<(HTMLVideoElement | null)[]>([]);
  const plays = useRef(0);
  const inView = useInView(stage, 0.35);
  const reduced = useReducedMotion();
  const running = inView && !reduced;

  // Play the current clip while on screen; hold every other one.
  useEffect(() => {
    clips.current.forEach((v, i) => {
      if (!v) return;
      v.muted = true;
      if (i === active && running) v.play().catch(() => {});
      else if (!v.paused) v.pause();
    });
  }, [active, running]);

  // The current feature's bar, every frame while the demo runs.
  useEffect(() => {
    if (!running) return;
    let id = 0;
    const tick = () => {
      const v = clips.current[active];
      if (v && v.duration) {
        const done = pinned ? 0 : plays.current;
        const total = pinned ? 1 : PLAYS;
        setProgress(Math.min(1, (done * v.duration + v.currentTime) / (total * v.duration)));
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, pinned, running]);

  const show = (i: number) => {
    plays.current = 0;
    const v = clips.current[i];
    if (v) v.currentTime = 0;
    setProgress(0);
    setActive(i);
  };

  const onEnded = (i: number) => {
    if (i !== active) return;
    plays.current += 1;
    if (pinned || features.length === 1 || plays.current < PLAYS) {
      if (pinned || features.length === 1) plays.current = 0;
      const v = clips.current[i];
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    } else {
      show((active + 1) % features.length);
    }
  };

  return (
    <section className="section" id={area.id}>
      <div className="shell">
        <SectionHead title={area.title} note={area.note} />

        <div className={flip ? "area flip" : "area"}>
          <div className="area-list">
            {features.map((f, i) => (
              <div
                key={f.id}
                className={i === active ? "feature current" : "feature"}
                onClick={(e) => {
                  // Credits and "more" are links; let them be.
                  if ((e.target as HTMLElement).closest("a")) return;
                  setPinned(true);
                  if (i !== active) show(i);
                }}
              >
                <h3 className="feature-title">
                  <button type="button" aria-expanded={i === active}>
                    {f.title}
                  </button>
                </h3>
                <div className="feature-body">
                  <div>
                    <p>{f.body}</p>
                    {f.more && (
                      <p>
                        <a className="feature-more" href={f.more.href}>
                          {f.more.label} <ArrowIcon size={12} />
                        </a>
                      </p>
                    )}
                    {f.credit && (
                      <p className="credit">
                        Photo by <a href={f.credit.href}>{f.credit.name}</a> on <a href={f.credit.photo}>Unsplash</a>
                      </p>
                    )}
                  </div>
                </div>
                <span className="feature-bar" aria-hidden="true">
                  <span style={{ transform: `scaleX(${i === active ? progress : 0})` }} />
                </span>
              </div>
            ))}
          </div>

          <Backdrop tone={area.tone} className="area-stage">
            <div className="screen" ref={stage}>
              {features.map((f, i) => (
                <video
                  key={f.id}
                  ref={(el) => {
                    clips.current[i] = el;
                  }}
                  className={i === active ? "current" : undefined}
                  src={`/demos/${f.clip}.mp4`}
                  poster={`/demos/${f.clip}-poster.jpg`}
                  width={1440}
                  height={860}
                  aria-label={f.alt}
                  aria-hidden={i !== active}
                  muted
                  playsInline
                  preload="none"
                  onEnded={() => onEnded(i)}
                />
              ))}
            </div>
          </Backdrop>
        </div>

        {area.also && (
          <ul className="also">
            {area.also.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong> {a.body}
              </li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </section>
  );
}
