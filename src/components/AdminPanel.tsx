import {
  ArrowLeft,
  Download,
  MessageCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { STATUS_META, UI } from '../data/i18n';
import {
  CurrencyCode,
  IntegrationLogEntry,
  Language,
  Lead,
  LeadStatus,
  PricingMode,
  StudioConfig,
  VehicleClassId,
  VehicleLookupEntry,
} from '../types';
import {
  buildLeadSummaryText,
  buildWhatsAppHref,
  exportLeadsToCsv,
  formatQuoteAmount,
} from '../utils/pricingEngine';
import { bumpPriceVersion } from '../utils/storage';

interface AdminPanelProps {
  config: StudioConfig;
  leads: Lead[];
  logs: IntegrationLogEntry[];
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
  onUpdateLeadNote: (leadId: string, note: string) => void;
  onDeleteLead: (leadId: string) => void;
  onRetrySync: (leadId: string) => void;
  onSaveConfig: (next: StudioConfig) => void;
  onResetDemo: () => void;
  onBackToSite: () => void;
}

type AdminTab = 'leads' | 'tariffs' | 'vehicles' | 'integrations' | 'settings';

const ALL_STATUSES: LeadStatus[] = [
  'new',
  'contacted',
  'inspection_needed',
  'quote_prepared',
  'approved',
  'scheduled',
  'in_progress',
  'done',
  'lost',
  'unreachable',
  'duplicate',
];

const CLASSES: VehicleClassId[] = ['S', 'M', 'L', 'XL', 'V'];
const PRICING_MODES: PricingMode[] = ['fixed', 'from', 'range', 'inspection'];

export function AdminPanel({
  config,
  leads,
  logs,
  language,
  onChangeLanguage,
  onUpdateLeadStatus,
  onUpdateLeadNote,
  onDeleteLead,
  onRetrySync,
  onSaveConfig,
  onResetDemo,
  onBackToSite,
}: AdminPanelProps) {
  const t = UI[language].admin;
  const [tab, setTab] = useState<AdminTab>('leads');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'calculator' | 'consultation'>('all');
  const [query, setQuery] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [draftConfig, setDraftConfig] = useState<StudioConfig>(config);
  const [toast, setToast] = useState('');

  // Add vehicle form state
  const [newMake, setNewMake] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newGen, setNewGen] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newClass, setNewClass] = useState<VehicleClassId>('M');

  useEffect(() => {
    setDraftConfig(config);
  }, [config]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  );

  useEffect(() => {
    setNoteDraft(selectedLead?.managerNote ?? '');
  }, [selectedLead?.id, selectedLead?.managerNote]);

  useEffect(() => {
    if (!selectedLead) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLeadId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedLead]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  // Strictly verifiable counts (Spec §08: no invented metrics)
  const kpis = useMemo(() => {
    const total = leads.length;
    const fresh = leads.filter((l) => l.status === 'new').length;
    const inspect = leads.filter((l) => l.status === 'inspection_needed').length;
    const syncErrors = logs.filter((l) => l.status === 'failed').length;
    return { total, fresh, inspect, syncErrors };
  }, [leads, logs]);

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (typeFilter !== 'all' && lead.type !== typeFilter) return false;
      if (!q) return true;
      return `${lead.id} ${lead.customerName} ${lead.vehicleText} ${lead.phone}`
        .toLowerCase()
        .includes(q);
    });
  }, [leads, statusFilter, typeFilter, query]);

  const handleExportCsv = () => {
    const csv = exportLeadsToCsv(filteredLeads, language);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `twins-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveWithVersionBump = () => {
    const nextVersion = bumpPriceVersion(draftConfig.priceVersion);
    onSaveConfig({ ...draftConfig, priceVersion: nextVersion });
    notify(`${t.savedMsg} (${nextVersion})`);
  };

  const handleSavePlain = () => {
    onSaveConfig(draftConfig);
    notify(t.savedMsg);
  };

  const handleAddVehicle = () => {
    if (!newMake.trim() || !newModel.trim()) return;
    const entry: VehicleLookupEntry = {
      id: `v_${Date.now()}`,
      make: newMake.trim(),
      model: newModel.trim(),
      generation: newGen.trim() || '—',
      bodyType: newBody.trim() || 'Standard',
      classId: newClass,
      active: true,
    };
    const next = { ...draftConfig, vehicleLookup: [entry, ...draftConfig.vehicleLookup] };
    setDraftConfig(next);
    onSaveConfig(next);
    setNewMake('');
    setNewModel('');
    setNewGen('');
    setNewBody('');
    notify(`${entry.make} ${entry.model} → ${entry.classId}`);
  };

  const handleRemoveVehicle = (id: string) => {
    const next = {
      ...draftConfig,
      vehicleLookup: draftConfig.vehicleLookup.filter((v) => v.id !== id),
    };
    setDraftConfig(next);
    onSaveConfig(next);
  };

  return (
    <section className="min-h-[calc(100vh-3.5rem)] bg-[#060607] py-10 lg:py-14">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-white/[0.1] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackToSite}
              className="ui-press mb-4 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-medium text-[#A9B0B7] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.backBtn}
            </button>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#A9B0B7]">
              <span className="redline-rule" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
              {t.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#A9B0B7]">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex rounded-sm border border-white/[0.12] bg-[#121214] p-1">
              {(['en', 'pl', 'ru'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLanguage(code)}
                  className={`ui-press min-h-[34px] min-w-[40px] cursor-pointer rounded-sm px-2.5 text-xs font-semibold uppercase ${
                    language === code ? 'bg-[#FF1219] text-white' : 'text-[#A9B0B7] hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onResetDemo();
                notify('Demo data restored');
              }}
              className="ui-press inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-sm border border-white/15 px-3.5 text-xs font-medium text-[#D3D7DC] hover:bg-white/[0.05]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.resetDemo}
            </button>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className="mt-5 rounded-sm border border-[#FF1219]/40 bg-[#FF1219]/10 px-4 py-3 text-xs font-medium text-white"
          >
            {toast}
          </div>
        )}

        {/* Verifiable KPI Strip */}
        <div className="mt-7 grid grid-cols-2 divide-y divide-white/[0.08] rounded-sm border border-white/[0.1] bg-[#121214] md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="p-5">
            <div className="text-xs text-[#A9B0B7]">Total Leads</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
              {kpis.total}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs text-[#A9B0B7]">New Leads</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-[#FF595E] tabular-nums">
              {kpis.fresh}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs text-[#A9B0B7]">Inspection Needed</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-[#F5B041] tabular-nums">
              {kpis.inspect}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs text-[#A9B0B7]">Tariff Version · Sync Errors</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
              {config.priceVersion} <span className="text-sm text-[#A9B0B7]">/ {kpis.syncErrors}</span>
            </div>
          </div>
        </div>

        {/* 5 Admin Tabs */}
        <div className="mt-7 flex items-center gap-1 overflow-x-auto border-b border-white/[0.1]">
          {([
            { id: 'leads', label: t.tabs.leads },
            { id: 'tariffs', label: t.tabs.tariffs },
            { id: 'vehicles', label: t.tabs.vehicles },
            { id: 'integrations', label: t.tabs.integrations },
            { id: 'settings', label: t.tabs.settings },
          ] as { id: AdminTab; label: string }[]).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`ui-press cursor-pointer border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'border-[#FF1219] text-white'
                  : 'border-transparent text-[#A9B0B7] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: LEADS */}
        {tab === 'leads' && (
          <div className="mt-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | LeadStatus)}
                  className="min-h-[42px] rounded-sm border border-white/[0.14] bg-[#121214] px-3 text-xs font-medium text-white focus:border-[#FF1219] focus:outline-none"
                >
                  <option value="all">All statuses ({leads.length})</option>
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {STATUS_META[st].label[language]}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'all' | 'calculator' | 'consultation')}
                  className="min-h-[42px] rounded-sm border border-white/[0.14] bg-[#121214] px-3 text-xs font-medium text-white focus:border-[#FF1219] focus:outline-none"
                >
                  <option value="all">All types</option>
                  <option value="calculator">Calculator</option>
                  <option value="consultation">Consultation</option>
                </select>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="ui-press inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-sm border border-white/[0.15] bg-[#121214] px-3.5 text-xs font-medium text-white hover:border-[#FF1219]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.exportCsv}
                </button>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B828A]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search ID, client, car, phone..."
                  className="min-h-[42px] w-full rounded-sm border border-white/[0.14] bg-[#121214] pl-9 pr-3 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 overflow-x-auto rounded-sm border border-white/[0.1] bg-[#121214]">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <thead className="border-b border-white/[0.1] text-xs font-medium text-[#A9B0B7]">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Client / Channel</th>
                    <th className="px-4 py-3">Vehicle / Class</th>
                    <th className="px-4 py-3 text-right">Snapshot Quote</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {filteredLeads.map((lead) => {
                    const waHref = buildWhatsAppHref(
                      lead.phone,
                      buildLeadSummaryText(lead, config, language)
                    );
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLeadId(lead.id)}
                        className="cursor-pointer transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <div className="font-mono text-xs font-semibold text-[#FF595E] tabular-nums">
                            {lead.id}
                          </div>
                          <div className="text-[11px] text-[#7B828A]">{lead.type}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-white">
                            {lead.customerName || '—'}
                          </div>
                          <div className="font-mono text-xs text-[#A9B0B7] tabular-nums">
                            {lead.phone} · {lead.contactChannel}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="text-white">{lead.vehicleText || '—'}</div>
                          <div className="text-xs text-[#A9B0B7]">
                            Class {lead.vehicleClass}
                            {lead.manualClassOverride ? ' (manual)' : ''}
                            {lead.attachments.length > 0 ? ` · ${lead.attachments.length} photo` : ''}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <div className="font-mono text-xs font-semibold text-white tabular-nums">
                            {lead.snapshot
                              ? formatQuoteAmount(lead.snapshot, language)
                              : 'Inspection'}
                          </div>
                          <div className="font-mono text-[11px] text-[#7B828A]">
                            {lead.snapshot?.priceVersion ?? '—'}
                          </div>
                        </td>
                        <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                          <select
                            aria-label={`Status for ${lead.id}`}
                            value={lead.status}
                            onChange={(e) =>
                              onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                            }
                            className={`cursor-pointer rounded-sm border border-white/[0.12] bg-[#060607] px-2.5 py-1.5 text-xs font-medium focus:border-[#FF1219] focus:outline-none ${STATUS_META[lead.status].tone}`}
                          >
                            {ALL_STATUSES.map((st) => (
                              <option key={st} value={st} className="text-white">
                                {STATUS_META[st].label[language]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td
                          className="px-4 py-3.5 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-2">
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ui-press inline-flex min-h-[36px] items-center gap-1 rounded-sm border border-white/15 px-2.5 text-xs font-medium text-white hover:border-[#FF1219]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WA
                            </a>
                            <button
                              type="button"
                              aria-label={`Delete ${lead.id}`}
                              onClick={() => onDeleteLead(lead.id)}
                              className="ui-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-white/10 text-[#A9B0B7] hover:border-red-500/50 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLeads.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-sm text-[#A9B0B7]">
                        No matching leads.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: SERVICES & TARIFF MATRIX */}
        {tab === 'tariffs' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#A9B0B7]">
                Current version: <strong className="font-mono text-white">{draftConfig.priceVersion}</strong>.
                Saving bumps the version; existing lead snapshots stay locked at submission prices.
              </p>
              <button
                type="button"
                onClick={handleSaveWithVersionBump}
                className="ui-press inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-[#FF1219] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#DC0E15]"
              >
                <Save className="h-4 w-4" />
                {t.saveVersion}
              </button>
            </div>

            <div className="space-y-4">
              {draftConfig.services.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-sm border border-white/[0.1] bg-[#121214] p-5"
                >
                  <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        aria-label={`Active ${svc.id}`}
                        checked={svc.active}
                        onChange={(e) =>
                          setDraftConfig((prev) => ({
                            ...prev,
                            services: prev.services.map((s) =>
                              s.id === svc.id ? { ...s, active: e.target.checked } : s
                            ),
                          }))
                        }
                        className="h-4 w-4 accent-[#FF1219]"
                      />
                      <div>
                        <div className="text-sm font-bold text-white">{svc.title[language]}</div>
                        <div className="font-mono text-[11px] text-[#7B828A]">{svc.slug}</div>
                      </div>
                    </div>

                    <select
                      aria-label={`Pricing mode for ${svc.id}`}
                      value={svc.pricingMode}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          services: prev.services.map((s) =>
                            s.id === svc.id ? { ...s, pricingMode: e.target.value as PricingMode } : s
                          ),
                        }))
                      }
                      className="min-h-[38px] rounded-sm border border-white/[0.14] bg-[#060607] px-3 text-xs font-medium text-white focus:border-[#FF1219] focus:outline-none"
                    >
                      {PRICING_MODES.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {CLASSES.map((cls) => {
                      const tariff = svc.classTariffs[cls];
                      return (
                        <div key={cls} className="rounded-sm bg-[#060607] p-3">
                          <div className="font-mono text-[11px] font-semibold text-[#A9B0B7]">
                            Class {cls}
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-1.5">
                            <input
                              type="number"
                              placeholder="Min"
                              value={tariff?.min ?? ''}
                              onChange={(e) => {
                                const raw = e.target.value;
                                setDraftConfig((prev) => ({
                                  ...prev,
                                  services: prev.services.map((s) => {
                                    if (s.id !== svc.id) return s;
                                    if (raw === '') {
                                      return {
                                        ...s,
                                        classTariffs: { ...s.classTariffs, [cls]: null },
                                      };
                                    }
                                    const num = Math.max(0, Number(raw) || 0);
                                    const prevMax = s.classTariffs[cls]?.max ?? num;
                                    return {
                                      ...s,
                                      classTariffs: {
                                        ...s.classTariffs,
                                        [cls]: { min: num, max: Math.max(num, prevMax) },
                                      },
                                    };
                                  }),
                                }));
                              }}
                              className="w-full rounded-sm border border-white/10 bg-[#121214] px-2 py-1 font-mono text-xs text-white tabular-nums focus:border-[#FF1219] focus:outline-none"
                            />
                            <input
                              type="number"
                              placeholder="Max"
                              value={tariff?.max ?? ''}
                              onChange={(e) => {
                                const raw = e.target.value;
                                setDraftConfig((prev) => ({
                                  ...prev,
                                  services: prev.services.map((s) => {
                                    if (s.id !== svc.id) return s;
                                    if (raw === '') {
                                      return {
                                        ...s,
                                        classTariffs: { ...s.classTariffs, [cls]: null },
                                      };
                                    }
                                    const num = Math.max(0, Number(raw) || 0);
                                    const prevMin = s.classTariffs[cls]?.min ?? num;
                                    return {
                                      ...s,
                                      classTariffs: {
                                        ...s.classTariffs,
                                        [cls]: { min: Math.min(prevMin, num), max: num },
                                      },
                                    };
                                  }),
                                }));
                              }}
                              className="w-full rounded-sm border border-white/10 bg-[#121214] px-2 py-1 font-mono text-xs text-white tabular-nums focus:border-[#FF1219] focus:outline-none"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: VEHICLE CLASS DICTIONARY */}
        {tab === 'vehicles' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-3 rounded-sm border border-white/[0.1] bg-[#121214] p-4 sm:grid-cols-6">
              <input
                type="text"
                value={newMake}
                onChange={(e) => setNewMake(e.target.value)}
                placeholder="Make (e.g. Audi)"
                className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
              />
              <input
                type="text"
                value={newModel}
                onChange={(e) => setNewModel(e.target.value)}
                placeholder="Model (e.g. Q8 e-tron)"
                className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
              />
              <input
                type="text"
                value={newGen}
                onChange={(e) => setNewGen(e.target.value)}
                placeholder="Generation"
                className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
              />
              <input
                type="text"
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="Body type"
                className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
              />
              <select
                value={newClass}
                onChange={(e) => setNewClass(e.target.value as VehicleClassId)}
                className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 font-mono text-sm text-white focus:border-[#FF1219] focus:outline-none"
              >
                {CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    Class {cls}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddVehicle}
                className="ui-press inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-[#FF1219] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#DC0E15]"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>

            <div className="overflow-x-auto rounded-sm border border-white/[0.1] bg-[#121214]">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="border-b border-white/[0.1] text-xs font-medium text-[#A9B0B7]">
                  <tr>
                    <th className="px-4 py-3">Make &amp; Model</th>
                    <th className="px-4 py-3">Generation</th>
                    <th className="px-4 py-3">Body</th>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {draftConfig.vehicleLookup.map((v) => (
                    <tr key={v.id}>
                      <td className="px-4 py-3 font-medium text-white">
                        {v.make} {v.model}
                      </td>
                      <td className="px-4 py-3 text-[#A9B0B7]">{v.generation}</td>
                      <td className="px-4 py-3 text-[#A9B0B7]">{v.bodyType}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-[#FF595E]">
                        {v.classId}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveVehicle(v.id)}
                          className="ui-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-white/10 text-[#A9B0B7] hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: INTEGRATIONS & LOGS */}
        {tab === 'integrations' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-sm border border-white/[0.1] bg-[#121214] p-6 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-white">
                Google Sheets &amp; Notifications (MVP Preview)
              </h3>
              <p className="text-xs leading-relaxed text-[#A9B0B7]">
                Leads are always saved locally first before optional sync. Secrets and service-account keys belong strictly on the backend in production.
              </p>

              <label className="flex cursor-pointer items-center justify-between border-t border-white/[0.08] pt-4 text-sm text-white">
                <span>Enable Google Sheets export</span>
                <input
                  type="checkbox"
                  checked={draftConfig.integrations.googleSheetsEnabled}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({
                      ...prev,
                      integrations: {
                        ...prev.integrations,
                        googleSheetsEnabled: e.target.checked,
                      },
                    }))
                  }
                  className="h-4 w-4 accent-[#FF1219]"
                />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={draftConfig.integrations.googleSheetsId}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({
                      ...prev,
                      integrations: { ...prev.integrations, googleSheetsId: e.target.value },
                    }))
                  }
                  placeholder="Spreadsheet ID"
                  className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 font-mono text-xs text-white placeholder:text-[#7B828A] focus:border-[#FF1219] focus:outline-none"
                />
                <input
                  type="text"
                  value={draftConfig.integrations.googleSheetsSheetName}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({
                      ...prev,
                      integrations: {
                        ...prev.integrations,
                        googleSheetsSheetName: e.target.value,
                      },
                    }))
                  }
                  placeholder="Sheet tab name"
                  className="min-h-[42px] rounded-sm border border-white/15 bg-[#060607] px-3 text-xs text-white focus:border-[#FF1219] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-5 text-xs text-[#D3D7DC]">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={draftConfig.integrations.exportCalculatorLeads}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        integrations: {
                          ...prev.integrations,
                          exportCalculatorLeads: e.target.checked,
                        },
                      }))
                    }
                    className="accent-[#FF1219]"
                  />
                  <span>Sync calculator leads</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={draftConfig.integrations.exportConsultationLeads}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        integrations: {
                          ...prev.integrations,
                          exportConsultationLeads: e.target.checked,
                        },
                      }))
                    }
                    className="accent-[#FF1219]"
                  />
                  <span>Sync consultation leads</span>
                </label>
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-4 text-sm">
                <label className="flex cursor-pointer items-center justify-between text-white">
                  <span>Telegram notification alert</span>
                  <input
                    type="checkbox"
                    checked={draftConfig.integrations.telegramEnabled}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        integrations: { ...prev.integrations, telegramEnabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-[#FF1219]"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between text-white">
                  <span>Email notification alert</span>
                  <input
                    type="checkbox"
                    checked={draftConfig.integrations.emailEnabled}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        integrations: { ...prev.integrations, emailEnabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-[#FF1219]"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={handleSavePlain}
                className="ui-press mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-[#FF1219] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#DC0E15]"
              >
                <Save className="h-4 w-4" />
                Save Integration Settings
              </button>
            </div>

            <div className="rounded-sm border border-white/[0.1] bg-[#121214] p-6 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-white">Sync History Log</h3>
              <div className="mt-4 divide-y divide-white/[0.08]">
                {logs.slice(0, 12).map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between gap-4 py-3 text-xs">
                    <div>
                      <div className="font-mono font-semibold text-white">
                        {entry.leadId} · {entry.provider}
                      </div>
                      <div className="text-[#A9B0B7]">
                        {new Date(entry.lastAttemptAt).toLocaleString()} · attempts: {entry.attempts}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-semibold ${
                          entry.status === 'synced'
                            ? 'text-[#4ADE80]'
                            : entry.status === 'failed'
                              ? 'text-[#FF595E]'
                              : 'text-[#A9B0B7]'
                        }`}
                      >
                        {entry.status}
                      </span>
                      {entry.status !== 'synced' && (
                        <button
                          type="button"
                          onClick={() => {
                            onRetrySync(entry.leadId);
                            notify(`Retried sync for ${entry.leadId}`);
                          }}
                          className="ui-press inline-flex h-8 cursor-pointer items-center gap-1 rounded-sm border border-white/15 px-2 text-white hover:border-[#FF1219]"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Retry
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS */}
        {tab === 'settings' && (
          <div className="mt-6 max-w-3xl rounded-sm border border-white/[0.1] bg-[#121214] p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {([
                ['Studio name', 'studioName'],
                ['City', 'city'],
                ['Address', 'address'],
                ['Working hours', 'workingHours'],
                ['Phone display', 'phoneDisplay'],
                ['WhatsApp digits', 'whatsappNumber'],
                ['Telegram handle', 'telegramHandle'],
                ['Email', 'email'],
                ['Instagram', 'instagramHandle'],
                ['Consent version', 'consentVersion'],
              ] as const).map(([label, key]) => (
                <div key={key}>
                  <label className="block text-xs text-[#A9B0B7]">{label}</label>
                  <input
                    type="text"
                    value={String(draftConfig[key])}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className="mt-1.5 min-h-[42px] w-full rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white focus:border-[#FF1219] focus:outline-none"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs text-[#A9B0B7]">Currency</label>
                <select
                  value={draftConfig.currency}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({
                      ...prev,
                      currency: e.target.value as CurrencyCode,
                    }))
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white focus:border-[#FF1219] focus:outline-none"
                >
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="PLN">PLN (zł)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={handleSavePlain}
                className="ui-press inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-sm bg-[#FF1219] px-6 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#DC0E15]"
              >
                <Save className="h-4 w-4" />
                Save Settings
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lead Detail Modal with Immutable Snapshot & Status History */}
      {selectedLead &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedLeadId(null)}
          >
          <div
            role="dialog"
            aria-modal="true"
            className="animate-panel-enter max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-white/15 bg-[#121214] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] pb-4">
              <div>
                <div className="font-mono text-xs font-semibold text-[#FF595E]">
                  {selectedLead.id} · {selectedLead.type}
                </div>
                <h3 className="mt-1 font-display text-3xl font-bold text-white">
                  {selectedLead.customerName || selectedLead.phone}
                </h3>
                <p className="text-xs text-[#A9B0B7]">
                  {selectedLead.vehicleText} · Class {selectedLead.vehicleClass}
                  {selectedLead.manualClassOverride ? ' (manual)' : ''} · {selectedLead.source}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeadId(null)}
                aria-label="Close"
                className="ui-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-white/15 text-white hover:border-[#FF1219]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
              <div className="rounded-sm bg-[#060607] p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#A9B0B7]">
                  Immutable Quote Snapshot
                </div>
                <div className="mt-2 font-display text-2xl font-bold text-white tabular-nums">
                  {selectedLead.snapshot
                    ? formatQuoteAmount(selectedLead.snapshot, language)
                    : 'Inspection / Consultation'}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#7B828A]">
                  Tariff: {selectedLead.snapshot?.priceVersion ?? 'none'} · Consent:{' '}
                  {selectedLead.consentVersion}
                </div>
                {selectedLead.snapshot && (
                  <ul className="mt-3 space-y-1 border-t border-white/[0.08] pt-3 text-xs text-[#D3D7DC]">
                    {selectedLead.snapshot.items.map((item) => (
                      <li key={item.id}>{item.title}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-sm bg-[#060607] p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#A9B0B7]">
                  Status History
                </div>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {selectedLead.statusHistory.map((h, i) => (
                    <li key={`${h.at}-${i}`} className="flex items-center justify-between gap-2">
                      <span className={STATUS_META[h.status].tone}>
                        {STATUS_META[h.status].label[language]}
                      </span>
                      <span className="font-mono text-[11px] text-[#7B828A]">
                        {new Date(h.at).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {selectedLead.attachments.length > 0 && (
              <div className="mt-5">
                <div className="text-xs font-semibold text-[#A9B0B7]">Attached photos</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedLead.attachments.map((att) => (
                    <img
                      key={att.id}
                      src={att.dataUrl}
                      alt={att.name}
                      className="h-20 w-24 rounded-sm border border-white/15 object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            {selectedLead.notes && (
              <div className="mt-5 border-t border-white/[0.08] pt-4 text-xs text-[#D3D7DC]">
                <strong className="text-white">Client note:</strong> {selectedLead.notes}
              </div>
            )}

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <label className="block text-xs font-semibold text-[#A9B0B7]">
                Manager internal note
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="text"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Inspection result, film brand confirmed..."
                  className="min-h-[42px] flex-1 rounded-sm border border-white/15 bg-[#060607] px-3 text-sm text-white focus:border-[#FF1219] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    onUpdateLeadNote(selectedLead.id, noteDraft);
                    notify('Manager note saved');
                  }}
                  className="ui-press min-h-[42px] cursor-pointer rounded-sm bg-[#FF1219] px-4 text-xs font-semibold text-white hover:bg-[#DC0E15]"
                >
                  Save
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => {
                  onRetrySync(selectedLead.id);
                  notify(`Synced ${selectedLead.id}`);
                }}
                className="ui-press inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-sm border border-white/15 px-4 text-xs font-medium text-white hover:border-[#FF1219]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry Sync
              </button>
              <a
                href={buildWhatsAppHref(
                  selectedLead.phone,
                  buildLeadSummaryText(selectedLead, config, language)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-press inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#FF1219] px-4 text-xs font-semibold text-white hover:bg-[#DC0E15]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Reply
              </a>
            </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
