import type { ReactNode } from "react";

/** A section's title and its note, set as one two-tone statement. */
export default function SectionHead({ title, note, children }: { title: string; note: string; children?: ReactNode }) {
  return (
    <header className="section-head">
      <h2>
        <span className="section-title">{title}</span> <span className="section-note">{note}</span>
      </h2>
      {children}
    </header>
  );
}
