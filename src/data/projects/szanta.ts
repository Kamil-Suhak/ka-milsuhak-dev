import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'szanta',
  order: 7,
  name: 'szanta',
  tagline: 'Commercial web app and portfolio for a landscape architecture firm.',
  year: '2026',
  category: 'Web',
  status: 'Production',
  stack: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
  summary:
    'A fast commercial site and project showcase built in Svelte 5 and SvelteKit, featuring build-time AVIF/WebP asset pipelines, accessible custom pointer/touch interactions, and progressive form handling.',
  problem:
    'Image-heavy architecture portfolios frequently ship multi-megabyte assets and sluggish galleries that break down on mobile touch devices.',
  architecture:
    'Uses Vite `import.meta.glob` eager asset dictionaries for compile-time AVIF/WebP image transforms, CSS `clip-path` before/after comparison sliders with keyboard arrow support, a trigonometrically positioned testimonial wheel synchronized via `requestAnimationFrame`, and SvelteKit progressive form enhancement with honeypot spam mitigation.',
  highlights: [
    'Build-time AVIF/WebP image transformation pipeline with dynamic runtime matching.',
    'Accessible before/after split comparison slider and mobile swipeable bottom-sheet drawer.',
    'Zero-reload SvelteKit form submission with honeypot anti-spam protection.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/szanta',
};

export default project;
