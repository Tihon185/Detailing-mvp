import { ArrowUpRight, Check, Minus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getAssetLqipStyle, getResponsiveSrcSet, INITIAL_STUDIO_CONFIG } from '../data/catalog';
import { useParallaxVar } from '../hooks/useParallax';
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

  const sectionRef = useRef<HTMLElement>(null);
  useParallaxVar(sectionRef);

  const [selectedClass, setSelectedClass] = useState<VehicleClassId>('M');
  const [drawerService, setDrawerService] = useState<ServiceCatalogItem | null>(null);

  useEffect(() => {
    if (!drawerService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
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
      ref={sectionRef}
      id="services"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#060607] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="crimson-pool right-[-120px] top-24 h-[520px] w-[620px] opacity-60"
        style={{ transform: 'translate3d(0, calc(var(--p, 0) * 22px), 0)' }}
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
              className="inline-flex items-center gap-1 border-y border-white/15"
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
                    className={"ui-press relative min-h-[42px] min-w-[46px] cursor-pointer border-b-2 px-3 font-masthead text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white " + (active ? 'border-[#FF1219] text-white' : 'border-transparent text-[#9FA3A9] hover:text-white')}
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

        {/* Editorial service index — imagery leads, details stay in the grid */}
        <div className="mt-14 border-t border-white/15">
          {activeItems.map((svc, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <MotionReveal key={svc.id} delayMs={Math.min(idx * 60, 240)}>
                <button
                  type="button"
                  onClick={() => setDrawerService(svc)}
                  className="service-editorial-row group relative grid w-full grid-cols-1 items-stretch border-b border-white/15 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF1219] lg:grid-cols-12"
                >
                  <div className={"service-editorial-media relative min-h-[260px] overflow-hidden bg-[#121214] lg:col-span-7 lg:row-start-1 lg:min-h-[390px] " + (reverse ? 'lg:col-start-6' : 'lg:col-start-1')}>
                    <div
                      className="service-parallax-layer absolute inset-[-26px] will-change-transform"
                      style={{ transform: 'translate3d(0, calc(var(--p, 0) * -24px), 0) scale(1.08)' }}
                    >
                      <img
                        src={svc.image}
                        srcSet={getResponsiveSrcSet(svc.image)}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        alt=""
                        decoding="async"
                        loading="lazy"
                        fetchPriority="low"
                        referrerPolicy="no-referrer"
                        style={getAssetLqipStyle(svc.image)}
                        className="motion-media h-full w-full object-cover object-center"
                      />
                    </div>
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#060607]/65 via-transparent to-[#060607]/5" />
                    <span className="absolute bottom-5 left-5 font-mono text-[11px] font-semibold tracking-[0.16em] text-white/85 sm:bottom-7 sm:left-7">
                      {String(idx + 1).padStart(2, '0')} / {String(activeItems.length).padStart(2, '0')}
                    </span>
                    <span className="absolute right-5 top-5 h-10 w-10 border-r border-t border-white/50 transition-colors duration-300 group-hover:border-[#FF1219] sm:right-7 sm:top-7 sm:h-14 sm:w-14" aria-hidden="true" />
                  </div>

                  <div className={"service-editorial-copy flex min-h-[270px] flex-col justify-between px-1 py-7 sm:px-2 sm:py-9 lg:col-span-5 lg:row-start-1 lg:px-9 lg:py-10 " + (reverse ? 'lg:col-start-1' : 'lg:col-start-8')}>
                    <div>
                      <div className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#FF595E]">
                        {language === 'ru' ? 'Направление работ' : language === 'pl' ? 'Zakres usługi' : 'Service direction'}
                      </div>
                      <h3 className="mt-5 max-w-[13ch] font-masthead text-3xl font-bold uppercase leading-[0.92] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.8rem]">
                        {svc.title[language]}
                      </h3>
                      <p className="mt-5 max-w-[38ch] text-xs leading-relaxed text-[#A9B0B7] sm:text-sm">
                        {svc.shortDesc[language]}
                      </p>
                    </div>

                    <div className="mt-9 flex flex-wrap items-end justify-between gap-5 border-t border-white/15 pt-4">
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#858A91]">
                          {language === 'ru' ? 'Стоимость · класс' : language === 'pl' ? 'Cena · klasa auta' : 'Price · vehicle class'}
                        </div>
                        <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-white">
                          {formatClassPrice(svc, selectedClass)}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors group-hover:text-[#FF595E]">
                        {t.inspectBtn}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </div>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-b border-white/15 pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <div className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#FF595E]">
              {language === 'ru' ? 'Нужна рекомендация?' : language === 'pl' ? 'Potrzebujesz porady?' : 'Need a recommendation?'}
            </div>
            <h3 className="mt-3 max-w-[16ch] font-masthead text-3xl font-bold uppercase leading-[0.95] text-white sm:text-4xl">
              {ctaCardCopy.title}
            </h3>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-[#9FA3A9] md:col-span-5">
            {ctaCardCopy.sub}
          </p>
          <div className="md:col-span-2 md:justify-self-end">
            <button
              type="button"
              onClick={onOpenCalculator}
              className="btn-primary inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-5 rounded-[2px] bg-[#F0161D] px-5 text-[10px] font-bold uppercase tracking-[0.1em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:w-auto"
            >
              {ctaCardCopy.btn}
              <ArrowUpRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide-Over Service Detail Drawer via Portal so transforms/overflow never clip it */}
      {drawerService &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex justify-end bg-black/80"
            onClick={() => setDrawerService(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-drawer-title"
              className="animate-drawer-enter flex h-[100dvh] w-full max-w-xl flex-col overflow-y-auto bg-[#F4F2EE] text-[#121418] shadow-2xl"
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
                  srcSet={getResponsiveSrcSet(drawerService.image)}
                  sizes="(max-width: 640px) 100vw, 576px"
                  alt={drawerService.title[language]}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={getAssetLqipStyle(drawerService.image)}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    const fallback = INITIAL_STUDIO_CONFIG.services.find(
                      (s) => s.id === drawerService.id
                    )?.image;
                    if (fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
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
                    const label =
                      drawerService.pricingMode === 'inspection' || !tariff
                        ? '—'
                        : drawerService.pricingMode === 'range' && tariff.max > tariff.min
                          ? `${formatMoney(tariff.min, config.currency)}–${formatMoney(tariff.max, config.currency)}`
                          : drawerService.pricingMode === 'from'
                            ? `${t.modeLabel.from.toLowerCase()} ${formatMoney(tariff.min, config.currency)}`
                            : formatMoney(tariff.min, config.currency);
                    return (
                      <div key={cls}>
                        <div className="font-masthead text-xs font-bold text-[#525760]">{cls}</div>
                        <div className="mt-1 font-mono text-[10px] font-semibold leading-tight text-[#121418] tabular-nums sm:text-[11px]">
                          {label}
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
                  className="btn-primary inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF1219] px-7 text-xs font-semibold uppercase tracking-[0.07em] text-white"
                >
                  {t.addToCalc}
                  <ArrowUpRight className="btn-arrow h-4 w-4" />
                </button>
              </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
