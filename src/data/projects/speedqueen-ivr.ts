import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'speedqueen-ivr',
  order: 13,
  name: 'speedqueen-ivr',
  tagline: 'Zero-dependency bilingual Twilio IVR on Cloudflare Workers with SQLite SMS quotas.',
  year: '2026',
  category: 'Systems & CLI',
  status: 'Active',
  stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'Twilio Voice'],
  summary:
    'Bilingual (`pl`/`en`) keypad-operated telephone secretary for Speed Queen Kraków laundromats, built as a zero-dependency Cloudflare Worker with prerecorded edge WAV prompts and an atomic SQLite Durable Object SMS gatekeeper.',
  problem:
    'Customers calling the laundromats repeatedly asked for directions, pricing, and invoice instructions, while naive call forwarding risked dumping callers into a staff member’s personal mobile voicemail.',
  architecture:
    'A deterministic DTMF state machine verifies `X-Twilio-Signature` via native `crypto.subtle` HMAC-SHA1, returns hand-built TwiML pointing to prerecorded 8 kHz mono PCM WAV assets on Cloudflare Edge, screens human transfers with an operator whisper (`answerOnBridge="true"`), and routes outbound SMS through a single SQLite Durable Object (`SmsGatekeeper`) enforcing per-call deduplication and rolling 60-minute quotas.',
  highlights: [
    'Zero runtime npm dependencies: native Web Crypto HMAC-SHA1 verification, TwiML XML builders, and 4s-timeout `fetch`.',
    'SQLite Durable Object (`SmsGatekeeper`) enforces per-call dedup, rolling 60-minute quotas, and 24-hour HMAC-SHA256 caller retention purge.',
    'Operator whisper confirmation on staff transfers prevents personal carrier voicemail from answering business calls.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/speedqueen-ivr',
};

export default project;
