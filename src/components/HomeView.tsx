import {useState} from 'react';
import {ArrowUpRight, Check, Copy} from 'lucide-react';
import {ESSAYS} from '../data/essays';
import {PROJECTS} from '../data/projects';
import {SITE_PROFILE} from '../data/site';
import {Route, routeToPath} from '../lib/router';

interface HomeViewProps {
  onNavigate: (route: Route) => void;
}

export function HomeView({onNavigate}: HomeViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const latestEssay = ESSAYS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_PROFILE.email}`;
    }
  };

  return (
    <main className="view-enter mx-auto max-w-3xl px-6 sm:px-10 min-h-[calc(100vh-4.25rem)] flex flex-col justify-between py-24 sm:py-32">
      {/* Lean upper statement surrounded by generous empty space */}
      <section aria-labelledby="home-heading" className="pt-4 sm:pt-12 max-w-xl">
        <h1
          id="home-heading"
          className="text-[clamp(1.75rem,3.1vw,2.35rem)] font-semibold tracking-[-0.025em] leading-[1.22] text-[#d5d6db]"
        >
          {SITE_PROFILE.headline}
        </h1>

        <p className="mt-4 text-[15.5px] leading-[1.7] text-[#8c8b94]">{SITE_PROFILE.bio}</p>
      </section>

      {/* Quiet pathways: Blog & Projects */}
      <section aria-label="Primary sections" className="my-20 sm:my-24 border-t border-[#464349]/55">
        <a
          href={routeToPath({view: 'blog'})}
          onClick={(e) => {
            e.preventDefault();
            onNavigate({view: 'blog'});
          }}
          className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-6 border-b border-[#464349]/55 transition-colors duration-150 hover:border-[#707587]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-display text-lg font-medium text-[#d5d6db] group-hover:text-white transition-colors">
              {SITE_PROFILE.blogName}
            </span>
            <span className="text-sm text-[#8c8b94]">blog</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#8c8b94]">
            <span className="truncate max-w-[260px] sm:max-w-xs group-hover:text-[#d5d6db] transition-colors">
              {latestEssay.title}
            </span>
            <span className="text-[#5a5c6b]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs tabular-nums text-[#707587] shrink-0">
              {ESSAYS.length} essays
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-[#5a5c6b] group-hover:text-[#d5d6db] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
              aria-hidden="true"
            />
          </div>
        </a>

        <a
          href={routeToPath({view: 'projects'})}
          onClick={(e) => {
            e.preventDefault();
            onNavigate({view: 'projects'});
          }}
          className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-6 border-b border-[#464349]/55 transition-colors duration-150 hover:border-[#707587]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-display text-lg font-medium text-[#d5d6db] group-hover:text-white transition-colors">
              projects
            </span>
            <span className="text-sm text-[#8c8b94]">apps & tools</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#8c8b94]">
            <span className="truncate max-w-[260px] sm:max-w-xs group-hover:text-[#d5d6db] transition-colors">
              pty-ring, omnispex, and more
            </span>
            <span className="text-[#5a5c6b]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs tabular-nums text-[#707587] shrink-0">
              {PROJECTS.length} repos
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-[#5a5c6b] group-hover:text-[#d5d6db] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
              aria-hidden="true"
            />
          </div>
        </a>
      </section>

      {/* Minimal Links & About Footer */}
      <footer aria-label="Links and site info" className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-sm text-[#8c8b94]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {SITE_PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noreferrer noopener' : undefined}
                className="quiet-link text-[#8c8b94] hover:text-[#d5d6db] whitespace-nowrap shrink-0"
              >
                {social.label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 text-[#8c8b94] hover:text-[#d5d6db] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copiedEmail ? 'copied email' : SITE_PROFILE.email}</span>
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-[#707587]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#5a5c6b]" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href={routeToPath({view: 'about'})}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({view: 'about'});
            }}
            className="quiet-link text-[#707587] hover:text-[#d5d6db] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            about this site
          </a>
        </div>
      </footer>
    </main>
  );
}
