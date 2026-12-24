import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI } from '../data/i18n';
import { Language } from '../types';

interface HeaderProps {
  studioName: string;
  language: Language;
  onScrollToSection: (sectionId?: string) => void;
}

export function Header({
  studioName,
  language,
  onScrollToSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = UI[language].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  const solid = scrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        solid
          ? 'border-b border-white/[0.1] bg-[#060607]/95 backdrop-blur-sm'
          : 'border-b border-transparent bg-gradient-to-b from-[#060607]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line studio wordmark */}
        <button
          type="button"
          onClick={() => go('top')}
          className="cursor-pointer font-masthead text-sm font-bold uppercase tracking-[0.04em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
        >
          {studioName}
        </button>

        {/* Zone 2: Pure client-facing navigation (admin panel separated on its own route) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.08em] text-[#D3D6DB]">
          <button
            type="button"
            onClick={() => go('services')}
            className="cursor-pointer border-b border-transparent py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#FF1219] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
          >
            {t.services}
          </button>
          <button
            type="button"
            onClick={() => go('calculator')}
            className="cursor-pointer border-b border-transparent py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#FF1219] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
          >
            {t.calculator}
          </button>
          <button
            type="button"
            onClick={() => go('cases')}
            className="cursor-pointer border-b border-transparent py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#FF1219] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
          >
            {t.cases}
          </button>
          <button
            type="button"
            onClick={() => go('faq')}
            className="cursor-pointer border-b border-transparent py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#FF1219] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
          >
            {t.faq}
          </button>
        </nav>

        {/* Zone 3: Shimmer Signal Crimson pill CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => go('calculator')}
            className="btn-primary hidden sm:inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-3 rounded-[2px] bg-[#F0161D] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {t.cta}
            <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/[0.1] bg-[#060607] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {[
              { label: t.services, id: 'services' },
              { label: t.calculator, id: 'calculator' },
              { label: t.cases, id: 'cases' },
              { label: t.faq, id: 'faq' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.id)}
                className="flex min-h-[44px] items-center text-left text-sm font-medium text-white hover:text-[#FF595E]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('calculator')}
              className="btn-primary mt-2 inline-flex min-h-[46px] items-center justify-between gap-3 bg-[#F0161D] px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-white"
            >
              {t.cta}
              <ArrowUpRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
