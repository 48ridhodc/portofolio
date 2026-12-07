export type Locale = "en" | "id";
export type L<T = string> = Record<Locale, T>;
export type Tone = { bg: string; fg: string };

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  role: string;
  technologies: string[];
  /** Folder name inside /public/images/projects */
  assetDir: string;
  tone: Tone;
  features?: string[];
  userRoles?: string[];
  /** Analysis & design artefacts produced for the project (PRD, UML, ERD …) */
  deliverables?: string[];
  /** Public Google Drive folder with the design diagrams (UML, ERD, LRS) */
  diagramsUrl?: string;
  overview?: string;
  process?: string[];
  problem?: string;
  solution?: string;
  results?: string[];
  liveUrl?: string;
  githubUrl?: string;
}

/** Editable source shape: text fields are provided in both languages. */
export type ProjectData = Omit<Project, "category" | "description" | "role" | "features" | "userRoles" | "overview" | "process" | "problem" | "solution" | "results"> & {
  category: L; description: L; role: L; features?: L<string[]>; userRoles?: L<string[]>;
  overview?: L; process?: L<string[]>; problem?: L; solution?: L; results?: L<string[]>;
};

export interface DiagramShot { src: string; key: string; suffix?: string }
export interface ImgSize { w: number; h: number }
export interface MobileShot { src: string; /** "" for mobile.webp, otherwise the suffix of mobile-<key>.webp */ key: string }
export interface ProjectAssets {
  cover: string | null; desktop: string | null; tablet: string | null; mobile: string | null; mobiles: MobileShot[]; diagrams: DiagramShot[]; gallery: string[];
  /** Natural pixel size of every resolved image, keyed by its public path. */
  sizes: Record<string, ImgSize>;
}
export interface SkillGroup { title: string; items: string[] }
export interface Social { label: string; href: string }

export interface PostMeta {
  slug: string; title: string; date: string; excerpt: string; category: string; tags: string[];
  featured: boolean; sample: boolean; readingTime: number;
}
