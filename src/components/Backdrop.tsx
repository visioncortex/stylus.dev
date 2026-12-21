import type { ReactNode } from "react";
import type { Tone } from "../site";

/**
 * A painted panel behind a product shot: soft colour fields pushed around by
 * the #paint filter (declared once in App) so the edges read as brushwork.
 */
export default function Backdrop({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  return (
    <div className={className ? `backdrop ${className}` : "backdrop"} data-tone={tone}>
      <div className="backdrop-paint" aria-hidden="true" />
      {children}
    </div>
  );
}

/** The filter the backdrops paint through. Rendered once, at the page's root. */
export function PaintFilter() {
  return (
    <svg className="paint-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="paint" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.003 0.009" numOctaves="2" seed="11" result="flow" />
        <feDisplacementMap in="SourceGraphic" in2="flow" scale="160" xChannelSelector="R" yChannelSelector="G" result="swept" />
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="3" seed="4" result="bristle" />
        <feDisplacementMap in="swept" in2="bristle" scale="46" xChannelSelector="G" yChannelSelector="B" />
      </filter>
    </svg>
  );
}
