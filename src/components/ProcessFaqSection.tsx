import { Check, MessageCircle, Minus, Plus, Send } from 'lucide-react';
import { FormEvent, useRef, useState } from 'react';
import { ASSETS, FAQ_ITEMS, getAssetLqipStyle, getResponsiveSrcSet } from '../data/catalog';
import { UI } from '../data/i18n';
import { useParallaxVar } from '../hooks/useParallax';
import { Language, Lead, StudioConfig } from '../types';
import { buildTelegramHref, buildWhatsAppHref } from '../utils/pricingEngine';
import { MotionReveal } from './MotionReveal';

interface ProcessFaqSectionProps {
  config: StudioConfig;
  language: Language;
  onCreateLead: (payload: Omit<Lead, 'id' | 'createdAt' | 'status' | 'statusHistory' | 'managerNote'>) => Lead;
  onOpenPrivacy: () => void;
}

export function ProcessFaqSection({
  config,
  language,
  onCreateLead,
  onOpenPrivacy,
}: ProcessFaqSectionProps) {
  const f = UI[language].faq;
  const c = UI[language].contact;
  const calcT = UI[language].calc;

  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);
  const [phone, setPhone] = useState('');
  const [car, setCar] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState('');
  const [savedId, setSavedId] = useState<string | null>(null);
  const contactRef = useRef<HTMLElement>(null);
  useParallaxVar(contactRef);

  const handleConsultSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (phone.replace(/[^\d]/g, '').length < 6) {
      setErr(calcT.validationPhone);
      return;
    }
    if (!consent) {
      setErr(calcT.validationConsent);
      return;
    }
    setErr('');
    const created = onCreateLead({
      type: 'consultation',
      source: 'website/contact',
      customerName: '',
      phone: phone.trim(),
      contactChannel: 'phone',
      preferredPeriod: 'Flexible',
      goal: 'unsure',
      vehicleText: car.trim() || '—',
      vehicleClass: 'M',
      manualClassOverride: true,
      conditionId: 'unsure',
      branchAnswers: {},
      notes: note.trim(),
      attachments: [],
      consentAccepted: true,
      consentVersion: config.consentVersion,
      consentAt: new Date().toISOString(),
      snapshot: null,
    });
    setSavedId(created.id);
    setPhone('');
    setCar('');
    setNote('');
    setConsent(false);
  };

  return (
    <>
      {/* 09. FAQ — Deep carbon asymmetric split with circular +/- icons */}
      <section
        id="faq"
        className="relative scroll-mt-16 border-t border-white/[0.06] bg-[#060607] py-20 text-white lg:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9FA3A9]">
                <span className="redline-rule" aria-hidden="true" />
                <span>{f.eyebrow}</span>
              </div>
              <h2
                className="mt-4 font-display font-normal tracking-[-0.04em] text-white"
                style={{
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                  lineHeight: 0.98,
                  textWrap: 'balance',
                }}
              >
                {f.title}
              </h2>
              <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-[#9FA3A9]">
                {c.subtitle}
              </p>
              <a
                href="#contact"
                className="btn-primary mt-7 inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#FF1219] px-8 text-xs font-semibold uppercase tracking-[0.08em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {c.submit}
              </a>
            </div>

            <div className="divide-y divide-white/[0.1] border-y border-white/[0.1] lg:col-span-7">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF1219]"
                    >
                      <span
                        className={`text-sm font-semibold uppercase tracking-[0.03em] transition-colors sm:text-[15px] ${
                          isOpen ? 'text-[#FF595E]' : 'text-[#D3D7DC] hover:text-white'
                        }`}
                      >
                        {item.question[language]}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#060607]"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 stroke-[2.5]" />
                        ) : (
                          <Plus className="h-4 w-4 stroke-[2.5]" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="animate-accordion-fade pb-6 pr-12 text-sm leading-relaxed text-[#9FA3A9]">
                        {item.answer[language]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Contact — Deep carbon atmospheric crimson wash with bottom-underline minimal inputs */}
      <section
        ref={contactRef}
        id="contact"
        className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#060607] py-20 lg:py-28"
      >
        <img
          src={ASSETS.finale}
          srcSet={getResponsiveSrcSet(ASSETS.finale)}
          sizes="100vw"
          alt="Detailed grand tourer parked inside TWins Detailing studio lighting bay"
          decoding="async"
          loading="lazy"
          fetchPriority="low"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-28 will-change-transform"
          style={{
            ...getAssetLqipStyle(ASSETS.finale),
            transform: 'translate3d(0, calc(var(--p, 0) * -75px), 0) scale(1.18)',
          }}
        />
        <div
          aria-hidden="true"
          className="crimson-pool bottom-[-140px] right-[-80px] h-[560px] w-[620px] will-change-transform"
          style={{
            transform: 'translate3d(calc(var(--p, 0) * -60px), calc(var(--p, 0) * 55px), 0)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/72 to-[#060607]/90"
        />

        <MotionReveal className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9FA3A9]">
                <span className="redline-rule" aria-hidden="true" />
                <span>{c.eyebrow}</span>
              </div>

              <dl className="mt-8 space-y-5 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                    {c.address}
                  </dt>
                  <dd className="mt-1 font-medium text-white underline decoration-white/25 underline-offset-4">
                    {config.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                    {c.hours}
                  </dt>
                  <dd className="mt-1 font-medium text-white">{config.workingHours}</dd>
                </div>
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                      {c.phone}
                    </dt>
                    <dd className="mt-1 font-mono font-medium text-white tabular-nums">
                      {config.phoneDisplay}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                      {c.email}
                    </dt>
                    <dd className="mt-1 font-medium text-white">{config.email}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppHref(config.whatsappNumber, `${config.studioName} — Consultation inquiry`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#121214]/80 px-5 text-xs font-semibold uppercase tracking-[0.07em] text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={buildTelegramHref(config.telegramHandle, `${config.studioName} — Consultation inquiry`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#121214]/80 px-5 text-xs font-semibold uppercase tracking-[0.07em] text-white"
                >
                  <Send className="h-4 w-4" />
                  Telegram
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2
                className="font-display font-normal tracking-[-0.04em] text-white"
                style={{
                  fontSize: 'clamp(2.4rem, 4.8vw, 4.2rem)',
                  lineHeight: 0.96,
                  textWrap: 'balance',
                }}
              >
                {c.title}
              </h2>

              <form onSubmit={handleConsultSubmit} className="mt-10" noValidate>
                <h3 className="font-display text-xl font-medium text-white">{c.formTitle}</h3>

                {savedId && (
                  <div
                    role="status"
                    className="mt-5 flex items-center gap-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 px-4 py-2.5 text-xs font-medium text-[#6EE7B7]"
                  >
                    <Check className="h-4 w-4 shrink-0" />
                    <span>
                      {c.sent} <strong className="font-mono">{savedId}</strong>
                    </span>
                  </div>
                )}

                <div className="mt-7 space-y-6">
                  <div>
                    <label htmlFor="ct-car" className="block text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                      {c.carLabel}
                    </label>
                    <input
                      id="ct-car"
                      type="text"
                      value={car}
                      onChange={(e) => setCar(e.target.value)}
                      placeholder="BMW 5 Series / Porsche Macan"
                      className="mt-1 min-h-[46px] w-full border-b border-white/25 bg-transparent py-2 text-base text-white placeholder:text-white/30 focus:border-[#FF1219] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="block text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                      {calcT.phoneLabel}
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={calcT.phonePlaceholder}
                      className="mt-1 min-h-[46px] w-full border-b border-white/25 bg-transparent py-2 font-mono text-base text-white placeholder:text-white/30 focus:border-[#FF1219] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-msg" className="block text-[11px] uppercase tracking-[0.08em] text-[#9FA3A9]">
                      {c.messageLabel}
                    </label>
                    <textarea
                      id="ct-msg"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={c.messagePlaceholder}
                      className="mt-1 w-full resize-none border-b border-white/25 bg-transparent py-2 text-base text-white placeholder:text-white/30 focus:border-[#FF1219] focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#C9CFD6]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#FF1219]"
                    />
                    <span>
                      {calcT.consentLabel}{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="cursor-pointer text-white underline underline-offset-2"
                      >
                        {calcT.privacyLink}
                      </button>
                    </span>
                  </label>

                  {err && (
                    <p role="alert" className="text-xs font-semibold text-[#FF595E]">
                      {err}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-primary inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full bg-[#FF1219] px-8 text-xs font-semibold uppercase tracking-[0.1em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {c.submit}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </MotionReveal>
      </section>
    </>
  );
}
