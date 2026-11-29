export type SocialIcon = 'github' | 'linkedin' | 'x-social' | 'rss';

export interface SocialLink {
  label: string;
  handle: string;
  icon: SocialIcon;
  href?: string;
  external?: boolean;
  note?: string;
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
      icon: 'github',
      href: 'https://github.com/Kamil-Suhak',
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: 'no thanks',
      icon: 'linkedin',
      note: 'no thanks',
    },
    {
      label: 'X',
      handle: '@kamil_suhak',
      icon: 'x-social',
      href: 'https://x.com',
      external: true,
    },
    {
      label: 'RSS',
      handle: '/rss.xml',
      icon: 'rss',
      href: '/rss.xml',
      external: false,
    },
  ] as SocialLink[],
  me: {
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
  },
};
