import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { ASSETS } from '../data/catalog';
import { UI } from '../data/i18n';
import { useParallaxVar } from '../hooks/useParallax';
import { Language } from '../types';
import { MotionReveal } from './MotionReveal';

interface RedProcessSlabProps {
  language: Language;
}

const STAGE_IMAGES = [
  ASSETS.hero,
  ASSETS.correction,
  ASSETS.ppf,
  ASSETS.interior,
  ASSETS.complex,
];

export function RedProcessSlab({ language }: RedProcessSlabProps) {
  const p = UI[language].process;
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  useParallaxVar(sectionRef);

  const prev = () => setActiveIndex((i) => (i === 0 ? p.steps.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === p.steps.length - 1 ? 0 : i + 1));

  const progressPct = ((activeIndex + 1) / p.steps.length) * 100;

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#060607] px-3 py-8 sm:px-6 lg:px-10 lg:py-12">
      <MotionReveal>
      <div
        className="mx-auto max-w-[1380px] overflow-hidden rounded-[28px] bg-[#F0161D] px-6 py-12 text-white will-change-transform sm:px-10 sm:py-16 lg:rounded-[40px] lg:px-14 lg:py-20"
        style={{ transform: 'translate3d(0, calc(var(--p, 0) * -20px), 0)' }}
      >
        {/* Top split heading mirroring the bold red slab composition */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="max-w-[34ch] text-xs leading-relaxed text-white/85 sm:text-sm">
              {p.eyebrow} — {p.steps[activeIndex].desc}
            </p>
          </div>
          <div className="lg:col-span-7">
            <h2
              className="font-display font-normal tracking-[-0.04em] text-white"
              style={{
                fontSize: 'clamp(2.2rem, 4.4vw, 3.85rem)',
                lineHeight: 0.96,
                textWrap: 'balance',
              }}
            >
              {p.title}
            </h2>
          </div>
        </div>

        {/* Circular Studio Stage Medallions */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {p.steps.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex cursor-pointer flex-col items-center text-center will-change-transform focus-visible:outline-none"
                style={{
                  transform: `translate3d(0, calc(var(--p, 0) * ${idx % 2 === 0 ? -18 : 18}px), 0)`,
                }}
              >
                <div
                  className={`relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full border-2 transition-transform duration-200 ${
                    isActive
                      ? 'scale-[1.03] border-white'
                      : 'border-white/25 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={STAGE_IMAGES[idx]}
                    alt={step.title}
                    decoding="async"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity ${
                      isActive ? 'bg-black/20' : 'bg-[#6E0509]/45'
                    }`}
                  />
                </div>

                {/* Pill stage title label matching bold slab visual language */}
                <div
                  className={`mt-4 inline-flex min-h-[36px] items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'bg-white text-[#121418]'
                      : 'bg-[#A60A10] text-white'
                  }`}
                >
                  <span className="font-mono tabular-nums">{step.num}</span>
                  <span>{step.title}</span>
                </div>
                <p className="mt-2.5 max-w-[22ch] text-[11px] leading-relaxed text-white/85">
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Bottom Progress Bar + Circular Prev / Next Controls */}
        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="flex-1">
            <div className="font-mono text-xs text-white/85 tabular-nums">
              {activeIndex + 1}/{p.steps.length}
            </div>
            <div className="mt-2 h-[2px] w-full overflow-hidden bg-white/30">
              <div
                className="h-full w-full origin-left bg-white transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous stage"
              className="ui-press flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#121418] hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next stage"
              className="ui-press flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#121418] hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      </MotionReveal>
    </section>
  );
}
