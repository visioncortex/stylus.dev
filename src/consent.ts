/**
 * Google Tag Manager, loaded only with consent, as on vtracer.app. Nothing is
 * fetched from Google and no cookie is set until the visitor chooses Accept.
 * The choice lives in localStorage on this origin; withdrawing it tells the
 * container's tags to stop storing and deletes the cookies GA left behind.
 */
export const GTM_ID = "GTM-57L7WZFM";

/**
 * The GA4 stream the container reports to ("Stylus Web"). Not loaded here:
 * the container's own Google tag sends to it, and tagging it twice would
 * count every visit twice. Named for GA's off switch below.
 */
export const GA_ID = "G-KE3S2S26MC";

/** Dispatched on window to bring the banner back, from Cookie settings. */
export const OPEN_CONSENT = "stylus:open-consent";

export type Consent = "granted" | "denied";

const KEY = "stylus-analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    // Storage can be blocked outright; treat that as no choice made yet.
    return null;
  }
}

let started = false;

/** The pasted Google tag snippet, run on demand rather than from <head>. */
export function startAnalytics() {
  setDisabled(false);
  if (started) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  started = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // The tag reads Arguments objects off the data layer, not arrays, so
    // this has to push `arguments` itself rather than a rest parameter.
    // oxlint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };

  // Consent mode, ahead of the container: there is no advertising on this
  // site, so the ad signals stay off even for someone who allows analytics.
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}

function stopAnalytics() {
  setDisabled(true);
  // Tags that honour consent mode, as Google's own do, stop storing on this.
  window.gtag?.("consent", "update", { analytics_storage: "denied" });

  // GA sets its cookies on the widest domain it can, such as .stylus.dev, so
  // clear them there as well as on this host.
  const parts = location.hostname.split(".");
  const domains = parts.map((_, i) => parts.slice(i).join(".")).filter((d) => d.includes("."));
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
    }
  }
}

/** GA's documented off switch, which stops hits from a tag already loaded. */
function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = disabled;
}

export function setConsent(consent: Consent) {
  try {
    localStorage.setItem(KEY, consent);
  } catch {
    // Unstorable: the choice still holds for this page view.
  }
  if (consent === "granted") startAnalytics();
  else stopAnalytics();
}
