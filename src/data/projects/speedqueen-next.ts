import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'speedqueen-next',
  order: 5,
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
};

export default project;
