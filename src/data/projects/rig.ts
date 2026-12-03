import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'rig',
  order: 4,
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
};

export default project;
