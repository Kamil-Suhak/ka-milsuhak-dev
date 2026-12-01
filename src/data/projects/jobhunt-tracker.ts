import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'jobhunt-tracker',
  order: 8,
  name: 'jobhunt-tracker',
  tagline: 'Terminal-native job application tracker with SQLite storage and CLI charts.',
  year: '2026',
  category: 'Systems & CLI',
  status: 'MIT · Open Source',
  stack: ['Python', 'Typer', 'Rich', 'Plotext', 'SQLite'],
  summary:
    'A fast shell utility (`jht`) for logging, searching, updating, and visualizing job application funnels directly in the terminal without spreadsheets or web trackers.',
  problem:
    'Tracking applications across multiple job boards in spreadsheets quickly becomes cluttered and slow to update right after submitting a form or finishing a screening call.',
  architecture:
    'Built on Typer for type-driven CLI commands, SQLite3 for zero-setup local storage, Rich for crisp tabular views, and Plotext for inline terminal bar charts summarizing pipeline conversion stages.',
  highlights: [
    'Supports both interactive prompts (`jht add`) and one-line flag workflows for quick logging.',
    'Filter applications by status, platform, or free-text search across company, role, and notes.',
    'Generates instant terminal funnel bar charts with `jht stats`.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/jobhunt-tracker',
};

export default project;
