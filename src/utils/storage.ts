import { INITIAL_DEMO_LEADS, INITIAL_INTEGRATION_LOGS, INITIAL_STUDIO_CONFIG } from '../data/catalog';
import { IntegrationLogEntry, Lead, StudioConfig } from '../types';

const CONFIG_KEY = 'twins_redline_config_v1';
const LEADS_KEY = 'twins_redline_leads_v1';
const LOGS_KEY = 'twins_redline_logs_v1';

export function loadStudioConfig(): StudioConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return INITIAL_STUDIO_CONFIG;
    const parsed = JSON.parse(raw) as StudioConfig;
    if (!parsed || !Array.isArray(parsed.services) || !Array.isArray(parsed.vehicleLookup)) {
      return INITIAL_STUDIO_CONFIG;
    }
    const defaultImageById = new Map(
      INITIAL_STUDIO_CONFIG.services.map((svc) => [svc.id, svc.image])
    );
    const services = parsed.services.map((svc) => {
      const defaultImage = defaultImageById.get(svc.id);
      const isStaleLocalAsset =
        !svc.image ||
        svc.image.includes('/src/assets/images/') ||
        svc.image.endsWith('.jpg');
      return defaultImage && isStaleLocalAsset ? { ...svc, image: defaultImage } : svc;
    });
    return {
      ...INITIAL_STUDIO_CONFIG,
      ...parsed,
      services,
      vehicleClasses: Array.isArray(parsed.vehicleClasses)
        ? parsed.vehicleClasses
        : INITIAL_STUDIO_CONFIG.vehicleClasses,
      addons: Array.isArray(parsed.addons)
        ? parsed.addons
        : INITIAL_STUDIO_CONFIG.addons,
      conditionRules: Array.isArray(parsed.conditionRules)
        ? parsed.conditionRules
        : INITIAL_STUDIO_CONFIG.conditionRules,
      integrations: {
        ...INITIAL_STUDIO_CONFIG.integrations,
        ...(parsed.integrations ?? {}),
      },
    };
  } catch {
    return INITIAL_STUDIO_CONFIG;
  }
}

export function saveStudioConfig(config: StudioConfig): void {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Quota or private-browsing fallback
  }
}

export function loadLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    if (!raw) return INITIAL_DEMO_LEADS;
    const parsed = JSON.parse(raw) as Lead[];
    return Array.isArray(parsed) ? parsed : INITIAL_DEMO_LEADS;
  } catch {
    return INITIAL_DEMO_LEADS;
  }
}

export function saveLeads(leads: Lead[]): void {
  try {
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota errors (e.g., if user attaches very large demo photos)
  }
}

export function loadIntegrationLogs(): IntegrationLogEntry[] {
  try {
    const raw = localStorage.getItem(LOGS_KEY);
    if (!raw) return INITIAL_INTEGRATION_LOGS;
    const parsed = JSON.parse(raw) as IntegrationLogEntry[];
    return Array.isArray(parsed) ? parsed : INITIAL_INTEGRATION_LOGS;
  } catch {
    return INITIAL_INTEGRATION_LOGS;
  }
}

export function saveIntegrationLogs(logs: IntegrationLogEntry[]): void {
  try {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  } catch {
    // Ignore
  }
}

export function resetAllData(): {
  config: StudioConfig;
  leads: Lead[];
  logs: IntegrationLogEntry[];
} {
  try {
    localStorage.removeItem(CONFIG_KEY);
    localStorage.removeItem(LEADS_KEY);
    localStorage.removeItem(LOGS_KEY);
  } catch {
    // Ignore
  }
  return {
    config: INITIAL_STUDIO_CONFIG,
    leads: INITIAL_DEMO_LEADS,
    logs: INITIAL_INTEGRATION_LOGS,
  };
}

export function generateLeadId(existing: Lead[]): string {
  const maxNum = existing.reduce((acc, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number(match[1]) : 1040;
    return Number.isFinite(num) && num > acc ? num : acc;
  }, 1048);
  return `RD-${maxNum + 1}`;
}

export function bumpPriceVersion(current: string): string {
  const match = current.match(/^v(\d+)\.(\d+)$/);
  if (!match) return 'v1.1';
  const major = Number(match[1]);
  const minor = Number(match[2]) + 1;
  return `v${major}.${minor}`;
}
