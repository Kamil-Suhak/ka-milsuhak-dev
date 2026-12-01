import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'pty-ring',
  order: 1,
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
};

export default project;
