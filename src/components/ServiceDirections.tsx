import { ArrowUpRight, Check, Minus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI } from '../data/i18n';
import { Language, ServiceCatalogItem, StudioConfig, VehicleClassId } from '../types';
import { formatMoney } from '../utils/pricingEngine';
import { MotionReveal } from './MotionReveal';

interface ServiceDirectionsProps {
  config: StudioConfig;
  language: Language;
  onStartServiceInCalc: (service: ServiceCatalogItem) => void;
  onOpenCalculator: () => void;
}

const CLASSES: VehicleClassId[] = ['S', 'M', 'L', 'XL', 'V'];

export function ServiceDirections({
  config,
  language,
  onStartServiceInCalc,
  onOpenCalculator,
}: ServiceDirectionsProps) {
  const t = UI[language].services;
  const activeItems = config.services.filter((s) => s.active);

  const [selectedClass, setSelectedClass] = useState<VehicleClassId>('M');
  const [drawerService, setDrawerService] = useState<ServiceCatalogItem | null>(null);

  useEffect(() => {
    if (!drawerService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerService]);

  const formatClassPrice = (service: ServiceCatalogItem, cls: VehicleClassId) => {
    const tariff = service.classTariffs[cls];
    if (service.pricingMode === 'inspection' || !tariff) {
      return t.modeLabel.inspection;
    }
    if (service.pricingMode === 'fixed') {
      return formatMoney(tariff.min, config.currency);
    }
    if (service.pricingMode === 'from') {
      return `${t.modeLabel.from} ${formatMoney(tariff.min, config.currency)}`;
    }
    return `${formatMoney(tariff.min, config.currency)} – ${formatMoney(tariff.max, config.currency)}`;
  };

  const ctaCardCopy =
    language === 'ru'
      ? {
          title: 'НЕ ЗНАЕТЕ, ЧТО ПОДОЙДЁТ АВТОМОБИЛЮ?',
          sub: 'Рассчитайте ориентир за 5 шагов или отправьте фото кузова на осмотр.',
          btn: 'Открыть калькулятор',
        }
      : language === 'pl'
        ? {
            title: 'NIE WIESZ, KTÓRĄ USŁUGĘ WYBRAĆ?',
            sub: 'Oblicz wycenę w 5 krokach lub wyślij zdjęcia do bezpłatnej konsultacji.',
            btn: 'Otwórz kalkulator',
          }
        : {
            title: 'LEAVE A REQUEST FOR AN ESTIMATE',
            sub: 'Configure your vehicle in 5 honest steps or request an inspection before pricing.',
            btn: 'Open calculator',
          };

  return (
    <section
      id="services"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#060607] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="crimson-pool right-[-120px] top-24 h-[520px] w-[620px] opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Clean header + compact S–V class switcher pill bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9FA3A9]">
              <span className="redline-rule" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>
            <h2
              className="mt-4 font-display font-medium uppercase tracking-[-0.03em] text-white"
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
                lineHeight: 1.04,
                textWrap: 'balance',
              }}
            >
              {t.title}
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm text-[#9FA3A9]">{t.subtitle}</p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end shrink-0">
            <div
              role="tablist"
              aria-label="Vehicle body class"
              className="inline-flex items-center gap-1 rounded-full bg-[#3A0A0D] p-1.5"
            >
              {CLASSES.map((cls) => {
                const active = selectedClass === cls;
                return (
                  <button
                    key={cls}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedClass(cls)}
                    className={`ui-press min-h-[38px] min-w-[46px] cursor-pointer rounded-full px-3 font-masthead text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      active
                        ? 'bg-white text-[#060607]'
                        : 'text-[#E6C5C7] hover:text-white'
                    }`}
                  >
                    {cls}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-[#9FA3A9]">
              {config.vehicleClasses.find((c) => c.id === selectedClass)?.description[language]}
            </span>
          </div>
        </div>

        {/* Symmetrical 2-Column Visual Service Card Grid + Solid Signal Crimson CTA Card */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {activeItems.map((svc, idx) => (
            <MotionReveal key={svc.id} delayMs={Math.min(idx * 55, 280)}>
              <button
                type="button"
                onClick={() => setDrawerService(svc)}
                className="hover-card-img hover-lift ui-press group relative flex h-full min-h-[210px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] border border-white/[0.09] bg-[#121214] p-6 text-left sm:min-h-[235px] sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
              >
              {/* Crisp studio photo blended cleanly into the right side */}
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-[62%] overflow-hidden"
              >
                <img
                  src={svc.image}
                  alt={svc.title[language]}
                  decoding="async"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center opacity-85 transition-transform duration-300 ease-out"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#121214] via-[#121214]/55 to-transparent" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#121214]/70 via-transparent to-[#121214]/25" />
              </div>

              <div className="relative z-10 max-w-[65%]">
                <h3 className="font-display text-lg font-semibold uppercase leading-snug tracking-[0.01em] text-white sm:text-xl">
                  {svc.title[language]}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A9B0B7]">
                  {svc.shortDesc[language]}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex items-end justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-xs font-medium text-white transition-colors group-hover:border-[#FF1219] group-hover:text-[#FF595E]">
                  {t.inspectBtn}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <span className="rounded-full bg-[#060607]/80 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#FF474E] tabular-nums backdrop-blur-sm">
                  {formatClassPrice(svc, selectedClass)}
                </span>
              </div>
              </button>
            </MotionReveal>
          ))}

          {/* Solid Signal Crimson CTA slot completing the symmetrical grid */}
          <button
            type="button"
            onClick={onOpenCalculator}
            className={`ui-press group flex min-h-[180px] cursor-pointer flex-col justify-between rounded-[18px] bg-[#FF1219] p-6 text-left text-white transition-colors hover:bg-[#DC0E15] sm:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              activeItems.length % 2 === 0
                ? 'md:col-span-2 md:min-h-[156px] md:flex-row md:items-center md:gap-8'
                : 'sm:min-h-[235px]'
            }`}
          >
            <div className={activeItems.length % 2 === 0 ? 'max-w-[44ch]' : 'max-w-[26ch]'}>
              <h3 className="font-display text-xl font-semibold uppercase leading-snug tracking-[0.01em] text-white sm:text-2xl">
                {ctaCardCopy.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                {ctaCardCopy.sub}
              </p>
            </div>

            <div className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#060607] md:mt-0">
              <span>{ctaCardCopy.btn}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>
        </div>
      </div>

      {/* Slide-Over Service Detail Drawer (preserves 100% of Functional Spec §04) */}
      {drawerService && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/80"
          onClick={() => setDrawerService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            className="animate-drawer-enter flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F4F2EE] text-[#121418]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DCDAD3] bg-[#F4F2EE] px-6 py-4">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#525760]">
                <span className="redline-rule" aria-hidden="true" />
                <span>{t.modeLabel[drawerService.pricingMode]}</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerService(null)}
                aria-label={t.close}
                className="ui-press flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DCDAD3] text-[#121418] hover:bg-[#E7E4DD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#121214]">
              <img
                src={drawerService.image}
                alt={drawerService.title[language]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3
                id="service-drawer-title"
                className="font-display text-3xl font-medium tracking-[-0.03em] text-[#121418] sm:text-4xl"
              >
                {drawerService.title[language]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#42464E]">
                {drawerService.shortDesc[language]}
              </p>

              <div className="mt-6 grid grid-cols-5 gap-2 border-y border-[#DCDAD3] py-4 text-center">
                {CLASSES.map((cls) => {
                  const tariff = drawerService.classTariffs[cls];
                  return (
                    <div key={cls}>
                      <div className="font-masthead text-xs font-bold text-[#525760]">{cls}</div>
                      <div className="mt-1 font-mono text-xs font-semibold text-[#121418] tabular-nums">
                        {tariff ? formatMoney(tariff.min, config.currency) : '—'}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#525760]">
                    {t.forWhom}
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-[#2C3036]">
                    {drawerService.forWhom[language]}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#525760]">
                    {t.included}
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {drawerService.inclusions[language].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[#121418]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF1219]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#525760]">
                    {t.excluded}
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {drawerService.exclusions[language].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[#525760]">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#DCDAD3] pt-4 text-xs leading-relaxed text-[#525760]">
                  <strong className="text-[#121418]">{t.limitations}:</strong>{' '}
                  {drawerService.limitations[language]}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const chosen = drawerService;
                    setDrawerService(null);
                    onStartServiceInCalc(chosen);
                  }}
                  className="btn-crimson inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF1219] px-7 text-xs font-semibold uppercase tracking-[0.07em] text-white"
                >
                  {t.addToCalc}
                  <ArrowUpRight className="btn-arrow h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
