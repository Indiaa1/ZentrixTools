// Editable baseline financial, tax, and payroll configuration for India & US (California)

export interface TaxSlab {
  min: number;
  max: number | null; // null = infinity
  rate: number; // percentage e.g. 5, 10, 20, 30
}

export interface IndiaTaxYearConfig {
  id: 'ay-2026-27' | 'ay-2025-26' | 'ay-2024-25';
  label: string;
  financialYear: string;
  newRegime: {
    standardDeduction: number;
    rebateLimit: number;
    rebateMax: number;
    marginalRelief: boolean;
    slabs: TaxSlab[];
  };
  oldRegime: {
    standardDeduction: number;
    rebateLimit: number;
    rebateMax: number;
    slabsByAge: {
      below60: TaxSlab[];
      senior60to80: TaxSlab[];
      superSenior80Plus: TaxSlab[];
    };
  };
  cessRate: number; // 4% Health & Education Cess
}

const OLD_SLABS_BELOW_60: TaxSlab[] = [
  { min: 0, max: 250000, rate: 0 },
  { min: 250000, max: 500000, rate: 5 },
  { min: 500000, max: 1000000, rate: 20 },
  { min: 1000000, max: null, rate: 30 },
];

const OLD_SLABS_SENIOR: TaxSlab[] = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 500000, rate: 5 },
  { min: 500000, max: 1000000, rate: 20 },
  { min: 1000000, max: null, rate: 30 },
];

const OLD_SLABS_SUPER_SENIOR: TaxSlab[] = [
  { min: 0, max: 500000, rate: 0 },
  { min: 500000, max: 1000000, rate: 20 },
  { min: 1000000, max: null, rate: 30 },
];

export const INDIA_TAX_YEARS: IndiaTaxYearConfig[] = [
  {
    id: 'ay-2026-27',
    label: 'FY 2025-26 (AY 2026-27)',
    financialYear: 'FY 2025-26',
    newRegime: {
      standardDeduction: 75000,
      rebateLimit: 1200000,
      rebateMax: 60000,
      marginalRelief: true,
      slabs: [
        { min: 0, max: 400000, rate: 0 },
        { min: 400000, max: 800000, rate: 5 },
        { min: 800000, max: 1200000, rate: 10 },
        { min: 1200000, max: 1600000, rate: 15 },
        { min: 1600000, max: 2000000, rate: 20 },
        { min: 2000000, max: 2400000, rate: 25 },
        { min: 2400000, max: null, rate: 30 },
      ],
    },
    oldRegime: {
      standardDeduction: 50000,
      rebateLimit: 500000,
      rebateMax: 12500,
      slabsByAge: {
        below60: OLD_SLABS_BELOW_60,
        senior60to80: OLD_SLABS_SENIOR,
        superSenior80Plus: OLD_SLABS_SUPER_SENIOR,
      },
    },
    cessRate: 4,
  },
  {
    id: 'ay-2025-26',
    label: 'FY 2024-25 (AY 2025-26)',
    financialYear: 'FY 2024-25',
    newRegime: {
      standardDeduction: 75000,
      rebateLimit: 700000,
      rebateMax: 25000,
      marginalRelief: true,
      slabs: [
        { min: 0, max: 300000, rate: 0 },
        { min: 300000, max: 700000, rate: 5 },
        { min: 700000, max: 1000000, rate: 10 },
        { min: 1000000, max: 1200000, rate: 15 },
        { min: 1200000, max: 1500000, rate: 20 },
        { min: 1500000, max: null, rate: 30 },
      ],
    },
    oldRegime: {
      standardDeduction: 50000,
      rebateLimit: 500000,
      rebateMax: 12500,
      slabsByAge: {
        below60: OLD_SLABS_BELOW_60,
        senior60to80: OLD_SLABS_SENIOR,
        superSenior80Plus: OLD_SLABS_SUPER_SENIOR,
      },
    },
    cessRate: 4,
  },
  {
    id: 'ay-2024-25',
    label: 'FY 2023-24 (AY 2024-25)',
    financialYear: 'FY 2023-24',
    newRegime: {
      standardDeduction: 50000,
      rebateLimit: 700000,
      rebateMax: 25000,
      marginalRelief: true,
      slabs: [
        { min: 0, max: 300000, rate: 0 },
        { min: 300000, max: 600000, rate: 5 },
        { min: 600000, max: 900000, rate: 10 },
        { min: 900000, max: 1200000, rate: 15 },
        { min: 1200000, max: 1500000, rate: 20 },
        { min: 1500000, max: null, rate: 30 },
      ],
    },
    oldRegime: {
      standardDeduction: 50000,
      rebateLimit: 500000,
      rebateMax: 12500,
      slabsByAge: {
        below60: OLD_SLABS_BELOW_60,
        senior60to80: OLD_SLABS_SENIOR,
        superSenior80Plus: OLD_SLABS_SUPER_SENIOR,
      },
    },
    cessRate: 4,
  },
];

export const INDIA_SAVINGS_DEFAULTS = {
  rdAnnualRate: 6.7, // Post Office 5-year RD baseline
  nscAnnualRate: 7.7, // NSC VIII Issue baseline
  nscTenureYears: 5,
  epfRatePercent: 12,
  epfMonthlyCap: 1800,
  gratuityPercentOfBasic: 4.81,
  professionalTaxAnnual: 2400,
};

export type UsFilingStatus = 'single' | 'married' | 'hoh';

export interface UsBracket {
  min: number;
  max: number | null;
  rate: number; // decimal e.g. 0.10
}

// 2025/2026 baseline Federal & California tax parameters
export const US_CALIFORNIA_PAYROLL_CONFIG = {
  taxYearLabel: '2025 / 2026 Baseline',
  socialSecurityRate: 0.062,
  socialSecurityWageCap: 176100,
  medicareRate: 0.0145,
  additionalMedicareRate: 0.009,
  additionalMedicareThreshold: {
    single: 200000,
    married: 250000,
    hoh: 200000,
  } as Record<UsFilingStatus, number>,
  caSdiRate: 0.012, // California SDI 1.2% (no wage cap since 2024)
  federalStandardDeduction: {
    single: 15000,
    married: 30000,
    hoh: 22500,
  } as Record<UsFilingStatus, number>,
  caStandardDeduction: {
    single: 5540,
    married: 11080,
    hoh: 11080,
  } as Record<UsFilingStatus, number>,
  federalBrackets: {
    single: [
      { min: 0, max: 11925, rate: 0.1 },
      { min: 11925, max: 48475, rate: 0.12 },
      { min: 48475, max: 103350, rate: 0.22 },
      { min: 103350, max: 197300, rate: 0.24 },
      { min: 197300, max: 250525, rate: 0.32 },
      { min: 250525, max: 626350, rate: 0.35 },
      { min: 626350, max: null, rate: 0.37 },
    ],
    married: [
      { min: 0, max: 23850, rate: 0.1 },
      { min: 23850, max: 96950, rate: 0.12 },
      { min: 96950, max: 206700, rate: 0.22 },
      { min: 206700, max: 394600, rate: 0.24 },
      { min: 394600, max: 501050, rate: 0.32 },
      { min: 501050, max: 751600, rate: 0.35 },
      { min: 751600, max: null, rate: 0.37 },
    ],
    hoh: [
      { min: 0, max: 17000, rate: 0.1 },
      { min: 17000, max: 64850, rate: 0.12 },
      { min: 64850, max: 103350, rate: 0.22 },
      { min: 103350, max: 197300, rate: 0.24 },
      { min: 197300, max: 250500, rate: 0.32 },
      { min: 250500, max: 626350, rate: 0.35 },
      { min: 626350, max: null, rate: 0.37 },
    ],
  } as Record<UsFilingStatus, UsBracket[]>,
  caBrackets: {
    single: [
      { min: 0, max: 10756, rate: 0.01 },
      { min: 10756, max: 25499, rate: 0.02 },
      { min: 25499, max: 40245, rate: 0.04 },
      { min: 40245, max: 55866, rate: 0.06 },
      { min: 55866, max: 70606, rate: 0.08 },
      { min: 70606, max: 360659, rate: 0.093 },
      { min: 360659, max: 432787, rate: 0.103 },
      { min: 432787, max: 721314, rate: 0.113 },
      { min: 721314, max: null, rate: 0.123 },
    ],
    married: [
      { min: 0, max: 21512, rate: 0.01 },
      { min: 21512, max: 50998, rate: 0.02 },
      { min: 50998, max: 80490, rate: 0.04 },
      { min: 80490, max: 111732, rate: 0.06 },
      { min: 111732, max: 141212, rate: 0.08 },
      { min: 141212, max: 721318, rate: 0.093 },
      { min: 721318, max: 865574, rate: 0.103 },
      { min: 865574, max: 1442628, rate: 0.113 },
      { min: 1442628, max: null, rate: 0.123 },
    ],
    hoh: [
      { min: 0, max: 21527, rate: 0.01 },
      { min: 21527, max: 51000, rate: 0.02 },
      { min: 51000, max: 65744, rate: 0.04 },
      { min: 65744, max: 81364, rate: 0.06 },
      { min: 81364, max: 96107, rate: 0.08 },
      { min: 96107, max: 490493, rate: 0.093 },
      { min: 490493, max: 588593, rate: 0.103 },
      { min: 588593, max: 980987, rate: 0.113 },
      { min: 980987, max: null, rate: 0.123 },
    ],
  } as Record<UsFilingStatus, UsBracket[]>,
};
