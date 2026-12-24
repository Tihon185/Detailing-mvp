import { Lock } from 'lucide-react';
import { UI } from '../data/i18n';
import { Language, StudioConfig } from '../types';

interface FooterProps {
  config: StudioConfig;
  language: Language;
  onScrollToSection: (sectionId?: string) => void;
  onOpenAdminRoute: () => void;
  onOpenPrivacy: () => void;
}

export function Footer({
  config,
  language,
  onScrollToSection,
  onOpenAdminRoute,
  onOpenPrivacy,
}: FooterProps) {
  const t = UI[language];

  return (
    <footer className="border-t border-white/[0.08] bg-[#060607] py-16 text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left bold statement + rounded shimmer CTA + wordmark */}
          <div className="lg:col-span-5">
            <h2
              className="font-display font-normal tracking-[-0.04em] text-white"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                lineHeight: 1.02,
                textWrap: 'balance',
              }}
            >
              {t.footer.tagline}
            </h2>
            <button
              type="button"
              onClick={() => onScrollToSection('calculator')}
              className="btn-crimson mt-6 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#FF1219] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t.nav.calculator}
            </button>
            <div className="mt-10 font-masthead text-sm font-bold uppercase tracking-[0.08em] text-white">
              {config.studioName}
            </div>
          </div>

          {/* Right minimalist Main / Additional columns (client-only links) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-7 lg:pl-12">
            <div>
              <div className="font-display text-2xl font-normal text-white/35">Main</div>
              <ul className="mt-5 space-y-2.5 text-xs uppercase tracking-[0.08em] text-[#9FA3A9]">
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('top')}
                    className="ui-press cursor-pointer py-1 hover:text-white"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('services')}
                    className="ui-press cursor-pointer py-1 hover:text-white"
                  >
                    {t.nav.services}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('calculator')}
                    className="ui-press cursor-pointer py-1 hover:text-white"
                  >
                    {t.nav.calculator}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('cases')}
                    className="ui-press cursor-pointer py-1 hover:text-white"
                  >
                    {t.nav.cases}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('faq')}
                    className="ui-press cursor-pointer py-1 hover:text-white"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="font-display text-2xl font-normal text-white/35">Additional</div>
                <ul className="mt-5 space-y-2.5 text-xs uppercase tracking-[0.08em] text-[#9FA3A9]">
                  <li>
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="ui-press cursor-pointer py-1 underline decoration-white/25 underline-offset-4 hover:text-white"
                    >
                      {t.footer.privacy}
                    </button>
                  </li>
                </ul>
              </div>

              <div className="mt-8 space-y-1.5 text-xs text-[#9FA3A9]">
                <div className="text-white">{config.address}</div>
                <div>{config.workingHours}</div>
                <div className="font-mono">{config.email}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#7B828A]">
          <span>© 2026 {config.studioName}</span>
          <div className="flex flex-wrap items-center gap-5">
            <span>{t.footer.rights}</span>
            <button
              type="button"
              onClick={onOpenAdminRoute}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[#6B7078] transition-colors hover:text-white"
            >
              <Lock className="h-3 w-3" />
              <span>{t.nav.admin} (#/admin)</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
