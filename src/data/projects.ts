export type ProjectCategory = 'Systems & CLI' | 'Apps' | 'Web' | 'ML & Data';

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
  repoUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'pty-ring',
    name: 'pty-ring',
    tagline: 'Zero-daemon Rust PTY ring-buffer shim capturing recent shell commands and output.',
    year: '2026',
    category: 'Systems & CLI',
    status: 'AUR · Open Source',
    featured: true,
    stack: ['Rust', 'POSIX PTY', 'Unix Sockets', 'Zsh'],
    summary:
      'Transparent in-memory PTY proxy between Ghostty/WSL2 and Zsh that slices recent commands, exit codes, and cleaned output over a per-session Unix socket—without daemons, tmux, or disk history.',
    problem:
      'Inspecting or piping output from a command you just ran usually means re-running it or digging through terminal scrollback. I wanted instant programmatic access to recent command blocks (`out` / `ask --ctx`) while keeping `isatty()`, colors, and shell ergonomics untouched.',
    architecture:
      'Built on plain `std` threads and `nix` PTY forwarding, `pty-ring` parses live `OSC 133` (`A`/`B`/`C`/`D`) and `OSC 777` markers with `vte`, filters alternate-screen TUI sessions (`?1049h`/`?1049l`), and lazily resolves ANSI escapes and carriage-return overwrites via `vt100` when queried over `$XDG_RUNTIME_DIR`.',
    highlights: [
      'Zero-daemon, strictly in-memory ring buffer per terminal pane with alt-screen TUI filtering.',
      'Query recent blocks directly with `pty-ring out`, `pty-ring out 3`, or pipe cleaned context into AI tools.',
      'Packaged for Arch Linux on AUR (`yay -S pty-ring`) with lightweight Ghostty + Zsh integration.',
    ],
    repoUrl: 'https://github.com/Kamil-Suhak/pty-ring',
  },
  {
    slug: 'omnispex',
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
  },
  {
    slug: 'work-hours-tracker',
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
  },
  {
    slug: 'rig',
    name: 'rig',
    tagline: 'Repo-as-source-of-truth dotfile, shell, CLI, and AI workflow manager.',
    year: '2026',
    category: 'Systems & CLI',
    status: 'Active',
    stack: ['Python', 'Shell', 'Lua', 'Rust', 'Arch Linux'],
    summary:
      'Declarative environment and workflow manager unifying Zsh + Starship, `yay`/`pacman` package profiles, Hyprland/Quickshell configs, `workset` Obsidian context switching, and global Antigravity AI skills across Arch Linux and Arch WSL2.',
    problem:
      'Keeping shell profiles, packages, Git identities, custom CLI utilities, and AI agent instructions synchronized between personal Arch Linux machines and work WSL2 setups quickly drifts without a single source of truth.',
    architecture:
      'Driven by `rig.config.json` and workspace profiles (`personal`, `work`), `./rig` manages dotfiles, packages, and global `AGENTS.md`/skills sync while bundling utilities like `workset`, `ask`/`decide`/`note`, and `aur-safe` (pre-build AUR `PKGBUILD` security auditor).',
    highlights: [
      'Declarative bootstrap and sync across full Arch Linux desktops and headless Arch WSL2 environments.',
      'Bundles `workset` Obsidian-backed project switching and `aur-safe` PKGBUILD security auditing.',
      'Single-source-of-truth management for Zsh, Starship, Hyprland/Quickshell, and global AI agent guidelines.',
    ],
    repoUrl: 'https://github.com/Kamil-Suhak/rig',
  },
  {
    slug: 'speedqueen-next',
    name: 'speedqueen-next',
    tagline: 'Bilingual production storefront for 3 Speed Queen Kraków laundromats.',
    year: '2026',
    category: 'Web',
    status: 'Production',
    featured: true,
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Cloudflare Workers', 'OpenNext'],
    summary:
      'Bilingual (`pl`/`en`) commercial web app for 3 Speed Queen self-service laundromat locations in Kraków (`speedqueenkrk.pl`), deployed serverless on Cloudflare Workers via OpenNext under a strict $0 operating-cost budget.',
    problem:
      'Needed a fast, SEO-tuned multilingual site giving Kraków customers instant access to machine programs, pricing, live-synced Google reviews, and nearest-location directions across three neighborhoods without incurring recurring SaaS hosting bills.',
    architecture:
      'Middleware handles `Accept-Language` locale routing (`/pl`, `/en`) backed by typed per-namespace dictionaries, JSON-LD structured data, Cloudflare Image Resizing (`/cdn-cgi/image/`), pre-synced Google Places review snapshots, R2 asset streaming, and Resend contact/promo workflows.',
    highlights: [
      'Bilingual `pl`/`en` App Router architecture with localized pricing, washer/dryer program guides, and JSON-LD SEO.',
      'Engineered to stay strictly within Cloudflare Workers, Neon, R2, and Resend free tiers ($0/month operating cost).',
      'Pre-synced Google Places review snapshots and Cloudflare Image Resizing for fast, zero-API-waste page loads.',
    ],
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
    repoUrl: 'https://github.com/Kamil-Suhak/workout-timer',
  },
];
