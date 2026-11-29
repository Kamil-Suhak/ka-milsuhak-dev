import {EssayBlock, EssayTopic, parseMarkdownEssay} from '../lib/markdown';

export type {EssayBlock, EssayTopic};

export interface EssayEntry {
  slug: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  dateLabel: string;
  readMinutes: number;
  topic: EssayTopic;
  ogImage: string;
  blocks: EssayBlock[];
}

const rawMarkdownFiles = import.meta.glob<string>('../content/essays/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const ESSAYS: EssayEntry[] = Object.entries(rawMarkdownFiles)
  .map(([filePath, raw]) => {
    const fileName = filePath.split('/').pop() ?? '';
    const slug = fileName.replace(/\.md$/, '');
    const {frontmatter, blocks} = parseMarkdownEssay(raw);

    return {
      slug,
      title: frontmatter.title,
      subtitle: frontmatter.subtitle,
      publishedAt: frontmatter.date,
      dateLabel: frontmatter.date,
      readMinutes: frontmatter.readMinutes,
      topic: frontmatter.topic,
      ogImage: `/og/${slug}.svg`,
      blocks,
    };
  })
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
