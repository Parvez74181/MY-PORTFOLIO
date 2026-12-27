export type ProjectCategory = "Web App" | "E-commerce" | "Mobile" | "Website";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  /** Client / Company / Personal, plus duration when known. */
  meta: string;
  categories: ProjectCategory[];
  /** Omitted when no screenshot exists; the card falls back to a typographic cover. */
  thumbnail?: string;
  url?: string;
  summary: string;
  highlights: string[];
  challenges: string[];
  solutions: string[];
  /** The main technical choices, each with the reason it was picked. */
  decisions: { choice: string; why: string }[];
  stack: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  badge?: string;
  points?: string[];
}
