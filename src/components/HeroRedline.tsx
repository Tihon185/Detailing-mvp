import { ArrowUpRight, Calculator, Camera, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import { ASSETS } from '../data/catalog';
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

const CALLOUT_COPY = {
  en: {
    cardTitle: 'S–V Pricing',
    cardText:
      'Honest class-based tariffs for compacts, sedans, SUVs, and vans — fixed, from, range, or after inspection.',
    cardBtn: 'Services & prices',
    pillars: [
      {
        icon: Calculator,
        title: '5-Step Estimate',
        desc: 'Pick your goal, car model, condition, and services with live totals.',
      },
      {
        icon: ShieldCheck,
        title: 'Locked Scope',
        desc: 'Every request keeps the exact tariff version and work list submitted.',
      },
      {
        icon: Camera,
        title: 'Photo Pre-Check',
        desc: 'Attach photos so specialists confirm correction depth before arrival.',
      },
    ],
  },
  pl: {
    cardTitle: 'Cennik S–V',
    cardText:
      'Uczciwe taryfy według klasy auta: kompakty, sedany, SUV-y i vany — stała cena, od, zakres lub oględziny.',
    cardBtn: 'Usługi i ceny',
    pillars: [
      {
        icon: Calculator,
        title: 'Wycena w 5 krokach',
        desc: 'Wybierz cel, model auta, stan lakieru i zakres prac na żywo.',
      },
      {
        icon: ShieldCheck,
        title: 'Stały zakres prac',
        desc: 'Każde zgłoszenie zachowuje dokładny cennik z chwili wysyłki.',
      },
      {
        icon: Camera,
        title: 'Ocena ze zdjęć',
        desc: 'Dodaj zdjęcia, aby potwierdzić głębokość korekty przed wizytą.',
      },
    ],
  },
  ru: {
    cardTitle: 'Прайс S–V',
    cardText:
      'Честные тарифы по классу кузова (компакты, седаны, SUV, вэны) — фиксированная цена, от, диапазон или осмотр.',
    cardBtn: 'Услуги и цены',
    pillars: [
      {
        icon: Calculator,
        title: 'Расчёт за 5 шагов',
        desc: 'Подбор по задаче, модели авто, состоянию ЛКП и нужным работам.',
      },
      {
        icon: ShieldCheck,
        title: 'Фиксация сметы',
        desc: 'Заявка сохраняет точную версию прайса и согласованный состав.',
      },
      {
        icon: Camera,
        title: 'Оценка по фото',
        desc: 'Загрузите фото, чтобы уточнить глубину полировки до визита.',
      },
    ],
  },
};

export function HeroRedline({
  config,
  language,
  onStartCalculator,
  onViewCases,
  onViewServices,
}: HeroRedlineProps) {
  const t = UI[language].hero;
  const c = CALLOUT_COPY[language];
  const heroRef = useRef<HTMLElement>(null);
  useHeroParallaxVar(heroRef, 960);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex w-full flex-col justify-center overflow-hidden bg-[#060607] pt-20 pb-10 lg:h-[100svh] lg:min-h-[660px] lg:max-h-[880px] lg:pt-16 lg:pb-0"
    >
      {/* Subtle deep crimson floor light drifting slowly downward (compositor-only) */}
      <div
        aria-hidden="true"
        className="crimson-pool bottom-[-140px] left-1/2 h-[420px] w-[960px] opacity-60 will-change-transform"
        style={{
          transform:
            'translate3d(-50%, calc(var(--sy, 0) * 0.28px), 0) scale(calc(1 + var(--sy, 0) * 0.0005))',
        }}
      />

      {/* Far background ghost watermark receding with strong vertical + scale parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[13%] z-0 flex justify-center select-none overflow-hidden will-change-transform"
        style={{
          transform:
            'translate3d(0, calc(var(--sy, 0) * 0.46px), 0) scale(calc(1 + var(--sy, 0) * 0.00055))',
          opacity: 'var(--hero-mark-fade, 1)',
        }}
      >
        <span
          className="font-masthead font-bold uppercase tracking-[0.06em] text-white/[0.048]"
          style={{ fontSize: 'clamp(6rem, 18vw, 17rem)', lineHeight: 0.85 }}
        >
          S–V
        </span>
      </div>

      {/* Centered neutral monochrome studio car on obsidian turntable */}
      <div
        aria-hidden="true"
        className="hero-car-settle pointer-events-none absolute inset-0 z-[1] hidden items-center justify-center lg:flex"
      >
        <div
          className="relative h-full w-full max-w-[1440px] will-change-transform"
          style={{
            transform:
              'translate3d(0, calc(var(--sy, 0) * 0.17px), 0) scale(calc(1 + var(--sy, 0) * 0.00044))',
          }}
        >
          <img
            src={ASSETS.hero}
            alt=""
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain object-[50%_62%] grayscale contrast-[1.06] brightness-[0.95]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060607] via-[#060607]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060607] via-[#060607]/60 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[26%] bg-gradient-to-r from-[#060607] via-[#060607]/50 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[26%] bg-gradient-to-l from-[#060607] via-[#060607]/50 to-transparent" />
        </div>
      </div>

      {/* Architectural hairline connector gliding away diagonally as you scroll */}
      <svg
        aria-hidden="true"
        className="callout-line-draw pointer-events-none absolute inset-0 z-[2] hidden h-full w-full will-change-transform lg:block"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        style={{
          transform:
            'translate3d(calc(var(--sy, 0) * 0.09px), calc(var(--sy, 0) * -0.14px), 0)',
          opacity: 'var(--hero-side-fade, 1)',
        }}
      >
        <polyline
          points="906,408 982,300 1052,300"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx="906" cy="408" r="3.5" fill="#FF1219" />
      </svg>

      {/* Main 3-Zone Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Column (3 cols): Foreground upward parallax */}
          <div
            className="lg:col-span-3 will-change-transform"
            style={{
              transform: 'translate3d(0, calc(var(--sy, 0) * -0.19px), 0)',
              opacity: 'var(--hero-fade, 1)',
            }}
          >
            <div className="hero-enter flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9FA3A9]">
              <span className="redline-rule" aria-hidden="true" />
              <span>{config.studioName}</span>
            </div>

            <h1
              className="hero-enter-1 mt-4 font-display font-medium tracking-[-0.04em] text-white"
              style={{
                fontSize: 'clamp(2.1rem, 3.1vw, 3.05rem)',
                lineHeight: 0.99,
                textWrap: 'balance',
              }}
            >
              {t.headline}
            </h1>

            <p className="hero-enter-2 mt-4 max-w-[30ch] text-xs leading-relaxed text-[#B4B8BF] sm:text-[13px]">
              {t.subhead}
            </p>

            <div className="hero-enter-2 mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col lg:items-start">
              <button
                type="button"
                onClick={onStartCalculator}
                className="btn-crimson inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF1219] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#060607]"
              >
                {t.ctaPrimary}
                <ArrowUpRight className="btn-arrow h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onViewCases}
                className="btn-ghost inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-white/22 bg-[#060607]/60 px-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
              >
                {t.ctaSecondary}
              </button>
            </div>

            <p className="hero-enter-2 mt-3.5 text-[10px] leading-relaxed text-[#8E939B]">
              {t.note}
            </p>
          </div>

          {/* Mobile / Tablet dedicated clean centered car view */}
          <div className="hero-car-settle relative -mx-5 overflow-hidden bg-[#060607] sm:-mx-8 lg:hidden">
            <img
              src={ASSETS.hero}
              alt={`${config.studioName} — paint correction, PPF protection, and ceramic coating studio`}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover object-center grayscale contrast-[1.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#060607] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#060607] to-transparent"
            />
          </div>

          {/* Center Empty Breathing Corridor (6 cols) */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

          {/* Right Column (3 cols): Stronger upward parallax with distinct CTA -> Services & Prices */}
          <div
            className="hero-enter-2 flex flex-col gap-5 lg:col-span-3 will-change-transform"
            style={{
              transform: 'translate3d(0, calc(var(--sy, 0) * -0.3px), 0)',
              opacity: 'var(--hero-side-fade, 1)',
            }}
          >
            <div className="rounded-[18px] border border-white/[0.12] bg-[#0B0C0E]/90 p-5">
              <div className="font-display text-base font-medium text-white">{c.cardTitle}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A9B0B7]">{c.cardText}</p>
              <button
                type="button"
                onClick={onViewServices}
                className="btn-ghost mt-3.5 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/22 px-4 text-[10px] font-semibold uppercase tracking-[0.07em] text-white hover:border-[#FF1219]"
              >
                {c.cardBtn}
                <ArrowUpRight className="btn-arrow h-3 w-3" />
              </button>
            </div>

            <ul className="space-y-3.5">
              {c.pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.title} className="flex items-start gap-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        idx === 0
                          ? 'border-white bg-white text-[#060607]'
                          : 'border-white/20 bg-[#121214]/90 text-[#A9B0B7]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">{pillar.title}</div>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#9FA3A9]">
                        {pillar.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
