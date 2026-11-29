export type EssayTopic = 'Systems' | 'Craft' | 'Notes';

export type EssayBlock =
  | {type: 'paragraph'; text: string}
  | {type: 'heading'; text: string}
  | {type: 'code'; language: string; code: string}
  | {type: 'note'; label: string; text: string}
  | {type: 'list'; items: string[]};

export interface ParsedFrontmatter {
  title: string;
  subtitle: string;
  date: string;
  topic: EssayTopic;
  readMinutes: number;
}

export interface ParsedMarkdownEssay {
  frontmatter: ParsedFrontmatter;
  blocks: EssayBlock[];
}

export type InlineSegment =
  | {type: 'text'; value: string}
  | {type: 'code'; value: string}
  | {type: 'strong'; value: string}
  | {type: 'em'; value: string}
  | {type: 'link'; label: string; href: string};

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('mailto:')
  );
}

export function parseInlineMarkdown(input: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;

  for (const match of input.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      segments.push({type: 'text', value: input.slice(lastIndex, index)});
    }

    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      segments.push({type: 'code', value: token.slice(1, -1)});
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({type: 'strong', value: token.slice(2, -2)});
    } else if (token.startsWith('*') && token.endsWith('*')) {
      segments.push({type: 'em', value: token.slice(1, -1)});
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch && isSafeHref(linkMatch[2])) {
        segments.push({type: 'link', label: linkMatch[1], href: linkMatch[2]});
      } else {
        segments.push({type: 'text', value: token});
      }
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({type: 'text', value: input.slice(lastIndex)});
  }

  return segments;
}

function parseFrontmatterBlock(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  if (!normalized.startsWith('---\n')) {
    return {meta: {}, body: normalized};
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return {meta: {}, body: normalized};
  }

  const headerText = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const meta: Record<string, string> = {};

  for (const line of headerText.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const value = line
      .slice(colon + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    if (key) {
      meta[key] = value;
    }
  }

  return {meta, body};
}

function parseTopic(raw: string | undefined): EssayTopic {
  if (raw === 'Systems' || raw === 'Craft' || raw === 'Notes') {
    return raw;
  }
  return 'Notes';
}

export function parseMarkdownEssay(raw: string): ParsedMarkdownEssay {
  const {meta, body} = parseFrontmatterBlock(raw);
  const lines = body.split('\n');
  const blocks: EssayBlock[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim() || 'text';
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // consume closing ```
      blocks.push({type: 'code', language, code: codeLines.join('\n')});
      continue;
    }

    // Subheading
    if (trimmed.startsWith('## ')) {
      blocks.push({type: 'heading', text: trimmed.slice(3).trim()});
      i += 1;
      continue;
    }

    // Blockquote / Note
    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      const joined = quoteLines.join(' ').trim();
      const labeled = joined.match(/^\*\*([^*]+?):\*\*\s*(.+)$/);
      if (labeled) {
        blocks.push({type: 'note', label: labeled[1].trim(), text: labeled[2].trim()});
      } else {
        blocks.push({type: 'note', label: 'Note', text: joined});
      }
      continue;
    }

    // Bullet list
    if (trimmed.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({type: 'list', items});
      continue;
    }

    // Paragraph (join contiguous non-empty text lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('## ') &&
      !lines[i].trim().startsWith('> ') &&
      !lines[i].trim().startsWith('- ')
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({type: 'paragraph', text: paraLines.join(' ')});
    }
  }

  const wordCount = body.split(/\s+/).filter(Boolean).length;
  const parsedReadMinutes = Number(meta.readMinutes);

  return {
    frontmatter: {
      title: meta.title || 'Untitled',
      subtitle: meta.subtitle || '',
      date: meta.date || '2026-01-01',
      topic: parseTopic(meta.topic),
      readMinutes:
        Number.isFinite(parsedReadMinutes) && parsedReadMinutes > 0
          ? parsedReadMinutes
          : Math.max(1, Math.round(wordCount / 220)),
    },
    blocks,
  };
}
