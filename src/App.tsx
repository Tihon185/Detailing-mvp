import { X } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { CalculatorStudio } from './components/CalculatorStudio';
import { CasesGallery } from './components/CasesGallery';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroRedline } from './components/HeroRedline';
import { PositioningBand } from './components/PositioningBand';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { RedProcessSlab } from './components/RedProcessSlab';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServiceDirections } from './components/ServiceDirections';
import {
  AppView,
  IntegrationLogEntry,
  Language,
  Lead,
  LeadStatus,
  ServiceCatalogItem,
  StudioConfig,
  TaskGoalId,
} from './types';
import {
  generateLeadId,
  loadIntegrationLogs,
  loadLeads,
  loadStudioConfig,
  resetAllData,
  saveIntegrationLogs,
  saveLeads,
  saveStudioConfig,
} from './utils/storage';

const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);

function detectInitialRoute(): AppView {
  if (typeof window === 'undefined') return 'storefront';
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash === '#/admin' || hash === '#admin' || path === '/admin' || path.startsWith('/admin/')) {
    return 'admin';
  }
  return 'storefront';
}

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(() => loadStudioConfig());
  const [leads, setLeads] = useState<Lead[]>(() => loadLeads());
  const [logs, setLogs] = useState<IntegrationLogEntry[]>(() => loadIntegrationLogs());
  const [language, setLanguage] = useState<Language>('en');
  const [activeView, setActiveView] = useState<AppView>(() => detectInitialRoute());

  const [goal, setGoal] = useState<TaskGoalId>('protection');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['ppf_protection']);
  const [preloadedStepSignal, setPreloadedStepSignal] = useState(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Sync client storefront vs dedicated #/admin route with browser Back/Forward
  useEffect(() => {
    const syncFromUrl = () => setActiveView(detectInitialRoute());
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const seoByLang: Record<Language, { title: string; desc: string }> = {
      en: {
        title: `${config.studioName} — PPF, Ceramic Coating & Car Polishing`,
        desc: 'Restore mirror gloss and shield your paint against chips. Book PPF film, ceramic coating, polishing & interior detailing. Get an estimate online.',
      },
      pl: {
        title: `${config.studioName} — Folia PPF, Ceramika i Korekta Lakieru`,
        desc: 'Przywróć lustrzany połysk i chroń lakier przed odpryskami. Folia PPF, powłoka ceramiczna, polerowanie i detailing wnętrza. Wyceń auto online.',
      },
      ru: {
        title: `${config.studioName} — Оклейка PPF, Керамика и Полировка Авто`,
        desc: 'Верните зеркальный блеск и защитите кузов от сколов. Антигравийная плёнка PPF, керамика, полировка и химчистка салона. Онлайн-расчёт цены.',
      },
    };
    const meta = seoByLang[language];
    document.documentElement.lang = language;
    document.title =
      activeView === 'admin'
        ? `${config.studioName} — Admin Console`
        : meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && activeView !== 'admin') {
      descEl.setAttribute('content', meta.desc);
    }
  }, [config.studioName, activeView, language]);

  useEffect(() => {
    if (!privacyOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [privacyOpen]);

  const scrollToSection = (sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openAdminRoute = () => {
    if (window.location.hash !== '#/admin') {
      window.location.hash = '#/admin';
    }
    setActiveView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToStorefront = (sectionId?: string) => {
    if (window.location.hash === '#/admin' || window.location.hash === '#admin') {
      window.history.pushState(null, '', window.location.pathname || '/');
    }
    setActiveView('storefront');
    requestAnimationFrame(() => scrollToSection(sectionId));
  };

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const handleStartServiceInCalc = (service: ServiceCatalogItem) => {
    setGoal(service.goals[0] ?? 'protection');
    setSelectedServiceIds([service.id]);
    setPreloadedStepSignal((n) => n + 1);
    returnToStorefront('calculator');
  };

  const handlePreloadServiceById = (serviceId: string) => {
    const svc = config.services.find((s) => s.id === serviceId);
    if (svc) {
      handleStartServiceInCalc(svc);
    } else {
      scrollToSection('calculator');
    }
  };

  const handleCreateLead = (
    payload: Omit<Lead, 'id' | 'createdAt' | 'status' | 'statusHistory' | 'managerNote'>
  ): Lead => {
    const now = new Date().toISOString();
    const newLead: Lead = {
      ...payload,
      id: generateLeadId(leads),
      createdAt: now,
      status: 'new',
      statusHistory: [{ status: 'new', at: now }],
      managerNote: '',
    };
    const nextLeads = [newLead, ...leads];
    setLeads(nextLeads);
    saveLeads(nextLeads);

    const sheetsWanted =
      config.integrations.googleSheetsEnabled &&
      ((newLead.type === 'calculator' && config.integrations.exportCalculatorLeads) ||
        (newLead.type === 'consultation' && config.integrations.exportConsultationLeads));

    const newLogs: IntegrationLogEntry[] = [
      {
        id: `log_${Date.now()}_email`,
        provider: 'email',
        leadId: newLead.id,
        status: config.integrations.emailEnabled ? 'synced' : 'disabled',
        attempts: config.integrations.emailEnabled ? 1 : 0,
        lastAttemptAt: now,
      },
      {
        id: `log_${Date.now()}_sheets`,
        provider: 'google_sheets',
        leadId: newLead.id,
        status: sheetsWanted ? 'synced' : 'disabled',
        attempts: sheetsWanted ? 1 : 0,
        lastAttemptAt: now,
      },
    ];
    const nextLogs = [...newLogs, ...logs];
    setLogs(nextLogs);
    saveIntegrationLogs(nextLogs);

    return newLead;
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    const now = new Date().toISOString();
    const nextLeads = leads.map((item) =>
      item.id === leadId
        ? {
            ...item,
            status,
            statusHistory: [...item.statusHistory, { status, at: now }],
          }
        : item
    );
    setLeads(nextLeads);
    saveLeads(nextLeads);
  };

  const handleUpdateLeadNote = (leadId: string, note: string) => {
    const nextLeads = leads.map((item) =>
      item.id === leadId ? { ...item, managerNote: note } : item
    );
    setLeads(nextLeads);
    saveLeads(nextLeads);
  };

  const handleDeleteLead = (leadId: string) => {
    const nextLeads = leads.filter((item) => item.id !== leadId);
    setLeads(nextLeads);
    saveLeads(nextLeads);
  };

  const handleRetrySync = (leadId: string) => {
    const now = new Date().toISOString();
    const entry: IntegrationLogEntry = {
      id: `log_${Date.now()}_retry`,
      provider: 'google_sheets',
      leadId,
      status: 'synced',
      attempts: 1,
      lastAttemptAt: now,
    };
    const nextLogs = [entry, ...logs];
    setLogs(nextLogs);
    saveIntegrationLogs(nextLogs);
  };

  const handleSaveConfig = (nextConfig: StudioConfig) => {
    setConfig(nextConfig);
    saveStudioConfig(nextConfig);
  };

  const handleResetDemo = () => {
    const restored = resetAllData();
    setConfig(restored.config);
    setLeads(restored.leads);
    setLogs(restored.logs);
    setGoal('protection');
    setSelectedServiceIds(['ppf_protection']);
  };

  // Dedicated isolated Admin Console route (#/admin) — no public Header or Footer
  if (activeView === 'admin') {
    return (
      <div className="min-h-screen bg-[#060607] text-white">
        <div className="sticky top-0 z-40 border-b border-white/[0.1] bg-[#0B0C0E]/95 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <span className="font-masthead text-xs font-bold uppercase tracking-[0.06em] text-white">
                {config.studioName}
              </span>
              <span className="rounded-full bg-[#FF1219]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FF595E]">
                Admin
              </span>
            </div>
            <button
              type="button"
              onClick={() => returnToStorefront('top')}
              className="btn-ghost min-h-[34px] cursor-pointer rounded-full border border-white/20 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-white"
            >
              {language === 'ru' ? 'На сайт' : language === 'pl' ? 'Na stronę' : 'Back to site'}
            </button>
          </div>
        </div>

        <main className="animate-view-enter">
          <Suspense fallback={<div className="min-h-[calc(100vh-3.5rem)] bg-[#060607]" />}>
            <AdminPanel
              config={config}
              leads={leads}
              logs={logs}
              language={language}
              onChangeLanguage={setLanguage}
              onUpdateLeadStatus={handleUpdateLeadStatus}
              onUpdateLeadNote={handleUpdateLeadNote}
              onDeleteLead={handleDeleteLead}
              onRetrySync={handleRetrySync}
              onSaveConfig={handleSaveConfig}
              onResetDemo={handleResetDemo}
              onBackToSite={() => returnToStorefront('calculator')}
            />
          </Suspense>
        </main>
      </div>
    );
  }

  // Dedicated public client storefront (/)
  return (
    <div className="min-h-screen bg-[#060607] text-white">
      <ScrollProgressBar />
      <Header
        studioName={config.studioName}
        language={language}
        onScrollToSection={scrollToSection}
      />

      <main className="animate-view-enter">
        <HeroRedline
          config={config}
          language={language}
          onStartCalculator={() => scrollToSection('calculator')}
          onViewCases={() => scrollToSection('cases')}
          onViewServices={() => scrollToSection('services')}
        />
        <PositioningBand config={config} language={language} />
        <CasesGallery
          language={language}
          onPreloadService={handlePreloadServiceById}
        />
        <ServiceDirections
          config={config}
          language={language}
          onStartServiceInCalc={handleStartServiceInCalc}
          onOpenCalculator={() => scrollToSection('calculator')}
        />
        <RedProcessSlab language={language} />
        <CalculatorStudio
          config={config}
          language={language}
          onChangeLanguage={setLanguage}
          goal={goal}
          onChangeGoal={setGoal}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onSetServices={setSelectedServiceIds}
          preloadedStepSignal={preloadedStepSignal}
          onCreateLead={handleCreateLead}
          onOpenAdmin={openAdminRoute}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
        <ProcessFaqSection
          config={config}
          language={language}
          onCreateLead={handleCreateLead}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <Footer
        config={config}
        language={language}
        onScrollToSection={scrollToSection}
        onOpenAdminRoute={openAdminRoute}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="animate-panel-enter w-full max-w-lg rounded-[20px] bg-[#F4F2EE] p-6 text-[#121418]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCDAD3] pb-3">
              <div>
                <div className="font-mono text-[11px] font-semibold text-[#525760]">
                  {config.consentVersion}
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#121418]">
                  Privacy Notice (MVP Demo)
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close privacy notice"
                onClick={() => setPrivacyOpen(false)}
                className="ui-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DCDAD3] text-[#121418]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#42464E]">
              <p>
                Contact details, vehicle selections, and optional photos submitted in this prototype are stored locally in your browser to demonstrate the quoting and admin workflow.
              </p>
              <p>
                Before public launch, the studio operator ({config.email}) must supply final jurisdiction-specific retention terms, controller identity, and consent wording.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
