import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'omnispex',
  order: 2,
  name: 'omnispex',
  tagline: 'Offline-first Warhammer 40K & Kill Team math engine, match scorer, and list builder.',
  year: '2026',
  category: 'Apps',
  status: 'MIT · Active',
  featured: true,
  stack: ['Rust', 'Flutter', 'Dart', 'FFI / Wasm'],
  summary:
    'Offline-first tabletop companion powered by a shared Rust core (`omnispex_core`) and Flutter UI across three decoupled modules: analytical + Monte Carlo combat math, a one-handed 40K/Kill Team match tracker, and an 11th Edition BSData roster validator.',
  problem:
    'Existing tabletop tools scatter probability math, live match scoring, and army list validation across slow, ad-heavy websites that fail offline at the gaming table and approximate complex weapon interactions poorly.',
  architecture:
    'Domain models and simulation logic live in `omnispex_core` and target both a Rust CLI and Flutter (Android + Web) via FFI/Wasm. Combat math pairs exact analytical stage distributions with 10k-run Monte Carlo wound allocation, while pre-compiled offline BSData (`wh40k-11e`) bundles keep the app free of runtime network dependencies.',
  highlights: [
    'Three independent modules: MathHammer probability engine, Tabletop Battles scorer, and New Recruit list builder.',
    'Supports both Warhammer 40,000 (5 Battle Rounds) and Kill Team (4 Turning Points, Crit/Tac/Kill Ops).',
    '100% offline-first at the table with pre-compiled faction bundles and local match history.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/omnispex',
};

export default project;
