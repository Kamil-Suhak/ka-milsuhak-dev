export type ProjectCategory = 'Systems & CLI' | 'Apps' | 'Web' | 'ML & Data';

export type ProjectDiagramKey =
  | 'pty-ring'
  | 'omnispex'
  | 'work-hours-tracker'
  | 'rig'
  | 'speedqueen-next'
  | 'alphanumeric-ocr'
  | 'szanta'
  | 'jobhunt-tracker'
  | 'clipcmp'
  | 'stock-volume-dynamics'
  | 'workout-timer';

// Flip to false to revert immediately to a flat 2-column grid for all projects.
export const USE_FEATURED_PROJECTS_LAYOUT = true;

export interface ProjectEntry {
  slug: string;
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
  diagram: ProjectDiagramKey;
  repoUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'pty-ring',
    name: 'pty-ring',
    tagline: 'Transparent Rust PTY ring-buffer shim capturing recent shell commands and output.',
    year: '2026',
    category: 'Systems & CLI',
    status: 'AUR · Open Source',
    featured: true,
    stack: ['Rust', 'POSIX PTY', 'Unix Sockets', 'Zsh'],
    summary:
      'Wraps an interactive shell inside a transparent PTY shim to capture the last 20 completed commands, rendered output, exit codes, working directories, and durations over a per-session Unix socket.',
    problem:
      'Piping or inspecting output from a command you already ran usually requires re-running it or manually scrolling and copying from terminal scrollback. I wanted instant programmatic access to recent command blocks without altering shell ergonomics.',
    architecture:
      'pty-ring sits transparently between the terminal emulator and Zsh, listening for OSC 133 and OSC 777 semantic prompt markers to delimit commands in a fixed-capacity in-memory ring buffer. A per-session Unix domain socket ($PTY_RING_SOCK) serves structured JSON dumps and formatted output slices on demand.',
    highlights: [
      'Captures command text, stdout/stderr block, exit code, cwd, timestamp, and runtime duration.',
      'Query recent blocks directly with `pty-ring out`, `pty-ring out 3`, or raw JSON via `pty-ring dump`.',
      'Packaged for Arch Linux on AUR (`yay -S pty-ring`) with minimal Zsh hook integration.',
    ],
    diagram: 'pty-ring',
    repoUrl: 'https://github.com/Kamil-Suhak/pty-ring',
  },
  {
    slug: 'omnispex',
    name: 'omnispex',
    tagline: 'Warhammer 40K & Kill Team combat math engine and local-first army builder.',
    year: '2026',
    category: 'Apps',
    status: 'MIT · Active',
    featured: true,
    stack: ['Rust', 'Flutter', 'Dart', 'FFI / Wasm'],
    summary:
      'A local-first companion engine combining exact analytical stage probabilities, Monte Carlo discrete wound allocation simulations, a full 11th Edition BSData & MFM v1.6 parser, army list validation, and match analytics.',
    problem:
      'Existing tabletop tools split probability math, army list validation, and match tracking across slow, ad-heavy websites that often approximate complex weapon rules inaccurately or fail offline.',
    architecture:
      'All domain and simulation logic lives in a shared Rust core (`omnispex_core`) exposed simultaneously to a Rust CLI (`omnispex_cli`) and a cross-platform Flutter UI (`flutter_ui`) via a C-ABI & WebAssembly bridge (`omnispex_flutter`). A multi-catalogue cross-reference indexer resolves 35 factions, 690 detachments, and 1,531 datasheets locally.',
    highlights: [
      'Exact analytical probability engine paired with Monte Carlo discrete wound allocation and method attribution.',
      'Full 11th Edition list validator covering Requisition Thresholds, Detachment Points, Rule of 3, and transport capacity.',
      'Versioned local-first `PersonalDataStore` with schema migrations and JSON backup export isolated from catalogue updates.',
    ],
    diagram: 'omnispex',
    repoUrl: 'https://github.com/Kamil-Suhak/omnispex',
  },
  {
    slug: 'work-hours-tracker',
    name: 'work-hours-tracker',
    tagline: 'Work hours tracking system with Cloudflare D1/R2 backend and Flutter client.',
    year: '2026',
    category: 'Apps',
    status: 'v1.3.2 · Active',
    featured: true,
    stack: ['Flutter', 'Dart', 'TypeScript', 'Cloudflare D1 / R2', 'Kotlin'],
    summary:
      'A single-user shift and work hours tracker combining a Flutter Android & Web app, a native Kotlin home-screen widget, a Cloudflare Worker API backed by D1 and R2, and pure-TypeScript OpenXML report generation.',
    problem:
      'Logging flexible contractor shifts and turning raw timestamps into clean monthly `.xlsx` timesheets and `.docx` billing statements each month was repetitive and error-prone.',
    architecture:
      'The Flutter client (`flutter_riverpod`) and native Android home widget communicate with an edge Cloudflare Worker backed by D1 for shift persistence and R2 for contract profile metadata. Monthly `.xlsx` and `.docx` documents are synthesized directly in TypeScript without heavy headless office dependencies.',
    highlights: [
      'One-tap clock in/out from a native Kotlin Android home-screen widget with custom time offset support.',
      'Generates formatted `.xlsx` timesheets and `.docx` contractor reports directly inside Cloudflare Workers.',
      'Backed by D1 migrations, a Vitest worker test suite, and a Bruno API collection.',
    ],
    diagram: 'work-hours-tracker',
    repoUrl: 'https://github.com/Kamil-Suhak/work-hours-tracker',
  },
  {
    slug: 'rig',
    name: 'rig',
    tagline: 'Repo-as-source-of-truth dotfile, shell, CLI, and workspace manager.',
    year: '2026',
    category: 'Systems & CLI',
    status: 'Active',
    stack: ['Python', 'Shell', 'Lua', 'Rust', 'Arch Linux'],
    summary:
      'A declarative environment manager driven by `rig.config.json` that links Zsh, Starship, Git hooks, custom CLI utilities, and agent configurations across personal Arch Linux and WSL2 work environments.',
    problem:
      'Keeping shell profiles, fonts, packages, Git identities, and custom scripts aligned between personal Arch machines and work WSL2 setups quickly drifts into manual copy-paste maintenance.',
    architecture:
      'Driven by a central JSON configuration and workspace switcher (`personal`, `work`, `rbc`), `./rig` tracks state in `~/.local/state/rig/` and exposes deterministic `status`, `diff`, `apply`, `setup`, and `apps` subcommands supporting both full desktop and headless terminal modes.',
    highlights: [
      'One-command bootstrap for Arch Linux / EndeavourOS and Arch WSL2 workspaces.',
      'Deterministic `rig status`, `rig diff`, and `rig apply` workflow with unit-tested Python modules.',
      'Orchestrates `yay`/`pacman` packages, Nerd Fonts, Zsh hooks, and workspace-specific Git identities.',
    ],
    diagram: 'rig',
    repoUrl: 'https://github.com/Kamil-Suhak/rig',
  },
  {
    slug: 'speedqueen-next',
    name: 'speedqueen-next',
    tagline: 'Multilingual production web app for Speed Queen Kraków laundromats.',
    year: '2026',
    category: 'Web',
    status: 'Production',
    featured: true,
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Cloudflare Workers', 'Neon PostgreSQL'],
    summary:
      'High-performance commercial web application for 3 Speed Queen self-service laundromat locations in Kraków, deployed serverless on Cloudflare Workers via OpenNext with Neon PostgreSQL and R2 storage.',
    problem:
      'Needed a fast, multilingual storefront capable of handling concurrent promotional discount claims without double-issuing codes, while protecting user privacy and filtering spam submissions.',
    architecture:
      'Server actions execute transactional promo claims in Neon PostgreSQL using `FOR UPDATE SKIP LOCKED`, with failure-compensating rollbacks if Resend email delivery fails. User emails are salted and SHA-256 hashed for GDPR-safe single-claim enforcement, while QR assets stream from Cloudflare R2 with immutable caching.',
    highlights: [
      'Atomic promo code claiming via PostgreSQL `FOR UPDATE SKIP LOCKED` with automatic rollback on email failure.',
      'Multi-layer anti-spam pipeline including DNS MX-record verification and privacy-preserving SHA-256 email hashing.',
      'Live Google Places ratings integration and geolocation nearest-location routing on Cloudflare Edge.',
    ],
    diagram: 'speedqueen-next',
    repoUrl: 'https://github.com/Kamil-Suhak/speedqueen-next',
    liveUrl: 'https://speedqueenkrk.pl',
  },
  {
    slug: 'alphanumeric-ocr',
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
    diagram: 'alphanumeric-ocr',
    repoUrl: 'https://github.com/Kamil-Suhak/alphanumeric-ocr',
  },
  {
    slug: 'szanta',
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
    diagram: 'szanta',
    repoUrl: 'https://github.com/Kamil-Suhak/szanta',
  },
  {
    slug: 'jobhunt-tracker',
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
    diagram: 'jobhunt-tracker',
    repoUrl: 'https://github.com/Kamil-Suhak/jobhunt-tracker',
  },
  {
    slug: 'clipcmp',
    name: 'clipcmp',
    tagline: 'Fast CLI diff utility for files and consecutive clipboard copies.',
    year: '2026',
    category: 'Systems & CLI',
    status: 'AUR · Open Source',
    stack: ['Python', 'Shell', 'SHA-256', 'Git Diff'],
    summary:
      'Compare two files, a file against your clipboard, or watch the clipboard to automatically diff the next two copied text snippets using SHA-256 hashing and colored `git diff --no-index`.',
    problem:
      'Comparing two JSON payloads, config snippets, or logs copied from different tabs usually meant creating temporary files or pasting into untrusted web diff tools.',
    architecture:
      'A lightweight Python utility that checks fast SHA-256 equality before delegating visual diff output to `git diff --no-index`, supporting whitespace-insensitive (`-w`) and quiet exit-status (`-q`) modes.',
    highlights: [
      'Zero-argument watch mode (`clipcmp`) listens for the next two clipboard copies and diffs them automatically.',
      'Supports `-w/--ignore-whitespace` and `-q/--quiet` flags for scripting.',
      'Packaged and installable on Arch Linux via AUR (`yay -S clipcmp`).',
    ],
    diagram: 'clipcmp',
    repoUrl: 'https://github.com/Kamil-Suhak/clipcmp',
  },
  {
    slug: 'stock-volume-dynamics',
    name: 'stock-volume-dynamics',
    tagline: 'Stock trading volume analysis and forecasting pipeline with Streamlit.',
    year: '2026',
    category: 'ML & Data',
    status: 'Open Source',
    stack: ['Python', 'pandas', 'scikit-learn', 'SQLite', 'Streamlit'],
    summary:
      'An end-to-end time-series pipeline for ingesting market volume history into SQLite, extracting statistical features, training scikit-learn forecasting models, and exploring regimes in Streamlit.',
    problem:
      'Trading volume exhibits sharp volatility clustering and intraday seasonality that simple moving averages miss when evaluating liquidity shifts.',
    architecture:
      'Separates SQLite market storage, pandas feature engineering, and scikit-learn time-series forecasting models from an interactive Streamlit exploration layer for inspecting predictions and residual error.',
    highlights: [
      'Structured SQLite storage paired with reproducible pandas feature transformations.',
      'Time-series volume forecasting models evaluated with scikit-learn validation splits.',
      'Interactive Streamlit dashboard for inspecting volume spikes and model forecasts.',
    ],
    diagram: 'stock-volume-dynamics',
    repoUrl: 'https://github.com/Kamil-Suhak/stock-volume-dynamics',
  },
  {
    slug: 'workout-timer',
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
    diagram: 'workout-timer',
    repoUrl: 'https://github.com/Kamil-Suhak/workout-timer',
  },
];
