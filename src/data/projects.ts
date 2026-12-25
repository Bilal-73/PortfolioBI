import data from "@/content/projects.json";

export interface ProjectLink {
  label: string;
  url: string;
}

export type ProjectCategory = "RAG" | "Computer vision" | "NLP" | "Agents" | "Other";

export interface Project {
  id: string;
  title: string;
  area: string;
  /** Bucket used by the filter chips on the projects grid. */
  category: ProjectCategory;
  description: string;
  /** First link is the primary one the title points to. */
  links: ProjectLink[];
  technologies: string[];
  /** Compare + search: what goes into the system, in a few words. */
  input: string;
  /** Compare + search: what comes out. */
  output: string;
  /** Compare: the one idea that makes it work. */
  keyIdea: string;
  /** Compare: an award or evaluation, only if real. Leave empty otherwise. */
  proof?: string;
  featured?: boolean;
  /** Has a case-study page at /work/:id (content lives in caseStudies.ts). */
  caseStudy?: boolean;
  /** Optional screenshot in /public, shown on the large cards. */
  image?: string;
  /** Card visual: which line drawing to show (see ProjectArt.tsx). */
  viz: ProjectViz;
  /** Card gradient and icon colour (HSL hue, degrees). */
  hue: number;
  /** Caption under the visual; text in [brackets] is highlighted. */
  vizLabel: string;
  /** Short note in the card footer. */
  note: string;
  /** One-line summary on the back of the card; text in [brackets] is highlighted. */
  oneLiner: string;
}

export type ProjectViz = "graph" | "docs" | "page" | "face" | "mail" | "fields" | "flow" | "boxes" | "term" | "langs" | "chat" | "hub";

/** Edited in the admin (/admin) or in src/content/projects.json. */
export const projects = data.projects as Project[];
