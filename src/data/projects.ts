export type ProjectCategory = 'Systems & CLI' | 'Apps' | 'Web' | 'ML & Data';

// Flip to false to revert immediately to a flat 2-column grid for all projects.
export const USE_FEATURED_PROJECTS_LAYOUT = true;

export interface ProjectEntry {
  slug: string;
  order?: number;
  name: string;
  tagline: string;
  year: string;
  category: ProjectCategory;
  status: string;
  featured?: boolean;
  stack: string[];
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  liveNote?: string;
}

const projectModules = import.meta.glob<{default: ProjectEntry}>('./projects/*.ts', {
  eager: true,
});

export const PROJECTS: ProjectEntry[] = Object.values(projectModules)
  .map((mod) => mod.default)
  .sort((a, b) => {
    const orderDiff = (a.order ?? 999) - (b.order ?? 999);
    if (orderDiff !== 0) return orderDiff;
    const yearDiff = b.year.localeCompare(a.year);
    if (yearDiff !== 0) return yearDiff;
    return a.name.localeCompare(b.name);
  });
