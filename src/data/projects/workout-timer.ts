import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'workout-timer',
  order: 11,
  name: 'workout-timer',
  tagline: 'Configurable interval and workout timer mobile app built in Flutter.',
  year: '2026',
  category: 'Apps',
  status: 'MIT · Open Source',
  stack: ['Flutter', 'Dart', 'Kotlin'],
  summary:
    'A clean, distraction-free mobile interval timer with configurable work, rest, and round phases built in Flutter.',
  problem:
    'Most workout timer apps clutter the screen with ads, upsells, and social feeds when all you need during a session is high-contrast phase timing.',
  architecture:
    'Written in Dart and Flutter with lightweight local state for custom phase sequences, clear visual countdowns, and responsive native Android integration.',
  highlights: [
    'Configurable work, rest, preparation, and cycle intervals.',
    'Legible countdown interface designed for quick mid-set glances.',
    'Lightweight Flutter codebase with zero ads or account walls.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/workout-timer',
};

export default project;
