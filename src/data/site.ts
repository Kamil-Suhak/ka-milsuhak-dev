export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export interface PaletteSwatch {
  hex: string;
  name: string;
  role: string;
}

export interface SetupItem {
  category: string;
  value: string;
}

export const SITE_PROFILE = {
  wordmark: 'kamil',
  fullName: 'Kamil Suhak',
  domain: 'ka.milsuhak.dev',
  role: 'Software & Systems Engineer',
  headline: 'Building quiet software and studying how complex systems behave.',
  bio: 'Software engineer building systems utilities, backend services, and local-first apps.',
  email: 'k@milsuhak.dev',
  blogName: 'exit code 0.5',
  blogTagline:
    'The world through a systems engineer’s lens—living in the gap between clean success (0) and hard failure (1).',
  rssHref: '/rss.xml',
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/kamil-suhak',
      href: 'https://github.com/Kamil-Suhak',
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: 'in/kamil-suhak',
      href: 'https://linkedin.com',
      external: true,
    },
    {
      label: 'X',
      handle: '@kamil_suhak',
      href: 'https://x.com',
      external: true,
    },
    {
      label: 'RSS',
      handle: '/rss.xml',
      href: '/rss.xml',
      external: false,
    },
  ] as SocialLink[],
  about: {
    statement:
      'Over-engineered, hyper-animated websites are no longer a signal of craft—anyone can generate sensory overload in a single prompt. This site takes the opposite posture: calm ergonomics, restrained dark surfaces, zero tracking, zero ads, and fast, predictable navigation.',
    now: {
      updated: '2026-11',
      text: 'Finishing my computer science engineering thesis at AGH on compact CNN robustness under environmental degradations, working on backend systems, and maintaining local-first tools like pty-ring, rig, and omnispex.',
    },
    uses: [
      {category: 'OS & Shell', value: 'Arch Linux / EndeavourOS · Ghostty · Zsh + Starship + pty-ring'},
      {category: 'Environment', value: 'Dotfiles & package profiles managed declaratively via rig'},
      {category: 'Languages', value: 'Rust, TypeScript, Python, Dart / Flutter, C++'},
      {category: 'Data & Edge', value: 'SQLite, PostgreSQL (Neon), Cloudflare Workers / D1 / R2'},
      {category: 'Writing', value: 'Plain Markdown files in Git · Typst for academic documents'},
    ] as SetupItem[],
    principles: [
      {
        title: 'Dark by default, no glare',
        detail:
          'Built exclusively in ebony-slate neutrals with softened chalk ink (#d5d6db) instead of harsh pure white on pitch black.',
      },
      {
        title: 'Content before chrome',
        detail:
          'Generous empty space, hairline dividers, and narrow reading measures keep attention on writing and built software.',
      },
      {
        title: 'Zero heavy media bloat',
        detail:
          'No sprawling video loops, third-party analytics, or layout-shifting widgets. Architectural schematics render inline as crisp vectors.',
      },
      {
        title: 'Subtle, bounded motion',
        detail:
          'Transitions stay under 200ms on compositor properties only and disappear entirely when reduced motion is enabled.',
      },
    ],
    typography: [
      {
        family: 'Plus Jakarta Sans',
        usage: 'Display headings and navigation wordmark — geometric precision without coldness.',
      },
      {
        family: 'DM Sans',
        usage: 'Primary body prose and long-form essays — engineered for low-fatigue dark-mode reading.',
      },
      {
        family: 'JetBrains Mono',
        usage: 'Strictly reserved for code excerpts, command output, and aligned tabular dates.',
      },
    ],
    palette: [
      {hex: '#141418', name: 'Ebony Ground', role: 'Primary canvas background'},
      {hex: '#464349', name: 'Ebony Slate', role: 'Hairline borders and subtle structural frames'},
      {hex: '#5a5c6b', name: 'Graphite Slate', role: 'Secondary controls, captions, and quiet rules'},
      {hex: '#707587', name: 'Steel Accent', role: 'Focus rings, active underlines, reading progress'},
      {hex: '#8c8b94', name: 'Muted Silver', role: 'Secondary descriptions and metadata'},
      {hex: '#d5d6db', name: 'Chalk Ink', role: 'Primary body prose and headings'},
    ] as PaletteSwatch[],
  },
};
