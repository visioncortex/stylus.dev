import { useEffect, useRef, useState } from "react";
import { FILM } from "../site";
import { useInView, useReducedMotion } from "../useInView";
import Backdrop from "./Backdrop";
import { PauseIcon, PlayIcon } from "./Icons";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * The hero film, with its chapters beside it. A chapter jumps the film to
 * where it starts; the one playing fills as the film moves through it.
 *
 * Plays muted while on screen. Pausing is the reader's choice and holds
 * through scrolling away and back; choosing a chapter plays again. Readers
 * who ask for less motion get the poster and the play button.
 */
export default function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const inView = useInView(stage, 0.3);
  const reduced = useReducedMotion();
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  const { chapters } = FILM;
  // The opening seconds, before the first chapter, belong to it.
  const active = Math.max(0, chapters.findLastIndex((c) => c.at <= time));
  const start = active === 0 ? 0 : chapters[active].at;
  const end = chapters[active + 1]?.at ?? (duration || start + 10);
  const progress = Math.min(1, Math.max(0, (time - start) / (end - start)));

  // On screen, play; off screen, pause, unless the reader already did.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // React does not reliably reflect `muted`, and autoplay policy reads it.
    v.muted = true;
    if (inView && !held && !reduced) v.play().catch(() => {});
    else if (!inView && !v.paused) v.pause();
  }, [inView, held, reduced]);

  // Follow the playhead every frame while playing, so the fill is smooth.
  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = () => {
      if (video.current) setTime(video.current.currentTime);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  // On narrow screens the chapters are a strip; keep the playing one in it.
  useEffect(() => {
    const ol = list.current;
    const li = ol?.children[active] as HTMLElement | undefined;
    if (!ol || !li || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollTo({ left: li.offsetLeft - ol.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const seek = (i: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = chapters[i].at;
    setTime(chapters[i].at);
    setHeld(false);
    v.play().catch(() => {});
  };

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      setHeld(false);
      v.play().catch(() => {});
    } else {
      setHeld(true);
      v.pause();
    }
  };

  return (
    <div className="film">
      <ol className="chapters" ref={list} aria-label="Chapters">
        {chapters.map((c, i) => {
          const state = i === active ? "current" : i < active ? "past" : "next";
          return (
            <li key={c.at}>
              <button
                type="button"
                className={`chapter ${state}`}
                aria-current={i === active ? "step" : undefined}
                onClick={() => seek(i)}
              >
                <span className="chapter-time">{clock(c.at)}</span>
                <span className="chapter-title">{c.title}</span>
                <span className="chapter-bar" aria-hidden="true">
                  <span style={{ transform: `scaleX(${i === active ? progress : i < active ? 1 : 0})` }} />
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <Backdrop tone="lilac" className="film-stage">
        <div className="screen" ref={stage}>
          <video
            ref={video}
            src={FILM.src}
            poster={FILM.poster}
            width={FILM.width}
            height={FILM.height}
            aria-label={FILM.label}
            muted
            loop
            playsInline
            preload="metadata"
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onSeeked={(e) => setTime(e.currentTarget.currentTime)}
          />
          <button
            type="button"
            className={playing ? "screen-toggle" : "screen-toggle paused"}
            onClick={toggle}
            aria-label={playing ? "Pause the film" : "Play the film"}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
            <span>{clock(time)}</span>
          </button>
        </div>
      </Backdrop>
    </div>
  );
}
