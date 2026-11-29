import fs from 'fs';
import path from 'path';
import type {Plugin} from 'vite';

interface EssayMeta {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  topic: string;
  readMinutes: number;
}

const SITE_URL = 'https://ka.milsuhak.dev';
const BLOG_TITLE = 'exit code 0.5';
const BLOG_DESCRIPTION =
  "The world through a systems engineer's lens—living in the gap between clean success (0) and hard failure (1).";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines;
}

function readEssays(essaysDir: string): EssayMeta[] {
  if (!fs.existsSync(essaysDir)) return [];

  const files = fs.readdirSync(essaysDir).filter((file) => file.endsWith('.md'));
  const entries: EssayMeta[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(essaysDir, file), 'utf8').replace(/\r\n/g, '\n').trim();
    const slug = file.replace(/\.md$/, '');
    const meta: Record<string, string> = {};

    if (raw.startsWith('---\n')) {
      const endIdx = raw.indexOf('\n---\n', 4);
      if (endIdx !== -1) {
        for (const line of raw.slice(4, endIdx).split('\n')) {
          const colon = line.indexOf(':');
          if (colon === -1) continue;
          const key = line.slice(0, colon).trim();
          const val = line
            .slice(colon + 1)
            .trim()
            .replace(/^["']|["']$/g, '');
          if (key) meta[key] = val;
        }
      }
    }

    entries.push({
      slug,
      title: meta.title || slug,
      subtitle: meta.subtitle || '',
      date: meta.date || '2026-01-01',
      topic: meta.topic || 'Notes',
      readMinutes: Number(meta.readMinutes) || 5,
    });
  }

  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

function buildRssXml(essays: EssayMeta[]): string {
  const lastBuildDate = essays[0]
    ? new Date(`${essays[0].date}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const items = essays
    .map((essay) => {
      const link = `${SITE_URL}/blog/${essay.slug}`;
      const pubDate = new Date(`${essay.date}T00:00:00Z`).toUTCString();
      return `    <item>
      <title>${escapeXml(essay.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(essay.topic)}</category>
      <description>${escapeXml(essay.subtitle)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(BLOG_TITLE)}</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(BLOG_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function buildOgSvg(options: {kicker: string; title: string; subtitle: string; footer: string}): string {
  const titleLines = wrapLines(options.title, 30, 3);
  const subtitleLines = wrapLines(options.subtitle, 62, 2);

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="96" y="${262 + idx * 66}" fill="#d5d6db" font-size="54" font-weight="600" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" letter-spacing="-1.2">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  const subtitleStartY = 262 + titleLines.length * 66 + 26;
  const subtitleSvg = subtitleLines
    .map(
      (line, idx) =>
        `<text x="96" y="${subtitleStartY + idx * 36}" fill="#8c8b94" font-size="24" font-weight="400" font-family="'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#141418" />
  <rect x="40" y="40" width="1120" height="550" rx="12" fill="#18171c" stroke="#464349" stroke-opacity="0.65" />
  <line x1="96" y1="142" x2="1104" y2="142" stroke="#464349" stroke-opacity="0.45" />
  <text x="96" y="114" fill="#707587" font-size="22" font-weight="500" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif">${escapeXml(options.kicker)}</text>
  <text x="1104" y="114" text-anchor="end" fill="#5a5c6b" font-size="18" font-family="'JetBrains Mono', monospace">ka.milsuhak.dev</text>
  ${titleSvg}
  ${subtitleSvg}
  <line x1="96" y1="514" x2="1104" y2="514" stroke="#464349" stroke-opacity="0.45" />
  <text x="96" y="554" fill="#8c8b94" font-size="19" font-family="'JetBrains Mono', monospace">${escapeXml(options.footer)}</text>
  <text x="1104" y="554" text-anchor="end" fill="#707587" font-size="19" font-family="'JetBrains Mono', monospace">k@milsuhak.dev</text>
</svg>
`;
}

export function contentAssetsPlugin(): Plugin {
  let rootDir = process.cwd();

  return {
    name: 'milsuhak-content-assets',
    configResolved(config) {
      rootDir = config.root;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url?.split('?')[0];
        if (!rawUrl) {
          next();
          return;
        }

        const essaysDir = path.resolve(rootDir, 'src/content/essays');

        if (rawUrl === '/rss.xml') {
          const essays = readEssays(essaysDir);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
          res.end(buildRssXml(essays));
          return;
        }

        if (rawUrl.startsWith('/og/') && rawUrl.endsWith('.svg')) {
          const slug = decodeURIComponent(rawUrl.slice(4, -4));
          const essays = readEssays(essaysDir);

          if (slug === 'default') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
            res.end(
              buildOgSvg({
                kicker: 'kamil suhak',
                title: 'Building quiet software & exit code 0.5',
                subtitle: BLOG_DESCRIPTION,
                footer: 'projects · exit code 0.5 · about',
              }),
            );
            return;
          }

          const essay = essays.find((item) => item.slug === slug);
          if (essay) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
            res.end(
              buildOgSvg({
                kicker: BLOG_TITLE,
                title: essay.title,
                subtitle: essay.subtitle,
                footer: `${essay.date} · ${essay.topic} · ${essay.readMinutes} min read`,
              }),
            );
            return;
          }
        }

        next();
      });
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(rootDir, 'dist');
      if (!fs.existsSync(distDir)) return;

      const essaysDir = path.resolve(rootDir, 'src/content/essays');
      const essays = readEssays(essaysDir);

      fs.writeFileSync(path.join(distDir, 'rss.xml'), buildRssXml(essays), 'utf8');

      const ogDir = path.join(distDir, 'og');
      fs.mkdirSync(ogDir, {recursive: true});

      fs.writeFileSync(
        path.join(ogDir, 'default.svg'),
        buildOgSvg({
          kicker: 'kamil suhak',
          title: 'Building quiet software & exit code 0.5',
          subtitle: BLOG_DESCRIPTION,
          footer: 'projects · exit code 0.5 · about',
        }),
        'utf8',
      );

      for (const essay of essays) {
        fs.writeFileSync(
          path.join(ogDir, `${essay.slug}.svg`),
          buildOgSvg({
            kicker: BLOG_TITLE,
            title: essay.title,
            subtitle: essay.subtitle,
            footer: `${essay.date} · ${essay.topic} · ${essay.readMinutes} min read`,
          }),
          'utf8',
        );
      }
    },
  };
}
