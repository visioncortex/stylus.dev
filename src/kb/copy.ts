/** The knowledge base's own words. The articles are Markdown in content/kb/. */

export const KB = {
  name: "Knowledge base",
  title: "Stylus Knowledge Base",
  description:
    "Guides to setting up and using Stylus: VTracer, local image models, working with Codex and Claude, and fixing common problems.",
};

/** The sidebar's sections, in order. An article names one by its id. */
export const SECTIONS = [
  { id: "start", name: "Start here" },
  { id: "setup", name: "Setup" },
  { id: "using", name: "Using Stylus" },
  { id: "tutorials", name: "Tutorials" },
  { id: "how-to", name: "How-to guides" },
  { id: "tools", name: "Tools" },
  { id: "panels", name: "Panels" },
  { id: "concepts", name: "Concepts" },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** 2026-12-21 → 21 December 2026. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
