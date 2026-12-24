import { ArrowUpRight, ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import { getAssetLqipStyle, getCaseThumb, getResponsiveSrcSet, PORTFOLIO_CASES } from '../data/catalog';
import { UI } from '../data/i18n';
import { useParallaxVar } from '../hooks/useParallax';
import { Language, ServiceGroupId, VehicleClassId } from '../types';
import { MotionReveal } from './MotionReveal';

interface CasesGalleryProps {
  language: Language;
  onPreloadService: (serviceId: string) => void;
}

const GROUP_LABELS: Record<Language, Record<'exterior' | 'protection' | 'interior', string>> = {
  en: {
    exterior: 'Correction',
    protection: 'PPF / Ceramic',
    interior: 'Interior',
  },
  pl: {
    exterior: 'Korekta',
    protection: 'PPF / Ceramika',
    interior: 'Wnętrze',
  },
  ru: {
    exterior: 'Полировка',
    protection: 'PPF / Керамика',
    interior: 'Салон',
  },
};

export function CasesGallery({ language, onPreloadService }: CasesGalleryProps) {
  const t = UI[language].cases;
  const gLabels = GROUP_LABELS[language];

  const sectionRef = useRef<HTMLElement>(null);
  useParallaxVar(sectionRef);

  const [groupFilter, setGroupFilter] = useState<'all' | ServiceGroupId>('all');
  const [classFilter, setClassFilter] = useState<'all' | VehicleClassId>('all');
  const [activeCaseId, setActiveCaseId] = useState<string>(PORTFOLIO_CASES[0].id);
  const [preloadCases, setPreloadCases] = useState(false);

  // Detect slow/metered connections so we don't flood them with 6 inactive full photos at once
  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const isSlowConnection =
      Boolean(conn?.saveData) ||
      conn?.effectiveType === 'slow-2g' ||
      conn?.effectiveType === '2g' ||
      conn?.effectiveType === '3g';
    if (isSlowConnection) return;

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setPreloadCases(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPreloadCases(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Imperative refs keep Before/After slider dragging at 0 React re-renders (pure 60/120fps)
  const frameRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const splitRef = useRef(50);
  const draggingRef = useRef(false);

  const exactMatches = useMemo(() => {
    return PORTFOLIO_CASES.filter((c) => {
      if (groupFilter !== 'all' && c.group !== groupFilter) return false;
      if (classFilter !== 'all' && c.vehicleClass !== classFilter) return false;
      return true;
    });
  }, [groupFilter, classFilter]);

  const filteredCases = exactMatches.length > 0 ? exactMatches : PORTFOLIO_CASES;

  const activeIndex = Math.max(
    0,
    filteredCases.findIndex((c) => c.id === activeCaseId)
  );
  const featured = filteredCases[activeIndex] ?? PORTFOLIO_CASES[0];
  const progressRatio = (activeIndex + 1) / filteredCases.length;

  const applySplit = (pct: number) => {
    const clamped = Math.max(6, Math.min(94, pct));
    splitRef.current = clamped;
    const frame = frameRef.current;
    if (frame) {
      frame.style.setProperty('--split', `${clamped}%`);
      frame.style.setProperty('--split-inv', `${100 - clamped}%`);
      frame.setAttribute('aria-valuenow', String(Math.round(clamped)));
    }
    if (readoutRef.current) {
      readoutRef.current.textContent = `${Math.round(clamped)}% / ${Math.round(100 - clamped)}%`;
    }
  };

  const selectCase = (id: string) => {
    setActiveCaseId(id);
    applySplit(50);
  };

  const selectPrev = () => {
    const prevIdx = activeIndex === 0 ? filteredCases.length - 1 : activeIndex - 1;
    selectCase(filteredCases[prevIdx].id);
  };

  const selectNext = () => {
    const nextIdx = activeIndex === filteredCases.length - 1 ? 0 : activeIndex + 1;
    selectCase(filteredCases[nextIdx].id);
  };

  const updateSliderFromPointer = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    applySplit(((clientX - rect.left) / rect.width) * 100);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromPointer(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSliderFromPointer(e.clientX);
  };

  const beforeText = featured.beforeLabel?.[language] ?? t.before;
  const afterText = featured.afterLabel?.[language] ?? t.after;

  return (
    <section
      ref={sectionRef}
      id="cases"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#060607] py-20 lg:py-28"
    >
      {/* Zero-re-render scroll-linked ambient light & ghost label */}
      <div
        aria-hidden="true"
        className="crimson-pool left-1/2 top-10 h-[520px] w-[860px] opacity-65 will-change-transform"
        style={{ transform: 'translate3d(-50%, calc(var(--p, 0) * -95px), 0)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-0 right-0 flex justify-center overflow-hidden select-none will-change-transform"
        style={{
          transform:
            'translate3d(calc(var(--p, 0) * 55px), calc(var(--p, 0) * -42px), 0)',
        }}
      >
        <span
          className="font-masthead font-bold uppercase tracking-[0.06em] text-white/[0.025]"
          style={{ fontSize: 'clamp(4.5rem, 15vw, 13rem)', lineHeight: 0.9 }}
        >
          RESULTS
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9FA3A9]">
              <span className="redline-rule" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>
            <h2
              className="mt-4 font-display font-normal tracking-[-0.04em] text-white"
              style={{
                fontSize: 'clamp(2.3rem, 4.6vw, 4rem)',
                lineHeight: 0.96,
                textWrap: 'balance',
              }}
            >
              {t.title}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:justify-self-end">
            <p className="max-w-[50ch] text-sm leading-relaxed text-[#9FA3A9]">{t.subtitle}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: t.filterAll },
                  { id: 'exterior', label: gLabels.exterior },
                  { id: 'protection', label: gLabels.protection },
                  { id: 'interior', label: gLabels.interior },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setGroupFilter(item.id);
                    const nextList = PORTFOLIO_CASES.filter((c) => {
                      if (item.id !== 'all' && c.group !== item.id) return false;
                      if (classFilter !== 'all' && c.vehicleClass !== classFilter) return false;
                      return true;
                    });
                    if (nextList.length > 0) {
                      selectCase(nextList[0].id);
                    } else {
                      setClassFilter('all');
                      const groupOnly = PORTFOLIO_CASES.filter(
                        (c) => item.id === 'all' || c.group === item.id
                      );
                      if (groupOnly.length > 0) selectCase(groupOnly[0].id);
                    }
                  }}
                  className={`ui-press min-h-[38px] cursor-pointer border-b-2 px-2 text-xs font-semibold uppercase tracking-[0.08em] ${
                    groupFilter === item.id
                      ? 'border-[#FF1219] text-white'
                      : 'border-transparent text-[#9FA3A9] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="flex items-center gap-1 pl-1">
                {(['all', 'S', 'M'] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      setClassFilter(cls);
                      const nextList = PORTFOLIO_CASES.filter((c) => {
                        if (groupFilter !== 'all' && c.group !== groupFilter) return false;
                        if (cls !== 'all' && c.vehicleClass !== cls) return false;
                        return true;
                      });
                      if (nextList.length > 0) {
                        selectCase(nextList[0].id);
                      } else {
                        setGroupFilter('all');
                        const classOnly = PORTFOLIO_CASES.filter(
                          (c) => cls === 'all' || c.vehicleClass === cls
                        );
                        if (classOnly.length > 0) selectCase(classOnly[0].id);
                      }
                    }}
                    className={`ui-press min-h-[38px] min-w-[38px] cursor-pointer border-b-2 px-2.5 font-mono text-[11px] font-semibold ${
                      classFilter === cls
                        ? 'border-white text-white'
                        : 'border-transparent text-[#777E87] hover:text-white'
                    }`}
                  >
                    {cls === 'all' ? 'All' : cls}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Showcase: Pre-mounted stacked Before/After layers for INSTANT 0ms switching */}
        <MotionReveal delayMs={60} className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div
            className="lg:col-span-7 will-change-transform"
            style={{ transform: 'translate3d(0, calc(var(--p, 0) * -24px), 0)' }}
          >
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              role="slider"
              aria-label={`${featured.vehicle} — ${t.dragHint}`}
              aria-valuemin={6}
              aria-valuemax={94}
              aria-valuenow={50}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') applySplit(splitRef.current - 4);
                if (e.key === 'ArrowRight') applySplit(splitRef.current + 4);
              }}
              style={
                {
                  '--split': '50%',
                  '--split-inv': '50%',
                } as React.CSSProperties
              }
              className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden bg-[#121214] touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
            >
              {/* All 4 cases keep an instant 0ms LQIP preview; inactive photos pre-warm on fast networks only */}
              {PORTFOLIO_CASES.map((item) => {
                const active = item.id === featured.id;
                const shouldLoadImg = active || preloadCases;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!active}
                    style={getAssetLqipStyle(item.imageAfter)}
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ease-out ${
                      active ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                    }`}
                  >
                    {shouldLoadImg && (
                      <img
                        src={item.imageAfter}
                        srcSet={getResponsiveSrcSet(item.imageAfter)}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        alt={active ? `${item.vehicle} — ${afterText}` : ''}
                        draggable={false}
                        decoding="async"
                        loading={active ? 'eager' : 'lazy'}
                        fetchPriority={active ? 'auto' : 'low'}
                        referrerPolicy="no-referrer"
                        className="case-parallax-image absolute inset-0 h-full w-full object-cover"
                        style={{
                          ...getAssetLqipStyle(item.imageAfter),
                          transform: 'translate3d(0, calc(var(--p, 0) * -12px), 0) scale(1.045)',
                        }}
                      />
                    )}
                    {item.imageBefore && shouldLoadImg && (
                      <div
                        className="absolute inset-0 will-change-[clip-path]"
                        style={{ clipPath: 'inset(0 var(--split-inv, 50%) 0 0)' }}
                      >
                        <img
                          src={item.imageBefore}
                          srcSet={getResponsiveSrcSet(item.imageBefore)}
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          alt=""
                          draggable={false}
                          decoding="async"
                          loading={active ? 'eager' : 'lazy'}
                          fetchPriority={active ? 'auto' : 'low'}
                          referrerPolicy="no-referrer"
                          className="case-parallax-image h-full w-full object-cover"
                          style={{
                            ...getAssetLqipStyle(item.imageBefore),
                            transform: 'translate3d(0, calc(var(--p, 0) * -12px), 0) scale(1.045)',
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between bg-gradient-to-t from-[#060607]/90 via-[#060607]/35 to-transparent px-5 pb-4 pt-12 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                <span>{beforeText}</span>
                <span>{afterText}</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-[3] w-[2px] -translate-x-1/2 bg-[#FF1219]"
                style={{ left: 'var(--split, 50%)' }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-white/70 bg-[#F0161D] text-white shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-xs text-[#9FA3A9]">
              <span>{t.dragHint}</span>
              <span ref={readoutRef} className="font-mono text-[11px] text-[#FF595E] tabular-nums">
                50% / 50%
              </span>
            </div>
          </div>

          <div
            className="lg:col-span-5 will-change-transform"
            style={{ transform: 'translate3d(0, calc(var(--p, 0) * 18px), 0)' }}
          >
            <div className="flex items-center gap-2 text-xs text-[#9FA3A9]">
              <span className="font-mono font-semibold text-[#FF595E]">
                Class {featured.vehicleClass}
              </span>
              <span aria-hidden="true">·</span>
              <span>{featured.timelineLabel[language]}</span>
            </div>
            <h3 className="mt-2 font-masthead text-2xl font-bold uppercase tracking-[-0.02em] text-white sm:text-3xl">
              {featured.vehicle}
            </h3>

            <dl className="mt-6 space-y-4 border-y border-white/[0.1] py-5 text-sm">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9FA3A9]">
                  {t.taskLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-[#E5E7EB]">{featured.task[language]}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9FA3A9]">
                  {t.doneLabel}
                </dt>
                <dd className="mt-1 text-[#C9CFD6]">
                  {featured.procedures[language].join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9FA3A9]">
                  {t.resultLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-[#C9CFD6]">
                  {featured.result[language]}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onPreloadService(featured.serviceIdToPreload)}
              className="btn-primary mt-7 inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full bg-[#FF1219] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t.ctaSimilar}
              <ArrowUpRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
        </MotionReveal>

        {/* Compact project index — rectangular crops, editorial labels, no medallion cards */}
        <div className="mt-12 border-t border-white/[0.12] pt-8">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid flex-1 grid-cols-1 gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
              {filteredCases.map((item, idx) => {
                const isSelected = item.id === featured.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCase(item.id)}
                    aria-pressed={isSelected}
                    className="group flex min-h-[92px] cursor-pointer items-center gap-3 border-b border-white/15 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
                  >
                    <img
                      src={getCaseThumb(item.imageAfter)}
                      alt=""
                      width={78}
                      height={56}
                      decoding="async"
                      loading="lazy"
                      fetchPriority="low"
                      referrerPolicy="no-referrer"
                      style={getAssetLqipStyle(item.imageAfter)}
                      className="h-14 w-[78px] shrink-0 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FF595E]">
                        {String(idx + 1).padStart(2, '0')} / Class {item.vehicleClass}
                      </span>
                      <span className={"mt-1 block truncate text-xs font-semibold " + (isSelected ? 'text-white' : 'text-[#9FA3A9] group-hover:text-white')}>
                        {item.vehicle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-5 lg:justify-end">
              <div className="w-28 shrink-0">
                <div className="font-mono text-[10px] text-[#9FA3A9] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filteredCases.length).padStart(2, '0')}
                </div>
                <div className="mt-2 h-px w-full overflow-hidden bg-white/15">
                  <div
                    className="h-full w-full origin-left bg-[#FF1219] transition-transform duration-300 ease-out"
                    style={{ transform: 'scaleX(' + progressRatio + ')' }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={selectPrev}
                  aria-label="Previous case"
                  className="ui-press flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-white hover:border-[#FF1219] hover:bg-[#FF1219] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={selectNext}
                  aria-label="Next case"
                  className="ui-press flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-white hover:border-[#FF1219] hover:bg-[#FF1219] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#7B828A]">{t.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
