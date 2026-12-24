import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { ASSETS, getAssetLqipStyle, getResponsiveSrcSet } from '../data/catalog';
import { UI } from '../data/i18n';
import { useHeroParallaxVar } from '../hooks/useParallax';
import { Language, StudioConfig } from '../types';

interface HeroRedlineProps {
  config: StudioConfig;
  language: Language;
  onStartCalculator: () => void;
  onViewCases: () => void;
  onViewServices: () => void;
}

export function HeroRedline({
  config,
  language,
  onStartCalculator,
  onViewCases,
  onViewServices,
}: HeroRedlineProps) {
  const t = UI[language].hero;
  const heroRef = useRef<HTMLElement>(null);
  useHeroParallaxVar(heroRef, 880);

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero-stage relative isolate flex min-h-[780px] w-full overflow-hidden bg-[#060607] lg:min-h-[min(900px,100svh)]"
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={ASSETS.finale}
          srcSet={getResponsiveSrcSet(ASSETS.finale)}
          sizes="100vw"
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="hero-visual-image absolute inset-0 h-full w-full object-cover object-[58%_center]"
          style={{
            ...getAssetLqipStyle(ASSETS.finale),
            transform: 'translate3d(0, calc(var(--sy, 0) * 0.08px), 0) scale(calc(1.04 + var(--sy, 0) * 0.00012))',
          }}
        />
        <div className="hero-visual-shade absolute inset-0" />
        <div className="hero-visual-redline absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[780px] w-full max-w-[1500px] flex-col justify-between px-5 pb-7 pt-24 sm:px-8 lg:min-h-[min(900px,100svh)] lg:px-12 lg:pb-9 lg:pt-28">
        <div className="flex items-center justify-between gap-5">
          <div className="hero-copy-enter flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 sm:text-[11px]">
            <span className="redline-rule" aria-hidden="true" />
            <span>{config.studioName}</span>
          </div>
          <div className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55 sm:flex">
            <span>{config.city}</span>
            <span className="h-px w-8 bg-white/35" />
            <span>Paint · Protection · Interior</span>
          </div>
        </div>

        <div className="relative grid w-full grid-cols-1 items-end gap-10 pb-8 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          <div className="lg:col-span-9">
            <p className="hero-copy-enter mb-5 max-w-[44ch] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF666B] sm:text-xs">
              {t.eyebrow}
            </p>
            <h1
              className="hero-title max-w-[12ch] font-masthead font-bold uppercase text-white"
              style={{
                fontSize: 'clamp(3.8rem, 8.2vw, 8.4rem)',
                lineHeight: 0.82,
                letterSpacing: '-0.035em',
                textWrap: 'balance',
              }}
            >
              {t.headline}
            </h1>

            <div className="mt-8 grid max-w-[980px] grid-cols-1 gap-7 border-t border-white/25 pt-5 sm:grid-cols-2 sm:items-end lg:mt-10">
              <p className="hero-copy-enter max-w-[38ch] text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {t.subhead}
              </p>

              <div className="hero-copy-enter flex flex-wrap items-center gap-x-7 gap-y-4 sm:justify-end">
                <button
                  type="button"
                  onClick={onStartCalculator}
                  className="btn-primary inline-flex min-h-[52px] cursor-pointer items-center gap-5 rounded-[2px] bg-[#F0161D] px-6 text-[11px] font-bold uppercase tracking-[0.12em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {t.ctaPrimary}
                  <ArrowUpRight className="btn-arrow h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onViewCases}
                  className="editorial-link min-h-[44px] cursor-pointer text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                >
                  {t.ctaSecondary}
                </button>
                <button
                  type="button"
                  onClick={onViewServices}
                  className="editorial-link min-h-[44px] cursor-pointer text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65"
                >
                  {language === 'ru' ? 'Услуги' : language === 'pl' ? 'Usługi' : 'Services'}
                </button>
              </div>
            </div>

            <p className="mt-4 max-w-[54ch] text-[10px] leading-relaxed text-white/45">
              {t.note}
            </p>
          </div>

          <div className="pointer-events-none absolute bottom-12 right-0 hidden flex-col items-end gap-4 lg:flex">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55 [writing-mode:vertical-rl]">
              Precision in every panel
            </span>
            <span className="h-20 w-px bg-gradient-to-b from-[#FF3038] to-transparent" />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">
            {language === 'ru' ? 'Точность в каждой детали' : language === 'pl' ? 'Precyzja w każdym detalu' : 'Precision in every detail'}
          </span>
          <span className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.15em] text-white/65">
            {language === 'ru' ? 'Листайте ниже' : language === 'pl' ? 'Przewiń niżej' : 'Scroll to explore'}
            <ArrowDown className="h-3.5 w-3.5 scroll-cue-arrow" />
          </span>
        </div>
      </div>
    </section>
  );
}
