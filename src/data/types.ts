import type { IconName } from '../lib/icons';

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  roleTags: string[];
  tagline: string;
  intro: string;
  location: string;
  timezone: string;
  availability: string;
  yearsOfExperience: string;
  email: string;
  linkedin: string;
  /** Empty string hides GitHub links. */
  github: string;
  cv: { href: string; fileName: string; updated: string };
  seo: { title: string; description: string; keywords: string[] };
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  skills: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: { start: string; end: string };
  location: string;
  client?: string;
  /** Short qualifier, e.g. "Part-time" or "Work-study". */
  note?: string;
  /** Id of the position this one ran in parallel with (rendered nested). */
  parallelTo?: string;
  summary: string;
  highlights: string[];
  /** Ids of related entries in `projects`. */
  projects?: string[];
  stack: string[];
}

export type DiagramNodeKind = 'default' | 'accent' | 'external' | 'store';

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  /** Grid column (0-based). */
  col: number;
  /** Grid row (0-based, fractional values allowed for centering). */
  row: number;
  kind?: DiagramNodeKind;
}

export interface DiagramEdge {
  from: string;
  to: string;
  /** Dashed = asynchronous / network / optional connection. */
  dashed?: boolean;
}

export interface Diagram {
  caption: string;
  cols: number;
  rows: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Project {
  id: string;
  name: string;
  context: string;
  period: string;
  category: string;
  /** Featured projects get a large, full-width card. */
  featured?: boolean;
  /** Confidential client work: shows a badge, no links or screenshots. */
  confidential?: boolean;
  summary: string;
  problem: string;
  contributions: string[];
  stack: string[];
  diagram?: Diagram;
  /** Public URL, only if the project is publicly accessible. */
  link?: string;
}

export interface Achievement {
  icon: IconName;
  title: string;
  description: string;
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  period: string;
  note?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Language {
  name: string;
  level: string;
}
