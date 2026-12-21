import { useEffect, useState } from "react";
import type { LinuxPackage, OS } from "./site";

function detect(): OS | null {
  const ua = navigator.userAgent || "";
  const uaData = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData;
  const haystack = `${uaData?.platform ?? navigator.platform ?? ""} ${ua}`;

  if (/Windows/i.test(haystack)) return "Windows";
  // Both of the remaining checks have a mobile cousin that has to be ruled out:
  // iPadOS reports as Mac, and Android reports as Linux.
  if (/Mac|Darwin/i.test(haystack) && !/iPhone|iPad|iPod/i.test(ua)) return "macOS";
  if (/Linux|X11/i.test(haystack) && !/Android/i.test(ua)) return "Linux";
  return null;
}

/**
 * Which package a Linux visitor's distribution installs, where the browser
 * says. Usually it does not: only Firefox as Ubuntu and Fedora build it
 * writes the distribution into its user agent. Null means unknown.
 */
function detectLinuxPackage(): LinuxPackage | null {
  const ua = navigator.userAgent || "";
  if (/Ubuntu|Debian|Mint|Pop!?_OS|elementary|Zorin|Kali/i.test(ua)) return "deb";
  if (/Fedora|Red ?Hat|RHEL|CentOS|Rocky|Alma|SUSE/i.test(ua)) return "rpm";
  return null;
}

export type Platform = { os: OS | null; pkg: LinuxPackage | null };

/**
 * Best guess at the visitor's desktop platform, so the download buttons can
 * name it. Null on the first render, which is also the prerendered one, so
 * hydration matches; the guess lands right after.
 */
export function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>({ os: null, pkg: null });
  useEffect(() => {
    const os = detect();
    setPlatform({ os, pkg: os === "Linux" ? detectLinuxPackage() : null });
  }, []);
  return platform;
}
