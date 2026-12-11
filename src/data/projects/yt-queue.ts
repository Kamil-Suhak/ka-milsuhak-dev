import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'yt-queue',
  order: 14,
  name: 'yt-queue',
  tagline: 'Manifest V3 Chromium extension for persistent YouTube watch queues and Markdown export.',
  year: '2026',
  category: 'Apps',
  status: 'MIT · Active',
  stack: ['JavaScript', 'Manifest V3', 'Chrome APIs', 'CSS'],
  summary:
    'Lightweight, zero-dependency Brave/Chromium extension for queueing YouTube videos and Shorts via middle-click or thumbnail badges, with persistent storage, auto-next playback, and Markdown export.',
  problem:
    'YouTube’s native queue disappears when you close a tab or switch windows, and opening dozens of videos in background tabs quickly clogs browser memory.',
  architecture:
    'A vanilla Manifest V3 content script intercepts middle-clicks and injects idempotent `+ Queue` overlays on YouTube thumbnails without mutating unchanged DOM nodes, syncing an ordered queue to `chrome.storage.local` alongside a service worker, drag-and-drop popup manager, fullscreen-safe 5-second auto-next countdown, and one-click Markdown exporter.',
  highlights: [
    'Middle-click any video or Short thumbnail/title to queue without opening a tab, or import all open YouTube tabs at once.',
    'Fullscreen-compatible 5-second auto-next countdown overlay plus `Alt+N` instant skip to the next queued item.',
    'Zero build step or external dependencies; exports the persistent queue as `[Title — Creator](url)` Markdown.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/yt-queue',
};

export default project;
