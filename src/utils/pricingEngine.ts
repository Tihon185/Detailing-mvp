import {
  BranchAnswers,
  CurrencyCode,
  Language,
  Lead,
  QuoteCalculation,
  QuoteSnapshotItem,
  StudioConfig,
  VehicleClassId,
} from '../types';

export const CURRENCY_SYMBOL: Record<CurrencyCode, string> = {
  EUR: '€',
  GBP: '£',
  PLN: 'zł',
};

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const rounded = Math.round(amount / 10) * 10;
  const formatted = rounded.toLocaleString('en-US').replace(/,/g, ' ');
  if (currency === 'PLN') return `${formatted} zł`;
  return `${CURRENCY_SYMBOL[currency]}${formatted}`;
}

export function formatQuoteAmount(
  quote: Pick<QuoteCalculation, 'pricingMode' | 'totalMin' | 'totalMax' | 'currency' | 'unconfiguredTariff'>,
  language: Language
): string {
  if (quote.unconfiguredTariff || quote.totalMin == null) {
    return language === 'ru'
      ? 'Нужен осмотр / уточнить'
      : language === 'pl'
        ? 'Wymaga oględzin'
        : 'Inspection required';
  }
  if (quote.pricingMode === 'inspection') {
    return language === 'ru'
      ? 'После осмотра'
      : language === 'pl'
        ? 'Po oględzinach'
        : 'After inspection';
  }
  if (quote.pricingMode === 'fixed') {
    return formatMoney(quote.totalMin, quote.currency);
  }
  if (quote.pricingMode === 'from') {
    const prefix = language === 'ru' ? 'от ' : language === 'pl' ? 'od ' : 'From ';
    return `${prefix}${formatMoney(quote.totalMin, quote.currency)}`;
  }
  const min = formatMoney(quote.totalMin, quote.currency);
  const max = formatMoney(quote.totalMax ?? quote.totalMin, quote.currency);
  return min === max ? min : `${min} – ${max}`;
}

export function calculateQuoteFromRules(
  config: StudioConfig,
  language: Language,
  vehicleClass: VehicleClassId,
  conditionId: 'light' | 'medium' | 'heavy' | 'unsure',
  selectedServiceIds: string[],
  selectedAddonIds: string[],
  branchAnswers: BranchAnswers
): QuoteCalculation {
  const classMeta = config.vehicleClasses.find((c) => c.id === vehicleClass);
  const classMult = classMeta?.multiplier ?? 1;
  const conditionRule = config.conditionRules.find((r) => r.id === conditionId);

  const selectedServices = config.services.filter((s) => selectedServiceIds.includes(s.id));
  const selectedAddons = config.addons.filter((a) => selectedAddonIds.includes(a.id));

  const items: QuoteSnapshotItem[] = [];
  let minSum = 0;
  let maxSum = 0;
  let hasRange = false;
  let hasFrom = false;
  let hasInspectionService = false;
  let unconfiguredTariff = false;

  for (const svc of selectedServices) {
    const tariff = svc.classTariffs[vehicleClass];
    if (!tariff) {
      unconfiguredTariff = true;
      items.push({
        id: svc.id,
        title: svc.title[language],
        kind: 'service',
        pricingMode: 'inspection',
        priceMin: null,
        priceMax: null,
      });
      continue;
    }

    if (svc.pricingMode === 'inspection') {
      hasInspectionService = true;
      items.push({
        id: svc.id,
        title: svc.title[language],
        kind: 'service',
        pricingMode: 'inspection',
        priceMin: null,
        priceMax: null,
      });
      continue;
    }

    if (svc.pricingMode === 'range') hasRange = true;
    if (svc.pricingMode === 'from') hasFrom = true;

    minSum += tariff.min;
    maxSum += tariff.max;
    items.push({
      id: svc.id,
      title: svc.title[language],
      kind: 'service',
      pricingMode: svc.pricingMode,
      priceMin: tariff.min,
      priceMax: tariff.max,
    });
  }

  // Condition modifier rule (applied when numeric tariffs exist)
  if (conditionRule && !unconfiguredTariff && selectedServices.length > 0 && !conditionRule.forcesInspection) {
    if (conditionRule.minAdd > 0 || conditionRule.maxAdd > 0) {
      const cMin = Math.round((conditionRule.minAdd * classMult) / 10) * 10;
      const cMax = Math.round((conditionRule.maxAdd * classMult) / 10) * 10;
      minSum += cMin;
      maxSum += cMax;
      if (cMax > cMin) hasRange = true;
      items.push({
        id: `condition_${conditionRule.id}`,
        title: conditionRule.label[language],
        kind: 'condition',
        pricingMode: cMax > cMin ? 'range' : 'fixed',
        priceMin: cMin,
        priceMax: cMax,
      });
    }
  }

  // Add-ons
  for (const addon of selectedAddons) {
    const price = addon.scalesByClass
      ? Math.round((addon.price * classMult) / 10) * 10
      : addon.price;
    minSum += price;
    maxSum += price;
    items.push({
      id: addon.id,
      title: addon.title[language],
      kind: 'addon',
      pricingMode: 'fixed',
      priceMin: price,
      priceMax: price,
    });
  }

  const branchUncertainty =
    branchAnswers.polishDefects === 'deep' ||
    branchAnswers.polishDefects === 'unknown' ||
    branchAnswers.interiorSoil === 'odor_bio' ||
    branchAnswers.interiorSoil === 'unknown' ||
    branchAnswers.ppfCoverage === 'unknown';

  const requiresInspection =
    selectedServices.length === 0 ||
    hasInspectionService ||
    unconfiguredTariff ||
    Boolean(conditionRule?.forcesInspection) ||
    branchUncertainty;

  if (selectedServices.length === 0 || hasInspectionService || unconfiguredTariff) {
    return {
      pricingMode: 'inspection',
      requiresInspection: true,
      unconfiguredTariff: selectedServices.length > 0 && unconfiguredTariff,
      totalMin: null,
      totalMax: null,
      currency: config.currency,
      priceVersion: config.priceVersion,
      items,
    };
  }

  let effectiveMode: QuoteCalculation['pricingMode'] = 'fixed';
  if (hasRange || maxSum > minSum) effectiveMode = 'range';
  else if (hasFrom) effectiveMode = 'from';

  if (conditionRule?.forcesInspection || branchUncertainty) {
    effectiveMode = 'from';
  }

  return {
    pricingMode: effectiveMode,
    requiresInspection,
    unconfiguredTariff: false,
    totalMin: Math.round(minSum / 10) * 10,
    totalMax: Math.round(maxSum / 10) * 10,
    currency: config.currency,
    priceVersion: config.priceVersion,
    items,
  };
}

export function buildLeadSummaryText(
  lead: Lead,
  config: StudioConfig,
  language: Language
): string {
  const header = `${config.studioName} · ${lead.id}`;
  const car = `${lead.vehicleText || '—'} (Class ${lead.vehicleClass})`;
  const priceLine = lead.snapshot
    ? `${formatQuoteAmount(lead.snapshot, language)} (${lead.snapshot.priceVersion})`
    : language === 'ru'
      ? 'Консультация / после осмотра'
      : language === 'pl'
        ? 'Konsultacja / po oględzinach'
        : 'Consultation / inspection';
  const items = lead.snapshot?.items.map((item) => `- ${item.title}`).join('\n') ?? '- Consultation';
  const lines = [
    header,
    `Client: ${lead.customerName || '—'} (${lead.phone})`,
    `Vehicle: ${car}`,
    `Preferred period: ${lead.preferredPeriod}`,
    `Estimate: ${priceLine}`,
    items,
  ];
  if (lead.notes) lines.push(`Notes: ${lead.notes}`);
  return lines.join('\n');
}

export function buildWhatsAppHref(numberDigits: string, text: string): string {
  const clean = numberDigits.replace(/[^\d]/g, '') || '48500123456';
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

export function buildTelegramHref(handle: string, text: string): string {
  const clean = handle.replace(/^@/, '').trim() || 'twinsdetailing';
  return `https://t.me/${clean}?text=${encodeURIComponent(text)}`;
}

export function exportLeadsToCsv(leads: Lead[], language: Language): string {
  const headers = [
    'lead_id',
    'created_at',
    'type',
    'status',
    'client_name',
    'phone',
    'channel',
    'vehicle',
    'class',
    'condition',
    'estimate',
    'price_version',
    'preferred_period',
    'consent_version',
    'notes',
    'manager_note',
  ];

  const escape = (val: string) => `"${String(val).replace(/"/g, '""')}"`;

  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.createdAt,
      lead.type,
      lead.status,
      lead.customerName,
      lead.phone,
      lead.contactChannel,
      lead.vehicleText,
      lead.vehicleClass,
      lead.conditionId,
      lead.snapshot ? formatQuoteAmount(lead.snapshot, language) : 'inspection',
      lead.snapshot?.priceVersion ?? '',
      lead.preferredPeriod,
      lead.consentVersion,
      lead.notes,
      lead.managerNote,
    ]
      .map(escape)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}
