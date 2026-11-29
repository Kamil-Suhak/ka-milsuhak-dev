import {useState} from 'react';
import {ArrowUpRight, Check, Copy} from 'lucide-react';
import {SITE_PROFILE} from '../data/site';

export function AboutView() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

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
    <main className="view-enter mx-auto max-w-3xl px-6 sm:px-10 py-16 sm:py-24">
      <header className="max-w-2xl">
        <h1 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#d5d6db]">
          about
        </h1>
        <p className="mt-4 text-[15.5px] leading-[1.78] text-[#8c8b94]">
          {SITE_PROFILE.about.statement}
        </p>
      </header>

      {/* Quiet Now section */}
      <section className="mt-14 pt-10 border-t border-[#464349]/50">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="text-base font-semibold text-[#d5d6db]">now</h2>
          <span className="font-mono text-xs tabular-nums text-[#5a5c6b]">
            updated {SITE_PROFILE.about.now.updated}
          </span>
        </div>
        <p className="text-[15px] leading-[1.75] text-[#8c8b94] max-w-2xl">
          {SITE_PROFILE.about.now.text}
        </p>
      </section>

      {/* Minimal Uses / Daily setup */}
      <section className="mt-14 pt-10 border-t border-[#464349]/50">
        <h2 className="text-base font-semibold text-[#d5d6db] mb-6">uses</h2>
        <div className="divide-y divide-[#464349]/40">
          {SITE_PROFILE.about.uses.map((item) => (
            <div
              key={item.category}
              className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-8"
            >
              <span className="text-sm text-[#8c8b94] shrink-0">{item.category}</span>
              <span className="text-sm text-[#d5d6db] sm:text-right">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Design Principles */}
      <section className="mt-14 pt-10 border-t border-[#464349]/50">
        <h2 className="text-base font-semibold text-[#d5d6db] mb-6">design posture</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
          {SITE_PROFILE.about.principles.map((item) => (
            <div key={item.title}>
              <h3 className="text-sm font-medium text-[#d5d6db]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-[1.68] text-[#8c8b94]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Ebony Slate Palette */}
      <section className="mt-14 pt-10 border-t border-[#464349]/50">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="text-base font-semibold text-[#d5d6db]">ebony slate palette</h2>
          <span className="text-xs text-[#5a5c6b]">Click any swatch to copy hex</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SITE_PROFILE.about.palette.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group flex items-center gap-4 p-3 rounded-lg border border-[#464349]/55 bg-[#1b1a20]/60 hover:border-[#707587] hover:bg-[#1b1a20] transition-colors text-left cursor-pointer"
              >
                <span
                  className="w-10 h-10 rounded-md border border-[#d5d6db]/15 shrink-0"
                  style={{backgroundColor: swatch.hex}}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#d5d6db] truncate">
                      {swatch.name}
                    </span>
                    <span className="font-mono text-xs text-[#707587] shrink-0 inline-flex items-center gap-1">
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        swatch.hex
                      )}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#8c8b94] truncate">{swatch.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography */}
      <section className="mt-14 pt-10 border-t border-[#464349]/50">
        <h2 className="text-base font-semibold text-[#d5d6db] mb-6">typography</h2>
        <div className="divide-y divide-[#464349]/40">
          {SITE_PROFILE.about.typography.map((font) => (
            <div
              key={font.family}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-8"
            >
              <span className="text-sm font-medium text-[#d5d6db] shrink-0">{font.family}</span>
              <span className="text-sm text-[#8c8b94] sm:text-right">{font.usage}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Elsewhere / Links */}
      <section className="mt-14 pt-10 border-t border-[#464349]/50">
        <h2 className="text-base font-semibold text-[#d5d6db] mb-6">elsewhere</h2>
        <div className="divide-y divide-[#464349]/40">
          <div className="py-3.5 flex items-center justify-between gap-4">
            <span className="text-sm text-[#8c8b94]">Email</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 text-sm text-[#d5d6db] hover:text-white transition-colors cursor-pointer"
            >
              <span>{copiedEmail ? 'Copied to clipboard' : SITE_PROFILE.email}</span>
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-[#707587]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#5a5c6b]" aria-hidden="true" />
              )}
            </button>
          </div>

          {SITE_PROFILE.socials.map((social) => (
            <div key={social.label} className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-sm text-[#8c8b94]">{social.label}</span>
              <a
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noreferrer noopener' : undefined}
                className="quiet-link inline-flex items-center gap-1.5 text-sm text-[#d5d6db]"
              >
                <span>{social.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#5a5c6b]" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
