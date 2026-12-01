import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'work-hours-tracker',
  order: 3,
  name: 'work-hours-tracker',
  tagline: 'Single-user shift tracker with Cloudflare D1/R2 Worker, Flutter app, and OpenXML reports.',
  year: '2026',
  category: 'Apps',
  status: 'v1.3.2 · Active',
  featured: true,
  stack: ['Flutter', 'Dart', 'TypeScript', 'Cloudflare D1 / R2', 'Kotlin'],
  summary:
    'Daily-use shift tracker unifying a Flutter Android & Web client, native Android home-screen widget and shift-end alarms, a zero-dependency Cloudflare Worker API backed by D1 and R2, and pure-TypeScript `.xlsx`/`.docx` report generation.',
  problem:
    'Tracking flexible remote/in-office shifts and turning raw timestamps into compliant monthly `.xlsx` timesheets and `.docx` contractor billing statements each month was repetitive and error-prone.',
  architecture:
    'A single Cloudflare Worker serves both `/api/v1/*` and the compiled Flutter Web SPA (`ASSETS`), enforcing `Europe/Warsaw` minute-precision boundaries, idempotent `requestId` retries, a 5-minute undo grace window, and auto-stop shift targets. Monthly `.xlsx` and `.docx` documents are synthesized directly in dependency-free TypeScript from private R2 templates.',
  highlights: [
    'One-tap clock in/out from a native Kotlin Android widget with custom time offsets and `AlarmManager` reminders.',
    'Generates formatted `.xlsx` timesheets and `.docx` contractor reports in pure TypeScript with zero runtime npm deps.',
    'Idempotent D1 event ledger with optimistic locking for shift targets and automated monthly R2 exports.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/work-hours-tracker',
};

export default project;
