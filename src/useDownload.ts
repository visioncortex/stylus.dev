import { DOWNLOADS } from "./site";
import { usePlatform } from "./useOS";

/**
 * The visitor's own installer, and what to call the button. Where the
 * platform is unknown (a phone, say, or Linux without a named distribution)
 * the button goes to the download section to pick one.
 */
export function useDownload(): { href: string; label: string; os: string | null } {
  const { os, pkg } = usePlatform();
  if (os === "macOS" || os === "Windows") return { href: DOWNLOADS[os], label: `Download for ${os}`, os };
  if (os === "Linux" && pkg) return { href: DOWNLOADS[pkg], label: `Download .${pkg} for Linux`, os };
  return { href: "#download", label: "Download Stylus", os };
}
