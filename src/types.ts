/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tech: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  aspectRatioClass?: string;
  columnSpanClass?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface TimelineNode {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number; // percentage out of 100
  color: string; // Tailwind glow or hex color
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  color: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  gradient: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  suffix: string;
}
