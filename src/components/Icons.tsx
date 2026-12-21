/** Small line icons, drawn in currentColor at 16px unless sized. */
import type { ReactNode } from "react";
type P = { size?: number };

const svg = (size: number, children: ReactNode, fill = false) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill={fill ? "currentColor" : "none"}
    stroke={fill ? "none" : "currentColor"}
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const DownloadIcon = ({ size = 16 }: P) =>
  svg(size, <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" />);
export const ArrowIcon = ({ size = 14 }: P) => svg(size, <path d="M3 8h10M9 4l4 4-4 4" />);
export const PlayIcon = ({ size = 14 }: P) => svg(size, <path d="M4.5 2.8v10.4L13 8z" />, true);
export const PauseIcon = ({ size = 14 }: P) =>
  svg(size, <path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" />, true);
export const SunIcon = ({ size = 14 }: P) =>
  svg(
    size,
    <>
      <circle cx="8" cy="8" r="2.8" />
      <path d="M8 1.5v1.3M8 13.2v1.3M1.5 8h1.3M13.2 8h1.3M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
    </>,
  );
export const MoonIcon = ({ size = 14 }: P) => svg(size, <path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6z" />);
export const SystemIcon = ({ size = 14 }: P) =>
  svg(
    size,
    <>
      <rect x="1.8" y="2.5" width="12.4" height="8.6" rx="1.2" />
      <path d="M5.5 13.8h5M8 11.1v2.7" />
    </>,
  );
export const GitHubIcon = ({ size = 16 }: P) =>
  svg(
    size,
    <path d="M8 .3a7.7 7.7 0 0 0-2.4 15c.4 0 .5-.2.5-.4v-1.4c-2.1.5-2.6-1-2.6-1-.4-.9-.9-1.1-.9-1.1-.7-.5 0-.5 0-.5.8 0 1.2.8 1.2.8.7 1.2 1.8.9 2.3.7 0-.5.3-.9.5-1.1-1.7-.2-3.5-.9-3.5-3.8 0-.8.3-1.5.8-2-.1-.2-.4-1 0-2.1 0 0 .7-.2 2.1.8a7.3 7.3 0 0 1 3.9 0c1.5-1 2.1-.8 2.1-.8.4 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2 0 3-1.8 3.6-3.5 3.8.3.2.5.7.5 1.4v2.1c0 .2.1.5.6.4A7.7 7.7 0 0 0 8 .3z" />,
    true,
  );
