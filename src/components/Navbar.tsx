import {Fragment, useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {SITE_PROFILE} from '../data/site';
import {Route, routeToPath} from '../lib/router';

interface NavbarProps {
  route: Route;
  onNavigate: (route: Route) => void;
}

export function Navbar({route, onNavigate}: NavbarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_PROFILE.email}`;
    }
  };

  const navItems: Array<{label: string; target: Route; active: boolean}> = [
    {
      label: 'home',
      target: {view: 'home'},
      active: route.view === 'home',
    },
    {
      label: 'projects',
      target: {view: 'projects'},
      active: route.view === 'projects' || route.view === 'project-detail',
    },
    {
      label: SITE_PROFILE.blogName,
      target: {view: 'blog'},
      active: route.view === 'blog' || route.view === 'blog-post',
    },
    {
      label: 'about',
      target: {view: 'about'},
      active: route.view === 'about',
    },
  ];

  return (
    <header className="w-full border-b border-[#464349]/45 bg-[#141418]/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={routeToPath({view: 'home'})}
          onClick={(e) => {
            e.preventDefault();
            onNavigate({view: 'home'});
          }}
          className="font-display text-[15px] font-semibold tracking-tight text-[#d5d6db] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          {SITE_PROFILE.wordmark}
        </a>

        {/* Zone 2: Concise single-line navigation links with dot separators */}
        <nav aria-label="Primary" className="flex items-center gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar">
          {navItems.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 && (
                <span className="text-[#5a5c6b] select-none shrink-0 text-sm" aria-hidden="true">
                  ·
                </span>
              )}
              <a
                href={routeToPath(item.target)}
                data-active={item.active ? 'true' : 'false'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.target);
                }}
                className={`quiet-link text-sm whitespace-nowrap shrink-0 py-1 ${
                  item.active ? 'text-[#d5d6db] font-medium' : 'text-[#8c8b94] hover:text-[#d5d6db]'
                }`}
              >
                {item.label}
              </a>
            </Fragment>
          ))}
        </nav>

        {/* Zone 3: Single primary contact action */}
        <button
          type="button"
          onClick={handleCopyEmail}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[#d5d6db] bg-[#1b1a20] border border-[#464349]/70 rounded-md hover:border-[#707587] hover:bg-[#222128] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={`Copy email address ${SITE_PROFILE.email}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#707587]" aria-hidden="true" />
              <span>copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#8c8b94]" aria-hidden="true" />
              <span>{SITE_PROFILE.email}</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
