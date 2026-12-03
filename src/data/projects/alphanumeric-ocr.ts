import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'alphanumeric-ocr',
  order: 6,
  name: 'alphanumeric-ocr',
  tagline: 'CNN robustness evaluation under environmental degradations on EMNIST.',
  year: '2026',
  category: 'ML & Data',
  status: 'Engineering Thesis · MIT',
  stack: ['Python', 'PyTorch', 'Typst', 'EMNIST'],
  summary:
    'AGH University engineering thesis monorepo combining a compact PyTorch classifier (`AlphanumericCNN`), a continuous synthetic degradation engine, rigorous EMNIST ByClass (62-class) robustness sweeps, and Typst thesis typesetting.',
  problem:
    'Standard OCR benchmarks evaluate clean, centered characters and hide how sharply compact neural networks degrade under real-world optical blur, sensor noise, and perspective distortion.',
  architecture:
    'Unifies reproducible PyTorch training configs (`baseline.yaml`, `robust.yaml`), pinned train/validation split manifests, continuous degradation sweep harnesses (blur, noise, perspective), and a modular Typst thesis pipeline with automated bibliography and milestone reports.',
  highlights: [
    'Evaluates a compact CNN across 62 alphanumeric classes under continuous blur, noise, and perspective sweeps.',
    'Deterministic data-split manifests and structured experiment outputs (`EXP-001_baseline`, `EXP-002_robust`).',
    'Full AGH-compliant engineering thesis and advisor milestone reports authored and compiled in Typst.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/alphanumeric-ocr',
};

export default project;
