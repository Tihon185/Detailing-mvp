import { ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { useParallaxVar } from '../hooks/useParallax';
import { ASSETS, getAssetLqipStyle, getResponsiveSrcSet } from '../data/catalog';
import { UI } from '../data/i18n';
import { Language } from '../types';
import { MotionReveal } from './MotionReveal';

interface RedProcessSlabProps {
  language: Language;
}

const STAGE_IMAGES = [
  ASSETS.hero,
  ASSETS.correction,
  ASSETS.complex,
  ASSETS.ppf,
  ASSETS.finale,
];

export function RedProcessSlab({ language }: RedProcessSlabProps) {
  const p = UI[language].process;
  const sectionRef = useRef<HTMLElement>(null);
  useParallaxVar(sectionRef);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = p.steps[activeIndex];

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#121315] py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="grid grid-cols-1 gap-7 border-b border-white/15 pb-8 lg:grid-cols-12 lg:items-end lg:pb-10">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A4A7AC]">
                <span className="h-px w-8 bg-[#F0161D]" aria-hidden="true" />
                <span>{p.eyebrow}</span>
              </div>
            </div>
            <h2
              className="max-w-[13ch] font-masthead text-4xl font-bold uppercase leading-[0.88] tracking-[-0.03em] text-white sm:text-5xl lg:col-span-8 lg:text-7xl"
              style={{ textWrap: 'balance' }}
            >
              {p.title}
            </h2>
          </div>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-9 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="border-t border-white/20">
              {p.steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={"process-step group flex min-h-[76px] w-full cursor-pointer items-center gap-4 border-b border-white/15 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF1219] " + (isActive ? 'text-white' : 'text-white/45 hover:text-white/80')}
                  >
                    <span className={"w-9 shrink-0 font-mono text-[11px] font-semibold tabular-nums " + (isActive ? 'text-[#FF595E]' : 'text-white/35')}>
                      {step.num}
                    </span>
                    <span className="min-w-0 flex-1 font-masthead text-xl font-bold uppercase leading-none tracking-[-0.015em] sm:text-2xl">
                      {step.title}
                    </span>
                    <ChevronRight className={"h-4 w-4 shrink-0 transition-transform duration-300 " + (isActive ? 'translate-x-0 text-[#FF595E]' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70')} />
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <div className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#FF595E]">
                {language === 'ru' ? 'Этап' : language === 'pl' ? 'Etap' : 'Stage'} {String(activeIndex + 1).padStart(2, '0')} / {String(p.steps.length).padStart(2, '0')}
              </div>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#B9BCC1]">
                {activeStep.desc}
              </p>
              <div className="mt-6 h-px w-full bg-white/15">
                <div
                  className="h-px bg-[#F0161D] transition-transform duration-500 ease-out"
                  style={{ width: '100%', transform: 'scaleX(' + ((activeIndex + 1) / p.steps.length) + ')', transformOrigin: 'left' }}
                />
              </div>
            </div>
          </div>

          <MotionReveal delayMs={80} className="relative lg:col-span-8">
            <div className="process-image-stage relative min-h-[390px] overflow-hidden bg-[#080809] sm:min-h-[500px] lg:min-h-[620px]">
              <div
                className="process-parallax-layer absolute inset-[-30px] will-change-transform"
                style={{ transform: 'translate3d(0, calc(var(--p, 0) * -26px), 0) scale(1.08)' }}
              >
                <img
                  key={activeIndex}
                  src={STAGE_IMAGES[activeIndex] ?? ASSETS.complex}
                  srcSet={getResponsiveSrcSet(STAGE_IMAGES[activeIndex] ?? ASSETS.complex)}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  alt={activeStep.title}
                  decoding="async"
                  loading="lazy"
                  fetchPriority="low"
                  style={getAssetLqipStyle(STAGE_IMAGES[activeIndex] ?? ASSETS.complex)}
                  className="process-stage-image absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/85 via-[#060607]/10 to-[#060607]/5" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 sm:p-8 lg:p-10">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/65">
                    {language === 'ru' ? 'Последовательность работ' : language === 'pl' ? 'Kolejność prac' : 'Workshop sequence'}
                  </span>
                  <h3 className="mt-2 max-w-[15ch] font-masthead text-3xl font-bold uppercase leading-[0.9] text-white sm:text-4xl lg:text-5xl">
                    {activeStep.title}
                  </h3>
                </div>
                <span className="font-masthead text-[5rem] font-bold leading-[0.75] tracking-[-0.07em] text-white/20 sm:text-[7rem] lg:text-[9rem]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
              </div>
              <span className="absolute right-0 top-0 h-16 w-16 border-r border-t border-[#F0161D] sm:h-24 sm:w-24" aria-hidden="true" />
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
