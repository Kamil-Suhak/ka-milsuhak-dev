import {useEffect, useMemo, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, Copy, Link2, Rss, Search, X} from 'lucide-react';
import {ESSAYS, EssayBlock, EssayTopic} from '../data/essays';
import {SITE_PROFILE} from '../data/site';
import {parseInlineMarkdown} from '../lib/markdown';
import {Route, routeToPath} from '../lib/router';

interface BlogIndexProps {
  onNavigate: (route: Route) => void;
}

const TOPICS: Array<'All' | EssayTopic> = ['All', 'Systems', 'Craft', 'Notes'];

function InlineText({text}: {text: string}) {
  const segments = parseInlineMarkdown(text);
  return (
    <>
      {segments.map((seg, idx) => {
        switch (seg.type) {
          case 'code':
            return (
              <code
                key={idx}
                className="font-mono text-[0.88em] text-[#d5d6db] bg-[#1f1e26] border border-[#464349]/50 rounded px-1.5 py-0.5"
              >
                {seg.value}
              </code>
            );
          case 'strong':
            return (
              <strong key={idx} className="font-medium text-[#d5d6db]">
                {seg.value}
              </strong>
            );
          case 'em':
            return (
              <em key={idx} className="italic text-[#d5d6db]/95">
                {seg.value}
              </em>
            );
          case 'link':
            return (
              <a
                key={idx}
                href={seg.href}
                target={seg.href.startsWith('http') ? '_blank' : undefined}
                rel={seg.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                className="quiet-link text-[#d5d6db]"
              >
                {seg.label}
              </a>
            );
          default:
            return <span key={idx}>{seg.value}</span>;
        }
      })}
    </>
  );
}

export function BlogIndexView({onNavigate}: BlogIndexProps) {
  const [selectedTopic, setSelectedTopic] = useState<'All' | EssayTopic>('All');
  const [query, setQuery] = useState('');

  const filteredEssays = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return ESSAYS.filter((essay) => {
      const matchesTopic = selectedTopic === 'All' || essay.topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!normalized) return true;
      return (
        essay.title.toLowerCase().includes(normalized) ||
        essay.subtitle.toLowerCase().includes(normalized) ||
        essay.topic.toLowerCase().includes(normalized)
      );
    });
  }, [selectedTopic, query]);

  const hasFilters = selectedTopic !== 'All' || query.trim().length > 0;

  return (
    <main className="view-enter mx-auto max-w-3xl px-6 sm:px-10 py-16 sm:py-24">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-[clamp(1.85rem,3.2vw,2.45rem)] font-semibold tracking-[-0.025em] text-[#d5d6db]">
            {SITE_PROFILE.blogName}
          </h1>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#8c8b94]">
            {SITE_PROFILE.blogTagline}
          </p>
        </div>

        <a
          href={SITE_PROFILE.rssHref}
          className="quiet-link inline-flex items-center gap-1.5 text-xs text-[#707587] hover:text-[#d5d6db] whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Rss className="w-3.5 h-3.5" aria-hidden="true" />
          <span>rss feed</span>
        </a>
      </header>

      {/* Topic filter tabs & quiet search */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#464349]/50 pb-4">
        <div role="tablist" aria-label="Filter essays by topic" className="flex items-center gap-1.5">
          {TOPICS.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#222128] text-[#d5d6db] border border-[#707587]/70'
                    : 'text-[#8c8b94] border border-transparent hover:text-[#d5d6db] hover:bg-[#1b1a20]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search
            className="w-3.5 h-3.5 text-[#5a5c6b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter essays..."
            aria-label="Filter essays by keyword"
            className="w-full bg-[#1b1a20] border border-[#464349]/65 rounded-md pl-8 pr-8 py-1.5 text-xs text-[#d5d6db] placeholder:text-[#5a5c6b] focus:border-[#707587] focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#8c8b94] hover:text-[#d5d6db] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Chronological Essay Index */}
      {filteredEssays.length === 0 ? (
        <div className="py-20 text-center border-b border-[#464349]/45">
          <p className="text-sm text-[#8c8b94]">No essays match your current filter.</p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedTopic('All');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-[#d5d6db] bg-[#1b1a20] border border-[#464349] rounded-md hover:border-[#707587] transition-colors cursor-pointer"
            >
              Clear filter
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-[#464349]/45">
          {filteredEssays.map((essay) => (
            <article key={essay.slug} className="group">
              <a
                href={routeToPath({view: 'blog-post', slug: essay.slug})}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({view: 'blog-post', slug: essay.slug});
                }}
                className="block py-7 transition-colors duration-150"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold tracking-tight text-[#d5d6db] group-hover:text-white transition-colors">
                    {essay.title}
                  </h2>
                  <time
                    dateTime={essay.publishedAt}
                    className="font-mono text-xs tabular-nums text-[#707587] shrink-0"
                  >
                    {essay.dateLabel}
                  </time>
                </div>

                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#8c8b94] max-w-2xl">
                  {essay.subtitle}
                </p>

                <p className="mt-3 text-xs text-[#5a5c6b] tabular-nums">
                  <span>{essay.topic}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{essay.readMinutes} min read</span>
                </p>
              </a>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

interface CodeBlockProps {
  language: string;
  code: string;
}

function CodeBlock({language, code}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <figure className="my-8 rounded-lg border border-[#464349]/60 bg-[#18171c] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#464349]/45 text-xs text-[#8c8b94]">
        <span className="font-mono text-[11px] text-[#707587]">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-[11px] text-[#8c8b94] hover:text-[#d5d6db] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#707587]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-[13px] leading-[1.65] font-mono text-[#d5d6db]">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function renderBlock(block: EssayBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="text-[16px] leading-[1.8] text-[#d5d6db]/90">
          <InlineText text={block.text} />
        </p>
      );
    case 'heading':
      return (
        <h2 key={index} className="pt-6 text-xl font-semibold tracking-tight text-[#d5d6db]">
          {block.text}
        </h2>
      );
    case 'code':
      return <CodeBlock key={index} language={block.language} code={block.code} />;
    case 'note':
      return (
        <aside
          key={index}
          className="my-7 rounded-lg border border-[#464349]/60 bg-[#1b1a20] px-5 py-4"
        >
          <p className="text-xs font-medium text-[#707587] mb-1.5">{block.label}</p>
          <p className="text-[14.5px] leading-[1.72] text-[#8c8b94]">
            <InlineText text={block.text} />
          </p>
        </aside>
      );
    case 'list':
      return (
        <ul key={index} className="my-5 space-y-3 text-[15.5px] leading-[1.75] text-[#d5d6db]/88">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-3 w-1.5 h-px bg-[#707587] shrink-0" aria-hidden="true" />
              <span>
                <InlineText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

interface BlogPostProps {
  slug: string;
  onNavigate: (route: Route) => void;
}

export function BlogPostView({slug, onNavigate}: BlogPostProps) {
  const [progress, setProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const essayIndex = ESSAYS.findIndex((item) => item.slug === slug);
  const essay = essayIndex >= 0 ? ESSAYS[essayIndex] : undefined;
  const newerEssay = essayIndex > 0 ? ESSAYS[essayIndex - 1] : undefined;
  const olderEssay =
    essayIndex >= 0 && essayIndex < ESSAYS.length - 1 ? ESSAYS[essayIndex + 1] : undefined;

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, {passive: true});
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  if (!essay) {
    return (
      <main className="view-enter mx-auto max-w-3xl px-6 sm:px-10 py-24">
        <p className="text-sm text-[#8c8b94]">Essay not found.</p>
        <button
          type="button"
          onClick={() => onNavigate({view: 'blog'})}
          className="mt-6 inline-flex items-center gap-2 text-sm text-[#d5d6db] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#707587]" aria-hidden="true" />
          <span>back to {SITE_PROFILE.blogName}</span>
        </button>
      </main>
    );
  }

  return (
    <>
      {/* Subtle 2px reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[2px] bg-transparent z-30 pointer-events-none"
      >
        <div
          className="h-full bg-[#707587] origin-left transition-transform duration-75"
          style={{transform: `scaleX(${progress})`}}
        />
      </div>

      <article className="view-enter mx-auto max-w-[65ch] px-6 sm:px-8 py-14 sm:py-20">
        <div className="flex items-center justify-between gap-4 mb-12">
          <button
            type="button"
            onClick={() => onNavigate({view: 'blog'})}
            className="inline-flex items-center gap-2 text-sm text-[#8c8b94] hover:text-[#d5d6db] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{SITE_PROFILE.blogName}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 text-xs text-[#8c8b94] hover:text-[#d5d6db] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#707587]" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5 text-[#5a5c6b]" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>

        <header className="pb-10 border-b border-[#464349]/50">
          <p className="text-xs text-[#8c8b94] tabular-nums">
            <time dateTime={essay.publishedAt} className="font-mono text-[#707587]">
              {essay.dateLabel}
            </time>
            <span className="mx-2 text-[#5a5c6b]" aria-hidden="true">
              ·
            </span>
            <span>{essay.topic}</span>
            <span className="mx-2 text-[#5a5c6b]" aria-hidden="true">
              ·
            </span>
            <span>{essay.readMinutes} min read</span>
          </p>

          <h1 className="mt-4 text-[clamp(1.85rem,3.4vw,2.45rem)] font-semibold tracking-[-0.025em] leading-[1.2] text-[#d5d6db]">
            {essay.title}
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#8c8b94]">{essay.subtitle}</p>
        </header>

        <div className="mt-10 space-y-6">
          {essay.blocks.map((block, index) => renderBlock(block, index))}
        </div>

        {/* Previous / Next essay navigation */}
        <nav
          aria-label="Adjacent essays"
          className="mt-16 pt-8 border-t border-[#464349]/50 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <div>
            {olderEssay && (
              <a
                href={routeToPath({view: 'blog-post', slug: olderEssay.slug})}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({view: 'blog-post', slug: olderEssay.slug});
                }}
                className="group block"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#707587]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#d5d6db] group-hover:text-white transition-colors">
                  {olderEssay.title}
                </p>
              </a>
            )}
          </div>

          <div className="sm:text-right">
            {newerEssay && (
              <a
                href={routeToPath({view: 'blog-post', slug: newerEssay.slug})}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({view: 'blog-post', slug: newerEssay.slug});
                }}
                className="group block"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#707587]">
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#d5d6db] group-hover:text-white transition-colors">
                  {newerEssay.title}
                </p>
              </a>
            )}
          </div>
        </nav>
      </article>
    </>
  );
}
