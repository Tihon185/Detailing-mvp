import { useRef } from 'react';
import { UI } from '../data/i18n';
import { useParallaxVar } from '../hooks/useParallax';
import { Language, StudioConfig } from '../types';
import { MotionReveal } from './MotionReveal';

interface PositioningBandProps {
  config: StudioConfig;
  language: Language;
}

export function PositioningBand({ config, language }: PositioningBandProps) {
  const t = UI[language].positioning;
  const activeCount = config.services.filter((s) => s.active).length;
  const sectionRef = useRef<HTMLElement>(null);
  useParallaxVar(sectionRef);

  const facts =
    language === 'ru'
      ? [
          { num: String(config.vehicleClasses.length), label: 'Классы кузова (S–V)' },
          { num: String(config.vehicleLookup.length), label: 'Моделей в справочнике' },
          { num: String(activeCount), label: 'Направлений услуг' },
        ]
      : language === 'pl'
        ? [
            { num: String(config.vehicleClasses.length), label: 'Klasy nadwozia (S–V)' },
            { num: String(config.vehicleLookup.length), label: 'Modeli w bazie' },
            { num: String(activeCount), label: 'Kierunków usług' },
          ]
        : [
            { num: String(config.vehicleClasses.length), label: 'Vehicle classes (S–V)' },
            { num: String(config.vehicleLookup.length), label: 'Mapped car models' },
            { num: String(activeCount), label: 'Service directions' },
          ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#060607] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="crimson-pool left-1/4 top-1/2 h-[480px] w-[720px] opacity-75 will-change-transform"
        style={{
          transform:
            'translate3d(calc(var(--p, 0) * 85px), calc(-50% + var(--p, 0) * -65px), 0)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div
            className="lg:col-span-6 will-change-transform"
            style={{ transform: 'translate3d(0, calc(var(--p, 0) * -22px), 0)' }}
          >
            <MotionReveal>
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9FA3A9]">
                <span className="redline-rule" aria-hidden="true" />
                <span>{t.eyebrow}</span>
              </div>
              <h2
                className="mt-4 font-display font-medium tracking-[-0.035em] text-white"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                  lineHeight: 1.04,
                  textWrap: 'balance',
                }}
              >
                {t.headline}
              </h2>
            </MotionReveal>
          </div>

          <div
            className="lg:col-span-5 lg:col-start-8 lg:pt-7 will-change-transform"
            style={{ transform: 'translate3d(0, calc(var(--p, 0) * 28px), 0)' }}
          >
            <MotionReveal delayMs={90}>
              <p className="max-w-[48ch] text-sm leading-relaxed text-[#A9B0B7] sm:text-base">
                {t.body}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/[0.1] pt-6">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <div className="font-masthead text-2xl font-bold leading-none text-white tabular-nums sm:text-3xl">
                      {fact.num}
                    </div>
                    <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[#9FA3A9] sm:text-[11px]">
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
