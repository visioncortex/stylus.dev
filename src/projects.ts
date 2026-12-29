/**
 * Stylus projects readers can explore: /preview/?file=<id> is the bare,
 * embeddable view and /viewer/?file=<id> the full one. Each is a file in
 * public/projects/<id>.xsvg. Only those listed here open. The renderer trusts a
 * document's author, so these pages must never load one from anywhere else.
 */
export type Project = {
  title: string;
  /** The article about it. */
  guide: string;
};

export const PROJECTS: Record<string, Project> = {
  "purrfect-cup": {
    title: "Purrfect Cup",
    guide: "/kb/chatgpt-logo-design",
  },
};

export function findProject(id: string | null): Project | undefined {
  return id && Object.hasOwn(PROJECTS, id) ? PROJECTS[id] : undefined;
}

export function projectFile(id: string) {
  return `/projects/${id}.xsvg`;
}
