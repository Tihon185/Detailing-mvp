import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ImagePlus,
  MessageCircle,
  RotateCcw,
  Search,
  Send,
  Trash2,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { TASK_GOALS, UI } from '../data/i18n';
import {
  AttachmentPreview,
  BranchAnswers,
  ContactChannel,
  Language,
  Lead,
  StudioConfig,
  TaskGoalId,
  VehicleClassId,
  VehicleLookupEntry,
} from '../types';
import {
  buildLeadSummaryText,
  buildTelegramHref,
  buildWhatsAppHref,
  calculateQuoteFromRules,
  formatMoney,
  formatQuoteAmount,
} from '../utils/pricingEngine';
import { MotionReveal } from './MotionReveal';

interface CalculatorStudioProps {
  config: StudioConfig;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  goal: TaskGoalId;
  onChangeGoal: (goal: TaskGoalId) => void;
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  onSetServices: (ids: string[]) => void;
  preloadedStepSignal: number;
  onCreateLead: (payload: Omit<Lead, 'id' | 'createdAt' | 'status' | 'statusHistory' | 'managerNote'>) => Lead;
  onOpenAdmin: () => void;
  onOpenPrivacy: () => void;
}

const MAX_FILES = 5;
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp'];

const BRANCH_LABELS = {
  en: {
    polishQ: 'Paint defects noticed',
    polishOpts: [
      { id: 'haze', label: 'Light haze / dull gloss' },
      { id: 'swirls', label: 'Wash swirls' },
      { id: 'deep', label: 'Deep scratches / repaint' },
      { id: 'unknown', label: 'Not sure' },
    ],
    ceramicQ: 'Primary protection goal',
    ceramicOpts: [
      { id: 'gloss', label: 'Deep gloss finish' },
      { id: 'easy_wash', label: 'Easier routine washing' },
      { id: 'max_shield', label: 'Maximum chemical barrier' },
      { id: 'unknown', label: 'Need recommendation' },
    ],
    ppfQ: 'Desired film coverage',
    ppfOpts: [
      { id: 'front', label: 'Front package' },
      { id: 'zones', label: 'Select panels / zones' },
      { id: 'full', label: 'Full body wrap' },
      { id: 'unknown', label: 'Advise on inspection' },
    ],
    intMatQ: 'Cabin upholstery material',
    intMatOpts: [
      { id: 'fabric', label: 'Fabric' },
      { id: 'leather', label: 'Leather' },
      { id: 'combined', label: 'Combined / Alcantara' },
      { id: 'unknown', label: 'Not sure' },
    ],
    intSoilQ: 'Soil / odor level',
    intSoilOpts: [
      { id: 'light', label: 'Light dust & refresh' },
      { id: 'stains_pet', label: 'Stains or pet hair' },
      { id: 'odor_bio', label: 'Persistent odor / bio' },
      { id: 'unknown', label: 'Confirm in studio' },
    ],
    complexQ: 'Top priority for package',
    complexOpts: [
      { id: 'resale', label: 'Prepare for sale' },
      { id: 'refresh', label: 'Full seasonal refresh' },
      { id: 'protect_new', label: 'Protect new car' },
      { id: 'unknown', label: 'Help me prioritize' },
    ],
  },
  pl: {
    polishQ: 'Widoczne defekty lakieru',
    polishOpts: [
      { id: 'haze', label: 'Lekkie zmatowienie' },
      { id: 'swirls', label: 'Swirle po myciu' },
      { id: 'deep', label: 'Głębokie rysy / lakierowanie' },
      { id: 'unknown', label: 'Nie wiem' },
    ],
    ceramicQ: 'Główny cel ochrony',
    ceramicOpts: [
      { id: 'gloss', label: 'Głębia połysku' },
      { id: 'easy_wash', label: 'Łatwiejsze mycie' },
      { id: 'max_shield', label: 'Maksymalna bariera' },
      { id: 'unknown', label: 'Proszę o poradę' },
    ],
    ppfQ: 'Zakres oklejenia PPF',
    ppfOpts: [
      { id: 'front', label: 'Pakiet Front' },
      { id: 'zones', label: 'Wybrane strefy' },
      { id: 'full', label: 'Całe nadwozie' },
      { id: 'unknown', label: 'Ustalmy przy oględzinach' },
    ],
    intMatQ: 'Materiał tapicerki',
    intMatOpts: [
      { id: 'fabric', label: 'Tkanina' },
      { id: 'leather', label: 'Skóra' },
      { id: 'combined', label: 'Mieszana / Alcantara' },
      { id: 'unknown', label: 'Nie wiem' },
    ],
    intSoilQ: 'Stopień zabrudzenia',
    intSoilOpts: [
      { id: 'light', label: 'Lekkie odświeżenie' },
      { id: 'stains_pet', label: 'Plamy / sierść' },
      { id: 'odor_bio', label: 'Trwały zapach' },
      { id: 'unknown', label: 'Do oceny na miejscu' },
    ],
    complexQ: 'Priorytet pakietu',
    complexOpts: [
      { id: 'resale', label: 'Przygotowanie do sprzedaży' },
      { id: 'refresh', label: 'Odświeżenie sezonowe' },
      { id: 'protect_new', label: 'Ochrona nowego auta' },
      { id: 'unknown', label: 'Pomóżcie wybrać' },
    ],
  },
  ru: {
    polishQ: 'Какие дефекты заметны',
    polishOpts: [
      { id: 'haze', label: 'Лёгкая матовость' },
      { id: 'swirls', label: 'Паутинка от моек' },
      { id: 'deep', label: 'Глубокие царапины / перекрас' },
      { id: 'unknown', label: 'Не знаю' },
    ],
    ceramicQ: 'Главный ожидаемый эффект',
    ceramicOpts: [
      { id: 'gloss', label: 'Глубокий блеск' },
      { id: 'easy_wash', label: 'Облегчение мойки' },
      { id: 'max_shield', label: 'Максимальная защита' },
      { id: 'unknown', label: 'Нужна рекомендация' },
    ],
    ppfQ: 'Зоны оклейки PPF',
    ppfOpts: [
      { id: 'front', label: 'Передняя часть (Full Front)' },
      { id: 'zones', label: 'Отдельные зоны' },
      { id: 'full', label: 'Весь кузов' },
      { id: 'unknown', label: 'Определить на осмотре' },
    ],
    intMatQ: 'Материал салона',
    intMatOpts: [
      { id: 'fabric', label: 'Ткань' },
      { id: 'leather', label: 'Кожа' },
      { id: 'combined', label: 'Комбинированный / алькантара' },
      { id: 'unknown', label: 'Не знаю' },
    ],
    intSoilQ: 'Степень загрязнения',
    intSoilOpts: [
      { id: 'light', label: 'Лёгкое освежение' },
      { id: 'stains_pet', label: 'Пятна или шерсть' },
      { id: 'odor_bio', label: 'Стойкий запах / сложные следы' },
      { id: 'unknown', label: 'Проверить в боксе' },
    ],
    complexQ: 'Главный приоритет',
    complexOpts: [
      { id: 'resale', label: 'Подготовка к продаже' },
      { id: 'refresh', label: 'Полное освежение' },
      { id: 'protect_new', label: 'Защита нового авто' },
      { id: 'unknown', label: 'Помочь определить' },
    ],
  },
};

export function CalculatorStudio({
  config,
  language,
  onChangeLanguage,
  goal,
  onChangeGoal,
  selectedServiceIds,
  onToggleService,
  onSetServices,
  preloadedStepSignal,
  onCreateLead,
  onOpenAdmin,
  onOpenPrivacy,
}: CalculatorStudioProps) {
  const t = UI[language].calc;
  const b = BRANCH_LABELS[language];

  const [step, setStep] = useState<number>(0);
  const [vehicleQuery, setVehicleQuery] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleLookupEntry | null>(
    () => config.vehicleLookup.find((v) => v.model === 'X5') ?? config.vehicleLookup[0] ?? null
  );
  const [manualOverride, setManualOverride] = useState(false);
  const [customVehicleText, setCustomVehicleText] = useState('');
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>('L');
  const [conditionId, setConditionId] = useState<'light' | 'medium' | 'heavy' | 'unsure'>('light');
  const [branchAnswers, setBranchAnswers] = useState<BranchAnswers>({ ppfCoverage: 'front' });
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [contactChannel, setContactChannel] = useState<ContactChannel>('whatsapp');
  const [preferredPeriod, setPreferredPeriod] = useState(t.periodOptions[1]);
  const [notes, setNotes] = useState('');
  const [attachments, setAttachments] = useState<AttachmentPreview[]>([]);
  const [photoError, setPhotoError] = useState('');
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync preferredPeriod text when user changes language
  useEffect(() => {
    setPreferredPeriod(t.periodOptions[1]);
  }, [language, t.periodOptions]);

  // Jump straight to Vehicle/Procedures when user preloads a service from Service Drawer or Cases
  useEffect(() => {
    if (preloadedStepSignal > 0) {
      setSubmittedLead(null);
      setStep(1);
    }
  }, [preloadedStepSignal]);

  const activeServices = useMemo(
    () => config.services.filter((s) => s.active),
    [config.services]
  );

  const matchingVehicles = useMemo(() => {
    const active = config.vehicleLookup.filter((v) => v.active);
    const q = vehicleQuery.trim().toLowerCase();
    if (!q) return active.slice(0, 10);
    return active
      .filter((v) =>
        `${v.make} ${v.model} ${v.generation} ${v.bodyType}`.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [config.vehicleLookup, vehicleQuery]);

  const compatibleAddons = useMemo(() => {
    const activeGroups = new Set(
      activeServices
        .filter((s) => selectedServiceIds.includes(s.id))
        .map((s) => s.group)
    );
    return config.addons.filter((a) => {
      if (!a.active) return false;
      if (activeGroups.size === 0) return true;
      return a.compatibleGroups.some((g) => activeGroups.has(g));
    });
  }, [config.addons, activeServices, selectedServiceIds]);

  const quote = useMemo(
    () =>
      goal === 'unsure'
        ? null
        : calculateQuoteFromRules(
            config,
            language,
            vehicleClass,
            conditionId,
            selectedServiceIds,
            selectedAddonIds,
            branchAnswers
          ),
    [config, language, goal, vehicleClass, conditionId, selectedServiceIds, selectedAddonIds, branchAnswers]
  );

  const currentVehicleDisplay = manualOverride
    ? customVehicleText.trim() || `Class ${vehicleClass}`
    : selectedVehicle
      ? `${selectedVehicle.make} ${selectedVehicle.model} (${selectedVehicle.generation})`
      : '';

  const handleSelectVehicle = (entry: VehicleLookupEntry) => {
    setSelectedVehicle(entry);
    setVehicleClass(entry.classId);
    setManualOverride(false);
  };

  const handleGoalSelect = (nextGoal: TaskGoalId) => {
    onChangeGoal(nextGoal);
    setSubmittedLead(null);
    if (nextGoal === 'unsure') {
      onSetServices([]);
      setStep(4);
      return;
    }
    const matching = activeServices.filter((s) => s.goals.includes(nextGoal));
    if (matching.length > 0 && !selectedServiceIds.some((id) => matching.some((m) => m.id === id))) {
      onSetServices([matching[0].id]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    let skipped = false;
    const slotsLeft = Math.max(0, MAX_FILES - attachments.length);
    const candidates = files.slice(0, slotsLeft);
    if (files.length > slotsLeft) skipped = true;

    candidates.forEach((file) => {
      if (!ALLOWED_MIME.includes(file.type) || file.size > MAX_BYTES) {
        skipped = true;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setAttachments((prev) =>
            prev.length >= MAX_FILES
              ? prev
              : [
                  ...prev,
                  {
                    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                    name: file.name,
                    mimeType: file.type,
                    sizeBytes: file.size,
                    dataUrl: reader.result as string,
                  },
                ]
          );
        }
      };
      reader.readAsDataURL(file);
    });

    setPhotoError(skipped ? t.photoError : '');
    e.target.value = '';
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setStep(0);
    onChangeGoal('protection');
    onSetServices(['ppf_protection']);
    setSelectedAddonIds([]);
    setConditionId('light');
    setBranchAnswers({ ppfCoverage: 'front' });
    setManualOverride(false);
    setCustomVehicleText('');
    setAttachments([]);
    setPhotoError('');
    setConsent(false);
    setFormError('');
    setSubmittedLead(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (phone.replace(/[^\d]/g, '').length < 6) {
      setFormError(t.validationPhone);
      return;
    }
    if (!consent) {
      setFormError(t.validationConsent);
      return;
    }

    setFormError('');
    setSubmitting(true);

    const created = onCreateLead({
      type: goal === 'unsure' ? 'consultation' : 'calculator',
      source: 'website/calculator',
      customerName: customerName.trim(),
      phone: phone.trim(),
      contactChannel,
      preferredPeriod,
      goal,
      vehicleText: currentVehicleDisplay,
      vehicleClass,
      manualClassOverride: manualOverride,
      conditionId,
      branchAnswers,
      notes: notes.trim(),
      attachments,
      consentAccepted: true,
      consentVersion: config.consentVersion,
      consentAt: new Date().toISOString(),
      snapshot: quote,
    });

    setSubmittedLead(created);
    setSubmitting(false);
  };

  const handleCopy = async () => {
    if (!submittedLead) return;
    try {
      await navigator.clipboard.writeText(buildLeadSummaryText(submittedLead, config, language));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const summaryText = submittedLead
    ? buildLeadSummaryText(submittedLead, config, language)
    : '';

  return (
    <section
      id="calculator"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#121214] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="crimson-pool right-[-120px] top-[-60px] h-[480px] w-[480px] opacity-65"
      />
      <MotionReveal className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header & clean language / reset controls */}
        <div className="flex flex-col gap-5 border-b border-white/[0.1] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9FA3A9]">
              <span className="redline-rule" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>
            <h2
              className="mt-4 font-display font-normal tracking-[-0.04em] text-white"
              style={{
                fontSize: 'clamp(2.2rem, 4.4vw, 3.85rem)',
                lineHeight: 0.96,
                textWrap: 'balance',
              }}
            >
              {t.title}
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#9FA3A9] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-sm border border-white/[0.12] bg-[#060607] p-1"
            >
              {(['en', 'pl', 'ru'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLanguage(code)}
                  className={`ui-press min-h-[36px] min-w-[44px] cursor-pointer rounded-sm px-2.5 text-xs font-semibold uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219] ${
                    language === code
                      ? 'bg-[#FF1219] text-white'
                      : 'text-[#A9B0B7] hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="ui-press inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-white/[0.14] px-3.5 text-xs font-medium text-[#D3D7DC] hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.reset}
            </button>
          </div>
        </div>

        {/* Redline 5-step progress stepper */}
        <div className="mt-8 grid grid-cols-5 gap-2 sm:gap-4" role="tablist" aria-label="Calculator steps">
          {t.steps.map((label, idx) => {
            const isActive = step === idx && !submittedLead;
            const isDone = idx < step || Boolean(submittedLead);
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSubmittedLead(null);
                  setStep(idx);
                }}
                className="group cursor-pointer text-left focus-visible:outline-none"
              >
                <div
                  className={`h-[2px] w-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#FF1219]'
                      : isDone
                        ? 'bg-white/60'
                        : 'bg-white/[0.12]'
                  }`}
                />
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-[#FF595E]' : isDone ? 'text-white' : 'text-[#7B828A]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`hidden truncate text-xs font-medium sm:inline ${
                      isActive ? 'text-white' : isDone ? 'text-[#D3D7DC]' : 'text-[#7B828A]'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Split: Active Step Workspace (Left) + Porcelain Summary Dossier (Right) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <div className="animate-view-enter min-h-[380px] border-t border-white/[0.1] pt-7" key={`${step}-${Boolean(submittedLead)}`}>
              {submittedLead ? (
                <div className="rounded-sm border border-white/[0.12] bg-[#060607] p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[#FF595E]">
                    <span className="redline-rule" aria-hidden="true" />
                    <span>
                      {t.refLabel}: {submittedLead.id}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                    {t.savedTitle}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#A9B0B7]">
                    {t.savedDesc}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppHref(config.whatsappNumber, summaryText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#FF1219] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.sendWa}
                    </a>
                    <a
                      href={buildTelegramHref(config.telegramHandle, summaryText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-white/20 px-5 text-xs font-semibold uppercase tracking-[0.06em] text-white"
                    >
                      <Send className="h-4 w-4" />
                      {t.sendTg}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="ui-press inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-sm border border-white/20 px-4 text-xs font-medium text-[#D3D7DC] hover:text-white"
                    >
                      {copied ? <Check className="h-4 w-4 text-[#4ADE80]" /> : <Copy className="h-4 w-4" />}
                      {copied ? t.copied : t.copyBtn}
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/[0.1] pt-5 text-xs font-medium">
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="cursor-pointer text-[#FF595E] underline underline-offset-4 hover:text-white"
                    >
                      {t.openAdmin}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer text-[#A9B0B7] hover:text-white"
                    >
                      {t.newQuote}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* STEP 1: TASK GOAL */}
                  {step === 0 && (
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {t.step1Title}
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {TASK_GOALS.map((item) => {
                          const active = goal === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleGoalSelect(item.id)}
                              className={`ui-press flex min-h-[82px] cursor-pointer flex-col justify-between rounded-sm border p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219] ${
                                active
                                  ? 'border-[#FF1219] bg-[#FF1219]/12'
                                  : 'border-white/[0.1] bg-[#060607] hover:border-white/25'
                              } ${item.id === 'unsure' ? 'sm:col-span-2' : ''}`}
                            >
                              <div className="text-sm font-semibold text-white">
                                {item.label[language]}
                              </div>
                              <div className="mt-1 text-xs text-[#A9B0B7]">
                                {item.desc[language]}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: VEHICLE & CLASS LOOKUP */}
                  {step === 1 && (
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {t.step2Title}
                      </h3>

                      <div className="mt-5">
                        <label htmlFor="veh-search" className="block text-xs font-medium text-[#A9B0B7]">
                          {t.vehicleSearchLabel}
                        </label>
                        <div className="relative mt-1.5">
                          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B828A]" />
                          <input
                            id="veh-search"
                            type="text"
                            value={vehicleQuery}
                            onChange={(e) => {
                              setVehicleQuery(e.target.value);
                              if (manualOverride) setManualOverride(false);
                            }}
                            placeholder={t.vehicleSearchPlaceholder}
                            className="min-h-[46px] w-full rounded-sm border border-white/[0.14] bg-[#060607] pl-10 pr-4 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
                          />
                        </div>

                        {matchingVehicles.length === 0 ? (
                          <p className="mt-3 text-xs text-[#F5B041]">{t.noModelFound}</p>
                        ) : (
                          <div className="mt-3 grid max-h-[260px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                            {matchingVehicles.map((entry) => {
                              const active = !manualOverride && selectedVehicle?.id === entry.id;
                              return (
                                <button
                                  key={entry.id}
                                  type="button"
                                  onClick={() => handleSelectVehicle(entry)}
                                  className={`ui-press flex min-h-[58px] cursor-pointer items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219] ${
                                    active
                                      ? 'border-[#FF1219] bg-[#FF1219]/12'
                                      : 'border-white/[0.08] bg-[#060607] hover:border-white/25'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <div className="truncate text-sm font-semibold text-white">
                                      {entry.make} {entry.model}
                                    </div>
                                    <div className="truncate text-xs text-[#A9B0B7]">
                                      {entry.generation} · {entry.bodyType}
                                    </div>
                                  </div>
                                  <span className="font-mono text-xs font-semibold text-[#FF595E] shrink-0">
                                    {entry.classId}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="mt-6 border-t border-white/[0.1] pt-5">
                        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#D3D7DC]">
                          <input
                            type="checkbox"
                            checked={manualOverride}
                            onChange={(e) => setManualOverride(e.target.checked)}
                            className="h-4 w-4 accent-[#FF1219]"
                          />
                          <span>{t.manualToggle}</span>
                        </label>

                        {manualOverride && (
                          <div className="mt-4 space-y-4">
                            <div>
                              <label htmlFor="custom-car" className="block text-xs text-[#A9B0B7]">
                                {t.customVehicleLabel}
                              </label>
                              <input
                                id="custom-car"
                                type="text"
                                value={customVehicleText}
                                onChange={(e) => setCustomVehicleText(e.target.value)}
                                placeholder={t.customVehiclePlaceholder}
                                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-white/[0.14] bg-[#060607] px-3.5 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                              {config.vehicleClasses.map((cls) => (
                                <button
                                  key={cls.id}
                                  type="button"
                                  onClick={() => setVehicleClass(cls.id)}
                                  className={`ui-press min-h-[44px] cursor-pointer rounded-sm border px-2 py-2 text-center text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219] ${
                                    vehicleClass === cls.id
                                      ? 'border-[#FF1219] bg-[#FF1219] text-white'
                                      : 'border-white/[0.12] bg-[#060607] text-[#D3D7DC] hover:border-white/30'
                                  }`}
                                >
                                  {cls.id}
                                </button>
                              ))}
                            </div>
                            <p className="text-xs text-[#A9B0B7]">{t.manualFlagNote}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* STEP 3: CONDITION & BRANCHING QUESTIONS */}
                  {step === 2 && (
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {t.step3Title}
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {config.conditionRules.map((rule) => {
                          const active = conditionId === rule.id;
                          return (
                            <button
                              key={rule.id}
                              type="button"
                              onClick={() => setConditionId(rule.id)}
                              className={`ui-press flex min-h-[78px] cursor-pointer flex-col justify-between rounded-sm border p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1219] ${
                                active
                                  ? 'border-[#FF1219] bg-[#FF1219]/12'
                                  : 'border-white/[0.1] bg-[#060607] hover:border-white/25'
                              }`}
                            >
                              <div className="text-sm font-semibold text-white">
                                {rule.label[language]}
                              </div>
                              <div className="mt-1 text-xs text-[#A9B0B7]">
                                {rule.desc[language]}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Branching questions matched to selected task */}
                      <div className="mt-7 border-t border-white/[0.1] pt-6">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#A9B0B7]">
                          {t.branchTitle}
                        </h4>

                        <div className="mt-4 space-y-5">
                          {(goal === 'appearance' || selectedServiceIds.includes('paint_correction')) && (
                            <div>
                              <div className="text-xs font-medium text-white">{b.polishQ}</div>
                              <div className="mt-2 grid grid-cols-2 gap-2">
                                {b.polishOpts.map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                      setBranchAnswers((prev) => ({
                                        ...prev,
                                        polishDefects: opt.id as BranchAnswers['polishDefects'],
                                      }))
                                    }
                                    className={`ui-press min-h-[42px] cursor-pointer rounded-sm border px-3 text-left text-xs font-medium ${
                                      branchAnswers.polishDefects === opt.id
                                        ? 'border-[#FF1219] bg-[#FF1219]/12 text-white'
                                        : 'border-white/[0.1] bg-[#060607] text-[#C9CFD6]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {(goal === 'protection' || selectedServiceIds.includes('ppf_protection')) && (
                            <div>
                              <div className="text-xs font-medium text-white">{b.ppfQ}</div>
                              <div className="mt-2 grid grid-cols-2 gap-2">
                                {b.ppfOpts.map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                      setBranchAnswers((prev) => ({
                                        ...prev,
                                        ppfCoverage: opt.id as BranchAnswers['ppfCoverage'],
                                      }))
                                    }
                                    className={`ui-press min-h-[42px] cursor-pointer rounded-sm border px-3 text-left text-xs font-medium ${
                                      branchAnswers.ppfCoverage === opt.id
                                        ? 'border-[#FF1219] bg-[#FF1219]/12 text-white'
                                        : 'border-white/[0.1] bg-[#060607] text-[#C9CFD6]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {(goal === 'protection' || selectedServiceIds.includes('ceramic_coating')) && (
                            <div>
                              <div className="text-xs font-medium text-white">{b.ceramicQ}</div>
                              <div className="mt-2 grid grid-cols-2 gap-2">
                                {b.ceramicOpts.map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                      setBranchAnswers((prev) => ({
                                        ...prev,
                                        ceramicGoal: opt.id as BranchAnswers['ceramicGoal'],
                                      }))
                                    }
                                    className={`ui-press min-h-[42px] cursor-pointer rounded-sm border px-3 text-left text-xs font-medium ${
                                      branchAnswers.ceramicGoal === opt.id
                                        ? 'border-[#FF1219] bg-[#FF1219]/12 text-white'
                                        : 'border-white/[0.1] bg-[#060607] text-[#C9CFD6]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {(goal === 'interior' || selectedServiceIds.includes('interior_detail')) && (
                            <>
                              <div>
                                <div className="text-xs font-medium text-white">{b.intMatQ}</div>
                                <div className="mt-2 grid grid-cols-2 gap-2">
                                  {b.intMatOpts.map((opt) => (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() =>
                                        setBranchAnswers((prev) => ({
                                          ...prev,
                                          interiorMaterial: opt.id as BranchAnswers['interiorMaterial'],
                                        }))
                                      }
                                      className={`ui-press min-h-[42px] cursor-pointer rounded-sm border px-3 text-left text-xs font-medium ${
                                        branchAnswers.interiorMaterial === opt.id
                                          ? 'border-[#FF1219] bg-[#FF1219]/12 text-white'
                                          : 'border-white/[0.1] bg-[#060607] text-[#C9CFD6]'
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <div className="text-xs font-medium text-white">{b.intSoilQ}</div>
                                <div className="mt-2 grid grid-cols-2 gap-2">
                                  {b.intSoilOpts.map((opt) => (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() =>
                                        setBranchAnswers((prev) => ({
                                          ...prev,
                                          interiorSoil: opt.id as BranchAnswers['interiorSoil'],
                                        }))
                                      }
                                      className={`ui-press min-h-[42px] cursor-pointer rounded-sm border px-3 text-left text-xs font-medium ${
                                        branchAnswers.interiorSoil === opt.id
                                          ? 'border-[#FF1219] bg-[#FF1219]/12 text-white'
                                          : 'border-white/[0.1] bg-[#060607] text-[#C9CFD6]'
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}

                          {goal === 'complex' && (
                            <div>
                              <div className="text-xs font-medium text-white">{b.complexQ}</div>
                              <div className="mt-2 grid grid-cols-2 gap-2">
                                {b.complexOpts.map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                      setBranchAnswers((prev) => ({
                                        ...prev,
                                        complexPriority: opt.id as BranchAnswers['complexPriority'],
                                      }))
                                    }
                                    className={`ui-press min-h-[42px] cursor-pointer rounded-sm border px-3 text-left text-xs font-medium ${
                                      branchAnswers.complexPriority === opt.id
                                        ? 'border-[#FF1219] bg-[#FF1219]/12 text-white'
                                        : 'border-white/[0.1] bg-[#060607] text-[#C9CFD6]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: PROCEDURES & ADD-ONS */}
                  {step === 3 && (
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {t.step4Title}
                      </h3>

                      <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                        {activeServices.map((svc) => {
                          const selected = selectedServiceIds.includes(svc.id);
                          const tariff = svc.classTariffs[vehicleClass];
                          const priceDisplay = !tariff || svc.pricingMode === 'inspection'
                            ? UI[language].services.modeLabel.inspection
                            : svc.pricingMode === 'fixed'
                              ? formatMoney(tariff.min, config.currency)
                              : svc.pricingMode === 'from'
                                ? `${UI[language].services.modeLabel.from} ${formatMoney(tariff.min, config.currency)}`
                                : `${formatMoney(tariff.min, config.currency)} – ${formatMoney(tariff.max, config.currency)}`;

                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => onToggleService(svc.id)}
                              className={`ui-press flex w-full cursor-pointer items-start justify-between gap-4 px-3 py-4 text-left ${
                                selected ? 'bg-[#FF1219]/[0.1]' : 'hover:bg-white/[0.025]'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                                    selected
                                      ? 'border-[#FF1219] bg-[#FF1219] text-white'
                                      : 'border-white/25'
                                  }`}
                                >
                                  {selected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                                </span>
                                <div>
                                  <div className="text-sm font-semibold text-white">
                                    {svc.title[language]}
                                  </div>
                                  <div className="mt-1 text-xs text-[#A9B0B7]">
                                    {svc.shortDesc[language]}
                                  </div>
                                </div>
                              </div>
                              <div className="shrink-0 text-right font-mono text-xs font-semibold text-white tabular-nums whitespace-nowrap">
                                {priceDisplay}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {compatibleAddons.length > 0 && (
                        <div className="mt-7">
                          <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#A9B0B7]">
                            {t.compatibleAddons}
                          </h4>
                          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {compatibleAddons.map((addon) => {
                              const active = selectedAddonIds.includes(addon.id);
                              const mult =
                                config.vehicleClasses.find((c) => c.id === vehicleClass)?.multiplier ?? 1;
                              const price = addon.scalesByClass ? addon.price * mult : addon.price;
                              return (
                                <button
                                  key={addon.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedAddonIds((prev) =>
                                      prev.includes(addon.id)
                                        ? prev.filter((id) => id !== addon.id)
                                        : [...prev, addon.id]
                                    )
                                  }
                                  className={`ui-press flex cursor-pointer items-start justify-between gap-3 rounded-sm border p-3.5 text-left ${
                                    active
                                      ? 'border-[#FF1219] bg-[#FF1219]/12'
                                      : 'border-white/[0.1] bg-[#060607] hover:border-white/25'
                                  }`}
                                >
                                  <div>
                                    <div className="text-xs font-semibold text-white">
                                      {addon.title[language]}
                                    </div>
                                    <div className="mt-0.5 text-[11px] text-[#A9B0B7]">
                                      {addon.detail[language]}
                                    </div>
                                  </div>
                                  <span className="font-mono text-xs font-semibold text-white tabular-nums shrink-0">
                                    +{formatMoney(price, config.currency)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* STEP 5: PHOTOS, CONTACT & CONSENT */}
                  {step === 4 && (
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {t.step5Title}
                      </h3>

                      {/* Photo attachment zone */}
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-white">{t.photosTitle}</span>
                          <span className="text-[11px] text-[#A9B0B7]">{t.photosHint}</span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-3">
                          {attachments.map((att) => (
                            <div
                              key={att.id}
                              className="group relative h-20 w-24 overflow-hidden rounded-sm border border-white/15 bg-[#060607]"
                            >
                              <img
                                src={att.dataUrl}
                                alt={att.name}
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveAttachment(att.id)}
                                aria-label={`Remove ${att.name}`}
                                className="absolute right-1 top-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm bg-[#060607]/85 text-white hover:bg-[#FF1219]"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          ))}

                          {attachments.length < MAX_FILES && (
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="ui-press flex h-20 min-w-[132px] cursor-pointer flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-white/25 bg-[#060607] px-3 text-xs font-medium text-[#D3D7DC] hover:border-[#FF1219] hover:text-white"
                            >
                              <ImagePlus className="h-4 w-4" />
                              <span>{t.addPhoto}</span>
                            </button>
                          )}
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handleFileChange}
                            className="hidden"
                          />
                        </div>
                        {photoError && (
                          <p role="alert" className="mt-1.5 text-xs text-[#F5B041]">
                            {photoError}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="calc-name" className="block text-xs font-medium text-[#D3D7DC]">
                            {t.nameLabel}
                          </label>
                          <input
                            id="calc-name"
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder={t.namePlaceholder}
                            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-white/[0.15] bg-[#060607] px-3.5 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="calc-phone" className="block text-xs font-medium text-[#D3D7DC]">
                            {t.phoneLabel}
                          </label>
                          <input
                            id="calc-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder={t.phonePlaceholder}
                            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-white/[0.15] bg-[#060607] px-3.5 font-mono text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <span className="block text-xs font-medium text-[#D3D7DC]">
                            {t.channelLabel}
                          </span>
                          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                            {(['whatsapp', 'telegram', 'phone'] as ContactChannel[]).map((ch) => (
                              <button
                                key={ch}
                                type="button"
                                onClick={() => setContactChannel(ch)}
                                className={`ui-press min-h-[44px] cursor-pointer rounded-sm border text-xs font-semibold capitalize ${
                                  contactChannel === ch
                                    ? 'border-[#FF1219] bg-[#FF1219] text-white'
                                    : 'border-white/[0.14] bg-[#060607] text-[#D3D7DC]'
                                }`}
                              >
                                {ch}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label htmlFor="calc-period" className="block text-xs font-medium text-[#D3D7DC]">
                            {t.periodLabel}
                          </label>
                          <select
                            id="calc-period"
                            value={preferredPeriod}
                            onChange={(e) => setPreferredPeriod(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-white/[0.15] bg-[#060607] px-3.5 text-sm text-white focus:border-[#FF1219] focus:outline-none"
                          >
                            {t.periodOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="calc-notes" className="block text-xs font-medium text-[#D3D7DC]">
                          {t.notesLabel}
                        </label>
                        <textarea
                          id="calc-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.notesPlaceholder}
                          className="mt-1.5 w-full resize-none rounded-sm border border-white/[0.15] bg-[#060607] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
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
                          {t.consentLabel}{' '}
                          <button
                            type="button"
                            onClick={onOpenPrivacy}
                            className="cursor-pointer text-white underline underline-offset-2 hover:text-[#FF595E]"
                          >
                            {t.privacyLink}
                          </button>
                        </span>
                      </label>

                      {formError && (
                        <p role="alert" className="text-xs font-semibold text-[#FF595E]">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(goal === 'unsure' ? 0 : 3)}
                          className="btn-secondary inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold uppercase tracking-[0.06em] text-white"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          {t.back}
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="btn-primary inline-flex min-h-[52px] flex-1 cursor-pointer items-center justify-center rounded-full bg-[#FF1219] px-8 text-xs font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60 sm:flex-none"
                        >
                          {submitting ? t.submitting : t.submitBtn}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step navigation bar (Steps 1–4) */}
                  {step < 4 && (
                    <div className="mt-8 flex items-center justify-between border-t border-white/[0.1] pt-6">
                      <button
                        type="button"
                        disabled={step === 0}
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                        className="btn-secondary inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold uppercase tracking-[0.06em] text-white disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {t.back}
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.min(4, s + 1))}
                        className="btn-primary inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#FF1219] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-white"
                      >
                        {t.next}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Sticky Porcelain #F4F2EE Quote Summary Dossier */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-[24px] bg-[#F4F2EE] p-6 text-[#121418] sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#DCDAD3] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="redline-rule" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold uppercase tracking-[0.03em] text-[#121418]">
                    {t.summaryTitle}
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#525760]">
                  {t.priceVersion}: {config.priceVersion}
                </span>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#525760]">{t.vehicleLine}</span>
                  <span className="text-right font-semibold text-[#121418]">
                    {currentVehicleDisplay || '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#525760]">{t.classLine}</span>
                  <span className="font-mono font-semibold text-[#121418]">
                    {vehicleClass}
                    {manualOverride ? ' *' : ''}
                  </span>
                </div>
              </div>

              <div className="mt-5 border-y border-[#DCDAD3] py-5">
                <div className="text-xs font-medium text-[#525760]">
                  {quote ? t.modeLabels[quote.pricingMode] : t.modeLabels.inspection}
                </div>
                <div className="mt-2 font-masthead text-3xl font-bold tracking-[-0.03em] text-[#121418] tabular-nums sm:text-4xl">
                  {quote
                    ? formatQuoteAmount(quote, language)
                    : t.modeLabels.inspection}
                </div>
              </div>

              {quote && quote.items.length > 0 && (
                <ul className="mt-4 space-y-2 border-b border-[#DCDAD3] pb-4 text-xs">
                  {quote.items.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-3">
                      <span className="text-[#2C3036]">{item.title}</span>
                      <span className="font-mono font-semibold text-[#121418] tabular-nums whitespace-nowrap shrink-0">
                        {item.priceMin == null
                          ? '—'
                          : item.priceMax != null && item.priceMax > item.priceMin
                            ? `${formatMoney(item.priceMin, quote.currency)}–${formatMoney(item.priceMax, quote.currency)}`
                            : formatMoney(item.priceMin, quote.currency)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 space-y-2 text-[11px] leading-relaxed text-[#525760]">
                {(!quote || quote.requiresInspection) && (
                  <p className="font-medium text-[#B91C1C]">{t.inspectionNotice}</p>
                )}
                <p>{t.noSlotNotice}</p>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
