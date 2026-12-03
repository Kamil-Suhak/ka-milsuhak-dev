import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'clipcmp',
  order: 9,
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
};

export default project;
