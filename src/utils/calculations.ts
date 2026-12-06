import {
  INDIA_TAX_YEARS,
  IndiaTaxYearConfig,
  TaxSlab,
  US_CALIFORNIA_PAYROLL_CONFIG,
  UsBracket,
  UsFilingStatus,
} from '../data/financeConfig';

// ---------------- CALENDAR DATE ARITHMETIC ----------------
export interface CalendarDiff {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  remainingWeekDays: number;
  totalMonthsApprox: number;
  totalHours: number;
}

export function parseIsoDateUtc(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

export function daysInMonthUtc(year: number, monthZeroBased: number): number {
  return new Date(Date.UTC(year, monthZeroBased + 1, 0)).getUTCDate();
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function calculateCalendarDiff(
  startIso: string,
  endIso: string,
  inclusiveEndDay = false
): CalendarDiff | null {
  const s = parseIsoDateUtc(startIso);
  const eRaw = parseIsoDateUtc(endIso);
  if (!s || !eRaw) return null;

  const e = inclusiveEndDay
    ? new Date(Date.UTC(eRaw.getUTCFullYear(), eRaw.getUTCMonth(), eRaw.getUTCDate() + 1))
    : eRaw;

  const msDiff = e.getTime() - s.getTime();
  if (msDiff < 0) return null;

  const totalDays = Math.round(msDiff / 86400000);

  let years = e.getUTCFullYear() - s.getUTCFullYear();
  let months = e.getUTCMonth() - s.getUTCMonth();
  let days = e.getUTCDate() - s.getUTCDate();

  if (days < 0) {
    // Borrow exact number of days in the month immediately preceding e
    const prevMonthYear = e.getUTCMonth() === 0 ? e.getUTCFullYear() - 1 : e.getUTCFullYear();
    const prevMonthIndex = e.getUTCMonth() === 0 ? 11 : e.getUTCMonth() - 1;
    days += daysInMonthUtc(prevMonthYear, prevMonthIndex);
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalMonthsApprox = years * 12 + months;
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    remainingWeekDays,
    totalMonthsApprox,
    totalHours: totalDays * 24,
  };
}

export function daysUntilNextBirthday(dobIso: string, refIso: string): {
  daysRemaining: number;
  nextAge: number;
  nextBirthdayIso: string;
  isToday: boolean;
} | null {
  const dob = parseIsoDateUtc(dobIso);
  const ref = parseIsoDateUtc(refIso);
  if (!dob || !ref || ref.getTime() < dob.getTime()) return null;

  const birthMonth = dob.getUTCMonth();
  const birthDay = dob.getUTCDate();
  let targetYear = ref.getUTCFullYear();

  const makeBirthday = (yr: number): Date => {
    const maxDay = daysInMonthUtc(yr, birthMonth);
    return new Date(Date.UTC(yr, birthMonth, Math.min(birthDay, maxDay)));
  };

  let nextBd = makeBirthday(targetYear);
  const isToday =
    nextBd.getUTCFullYear() === ref.getUTCFullYear() &&
    nextBd.getUTCMonth() === ref.getUTCMonth() &&
    nextBd.getUTCDate() === ref.getUTCDate();

  if (nextBd.getTime() < ref.getTime()) {
    targetYear += 1;
    nextBd = makeBirthday(targetYear);
  }

  const daysRemaining = isToday ? 0 : Math.round((nextBd.getTime() - ref.getTime()) / 86400000);
  const nextAge = targetYear - dob.getUTCFullYear();
  const nextBirthdayIso = `${nextBd.getUTCFullYear()}-${String(nextBd.getUTCMonth() + 1).padStart(2, '0')}-${String(nextBd.getUTCDate()).padStart(2, '0')}`;

  return { daysRemaining, nextAge, nextBirthdayIso, isToday };
}

// ---------------- INDIAN INCOME TAX ENGINE ----------------
export interface TaxSlabRow {
  rangeLabel: string;
  rate: number;
  taxableAmount: number;
  taxAmount: number;
}

export interface IndiaRegimeResult {
  grossIncome: number;
  standardDeduction: number;
  otherDeductions: number;
  taxableIncome: number;
  slabTax: number;
  rebate: number;
  marginalRelief: number;
  taxBeforeCess: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  slabBreakdown: TaxSlabRow[];
}

function computeProgressiveSlabs(taxable: number, slabs: TaxSlab[]): {
  total: number;
  rows: TaxSlabRow[];
} {
  let total = 0;
  const rows: TaxSlabRow[] = [];

  for (const slab of slabs) {
    const upper = slab.max ?? Infinity;
    const width = Math.max(0, Math.min(taxable, upper) - slab.min);
    const tax = (width * slab.rate) / 100;
    total += tax;

    const minL = `₹${(slab.min / 100000).toFixed(slab.min % 100000 === 0 ? 0 : 1)}L`;
    const maxL = slab.max ? `₹${(slab.max / 100000).toFixed(slab.max % 100000 === 0 ? 0 : 1)}L` : 'Above';
    rows.push({
      rangeLabel: slab.max ? `${minL} – ${maxL}` : `Above ${minL}`,
      rate: slab.rate,
      taxableAmount: width,
      taxAmount: tax,
    });
  }
  return { total, rows };
}

export function calculateIndiaIncomeTax(params: {
  grossIncome: number;
  yearId: IndiaTaxYearConfig['id'];
  isSalaried: boolean;
  ageGroup: 'below60' | 'senior60to80' | 'superSenior80Plus';
  oldRegimeDeductions: number; // 80C + 80D + HRA + Home loan etc.
}): {
  yearConfig: IndiaTaxYearConfig;
  newRegime: IndiaRegimeResult;
  oldRegime: IndiaRegimeResult;
  recommended: 'new' | 'old' | 'tie';
  savings: number;
} {
  const yearConfig = INDIA_TAX_YEARS.find((y) => y.id === params.yearId) ?? INDIA_TAX_YEARS[0];
  const gross = Math.max(0, params.grossIncome);
  const oldDed = Math.max(0, params.oldRegimeDeductions);

  // New Regime
  const newStd = params.isSalaried ? Math.min(gross, yearConfig.newRegime.standardDeduction) : 0;
  const newTaxable = Math.max(0, gross - newStd);
  const newSlabCalc = computeProgressiveSlabs(newTaxable, yearConfig.newRegime.slabs);
  let newRebate = 0;
  let newMarginalRelief = 0;
  if (newTaxable <= yearConfig.newRegime.rebateLimit) {
    newRebate = Math.min(newSlabCalc.total, yearConfig.newRegime.rebateMax);
  } else if (yearConfig.newRegime.marginalRelief) {
    const excessIncome = newTaxable - yearConfig.newRegime.rebateLimit;
    if (newSlabCalc.total > excessIncome) {
      newMarginalRelief = newSlabCalc.total - excessIncome;
    }
  }
  const newBeforeCess = Math.max(0, newSlabCalc.total - newRebate - newMarginalRelief);
  const newCess = (newBeforeCess * yearConfig.cessRate) / 100;
  const newTotal = Math.round(newBeforeCess + newCess);

  const newRegime: IndiaRegimeResult = {
    grossIncome: gross,
    standardDeduction: newStd,
    otherDeductions: 0,
    taxableIncome: newTaxable,
    slabTax: Math.round(newSlabCalc.total),
    rebate: Math.round(newRebate),
    marginalRelief: Math.round(newMarginalRelief),
    taxBeforeCess: Math.round(newBeforeCess),
    cess: Math.round(newCess),
    totalTax: newTotal,
    effectiveRate: gross > 0 ? (newTotal / gross) * 100 : 0,
    slabBreakdown: newSlabCalc.rows,
  };

  // Old Regime
  const oldStd = params.isSalaried ? Math.min(gross, yearConfig.oldRegime.standardDeduction) : 0;
  const oldTaxable = Math.max(0, gross - oldStd - oldDed);
  const oldSlabs = yearConfig.oldRegime.slabsByAge[params.ageGroup];
  const oldSlabCalc = computeProgressiveSlabs(oldTaxable, oldSlabs);
  const oldRebate =
    oldTaxable <= yearConfig.oldRegime.rebateLimit
      ? Math.min(oldSlabCalc.total, yearConfig.oldRegime.rebateMax)
      : 0;
  const oldBeforeCess = Math.max(0, oldSlabCalc.total - oldRebate);
  const oldCess = (oldBeforeCess * yearConfig.cessRate) / 100;
  const oldTotal = Math.round(oldBeforeCess + oldCess);

  const oldRegime: IndiaRegimeResult = {
    grossIncome: gross,
    standardDeduction: oldStd,
    otherDeductions: oldDed,
    taxableIncome: oldTaxable,
    slabTax: Math.round(oldSlabCalc.total),
    rebate: Math.round(oldRebate),
    marginalRelief: 0,
    taxBeforeCess: Math.round(oldBeforeCess),
    cess: Math.round(oldCess),
    totalTax: oldTotal,
    effectiveRate: gross > 0 ? (oldTotal / gross) * 100 : 0,
    slabBreakdown: oldSlabCalc.rows,
  };

  const diff = oldTotal - newTotal;
  const recommended = diff > 0 ? 'new' : diff < 0 ? 'old' : 'tie';

  return {
    yearConfig,
    newRegime,
    oldRegime,
    recommended,
    savings: Math.abs(diff),
  };
}

// ---------------- CALIFORNIA PAYCHECK ENGINE ----------------
function computeUsBracketTax(taxable: number, brackets: UsBracket[]): number {
  let tax = 0;
  for (const b of brackets) {
    const upper = b.max ?? Infinity;
    const width = Math.max(0, Math.min(taxable, upper) - b.min);
    tax += width * b.rate;
  }
  return tax;
}

export interface CaliforniaPaycheckResult {
  periodsPerYear: number;
  annualGross: number;
  periodGross: number;
  periodPreTax401k: number;
  periodPreTaxHealth: number;
  periodFederalTax: number;
  periodCaStateTax: number;
  periodSocialSecurity: number;
  periodMedicare: number;
  periodCaSdi: number;
  periodTotalTaxes: number;
  periodNetPay: number;
  annualNetPay: number;
  effectiveTotalTaxRate: number;
}

export function calculateCaliforniaPaycheck(params: {
  annualGross: number;
  periodsPerYear: number; // 52, 26, 24, 12
  filingStatus: UsFilingStatus;
  retirement401kPercent: number; // 0-100
  preTaxHealthPerPeriod: number;
}): CaliforniaPaycheckResult {
  const cfg = US_CALIFORNIA_PAYROLL_CONFIG;
  const annualGross = Math.max(0, params.annualGross);
  const periods = Math.max(1, params.periodsPerYear);

  const annual401k = Math.min(23500, annualGross * (Math.max(0, Math.min(100, params.retirement401kPercent)) / 100));
  const annualHealth = Math.min(annualGross - annual401k, Math.max(0, params.preTaxHealthPerPeriod) * periods);

  const fedTaxable = Math.max(0, annualGross - annual401k - annualHealth - cfg.federalStandardDeduction[params.filingStatus]);
  const caTaxable = Math.max(0, annualGross - annual401k - annualHealth - cfg.caStandardDeduction[params.filingStatus]);

  const annualFedTax = computeUsBracketTax(fedTaxable, cfg.federalBrackets[params.filingStatus]);
  const annualCaTax = computeUsBracketTax(caTaxable, cfg.caBrackets[params.filingStatus]);

  // FICA applies after Section 125 health insurance, but 401(k) IS subject to FICA & CA SDI
  const ficaWages = Math.max(0, annualGross - annualHealth);
  const annualSs = Math.min(ficaWages, cfg.socialSecurityWageCap) * cfg.socialSecurityRate;
  const addMedThreshold = cfg.additionalMedicareThreshold[params.filingStatus];
  const annualMedicare =
    ficaWages * cfg.medicareRate + Math.max(0, ficaWages - addMedThreshold) * cfg.additionalMedicareRate;
  const annualCaSdi = ficaWages * cfg.caSdiRate;

  const annualTotalTaxes = annualFedTax + annualCaTax + annualSs + annualMedicare + annualCaSdi;
  const annualNetPay = Math.max(0, annualGross - annual401k - annualHealth - annualTotalTaxes);

  return {
    periodsPerYear: periods,
    annualGross,
    periodGross: annualGross / periods,
    periodPreTax401k: annual401k / periods,
    periodPreTaxHealth: annualHealth / periods,
    periodFederalTax: annualFedTax / periods,
    periodCaStateTax: annualCaTax / periods,
    periodSocialSecurity: annualSs / periods,
    periodMedicare: annualMedicare / periods,
    periodCaSdi: annualCaSdi / periods,
    periodTotalTaxes: annualTotalTaxes / periods,
    periodNetPay: annualNetPay / periods,
    annualNetPay,
    effectiveTotalTaxRate: annualGross > 0 ? (annualTotalTaxes / annualGross) * 100 : 0,
  };
}
