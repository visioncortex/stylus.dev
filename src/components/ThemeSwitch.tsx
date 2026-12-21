import { useEffect, useState, type ReactNode } from "react";
import { MoonIcon, SunIcon, SystemIcon } from "./Icons";

type Pref = "system" | "light" | "dark";

const read = (): Pref => {
  try {
    const v = localStorage.getItem("theme");
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
};

/**
 * System, light or dark. The choice is kept in localStorage, which the
 * script in index.html reads before the first paint.
 */
export default function ThemeSwitch() {
  // "system" on the first render, which the prerendered markup shares.
  const [pref, setPref] = useState<Pref>("system");
  useEffect(() => setPref(read()), []);

  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = pref === "dark" || (pref === "system" && query.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [pref]);

  const choose = (p: Pref) => {
    setPref(p);
    try {
      if (p === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", p);
    } catch {
      // Private mode: the choice lasts the visit.
    }
  };

  const options: [Pref, string, ReactNode][] = [
    ["system", "System theme", <SystemIcon key="s" />],
    ["light", "Light theme", <SunIcon key="l" />],
    ["dark", "Dark theme", <MoonIcon key="d" />],
  ];

  return (
    <div className="theme-switch" role="radiogroup" aria-label="Theme">
      {options.map(([p, label, icon]) => (
        <button
          key={p}
          type="button"
          role="radio"
          aria-checked={pref === p}
          aria-label={label}
          title={label}
          onClick={() => choose(p)}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}
