import { useRef } from 'react';
import { ASSETS, getAssetLqipStyle, getResponsiveSrcSet } from '../data/catalog';
import { useParallaxVar } from '../hooks/useParallax';
import { UI } from '../data/i18n';
import { Language, StudioConfig } from '../types';
import { MotionReveal } from './MotionReveal';

interface PositioningBandProps {
  config: StudioConfig;
  language: Language;
}

export function PositioningBand({ config, language }: PositioningBandProps) {
  const t = UI[language].positioning;
  const sectionRef = useRef<HTMLElement>(null);
  useParallaxVar(sectionRef);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#EAE8E2] py-20 text-[#171719] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="relative z-10 lg:col-span-5">
            <MotionReveal>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#77736F]">
                <span className="h-px w-8 bg-[#F0161D]" aria-hidden="true" />
                <span>{t.eyebrow}</span>
              </div>

              <h2
                className="mt-6 max-w-[11ch] font-masthead font-bold uppercase tracking-[-0.035em] text-[#171719]"
                style={{
                  fontSize: 'clamp(2.8rem, 5.2vw, 5.5rem)',
                  lineHeight: 0.88,
                  textWrap: 'balance',
                }}
              >
                {t.headline}
              </h2>

              <p className="mt-7 max-w-[43ch] text-sm leading-relaxed text-[#55565A] sm:text-base">
                {t.body}
              </p>

              <div className="mt-10 flex items-center gap-4 border-t border-[#171719]/20 pt-4">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F0161D]">
                  {config.priceVersion}
                </span>
                <span className="h-px w-12 bg-[#171719]/25" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736F]">
                  {language === 'ru' ? 'Прозрачный расчёт' : language === 'pl' ? 'Przejrzysta wycena' : 'Transparent estimate'}
                </span>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delayMs={100} className="relative lg:col-span-7">
            <div className="approach-image-frame relative min-h-[360px] overflow-hidden sm:min-h-[470px] lg:min-h-[590px]">
              <div
                className="parallax-photo-layer absolute inset-[-28px] will-change-transform"
                style={{ transform: 'translate3d(0, calc(var(--p, 0) * -26px), 0) scale(1.08)' }}
              >
                <img
                  src={ASSETS.correction}
                  srcSet={getResponsiveSrcSet(ASSETS.correction)}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  alt={language === 'ru' ? 'Мастер выполняет коррекцию лакокрасочного покрытия' : language === 'pl' ? 'Detailer wykonuje korektę lakieru' : 'Detailer performing paint correction'}
                  decoding="async"
                  loading="lazy"
                  style={getAssetLqipStyle(ASSETS.correction)}
                  className="motion-media h-full w-full object-cover object-[53%_center]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/75 via-transparent to-[#090A0B]/5" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-5 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/65">
                    {language === 'ru' ? 'Рабочий процесс' : language === 'pl' ? 'Proces pracy' : 'Workshop process'}
                  </span>
                  <p className="mt-1 max-w-[24ch] font-masthead text-xl font-bold uppercase leading-none text-white sm:text-2xl">
                    {language === 'ru' ? 'Контроль каждого слоя' : language === 'pl' ? 'Kontrola każdej warstwy' : 'Control every layer'}
                  </p>
                </div>
                <span className="hidden border border-white/35 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white sm:block">
                  {config.studioName}
                </span>
              </div>
              <span className="absolute right-0 top-0 h-20 w-20 border-r border-t border-[#F0161D] sm:h-28 sm:w-28" aria-hidden="true" />
            </div>
          </MotionReveal>
        </div>

        <div className="mt-16 grid grid-cols-1 border-y border-[#171719]/20 sm:grid-cols-3">
          {t.points.map((point, index) => (
            <MotionReveal
              key={point.num}
              delayMs={index * 70}
              className={"approach-point py-6 sm:py-7 " + (index > 0 ? 'border-t border-[#171719]/20 sm:border-l sm:border-t-0 sm:pl-7' : '') + (index < 2 ? ' sm:pr-7' : '')}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] font-semibold text-[#F0161D]">{point.num}</span>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-[#171719]">
                  {point.title}
                </h3>
              </div>
              <p className="mt-3 max-w-[34ch] pl-8 text-xs leading-relaxed text-[#66666A] sm:text-[13px]">
                {point.desc}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
