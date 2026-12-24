import caseAfterMirrorImg from '../assets/images/case_after_mirror_1798095654015.webp';
import caseBeforeSwirlsImg from '../assets/images/case_before_swirls_1798095632943.webp';
import caseCeramicBeforeImg from '../assets/images/case_ceramic_before_1798097257661.webp';
import caseInteriorBeforeImg from '../assets/images/case_interior_before_1798097257829.webp';
import casePpfAfterImg from '../assets/images/case_ppf_after_1798097259393.webp';
import casePpfBeforeImg from '../assets/images/case_ppf_before_1798097280899.webp';
import ctaStudioFinaleImg from '../assets/images/cta_studio_finale_1797942899772.webp';
import heroCenterCarImg from '../assets/images/hero_center_car_1798095630499.webp';
import showcaseCeramicHydroImg from '../assets/images/showcase_ceramic_hydro_1797942896909.webp';
import showcaseInteriorAlcantaraImg from '../assets/images/showcase_interior_alcantara_1797942898335.webp';
import caseAfterMirrorSm from '../assets/images/sm/case_after_mirror_1798095654015.webp';
import caseBeforeSwirlsSm from '../assets/images/sm/case_before_swirls_1798095632943.webp';
import caseCeramicBeforeSm from '../assets/images/sm/case_ceramic_before_1798097257661.webp';
import caseInteriorBeforeSm from '../assets/images/sm/case_interior_before_1798097257829.webp';
import casePpfAfterSm from '../assets/images/sm/case_ppf_after_1798097259393.webp';
import casePpfBeforeSm from '../assets/images/sm/case_ppf_before_1798097280899.webp';
import ctaStudioFinaleSm from '../assets/images/sm/cta_studio_finale_1797942899772.webp';
import heroCenterCarSm from '../assets/images/sm/hero_center_car_1798095630499.webp';
import showcaseCeramicHydroSm from '../assets/images/sm/showcase_ceramic_hydro_1797942896909.webp';
import showcaseInteriorAlcantaraSm from '../assets/images/sm/showcase_interior_alcantara_1797942898335.webp';
import svcCeramicApplySm from '../assets/images/sm/svc_ceramic_apply_1798095633204.webp';
import svcComplexPrepSm from '../assets/images/sm/svc_complex_prep_1798095654092.webp';
import svcInteriorCleanSm from '../assets/images/sm/svc_interior_clean_1798095632396.webp';
import svcPaintPolishSm from '../assets/images/sm/svc_paint_polish_1798095632743.webp';
import svcPpfInstallSm from '../assets/images/sm/svc_ppf_install_1798095633027.webp';
import svcWheelsGlassSm from '../assets/images/sm/svc_wheels_glass_1798095632835.webp';
import svcCeramicApplyImg from '../assets/images/svc_ceramic_apply_1798095633204.webp';
import svcComplexPrepImg from '../assets/images/svc_complex_prep_1798095654092.webp';
import svcInteriorCleanImg from '../assets/images/svc_interior_clean_1798095632396.webp';
import svcPaintPolishImg from '../assets/images/svc_paint_polish_1798095632743.webp';
import svcPpfInstallImg from '../assets/images/svc_ppf_install_1798095633027.webp';
import svcWheelsGlassImg from '../assets/images/svc_wheels_glass_1798095632835.webp';
import caseAfterMirrorThumb from '../assets/images/thumb/case_after_mirror_1798095654015.webp';
import casePpfAfterThumb from '../assets/images/thumb/case_ppf_after_1798097259393.webp';
import showcaseCeramicHydroThumb from '../assets/images/thumb/showcase_ceramic_hydro_1797942896909.webp';
import showcaseInteriorAlcantaraThumb from '../assets/images/thumb/showcase_interior_alcantara_1797942898335.webp';
import {
  FaqItem,
  IntegrationLogEntry,
  Lead,
  PortfolioCase,
  StudioConfig,
  VehicleLookupEntry,
} from '../types';
import { ASSET_LQIP } from './lqip';

export const ASSETS = {
  hero: heroCenterCarImg,
  ppf: svcPpfInstallImg,
  ceramic: svcCeramicApplyImg,
  correction: svcPaintPolishImg,
  interior: svcInteriorCleanImg,
  complex: svcComplexPrepImg,
  wheels: svcWheelsGlassImg,
  beforeSwirls: caseBeforeSwirlsImg,
  afterMirror: caseAfterMirrorImg,
  ppfBefore: casePpfBeforeImg,
  ppfAfter: casePpfAfterImg,
  ceramicBefore: caseCeramicBeforeImg,
  ceramicAfter: showcaseCeramicHydroImg,
  interiorBefore: caseInteriorBeforeImg,
  interiorAfter: showcaseInteriorAlcantaraImg,
  finale: ctaStudioFinaleImg,
};

interface AssetMeta {
  sm: string;
  smWidth: number;
  lgWidth: number;
  lqip: string;
  thumb?: string;
}

const ASSET_META: Record<string, AssetMeta> = {
  [heroCenterCarImg]: { sm: heroCenterCarSm, smWidth: 768, lgWidth: 1376, lqip: ASSET_LQIP.hero },
  [svcPpfInstallImg]: { sm: svcPpfInstallSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.ppf },
  [svcCeramicApplyImg]: { sm: svcCeramicApplySm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.ceramic },
  [svcPaintPolishImg]: { sm: svcPaintPolishSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.correction },
  [svcInteriorCleanImg]: { sm: svcInteriorCleanSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.interior },
  [svcComplexPrepImg]: { sm: svcComplexPrepSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.complex },
  [svcWheelsGlassImg]: { sm: svcWheelsGlassSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.wheels },
  [caseBeforeSwirlsImg]: { sm: caseBeforeSwirlsSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.beforeSwirls },
  [caseAfterMirrorImg]: { sm: caseAfterMirrorSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.afterMirror, thumb: caseAfterMirrorThumb },
  [casePpfBeforeImg]: { sm: casePpfBeforeSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.ppfBefore },
  [casePpfAfterImg]: { sm: casePpfAfterSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.ppfAfter, thumb: casePpfAfterThumb },
  [caseCeramicBeforeImg]: { sm: caseCeramicBeforeSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.ceramicBefore },
  [showcaseCeramicHydroImg]: { sm: showcaseCeramicHydroSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.ceramicAfter, thumb: showcaseCeramicHydroThumb },
  [caseInteriorBeforeImg]: { sm: caseInteriorBeforeSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.interiorBefore },
  [showcaseInteriorAlcantaraImg]: { sm: showcaseInteriorAlcantaraSm, smWidth: 640, lgWidth: 1080, lqip: ASSET_LQIP.interiorAfter, thumb: showcaseInteriorAlcantaraThumb },
  [ctaStudioFinaleImg]: { sm: ctaStudioFinaleSm, smWidth: 768, lgWidth: 1376, lqip: ASSET_LQIP.finale },
};

export function getResponsiveSrcSet(src: string | undefined): string | undefined {
  if (!src) return undefined;
  const meta = ASSET_META[src];
  if (!meta) return undefined;
  return `${meta.sm} ${meta.smWidth}w, ${src} ${meta.lgWidth}w`;
}

export function getCaseThumb(src: string | undefined): string | undefined {
  if (!src) return undefined;
  return ASSET_META[src]?.thumb ?? ASSET_META[src]?.sm ?? src;
}

export function getAssetLqipStyle(src: string | undefined): { backgroundImage: string; backgroundSize: string; backgroundPosition: string } | undefined {
  if (!src) return undefined;
  const lqip = ASSET_META[src]?.lqip;
  if (!lqip) return undefined;
  return {
    backgroundImage: `url("${lqip}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };
}

export const DEFAULT_VEHICLE_LOOKUP: VehicleLookupEntry[] = [
  { id: 'v1', make: 'Volkswagen', model: 'Golf', generation: 'Mk7 / Mk8', bodyType: 'Hatchback', classId: 'S', active: true },
  { id: 'v2', make: 'Audi', model: 'A3', generation: '8V / 8Y', bodyType: 'Hatchback', classId: 'S', active: true },
  { id: 'v3', make: 'BMW', model: '1 Series / M2', generation: 'F40 / G87', bodyType: 'Coupe / Hatch', classId: 'S', active: true },
  { id: 'v4', make: 'Porsche', model: '911', generation: '991 / 992', bodyType: 'Coupe', classId: 'S', active: true },
  { id: 'v5', make: 'MINI', model: 'Cooper', generation: 'F56 / F66', bodyType: 'Hatchback', classId: 'S', active: true },
  { id: 'v6', make: 'BMW', model: '3 Series', generation: 'G20 / G21', bodyType: 'Sedan / Touring', classId: 'M', active: true },
  { id: 'v7', make: 'BMW', model: '5 Series', generation: 'G30 / G60', bodyType: 'Sedan / Touring', classId: 'M', active: true },
  { id: 'v8', make: 'Audi', model: 'A6 / RS6', generation: 'C8', bodyType: 'Sedan / Avant', classId: 'M', active: true },
  { id: 'v9', make: 'Mercedes-Benz', model: 'C-Class', generation: 'W206', bodyType: 'Sedan', classId: 'M', active: true },
  { id: 'v10', make: 'Mercedes-Benz', model: 'E-Class', generation: 'W213 / W214', bodyType: 'Sedan / Estate', classId: 'M', active: true },
  { id: 'v11', make: 'Porsche', model: 'Taycan', generation: 'J1', bodyType: 'Fastback', classId: 'M', active: true },
  { id: 'v12', make: 'Tesla', model: 'Model 3', generation: 'Highland', bodyType: 'Sedan', classId: 'M', active: true },
  { id: 'v13', make: 'Volkswagen', model: 'Passat', generation: 'B8 / B9', bodyType: 'Sedan / Variant', classId: 'M', active: true },
  { id: 'v14', make: 'BMW', model: 'X3', generation: 'G01 / G45', bodyType: 'Crossover', classId: 'L', active: true },
  { id: 'v15', make: 'BMW', model: 'X5', generation: 'G05', bodyType: 'SUV', classId: 'L', active: true },
  { id: 'v16', make: 'Audi', model: 'Q5 / SQ5', generation: 'FY', bodyType: 'Crossover', classId: 'L', active: true },
  { id: 'v17', make: 'Porsche', model: 'Macan', generation: '95B / E3', bodyType: 'Crossover', classId: 'L', active: true },
  { id: 'v18', make: 'Porsche', model: 'Cayenne', generation: 'E3', bodyType: 'SUV', classId: 'L', active: true },
  { id: 'v19', make: 'Mercedes-Benz', model: 'GLE', generation: 'W167', bodyType: 'SUV', classId: 'L', active: true },
  { id: 'v20', make: 'Tesla', model: 'Model Y', generation: '2022–2026', bodyType: 'Crossover', classId: 'L', active: true },
  { id: 'v21', make: 'Volvo', model: 'XC60', generation: 'SPA', bodyType: 'Crossover', classId: 'L', active: true },
  { id: 'v22', make: 'BMW', model: 'X7', generation: 'G07', bodyType: 'Large SUV', classId: 'XL', active: true },
  { id: 'v23', make: 'Audi', model: 'Q7 / Q8', generation: '4M', bodyType: 'Large SUV', classId: 'XL', active: true },
  { id: 'v24', make: 'Mercedes-Benz', model: 'G-Class', generation: 'W463 / W465', bodyType: 'Off-road SUV', classId: 'XL', active: true },
  { id: 'v25', make: 'Mercedes-Benz', model: 'GLS', generation: 'X167', bodyType: 'Large SUV', classId: 'XL', active: true },
  { id: 'v26', make: 'Land Rover', model: 'Range Rover', generation: 'L460', bodyType: 'Large SUV', classId: 'XL', active: true },
  { id: 'v27', make: 'Volvo', model: 'XC90', generation: 'SPA', bodyType: 'Large SUV', classId: 'XL', active: true },
  { id: 'v28', make: 'Mercedes-Benz', model: 'V-Class', generation: 'W447', bodyType: 'Van / MPV', classId: 'V', active: true },
  { id: 'v29', make: 'Volkswagen', model: 'Multivan / Transporter', generation: 'T6.1 / T7', bodyType: 'Van', classId: 'V', active: true },
  { id: 'v30', make: 'Mercedes-Benz', model: 'Sprinter', generation: 'W907', bodyType: 'Commercial Van', classId: 'V', active: true },
];

export const INITIAL_STUDIO_CONFIG: StudioConfig = {
  studioName: 'TWins Detailing',
  city: 'Warsaw',
  address: 'ul. Mokotowska 48, 00-543 Warsaw',
  workingHours: 'Mon–Sat · 09:00–19:00',
  currency: 'EUR',
  priceVersion: 'v1.0',
  whatsappNumber: '48500123456',
  telegramHandle: '@twinsdetailing',
  phoneDisplay: '+48 500 123 456',
  email: 'studio@twinsdetailing.eu',
  instagramHandle: '@twinsdetailing.eu',
  consentVersion: 'privacy-v1.0',
  vehicleClasses: [
    {
      id: 'S',
      label: { en: 'S — Compact', pl: 'S — Kompakt', ru: 'S — Компактный' },
      description: {
        en: 'City hatchbacks and compact coupes (Golf, A3, 911)',
        pl: 'Kompaktowe hatchbacki i coupe (Golf, A3, 911)',
        ru: 'Городские хэтчбеки и купе (Golf, A3, 911)',
      },
      multiplier: 1.0,
    },
    {
      id: 'M',
      label: { en: 'M — Mid-size', pl: 'M — Średni', ru: 'M — Средний' },
      description: {
        en: 'Sedans and touring estates (3/5 Series, A6, Taycan)',
        pl: 'Sedany i kombi (Seria 3/5, A6, Taycan)',
        ru: 'Седаны и универсалы (3/5 Series, A6, Taycan)',
      },
      multiplier: 1.15,
    },
    {
      id: 'L',
      label: { en: 'L — Large / Crossover', pl: 'L — Duży / SUV', ru: 'L — Крупный' },
      description: {
        en: 'Crossovers and standard SUVs (X5, Macan, Model Y)',
        pl: 'Crossovery i standardowe SUV-y (X5, Macan, Model Y)',
        ru: 'Кроссоверы и SUV (X5, Macan, Model Y)',
      },
      multiplier: 1.3,
    },
    {
      id: 'XL',
      label: { en: 'XL — Full-size SUV', pl: 'XL — Bardzo duży', ru: 'XL — Большой SUV' },
      description: {
        en: 'Full-size SUVs & off-roaders (G-Class, Range Rover, X7)',
        pl: 'Duże SUV-y i terenowe (Klasa G, Range Rover, X7)',
        ru: 'Внедорожники и большие SUV (G-Class, Range Rover, X7)',
      },
      multiplier: 1.48,
    },
    {
      id: 'V',
      label: { en: 'V — Van / Commercial', pl: 'V — Van / Dostawczy', ru: 'V — Коммерческий' },
      description: {
        en: 'Vans & commercial fleet — often priced after inspection',
        pl: 'Vany i auta dostawcze — często po oględzinach',
        ru: 'Фургоны и минивэны — обычно после осмотра',
      },
      multiplier: 1.65,
    },
  ],
  vehicleLookup: DEFAULT_VEHICLE_LOOKUP,
  services: [
    {
      id: 'paint_correction',
      slug: 'paint-correction',
      group: 'exterior',
      goals: ['appearance', 'complex'],
      active: true,
      pricingMode: 'range',
      title: {
        en: 'Paint Decontamination & Correction',
        pl: 'Dekontaminacja i korekta lakieru',
        ru: 'Деконтаминация и коррекция ЛКП',
      },
      shortDesc: {
        en: 'Multi-stage polishing to remove wash swirls, haze, and light oxidation after paint-depth measurement.',
        pl: 'Wieloetapowe polerowanie usuwające swirle i zmatowienia po pomiarze grubości lakieru.',
        ru: 'Полировка кузова после замера толщины лака: убираем паутинку, голограммы и лёгкие риски.',
      },
      forWhom: {
        en: 'Daily-driven vehicles with dull clear coat, automatic car-wash marks, or pre-ceramic preparation.',
        pl: 'Auta użytkowane na co dzień ze zmatowiałym lakierem lub przed powłoką ceramiczną.',
        ru: 'Автомобили с помутневшим лаком, следами моек или перед нанесением керамики/PPF.',
      },
      inclusions: {
        en: ['Three-stage wash & iron/tar fallout removal', 'Panel-by-panel ultrasonic micron readings', 'Cut & refine polishing stages', 'Multi-spectrum inspection under studio lighting'],
        pl: ['Trzyetapowe mycie i dekontaminacja', 'Pomiar grubości lakieru na każdym elemencie', 'Etap cięcia i wykończenia', 'Kontrola pod światłem inspekcyjnym'],
        ru: ['Трёхфазная мойка, удаление битума и вкраплений', 'Карта замеров ЛКП толщиномером', 'Абразивный и финишный этапы полировки', 'Инспекция под многоспектральным светом'],
      },
      exclusions: {
        en: ['Deep scratches reaching primer or bare metal', 'Repainting or stone-chip touch-up', 'Severe clear-coat failure'],
        pl: ['Głębokie rysy do podkładu', 'Lakierowanie i zaprawki', 'Uszkodzenia łuszczącego się lakieru bezbarwnego'],
        ru: ['Глубокие царапины до грунта или металла', 'Локальная окраска элементов', 'Разрушение/отслоение лака'],
      },
      limitations: {
        en: 'Final correction depth depends on remaining clear-coat thickness verified during physical inspection.',
        pl: 'Zakres korekty zależy od zmierzonej grubości lakieru podczas oględzin w studiu.',
        ru: 'Допустимая глубина коррекции определяется только после фактического замера ЛКП в боксе.',
      },
      image: ASSETS.correction,
      durationLabel: { en: 'Confirmed after inspection', pl: 'Potwierdzany po oględzinach', ru: 'Уточняется после осмотра' },
      warrantyLabel: null,
      classTariffs: {
        S: { min: 450, max: 620 },
        M: { min: 520, max: 710 },
        L: { min: 610, max: 820 },
        XL: { min: 700, max: 940 },
        V: null,
      },
    },
    {
      id: 'ppf_protection',
      slug: 'ppf-film',
      group: 'protection',
      goals: ['protection', 'complex'],
      active: true,
      pricingMode: 'from',
      title: {
        en: 'Paint Protection Film (PPF)',
        pl: 'Folia ochronna PPF',
        ru: 'Антигравийная плёнка PPF',
      },
      shortDesc: {
        en: 'High-impact polyurethane film for front zones or full body to reduce stone chips and road abrasion.',
        pl: 'Poliuretanowa folia ochronna na przód lub całe auto ograniczająca ryzyko odprysków.',
        ru: 'Полиуретановая плёнка на зоны риска или весь кузов для снижения сколов и пескоструя.',
      },
      forWhom: {
        en: 'New deliveries and highway drivers who want physical protection on high-impact painted panels.',
        pl: 'Nowe auta z salonu oraz pojazdy często jeżdżące w trasie.',
        ru: 'Новые автомобили и трассовая эксплуатация, где важна физическая защита ЛКП.',
      },
      inclusions: {
        en: ['Surface prep & panel edge cleaning', 'Installation inside dust-controlled bay', 'Edge wrapping where body geometry allows', 'Post-install curing check'],
        pl: ['Przygotowanie powierzchni i krawędzi', 'Aplikacja w czystej strefie', 'Zawinięcie krawędzi tam, gdzie pozwala geometria', 'Kontrola po aplikacji'],
        ru: ['Подготовка поверхности и стыков', 'Монтаж в чистом закрытом боксе', 'Подворот краёв там, где позволяет геометрия', 'Контрольная проверка кромок'],
      },
      exclusions: {
        en: ['Pre-existing stone chips or dents', 'Severe paint repair prior to wrapping', 'Non-factory repainted fragile panels without consent'],
        pl: ['Istniejące odpryski i wgniecenia', 'Naprawy lakiernicze', 'Elementy powtórnie lakierowane bez zgody'],
        ru: ['Устранение уже имеющихся сколов и вмятин', 'Кузовной ремонт', 'Гарантия на неоригинальные перекрашенные детали'],
      },
      limitations: {
        en: 'Film reduces damage from typical road grit and light abrasion; severe impacts can still tear film or dent metal. Confirm material brand and coverage in studio.',
        pl: 'Folia ogranicza skutki drobnych uderzeń, ale nie chroni przed silnymi uszkodzeniami mechanicznymi.',
        ru: 'Плёнка снижает риск повреждений от гравия и лёгких притёртостей, но не защищает от сильных ударов. Бренд материала и зоны подтверждаются при согласовании.',
      },
      image: ASSETS.ppf,
      durationLabel: { en: 'Confirmed after zone approval', pl: 'Po zatwierdzeniu stref', ru: 'После согласования зон' },
      warrantyLabel: { en: 'Per film manufacturer terms', pl: 'Wg warunków producenta folii', ru: 'По условиям производителя плёнки' },
      classTariffs: {
        S: { min: 1300, max: 1300 },
        M: { min: 1490, max: 1490 },
        L: { min: 1690, max: 1690 },
        XL: { min: 1920, max: 1920 },
        V: null,
      },
    },
    {
      id: 'ceramic_coating',
      slug: 'ceramic-coating',
      group: 'protection',
      goals: ['protection', 'appearance'],
      active: true,
      pricingMode: 'range',
      title: {
        en: 'Ceramic Protective Coating',
        pl: 'Powłoka ceramiczna',
        ru: 'Керамическое покрытие кузова',
      },
      shortDesc: {
        en: 'Chemically bonded protective layer that enhances gloss depth, UV resistance, and makes washing easier.',
        pl: 'Warstwa ochronna zwiększająca głębię koloru, odporność UV i ułatwiająca codzienne mycie.',
        ru: 'Защитный состав для усиления блеска, облегчения мойки и снижения воздействия реагентов и УФ.',
      },
      forWhom: {
        en: 'Owners seeking cleaner upkeep between washes and stronger resistance to road grime and UV exposure.',
        pl: 'Kierowcy szukający łatwiejszego mycia i trwałej estetyki lakieru.',
        ru: 'Владельцы, которым нужен аккуратный внешний вид, быстрая мойка и барьер от химии.',
      },
      inclusions: {
        en: ['Decontamination wash & panel degreasing', 'Surface prep prior to coating', 'Controlled-climate layer application', 'Initial curing and wash-care guidance'],
        pl: ['Mycie dekontaminacyjne i odtłuszczenie', 'Przygotowanie lakieru', 'Aplikacja w kontrolowanych warunkach', 'Instrukcja pielęgnacji'],
        ru: ['Очистка и обезжиривание кузова', 'Подготовка поверхности перед нанесением', 'Нанесение в контролируемой зоне', 'Рекомендации по безопасной мойке'],
      },
      exclusions: {
        en: ['Multi-stage polishing (selected separately)', 'Physical stone-chip protection (use PPF)', 'Eliminating harsh automatic brush washes'],
        pl: ['Wieloetapowa korekta (osobna pozycja)', 'Ochrona przed odpryskami kamieni (PPF)', 'Myjnie szczotkowe'],
        ru: ['Многоэтапная полировка (выбирается отдельно)', 'Защита от сколов камней (для этого нужен PPF)', 'Небрежная мойка жёсткими щётками'],
      },
      limitations: {
        en: 'Service life and hydrophobic performance depend on product specification, wash habits, and seasonal maintenance.',
        pl: 'Trwałość powłoki zależy od wybranego produktu, sposobu mycia i warunków eksploatacji.',
        ru: 'Срок службы и гидрофобные свойства зависят от выбранного состава, регулярности и способа мойки.',
      },
      image: ASSETS.ceramic,
      durationLabel: { en: 'Confirmed with prep scope', pl: 'Zależnie od przygotowania', ru: 'Зависит от подготовки ЛКП' },
      warrantyLabel: { en: 'Confirmed per coating line', pl: 'Zależnie od wybranej powłoki', ru: 'По спецификации состава' },
      classTariffs: {
        S: { min: 590, max: 820 },
        M: { min: 680, max: 940 },
        L: { min: 780, max: 1080 },
        XL: { min: 890, max: 1220 },
        V: { min: 980, max: 1380 },
      },
    },
    {
      id: 'interior_detail',
      slug: 'interior-detailing',
      group: 'interior',
      goals: ['interior', 'complex'],
      active: true,
      pricingMode: 'range',
      title: {
        en: 'Deep Interior Detailing & Care',
        pl: 'Detailing i czyszczenie wnętrza',
        ru: 'Глубокая химчистка и уход за салоном',
      },
      shortDesc: {
        en: 'Delicate material-safe cleaning of leather, Alcantara, fabric, plastics, and cabin air refresh.',
        pl: 'Bezpieczne czyszczenie skór, Alcantary, tkanin i plastików wraz z odświeżeniem wnętrza.',
        ru: 'Деликатная очистка кожи, алькантары, ткани и пластика с сохранением заводской матовости.',
      },
      forWhom: {
        en: 'Family vehicles, light leather interiors, pet owners, or cars being refreshed after purchase.',
        pl: 'Auta rodzinne, jasne skóry oraz samochody wymagające odświeżenia po zakupie.',
        ru: 'Семейные авто, светлая кожа, следы эксплуатации или освежение салона после покупки.',
      },
      inclusions: {
        en: ['Thorough vacuuming & crevices extraction', 'pH-neutral cleaning matched to cabin trim', 'Matte leather cleaning & UV conditioning', 'Interior glass & control-panel detailing'],
        pl: ['Dokładne odkurzanie i czyszczenie szczelin', 'Środki neutralne dopasowane do materiału', 'Matowe czyszczenie i zabezpieczenie skóry', 'Czyszczenie szyb i detali'],
        ru: ['Тщательная уборка и проработка стыков', 'Подбор pH-нейтральной химии под материал', 'Очистка и матовая пропитка кожи', 'Чистка внутренних стёкол и органов управления'],
      },
      exclusions: {
        en: ['Severe bio/mold remediation without inspection', 'Physical leather dye repair or upholstery stitching', 'Full drying guarantees on uninspected soaked carpets'],
        pl: ['Zaawansowane usuwanie pleśni bez oględzin', 'Renowacja przetartej skóry i tapicerki'],
        ru: ['Сложные биологические запахи без осмотра', 'Покраска или перешив изношенной кожи'],
      },
      limitations: {
        en: 'Heavy stains, pet hair, or persistent odors require on-site material check before final pricing.',
        pl: 'Trwałe plamy, sierść i zapachy wymagają oceny na miejscu przed wyceną końcową.',
        ru: 'Стойкие пятна, шерсть и запахи требуют предварительной оценки состояния материалов.',
      },
      image: ASSETS.interior,
      durationLabel: { en: 'Confirmed after soil check', pl: 'Po ocenie zabrudzeń', ru: 'После оценки загрязнений' },
      warrantyLabel: null,
      classTariffs: {
        S: { min: 240, max: 350 },
        M: { min: 280, max: 400 },
        L: { min: 320, max: 460 },
        XL: { min: 370, max: 530 },
        V: { min: 420, max: 620 },
      },
    },
    {
      id: 'sale_prep',
      slug: 'pre-sale-package',
      group: 'complex',
      goals: ['complex', 'appearance'],
      active: true,
      pricingMode: 'inspection',
      title: {
        en: 'Pre-Sale & Complex Care Package',
        pl: 'Pakiet kompleksowy / przygotowanie do sprzedaży',
        ru: 'Комплексный уход / подготовка к продаже',
      },
      shortDesc: {
        en: 'Tailored combination of exterior refresh, interior care, and targeted protection scoped after viewing.',
        pl: 'Indywidualny zestaw prac zewnętrznych, wnętrza i zabezpieczenia dopasowany po oględzinach.',
        ru: 'Индивидуальный набор процедур по кузову, салону и защите — состав утверждается после осмотра.',
      },
      forWhom: {
        en: 'Owners preparing a car for listing, lease return, or full seasonal reset.',
        pl: 'Właściciele przygotowujący auto do sprzedaży, zwrotu z leasingu lub po sezonie.',
        ru: 'Подготовка к продаже, возврат из лизинга или сезонное обновление автомобиля.',
      },
      inclusions: {
        en: ['Individual scope matched to resale or personal goal', 'Combined interior + exterior work plan', 'Transparent written quote before start'],
        pl: ['Indywidualny zakres prac', 'Połączenie wnętrza i karoserii', 'Pisemna wycena przed startem'],
        ru: ['Индивидуальный подбор процедур под бюджет', 'Объединённый план по кузову и салону', 'Фиксация состава и цены до начала работ'],
      },
      exclusions: {
        en: ['No hidden bundled charges without written approval'],
        pl: ['Brak ukrytych dopłat bez akceptacji'],
        ru: ['Никаких скрытых работ без согласования'],
      },
      limitations: {
        en: 'Always requires photo review or quick inspection to avoid over-quoting unnecessary steps.',
        pl: 'Wymaga przesłania zdjęć lub oględzin, aby dobrać wyłącznie potrzebne etapy.',
        ru: 'Всегда оценивается по фото или на осмотре, чтобы не переплачивать за лишние этапы.',
      },
      image: ASSETS.complex,
      durationLabel: { en: 'By approved scope', pl: 'Wg zakresu prac', ru: 'По согласованному объёму' },
      warrantyLabel: null,
      classTariffs: {
        S: null,
        M: null,
        L: null,
        XL: null,
        V: null,
      },
    },
    {
      id: 'zone_care',
      slug: 'additional-zones',
      group: 'addons_zone',
      goals: ['protection', 'appearance'],
      active: true,
      pricingMode: 'fixed',
      title: {
        en: 'Glass, Wheels & Trim Protection',
        pl: 'Ochrona szyb, felg i plastików',
        ru: 'Стёкла, диски и наружный пластик',
      },
      shortDesc: {
        en: 'Standardized protection package for windshield/all glass, wheel faces, and exterior satin plastics.',
        pl: 'Standaryzowany pakiet zabezpieczenia szyb, felg oraz zewnętrznych plastików.',
        ru: 'Стандартизированный пакет: антидождь на стёкла, защита лицевой части дисков и пластика.',
      },
      forWhom: {
        en: 'Quick targeted upgrade for wet-weather visibility and easier brake-dust removal.',
        pl: 'Szybkie usprawnienie widoczności w deszczu i łatwiejszego mycia felg.',
        ru: 'Быстрая защита оптики, стёкол и дисков перед дождливым или зимним сезоном.',
      },
      inclusions: {
        en: ['All-glass hydrophobic coating', 'Wheel-face heat-resistant sealant', 'UV dressing for unpainted exterior trim'],
        pl: ['Niewidzialna wycieraczka na szyby', 'Zabezpieczenie frontów felg', 'Konserwacja plastików zewnętrznych'],
        ru: ['Антидождь на все наружные стёкла', 'Термостойкая защита лицевой части дисков', 'Защита неокрашенного пластика от выгорания'],
      },
      exclusions: {
        en: ['Wheels-off inner barrel coating (available as add-on)', 'Deep curb-rash refurbishment'],
        pl: ['Powłoka na wnętrza felg (jako dodatek)', 'Naprawa uszkodzeń rantów'],
        ru: ['Демонтаж колёс и внутренние полки (доступно доп. опцией)', 'Ремонт сколов и бордюрки'],
      },
      limitations: {
        en: 'Exact pricing assumes factory undamaged glass and wheel finishes.',
        pl: 'Stała cena dotyczy szyb i felg bez uszkodzeń wymagających naprawy.',
        ru: 'Фиксированная цена действует для стёкол и дисков без повреждений, требующих ремонта.',
      },
      image: ASSETS.wheels,
      durationLabel: { en: 'Standard single-visit job', pl: 'Standardowa wizyta', ru: 'Стандартная процедура' },
      warrantyLabel: null,
      classTariffs: {
        S: { min: 220, max: 220 },
        M: { min: 250, max: 250 },
        L: { min: 280, max: 280 },
        XL: { min: 320, max: 320 },
        V: { min: 360, max: 360 },
      },
    },
  ],
  addons: [
    {
      id: 'addon_wheels_off',
      title: { en: 'Wheels-off barrel ceramic', pl: 'Ceramika na felgi (demontaż)', ru: 'Керамика на диски со снятием' },
      detail: { en: 'Inner barrels & calipers cleaned and coated.', pl: 'Wnętrze felg i zaciski zabezpieczone powłoką.', ru: 'Очистка и защита внутренних полок и суппортов.' },
      compatibleGroups: ['protection', 'exterior', 'complex'],
      price: 220,
      scalesByClass: false,
      active: true,
    },
    {
      id: 'addon_glass',
      title: { en: 'All-glass hydrophobic coating', pl: 'Powłoka hydrofobowa na szyby', ru: 'Антидождь на все стёкла' },
      detail: { en: 'Improved rain run-off and easier de-icing.', pl: 'Lepsze odprowadzanie wody i łatwiejsze mycie.', ru: 'Улучшенная видимость в дождь и защита от наледи.' },
      compatibleGroups: ['protection', 'exterior', 'interior', 'complex'],
      price: 110,
      scalesByClass: false,
      active: true,
    },
    {
      id: 'addon_headlights',
      title: { en: 'Headlight PPF armor', pl: 'Folia PPF na reflektory', ru: 'Бронирование фар плёнкой PPF' },
      detail: { en: 'Clear polyurethane film on front optics.', pl: 'Bezbarwna folia ochronna na lampy.', ru: 'Защита оптики от пескоструя и помутнения.' },
      compatibleGroups: ['protection', 'exterior', 'complex'],
      price: 160,
      scalesByClass: false,
      active: true,
    },
    {
      id: 'addon_engine',
      title: { en: 'Engine bay dry cleaning', pl: 'Czyszczenie komory silnika', ru: 'Сухая чистка моторного отсека' },
      detail: { en: 'Low-moisture detailing and satin trim care.', pl: 'Bezpieczne mycie i satynowe zabezpieczenie.', ru: 'Бережная очистка и консервация пластика.' },
      compatibleGroups: ['exterior', 'interior', 'complex', 'addons_zone'],
      price: 120,
      scalesByClass: false,
      active: true,
    },
    {
      id: 'addon_leather_shield',
      title: { en: 'Leather dye-transfer shield', pl: 'Impregnacja skór przed przebarwieniem', ru: 'Защита кожи от окрашивания' },
      detail: { en: 'Recommended for light Nappa & Alcantara.', pl: 'Zalecane do jasnej skóry i Alcantary.', ru: 'Рекомендуется для светлой кожи и алькантары.' },
      compatibleGroups: ['interior', 'complex'],
      price: 130,
      scalesByClass: true,
      active: true,
    },
  ],
  conditionRules: [
    {
      id: 'light',
      label: { en: 'Light wear / new', pl: 'Lekkie / nowe auto', ru: 'Лёгкое / новый авто' },
      desc: { en: 'Clean surface, minimal wash marks or dust.', pl: 'Czysta powierzchnia, minimalne ślady.', ru: 'Минимальные следы эксплуатации.' },
      minAdd: 0,
      maxAdd: 0,
      forcesInspection: false,
    },
    {
      id: 'medium',
      label: { en: 'Moderate wear / swirls', pl: 'Średnie / swirle', ru: 'Среднее / паутинка' },
      desc: { en: 'Visible daily swirls, stains, or light road film.', pl: 'Widoczne drobne rysy lub zabrudzenia.', ru: 'Заметная паутинка, пятна или налёт.' },
      minAdd: 120,
      maxAdd: 190,
      forcesInspection: false,
    },
    {
      id: 'heavy',
      label: { en: 'Heavy defects / soil', pl: 'Mocne ślady / zabrudzenia', ru: 'Сильные дефекты / загрязнения' },
      desc: { en: 'Deep marks, heavy stains, or odor — extra prep likely.', pl: 'Głębsze rysy, plamy lub zapach — wymaga oceny.', ru: 'Глубокие риски, стойкие пятна или запах.' },
      minAdd: 260,
      maxAdd: 420,
      forcesInspection: true,
    },
    {
      id: 'unsure',
      label: { en: "Can't assess — inspect", pl: 'Nie wiem — wymaga oględzin', ru: 'Не могу оценить — осмотр' },
      desc: { en: 'Manager will confirm scope by photos or in person.', pl: 'Opiekun potwierdzi zakres ze zdjęć lub na miejscu.', ru: 'Мастер уточнит объём по фото или на осмотре.' },
      minAdd: 0,
      maxAdd: 0,
      forcesInspection: true,
    },
  ],
  integrations: {
    googleSheetsEnabled: false,
    googleSheetsId: '',
    googleSheetsSheetName: 'Leads',
    exportCalculatorLeads: true,
    exportConsultationLeads: false,
    telegramEnabled: false,
    telegramChatLabel: '@twins_leads_bot',
    emailEnabled: true,
    notificationEmail: 'studio@twinsdetailing.eu',
  },
};

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'case_m3_correction',
    group: 'exterior',
    vehicleClass: 'M',
    vehicle: 'BMW M3 (E92) — Demo Case',
    task: {
      en: 'Remove heavy automatic wash swirls, oxidation haze, and micro-scratches from the black hood and fender.',
      pl: 'Usunięcie gęstych swirli, zmatowień i mikrorys z czarnej maski i przedniego błotnika.',
      ru: 'Убрать густую паутинку, затёртости от моек и матовость с чёрного капота и переднего крыла.',
    },
    procedures: {
      en: ['Decontamination & micron mapping', 'Multi-stage machine correction', 'LED inspection & gloss seal'],
      pl: ['Dekontaminacja i pomiar lakieru', 'Wieloetapowa korekta maszynowa', 'Inspekcja LED i zabezpieczenie'],
      ru: ['Деконтаминация и замер толщины ЛКП', 'Многоэтапная машинная полировка', 'Контроль под кольцевым LED и защита'],
    },
    result: {
      en: 'Dense wash swirls eliminated within safe clear-coat thickness; deep mirror reflection restored on the hood.',
      pl: 'Gęste swirle usunięte w bezpiecznym zakresie lakieru; przywrócono głębokie lustrzane odbicie maski.',
      ru: 'Паутинка и налёт убраны в безопасных пределах лака; восстановлено глубокое зеркальное отражение капота.',
    },
    timelineLabel: { en: 'Demo sample · confirm per vehicle', pl: 'Przykład demo · zależnie od auta', ru: 'Демо-кейс · срок по осмотру' },
    imageBefore: ASSETS.beforeSwirls,
    imageAfter: ASSETS.afterMirror,
    beforeLabel: { en: 'Before · Wash swirls & haze', pl: 'Przed · Swirle i zmatowienie', ru: 'До · Паутинка и матовость' },
    afterLabel: { en: 'After · Mirror correction', pl: 'Po · Lustrzana korekta', ru: 'После · Зеркальная полировка' },
    isBeforeAfter: true,
    serviceIdToPreload: 'paint_correction',
    consentConfirmed: true,
  },
  {
    id: 'case_ppf_front',
    group: 'protection',
    vehicleClass: 'S',
    vehicle: 'Porsche 911 (992) — Front PPF',
    task: {
      en: 'Remove highway stone-chip dust and headlamp haze, then shield the front bumper, fenders, and LED optics with clear PPF.',
      pl: 'Usunięcie śladów po trasie i lekkiego zmatowienia reflektorów, a następnie zabezpieczenie przodu folią PPF.',
      ru: 'Убрать следы трассового пескоструя и лёгкую мутность фары, защитив бампер, крылья и оптику прозрачным PPF.',
    },
    procedures: {
      en: ['Deep decontamination & prep', 'Light headlamp clarity polish', 'Clear polyurethane PPF install'],
      pl: ['Dekontaminacja i przygotowanie', 'Lekkie odświeżenie reflektorów', 'Aplikacja bezbarwnej folii PPF'],
      ru: ['Глубокая очистка и подготовка', 'Лёгкая полировка оптики', 'Монтаж прозрачной плёнки PPF'],
    },
    result: {
      en: 'Optical clarity restored on the round matrix headlight and high-impact nose panels protected under invisible gloss film.',
      pl: 'Pełna przejrzystość reflektorów oraz niewidoczna ochrona przodu przed odpryskami.',
      ru: 'Оптическая прозрачность фар и чистый глянец передней части под невидимой полиуретановой плёнкой.',
    },
    timelineLabel: { en: 'Demo sample · confirm zones', pl: 'Przykład demo · wybór stref', ru: 'Демо-кейс · зоны на выбор' },
    imageBefore: ASSETS.ppfBefore,
    imageAfter: ASSETS.ppfAfter,
    beforeLabel: { en: 'Before · Road rash & haze', pl: 'Przed · Odpryski i osad', ru: 'До · Пескоструй и налёт' },
    afterLabel: { en: 'After · Crystal-clear PPF', pl: 'Po · Bezbarwny PPF', ru: 'После · Прозрачный PPF' },
    isBeforeAfter: true,
    serviceIdToPreload: 'ppf_protection',
    consentConfirmed: true,
  },
  {
    id: 'case_ceramic_hydro',
    group: 'protection',
    vehicleClass: 'M',
    vehicle: 'Black Sports Coupe — Ceramic',
    task: {
      en: 'Eliminate dull road film and flat water sheeting on unprotected black paint so routine washing becomes effortless.',
      pl: 'Usunięcie filmu drogowego i ułatwienie mycia na czarnym lakierze poprzez powłokę ceramiczną.',
      ru: 'Убрать тусклый налёт и застой воды на незащищённом чёрном лаке, чтобы облегчить регулярную мойку.',
    },
    procedures: {
      en: ['Chemical decontamination', 'Panel degreasing', 'Hydrophobic ceramic layer'],
      pl: ['Dekontaminacja chemiczna', 'Odtłuszczenie', 'Powłoka hydrofobowa'],
      ru: ['Химическая очистка', 'Обезжиривание панелей', 'Гидрофобная керамика'],
    },
    result: {
      en: 'Crisp spherical water beading and deep wet-black gloss replacing flat hazy water sheets.',
      pl: 'Wyraźne kropelkowanie wody i głęboki połysk zamiast płaskiej tafli brudu.',
      ru: 'Плотные сферические капли воды и глубокий мокрый глянец вместо мутной плёнки влаги.',
    },
    timelineLabel: { en: 'Demo sample · depends on prep', pl: 'Przykład demo · wg przygotowania', ru: 'Демо-кейс · зависит от ЛКП' },
    imageBefore: ASSETS.ceramicBefore,
    imageAfter: ASSETS.ceramicAfter,
    beforeLabel: { en: 'Before · Flat film & sheeting', pl: 'Przed · Osad i tafla wody', ru: 'До · Налёт и застой воды' },
    afterLabel: { en: 'After · Hydrophobic beads', pl: 'Po · Efekt hydrofobowy', ru: 'После · Гидрофобные капли' },
    isBeforeAfter: true,
    serviceIdToPreload: 'ceramic_coating',
    consentConfirmed: true,
  },
  {
    id: 'case_interior_nappa',
    group: 'interior',
    vehicleClass: 'S',
    vehicle: 'Aston Martin — Leather & Alcantara',
    task: {
      en: 'Remove greasy skin-oil shine on leather bolsters, dust from vents, and lint from matted Alcantara inserts.',
      pl: 'Usunięcie tłustego połysku ze skóry, kurzu z deski oraz odświeżenie Alcantary i wykładziny.',
      ru: 'Убрать жирный блеск с кожи, пыль с торпедо, восстановить ворс алькантары и чистоту ковролина.',
    },
    procedures: {
      en: ['Soft-bristle pH-neutral foam', 'Alcantara & carpet extraction', 'Matte UV leather conditioning'],
      pl: ['Delikatna piana pH-neutralna', 'Ekstrakcja Alcantary i dywanów', 'Matowa impregnacja skóry UV'],
      ru: ['pH-нейтральная пенная чистка', 'Экстракция алькантары и ковров', 'Матовая защита кожи от УФ'],
    },
    result: {
      en: 'Factory-fresh matte black leather, revived Alcantara steering wheel, and spotless cabin carpet.',
      pl: 'Fabrycznie matowa czarna skóra, czysta kierownica z Alcantary i odświeżona wykładzina.',
      ru: 'Заводская матовая кожа, свежая алькантара на руле и кресле, полностью чистый ковролин.',
    },
    timelineLabel: { en: 'Demo sample · soil check', pl: 'Przykład demo · ocena zabrudzeń', ru: 'Демо-кейс · по загрязнению' },
    imageBefore: ASSETS.interiorBefore,
    imageAfter: ASSETS.interiorAfter,
    beforeLabel: { en: 'Before · Oily leather & dust', pl: 'Przed · Kurz i tłusty połysk', ru: 'До · Пыль и жирный блеск' },
    afterLabel: { en: 'After · Matte factory clean', pl: 'Po · Fabryczny mat', ru: 'После · Заводской мат' },
    isBeforeAfter: true,
    serviceIdToPreload: 'interior_detail',
    consentConfirmed: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq_price',
    question: {
      en: 'Is the calculator estimate the final price?',
      pl: 'Czy wycena z kalkulatora jest ceną ostateczną?',
      ru: 'Цена в калькуляторе окончательная?',
    },
    answer: {
      en: 'Fixed prices apply only to standardized jobs. In most cases the calculator shows a preliminary range or "from" estimate; final scope and pricing are confirmed after photo review or physical inspection.',
      pl: 'Stała cena dotyczy wyłącznie usług standaryzowanych. W pozostałych przypadkach podajemy orientacyjny przedział lub cenę „od”, a finalną kwotę potwierdzamy po zdjęciach lub oględzinach.',
      ru: 'Фиксированная цена указывается только для стандартизированных процедур. В остальных случаях это честный диапазон или «от», а итог подтверждается после оценки фото или осмотра.',
    },
  },
  {
    id: 'faq_booking',
    question: {
      en: 'Does sending a request guarantee my chosen date?',
      pl: 'Czy wysłanie formularza gwarantuje wybrany termin?',
      ru: 'Отправка заявки сразу бронирует выбранную дату?',
    },
    answer: {
      en: 'In this MVP workflow, your request logs a preferred period rather than holding a live bay calendar slot. Our team confirms availability, scope, and exact drop-off time directly.',
      pl: 'Formularz zapisuje preferowany okres — nie blokuje automatycznie kalendarza. Zespół potwierdza dostępny termin bezpośrednio po kontakcie.',
      ru: 'Нет: форма фиксирует желаемый период, а не обещает свободный слот без календаря. Точное время заезда подтверждает менеджер после ответа.',
    },
  },
  {
    id: 'faq_class',
    question: {
      en: 'What if my car model is not in the calculator list?',
      pl: 'Co jeśli mojego modelu nie ma na liście?',
      ru: 'Что делать, если моей модели нет в списке?',
    },
    answer: {
      en: 'Choose the closest body class manually (S, M, L, XL, or V) and submit your request. The lead is automatically flagged so our manager verifies the exact class by surface area.',
      pl: 'Wybierz ręcznie klasę nadwozia (S–V). Zapytanie zostanie oznaczone do weryfikacji klasy przez opiekuna.',
      ru: 'Выберите класс кузова вручную (S, M, L, XL или V) — заявка автоматически пометится для проверки менеджером по габаритам и трудоёмкости.',
    },
  },
  {
    id: 'faq_photos',
    question: {
      en: 'Why attach photos in the estimator?',
      pl: 'Po co załączać zdjęcia w kalkulatorze?',
      ru: 'Зачем прикреплять фотографии к заявке?',
    },
    answer: {
      en: 'Photos are optional for standard services, but clear close-ups of scratches, stains, or matte trim help us give a much tighter quote before you drive to the studio.',
      pl: 'Zdjęcia są opcjonalne, ale zbliżenia rys lub plam pozwalają dokładniej oszacować zakres prac przed wizytą.',
      ru: 'Фото необязательны для стандартных услуг, но крупные кадры царапин, пятен или сколов помогают точнее подтвердить смету до приезда.',
    },
  },
  {
    id: 'faq_snapshot',
    question: {
      en: 'What happens if studio prices change after my request?',
      pl: 'Co jeśli cennik zmieni się po wysłaniu zapytania?',
      ru: 'Что будет с моим расчётом, если прайс студии изменится?',
    },
    answer: {
      en: 'Every submitted lead saves an immutable snapshot of the selected services, prices, and price-list version at submission time so historical quotes never change retroactively.',
      pl: 'Każde zapytanie zapisuje kopię wyceny i wersji cennika z chwili wysłania.',
      ru: 'В каждой заявке сохраняется неизменяемый снимок выбранных услуг, цен и версии прайса на момент отправки.',
    },
  },
];

export const INITIAL_DEMO_LEADS: Lead[] = [
  {
    id: 'RD-1048',
    type: 'calculator',
    createdAt: '2026-12-22T09:15:00.000Z',
    status: 'new',
    statusHistory: [{ status: 'new', at: '2026-12-22T09:15:00.000Z' }],
    managerNote: '',
    source: 'website/calculator',
    customerName: 'Marek Kowalski',
    phone: '+48 512 409 882',
    contactChannel: 'whatsapp',
    preferredPeriod: 'Next week',
    goal: 'protection',
    vehicleText: 'BMW X5 (G05)',
    vehicleClass: 'L',
    manualClassOverride: false,
    conditionId: 'light',
    branchAnswers: { ppfCoverage: 'front', ceramicGoal: 'easy_wash' },
    notes: 'Recently delivered; asking about wrapped edges on front bumper.',
    attachments: [],
    consentAccepted: true,
    consentVersion: 'privacy-v1.0',
    consentAt: '2026-12-22T09:15:00.000Z',
    snapshot: {
      pricingMode: 'range',
      requiresInspection: false,
      unconfiguredTariff: false,
      totalMin: 2690,
      totalMax: 2990,
      currency: 'EUR',
      priceVersion: 'v1.0',
      items: [
        { id: 'ppf_protection', title: 'Paint Protection Film (PPF)', kind: 'service', pricingMode: 'from', priceMin: 1690, priceMax: 1690 },
        { id: 'ceramic_coating', title: 'Ceramic Protective Coating', kind: 'service', pricingMode: 'range', priceMin: 780, priceMax: 1080 },
        { id: 'addon_wheels_off', title: 'Wheels-off barrel ceramic', kind: 'addon', pricingMode: 'fixed', priceMin: 220, priceMax: 220 },
      ],
    },
  },
  {
    id: 'RD-1047',
    type: 'calculator',
    createdAt: '2026-12-21T16:40:00.000Z',
    status: 'inspection_needed',
    statusHistory: [
      { status: 'new', at: '2026-12-21T16:40:00.000Z' },
      { status: 'contacted', at: '2026-12-21T18:05:00.000Z' },
      { status: 'inspection_needed', at: '2026-12-21T18:10:00.000Z', note: 'Requested hood close-up under daylight' },
    ],
    managerNote: 'Check deep scratch on rear right door before confirming correction.',
    source: 'website/calculator',
    customerName: 'Lukas Schneider',
    phone: '+49 170 938 1124',
    contactChannel: 'telegram',
    preferredPeriod: 'Within 30 days',
    goal: 'appearance',
    vehicleText: 'Porsche 911 (991 / 992)',
    vehicleClass: 'S',
    manualClassOverride: false,
    conditionId: 'heavy',
    branchAnswers: { polishDefects: 'deep' },
    notes: 'Black paint with visible wash swirls and one deep mark on door.',
    attachments: [],
    consentAccepted: true,
    consentVersion: 'privacy-v1.0',
    consentAt: '2026-12-21T16:40:00.000Z',
    snapshot: {
      pricingMode: 'from',
      requiresInspection: true,
      unconfiguredTariff: false,
      totalMin: 710,
      totalMax: 1040,
      currency: 'EUR',
      priceVersion: 'v1.0',
      items: [
        { id: 'paint_correction', title: 'Paint Decontamination & Correction', kind: 'service', pricingMode: 'range', priceMin: 450, priceMax: 620 },
        { id: 'condition_heavy', title: 'Heavy defects / soil', kind: 'condition', pricingMode: 'range', priceMin: 260, priceMax: 420 },
      ],
    },
  },
  {
    id: 'RD-1046',
    type: 'consultation',
    createdAt: '2026-12-20T12:10:00.000Z',
    status: 'quote_prepared',
    statusHistory: [
      { status: 'new', at: '2026-12-20T12:10:00.000Z' },
      { status: 'contacted', at: '2026-12-20T14:00:00.000Z' },
      { status: 'quote_prepared', at: '2026-12-20T15:20:00.000Z' },
    ],
    managerNote: 'Fleet van inquiry — send inspection checklist.',
    source: 'website/contact',
    customerName: 'Anna Nowak',
    phone: '+48 604 718 220',
    contactChannel: 'phone',
    preferredPeriod: 'Flexible',
    goal: 'unsure',
    vehicleText: 'Mercedes-Benz V-Class (W447)',
    vehicleClass: 'V',
    manualClassOverride: true,
    conditionId: 'unsure',
    branchAnswers: {},
    notes: 'Preparing vehicle before sale — need advice on interior vs exterior priorities.',
    attachments: [],
    consentAccepted: true,
    consentVersion: 'privacy-v1.0',
    consentAt: '2026-12-20T12:10:00.000Z',
    snapshot: null,
  },
];

export const INITIAL_INTEGRATION_LOGS: IntegrationLogEntry[] = [
  {
    id: 'log_1',
    provider: 'email',
    leadId: 'RD-1048',
    status: 'synced',
    attempts: 1,
    lastAttemptAt: '2026-12-22T09:15:02.000Z',
  },
  {
    id: 'log_2',
    provider: 'google_sheets',
    leadId: 'RD-1048',
    status: 'disabled',
    attempts: 0,
    lastAttemptAt: '2026-12-22T09:15:02.000Z',
  },
];
