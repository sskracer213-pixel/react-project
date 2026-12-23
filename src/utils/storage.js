// LocalStorage persistence layer for Smart Farmer (English-only)

export const STORAGE_KEYS = {
  LANGUAGE: 'sf_language',
  THEME: 'sf_theme',
  FARMER: 'sf_farmer_profile',
  LANDS: 'sf_lands',
  CUSTOM_SEEDS: 'sf_custom_seeds',
  ANALYSES: 'sf_crop_analyses',
  NOTIFICATIONS: 'sf_notifications',
  ACTIVITIES: 'sf_activities',
  EMAIL_PREFS: 'sf_email_preferences',
  API_CONFIG: 'sf_ai_api_config',
  CROP_PLAN: 'sf_active_crop_plan',
  PROTECTION_PLAN: 'sf_protection_plan',
  PRESCRIPTIONS: 'sf_farmer_prescriptions',
  EMAIL_SERVICE: 'sf_email_service_config',
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
}

export const DEFAULT_FARMER = {
  id: 'farmer-1',
  name: 'Karthikeyan Selvam',
  mobile: '9876543210',
  email: 'karthikeyan.farm@example.com',
  village: 'Melur',
  district: 'Thanjavur',
  state: 'Tamil Nadu',
  registeredAt: '2026-11-15T09:30:00.000Z',
};

export const DEFAULT_EMAIL_PREFS = {
  registrationAlerts: true,
  cropAnalysisAlerts: true,
  treatmentReminders: true,
  landManagementAlerts: true,
  weatherAdvisories: true,
  digestFrequency: 'immediate',
};

export const DEFAULT_EMAIL_SERVICE = {
  configured: false,
  providerName: 'Not Configured (Local Preview Only)',
  endpointUrl: '',
  senderEmail: '',
};

export const DEFAULT_LANDS = [
  {
    id: 'land-1',
    name: 'Cauvery Delta North Plot',
    sizeAcres: 2.5,
    soilType: 'Alluvial',
    waterSource: 'Canal Irrigation',
    currentCrop: 'Paddy',
    village: 'Melur',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    addedAt: '2026-11-15T09:35:00.000Z',
  },
];

function offsetIsoDate(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

export function addDaysToIso(isoDate, daysToAdd) {
  const base = isoDate ? new Date(`${isoDate}T00:00:00`) : new Date();
  if (Number.isNaN(base.getTime())) return offsetIsoDate(0);
  base.setDate(base.getDate() + Number(daysToAdd || 0));
  return base.toISOString().split('T')[0];
}

export function calculateDaysSinceSowing(startingDate) {
  if (!startingDate) return 0;
  const start = new Date(`${startingDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

/**
 * Automatically calculates the Next Inspection Date repeating every 15 days
 * from Starting Date (until Ending Date if provided).
 */
export function calculateNextInspectionDate(startingDate, endingDate) {
  if (!startingDate) return '';
  const start = new Date(`${startingDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return '';

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const next = new Date(start);
  next.setDate(next.getDate() + 15);

  while (next.getTime() < today.getTime()) {
    next.setDate(next.getDate() + 15);
  }

  if (endingDate) {
    const end = new Date(`${endingDate}T00:00:00`);
    if (!Number.isNaN(end.getTime()) && next.getTime() > end.getTime()) {
      return endingDate;
    }
  }

  return next.toISOString().split('T')[0];
}

const initialStart = offsetIsoDate(-10);
const initialEnd = offsetIsoDate(100);

export const DEFAULT_CROP_PLAN = {
  crop: 'Paddy',
  seedId: 'seed-paddy-1',
  variety: 'ADT 43',
  hybridType: 'Non-Hybrid',
  seedPrice: 45,
  seedQuantityKg: 30,
  startingDate: initialStart,
  endingDate: initialEnd,
  nextInspectionDate: calculateNextInspectionDate(initialStart, initialEnd),
};

export const DEFAULT_PROTECTION_PLAN = {
  selectedLiquidId: 'liq-neem-ec',
  selectedPowderId: 'pwd-trichoderma',
  liquidCustomPrice: 380,
  powderCustomPrice: 180,
  tankCalculation: {
    landSizeAcres: 2.5,
    waterPerAcre: 200,
    tankCapacity: 16,
    totalWater: 500,
    tanksRequired: 32,
    applicationMode: 'both',
    liquidRate: 0,
    liquidRateUnit: 'ml_per_liter',
    liquidTotalQuantity: 'Refer to approved product label',
    liquidPerTankQuantity: 'Refer to approved product label',
    powderRate: 0,
    powderRateUnit: 'g_per_liter',
    powderTotalQuantity: 'Refer to approved product label',
    powderPerTankQuantity: 'Refer to approved product label',
    labelVerified: false,
  },
};

export const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    category: 'registration',
    titleEn: 'Farmer Profile & Email Preferences Active',
    messageEn:
      'Welcome to Smart Farmer! Simulated email previews are configured for karthikeyan.farm@example.com.',
    createdAt: '2026-12-01T08:00:00.000Z',
    read: false,
    emailPreviewSubjectEn: '[Smart Farmer Preview] Registration Confirmed - Karthikeyan Selvam',
  },
  {
    id: 'notif-2',
    category: 'land',
    titleEn: 'Agricultural Land Registered (2.5 Acres)',
    messageEn:
      'Cauvery Delta North Plot (2.5 Acres, Paddy) is saved locally and synced across all modules.',
    createdAt: '2026-12-01T09:15:00.000Z',
    read: false,
    emailPreviewSubjectEn: '[Smart Farmer Preview] Land Details Updated (2.5 Acres)',
  },
  {
    id: 'notif-3',
    category: 'analysis',
    titleEn: 'Illustrative Crop Check Reminder',
    messageEn:
      'Periodic field scouting is recommended every 15 days. Upload leaf photos in Crop Health Analysis for illustrative checks.',
    createdAt: '2026-12-02T06:30:00.000Z',
    read: false,
    emailPreviewSubjectEn: '[Smart Farmer Preview] Field Scouting & Crop Health Reminder',
  },
  {
    id: 'notif-4',
    category: 'treatment',
    titleEn: 'Safety Reminder: Read Product Labels Before Spraying',
    messageEn:
      'Always verify dosage, pre-harvest interval (PHI), and PPE instructions directly on the approved product label before using Tank Calculator.',
    createdAt: '2026-12-02T07:45:00.000Z',
    read: true,
    emailPreviewSubjectEn: '[Smart Farmer Preview] Spray Safety & Label Verification Guide',
  },
];

export const DEFAULT_ACTIVITIES = [
  {
    id: 'act-1',
    type: 'land',
    titleEn: 'Registered Cauvery Delta North Plot (2.5 Acres - Paddy)',
    timestamp: '2026-12-01T10:15:00.000Z',
  },
  {
    id: 'act-2',
    type: 'seed',
    titleEn: 'Selected Paddy · ADT 43 (Non-Hybrid)',
    timestamp: '2026-12-01T14:20:00.000Z',
  },
  {
    id: 'act-3',
    type: 'tank',
    titleEn: 'Calculated spray volume for 2.5 Acres Paddy (500 L water)',
    timestamp: '2026-12-02T08:05:00.000Z',
  },
];

export const DEFAULT_API_CONFIG = {
  endpointUrl: 'https://api.example-agri-vision.local/v1/analyze',
  providerMode: 'demo-illustrative',
  timeoutMs: 15000,
};
