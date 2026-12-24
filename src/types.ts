export type Language = 'en' | 'pl' | 'ru';

export type CurrencyCode = 'EUR' | 'GBP' | 'PLN';

export type AppView = 'storefront' | 'admin';

export type VehicleClassId = 'S' | 'M' | 'L' | 'XL' | 'V';

export type PricingMode = 'fixed' | 'from' | 'range' | 'inspection';

export type TaskGoalId = 'appearance' | 'protection' | 'interior' | 'complex' | 'unsure';

export type ServiceGroupId = 'exterior' | 'protection' | 'interior' | 'addons_zone' | 'complex';

export type ContactChannel = 'whatsapp' | 'telegram' | 'phone';

export type LeadType = 'calculator' | 'consultation' | 'booking' | 'corporate';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'inspection_needed'
  | 'quote_prepared'
  | 'approved'
  | 'scheduled'
  | 'in_progress'
  | 'done'
  | 'lost'
  | 'unreachable'
  | 'duplicate';

export type LocalizedText = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export interface VehicleClassMeta {
  id: VehicleClassId;
  label: LocalizedText;
  description: LocalizedText;
  multiplier: number;
}

export interface VehicleLookupEntry {
  id: string;
  make: string;
  model: string;
  generation: string;
  bodyType: string;
  classId: VehicleClassId;
  active: boolean;
}

export interface ServiceCatalogItem {
  id: string;
  slug: string;
  group: ServiceGroupId;
  goals: TaskGoalId[];
  active: boolean;
  pricingMode: PricingMode;
  title: LocalizedText;
  shortDesc: LocalizedText;
  forWhom: LocalizedText;
  inclusions: LocalizedList;
  exclusions: LocalizedList;
  limitations: LocalizedText;
  image: string;
  durationLabel: LocalizedText;
  warrantyLabel: LocalizedText | null;
  /** Per-class price rules (EUR/GBP/PLN base currency configured in StudioConfig) */
  classTariffs: Record<VehicleClassId, { min: number; max: number } | null>;
}

export interface AddonOption {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  compatibleGroups: ServiceGroupId[];
  price: number;
  scalesByClass: boolean;
  active: boolean;
}

export interface ConditionModifierRule {
  id: 'light' | 'medium' | 'heavy' | 'unsure';
  label: LocalizedText;
  desc: LocalizedText;
  minAdd: number;
  maxAdd: number;
  forcesInspection: boolean;
}

export interface BranchAnswers {
  polishDefects?: 'haze' | 'swirls' | 'deep' | 'unknown';
  ceramicGoal?: 'gloss' | 'easy_wash' | 'max_shield' | 'unknown';
  interiorMaterial?: 'fabric' | 'leather' | 'combined' | 'unknown';
  interiorSoil?: 'light' | 'stains_pet' | 'odor_bio' | 'unknown';
  ppfCoverage?: 'front' | 'zones' | 'full' | 'unknown';
  complexPriority?: 'resale' | 'refresh' | 'protect_new' | 'unknown';
}

export interface AttachmentPreview {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
}

export interface QuoteSnapshotItem {
  id: string;
  title: string;
  kind: 'service' | 'addon' | 'condition';
  pricingMode: PricingMode;
  priceMin: number | null;
  priceMax: number | null;
}

export interface QuoteCalculation {
  pricingMode: PricingMode;
  requiresInspection: boolean;
  unconfiguredTariff: boolean;
  totalMin: number | null;
  totalMax: number | null;
  currency: CurrencyCode;
  priceVersion: string;
  items: QuoteSnapshotItem[];
}

export interface StatusHistoryEntry {
  status: LeadStatus;
  at: string;
  note?: string;
}

export interface IntegrationLogEntry {
  id: string;
  provider: 'google_sheets' | 'telegram' | 'email';
  leadId: string;
  status: 'synced' | 'pending' | 'failed' | 'disabled';
  attempts: number;
  lastError?: string;
  lastAttemptAt: string;
}

export interface Lead {
  id: string;
  type: LeadType;
  createdAt: string;
  status: LeadStatus;
  statusHistory: StatusHistoryEntry[];
  managerNote: string;
  source: string;
  customerName: string;
  phone: string;
  contactChannel: ContactChannel;
  preferredPeriod: string;
  goal: TaskGoalId;
  vehicleText: string;
  vehicleClass: VehicleClassId;
  manualClassOverride: boolean;
  conditionId: 'light' | 'medium' | 'heavy' | 'unsure';
  branchAnswers: BranchAnswers;
  notes: string;
  attachments: AttachmentPreview[];
  consentAccepted: boolean;
  consentVersion: string;
  consentAt: string;
  /** Immutable snapshot captured at submission time — unaffected by future price edits */
  snapshot: QuoteCalculation | null;
}

export interface PortfolioCase {
  id: string;
  group: ServiceGroupId;
  vehicleClass: VehicleClassId;
  vehicle: string;
  task: LocalizedText;
  procedures: LocalizedList;
  result: LocalizedText;
  timelineLabel: LocalizedText;
  imageBefore?: string;
  imageAfter: string;
  beforeLabel?: LocalizedText;
  afterLabel?: LocalizedText;
  isBeforeAfter: boolean;
  serviceIdToPreload: string;
  consentConfirmed: boolean;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface IntegrationSettings {
  googleSheetsEnabled: boolean;
  googleSheetsId: string;
  googleSheetsSheetName: string;
  exportCalculatorLeads: boolean;
  exportConsultationLeads: boolean;
  telegramEnabled: boolean;
  telegramChatLabel: string;
  emailEnabled: boolean;
  notificationEmail: string;
}

export interface StudioConfig {
  studioName: string;
  city: string;
  address: string;
  workingHours: string;
  currency: CurrencyCode;
  priceVersion: string;
  whatsappNumber: string;
  telegramHandle: string;
  phoneDisplay: string;
  email: string;
  instagramHandle: string;
  consentVersion: string;
  vehicleClasses: VehicleClassMeta[];
  vehicleLookup: VehicleLookupEntry[];
  services: ServiceCatalogItem[];
  addons: AddonOption[];
  conditionRules: ConditionModifierRule[];
  integrations: IntegrationSettings;
}
