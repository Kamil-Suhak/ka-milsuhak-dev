import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'ka-milsuhak-dev',
  order: 12,
  name: 'ka.milsuhak.dev',
  tagline: 'Zero-JS Astro portfolio and exit code 0.5 blog—including the page you are reading right now.',
  year: '2026',
  category: 'Web',
  status: 'Production · Recursive',
  stack: ['Astro 5', 'TypeScript', 'Tailwind CSS v4', 'Satori', 'Cloudflare Workers'],
  summary:
    'A quiet, dark-only personal site and essay publication built in Astro 5. Note the fixed point: this project entry is rendered by the exact codebase it describes, all the way down.',
  problem:
    'Most personal sites ship megabytes of client JavaScript just to render static prose and a handful of links. I wanted a site that stays fast, zero-tracking, and calm—and in true fractal fashion, documents itself inside its own `src/data/projects/` registry.',
  architecture:
    'Static Astro routes compile Markdown essays via Zod-validated Content Collections and a custom ebony-slate Shiki theme, while `satori` + `@resvg/resvg-js` rasterize `1200x630` PNG OpenGraph cards at build time. Tiny vanilla TypeScript islands handle clipboard actions, filters, and `Esc` back navigation; `import.meta.glob` auto-discovers each `src/data/projects/<slug>.ts`—meaning adding this file caused this page to exist.',
  highlights: [
    'To understand recursion, see `/projects/ka-milsuhak-dev` (you are already here).',
    'Zero third-party network requests: self-hosted `@fontsource` fonts, inline SVG schematics, and build-time PNG OG cards.',
    'Branch-isolated Cloudflare Workers pipeline: `dev` auto-deploys `noindex` previews, `main` deploys production.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/ka-milsuhak-dev',
  liveUrl: 'https://ka.milsuhak.dev',
  liveNote: '...where do you think you are?',
};

export default project;
