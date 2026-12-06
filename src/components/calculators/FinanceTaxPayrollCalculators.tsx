import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CalcActionBar,
  CalcLayout,
  MetricTile,
  NumberField,
  SegmentedToggle,
  ValidationNotice,
} from './CalcPrimitives';
import { INDIA_SAVINGS_DEFAULTS, INDIA_TAX_YEARS, IndiaTaxYearConfig, UsFilingStatus } from '../../data/financeConfig';
import { calculateCaliforniaPaycheck, calculateIndiaIncomeTax } from '../../utils/calculations';
import { formatInr, formatPercent, formatUsd, parseSafeNumber } from '../../utils/formatters';

// 7. IN-HAND SALARY CALCULATOR (INDIA)
export function InHandSalaryCalculator() {
  const [ctcStr, setCtcStr] = useState('1200000');
  const [basicPctStr, setBasicPctStr] = useState('40');
  const [pfMode, setPfMode] = useState<'capped' | 'percent12' | 'none'>('capped');
  const [includeGratuity, setIncludeGratuity] = useState(true);
  const [profTaxStr, setProfTaxStr] = useState('2400');
  const [regime, setRegime] = useState<'new' | 'old'>('new');
  const [oldDeductionsStr, setOldDeductionsStr] = useState('150000');

  const ctc = parseSafeNumber(ctcStr);
  const basicPct = parseSafeNumber(basicPctStr);
  const profTax = parseSafeNumber(profTaxStr);
  const oldDed = parseSafeNumber(oldDeductionsStr);

  const valid =
    Number.isFinite(ctc) &&
    ctc >= 0 &&
    Number.isFinite(basicPct) &&
    basicPct > 0 &&
    basicPct <= 100 &&
    Number.isFinite(profTax) &&
    profTax >= 0;

  let annualBasic = 0;
  let employerPf = 0;
  let employeePf = 0;
  let gratuity = 0;
  let annualGross = 0;
  let annualTax = 0;
  let annualInHand = 0;
  let monthlyInHand = 0;

  if (valid) {
    annualBasic = ctc * (basicPct / 100);
    const fullPf = annualBasic * (INDIA_SAVINGS_DEFAULTS.epfRatePercent / 100);
    if (pfMode === 'capped') {
      const capped = Math.min(fullPf, INDIA_SAVINGS_DEFAULTS.epfMonthlyCap * 12);
      employerPf = capped;
      employeePf = capped;
    } else if (pfMode === 'percent12') {
      employerPf = fullPf;
      employeePf = fullPf;
    }

    gratuity = includeGratuity
      ? annualBasic * (INDIA_SAVINGS_DEFAULTS.gratuityPercentOfBasic / 100)
      : 0;

    annualGross = Math.max(0, ctc - employerPf - gratuity);
    const safeOldDed = Number.isFinite(oldDed) ? Math.max(0, oldDed) : 0;
    const taxCalc = calculateIndiaIncomeTax({
      grossIncome: annualGross,
      yearId: 'ay-2026-27',
      isSalaried: true,
      ageGroup: 'below60',
      oldRegimeDeductions: safeOldDed + employeePf,
    });

    annualTax = regime === 'new' ? taxCalc.newRegime.totalTax : taxCalc.oldRegime.totalTax;
    annualInHand = Math.max(0, annualGross - employeePf - profTax - annualTax);
    monthlyInHand = annualInHand / 12;
  }

  const copyText = valid
    ? `CTC ${formatInr(ctc)} (${regime === 'new' ? 'New' : 'Old'} Regime) -> Monthly In-Hand: ${formatInr(monthlyInHand)} | Annual In-Hand: ${formatInr(annualInHand)} | Est. Tax: ${formatInr(annualTax)}/yr`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">CTC &amp; Deductions</h2>
          <NumberField
            id="sal-ctc"
            label="Annual CTC"
            value={ctcStr}
            onChange={setCtcStr}
            prefix="₹"
            min="0"
          />
          <NumberField
            id="sal-basic"
            label="Basic Salary (% of CTC)"
            value={basicPctStr}
            onChange={setBasicPctStr}
            suffix="%"
            min="1"
            max="100"
          />
          <SegmentedToggle
            label="EPF Contribution Rule"
            value={pfMode}
            onChange={setPfMode}
            options={[
              { value: 'capped', label: '₹1,800/mo Cap' },
              { value: 'percent12', label: '12% of Basic' },
              { value: 'none', label: 'No PF' },
            ]}
          />
          <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-50 border border-slate-200">
            <label htmlFor="sal-grat" className="text-sm font-medium text-slate-700 cursor-pointer">
              Employer Gratuity included in CTC (4.81% of Basic)
            </label>
            <input
              id="sal-grat"
              type="checkbox"
              checked={includeGratuity}
              onChange={(e) => setIncludeGratuity(e.target.checked)}
              className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
            />
          </div>
          <NumberField
            id="sal-pt"
            label="Annual Professional Tax"
            value={profTaxStr}
            onChange={setProfTaxStr}
            prefix="₹"
            helper="Typically ₹2,400/yr (₹200/mo) in Karnataka/Maharashtra; set ₹0 if not applicable."
          />
          <SegmentedToggle
            label="Income Tax Regime (FY 2025-26)"
            value={regime}
            onChange={setRegime}
            options={[
              { value: 'new', label: 'New Regime' },
              { value: 'old', label: 'Old Regime' },
            ]}
          />
          {regime === 'old' && (
            <NumberField
              id="sal-old-ded"
              label="Extra Old Regime Deductions (HRA, 80D, etc.)"
              value={oldDeductionsStr}
              onChange={setOldDeductionsStr}
              prefix="₹"
              helper="Employee EPF is automatically included under 80C."
            />
          )}
          <CalcActionBar
            onReset={() => {
              setCtcStr('1200000');
              setBasicPctStr('40');
              setPfMode('capped');
              setIncludeGratuity(true);
              setProfTaxStr('2400');
              setRegime('new');
              setOldDeductionsStr('150000');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Estimated Take-Home Salary
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter valid non-negative CTC, Basic percentage (1%–100%), and Professional Tax." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Monthly In-Hand Salary"
                  value={formatInr(monthlyInHand)}
                  tone="primary"
                  sublabel={`${ctc > 0 ? formatPercent((annualInHand / ctc) * 100, 1) : '0%'} of CTC`}
                />
                <MetricTile
                  label="Annual In-Hand Salary"
                  value={formatInr(annualInHand)}
                  tone="positive"
                  sublabel={`Gross Salary: ${formatInr(annualGross)}/yr`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Salary Component</th>
                      <th className="py-2.5 px-4 font-medium text-right">Monthly</th>
                      <th className="py-2.5 px-4 font-medium text-right">Annual</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Total CTC</td>
                      <td className="py-2.5 px-4 text-right text-slate-700">{formatInr(ctc / 12)}</td>
                      <td className="py-2.5 px-4 text-right font-medium text-slate-900">{formatInr(ctc)}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-600">Less: Employer EPF</td>
                      <td className="py-2.5 px-4 text-right text-slate-600">−{formatInr(employerPf / 12)}</td>
                      <td className="py-2.5 px-4 text-right text-slate-600">−{formatInr(employerPf)}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-600">Less: Gratuity Component</td>
                      <td className="py-2.5 px-4 text-right text-slate-600">−{formatInr(gratuity / 12)}</td>
                      <td className="py-2.5 px-4 text-right text-slate-600">−{formatInr(gratuity)}</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="py-2.5 px-4 font-sans font-medium text-slate-900">Gross Salary</td>
                      <td className="py-2.5 px-4 text-right font-medium text-slate-900">{formatInr(annualGross / 12)}</td>
                      <td className="py-2.5 px-4 text-right font-medium text-slate-900">{formatInr(annualGross)}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-rose-700">Less: Employee EPF</td>
                      <td className="py-2.5 px-4 text-right text-rose-700">−{formatInr(employeePf / 12)}</td>
                      <td className="py-2.5 px-4 text-right text-rose-700">−{formatInr(employeePf)}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-rose-700">Less: Professional Tax</td>
                      <td className="py-2.5 px-4 text-right text-rose-700">−{formatInr(profTax / 12)}</td>
                      <td className="py-2.5 px-4 text-right text-rose-700">−{formatInr(profTax)}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-rose-700">
                        Less: Income Tax ({regime === 'new' ? 'New' : 'Old'} + 4% Cess)
                      </td>
                      <td className="py-2.5 px-4 text-right text-rose-700">−{formatInr(annualTax / 12)}</td>
                      <td className="py-2.5 px-4 text-right text-rose-700">−{formatInr(annualTax)}</td>
                    </tr>
                    <tr className="bg-[#EFF6FF]">
                      <td className="py-3 px-4 font-sans font-semibold text-[#1E3A8A]">Net In-Hand Salary</td>
                      <td className="py-3 px-4 text-right font-bold text-[#1E3A8A]">{formatInr(monthlyInHand)}</td>
                      <td className="py-3 px-4 text-right font-bold text-[#1E3A8A]">{formatInr(annualInHand)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      }
    />
  );
}

// 8. INCOME TAX CALCULATOR (OLD VS NEW REGIME)
export function IncomeTaxCalculator() {
  const [yearId, setYearId] = useState<IndiaTaxYearConfig['id']>('ay-2026-27');
  const [incomeStr, setIncomeStr] = useState('1400000');
  const [isSalaried, setIsSalaried] = useState(true);
  const [ageGroup, setAgeGroup] = useState<'below60' | 'senior60to80' | 'superSenior80Plus'>('below60');
  const [ded80cStr, setDed80cStr] = useState('150000');
  const [dedOtherStr, setDedOtherStr] = useState('100000');
  const [activeSlabView, setActiveSlabView] = useState<'new' | 'old'>('new');

  const gross = parseSafeNumber(incomeStr);
  const ded80c = Math.min(150000, Math.max(0, parseSafeNumber(ded80cStr) || 0));
  const dedOther = Math.max(0, parseSafeNumber(dedOtherStr) || 0);
  const valid = Number.isFinite(gross) && gross >= 0;

  const result = valid
    ? calculateIndiaIncomeTax({
        grossIncome: gross,
        yearId,
        isSalaried,
        ageGroup,
        oldRegimeDeductions: ded80c + dedOther,
      })
    : null;

  const copyText = result
    ? `India Income Tax (${result.yearConfig.label}) on ${formatInr(gross)}: New Regime ${formatInr(result.newRegime.totalTax)} vs Old Regime ${formatInr(result.oldRegime.totalTax)} (${result.recommended === 'tie' ? 'Equal tax' : `${result.recommended === 'new' ? 'New' : 'Old'} Regime saves ${formatInr(result.savings)}`})`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">Taxpayer Details</h2>
          <div className="space-y-1.5">
            <label htmlFor="tax-year" className="block text-sm font-medium text-slate-700">
              Financial / Assessment Year
            </label>
            <select
              id="tax-year"
              value={yearId}
              onChange={(e) => setYearId(e.target.value as IndiaTaxYearConfig['id'])}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            >
              {INDIA_TAX_YEARS.map((y) => (
                <option key={y.id} value={y.id}>
                  {y.label}
                </option>
              ))}
            </select>
          </div>

          <NumberField
            id="tax-income"
            label="Gross Annual Income"
            value={incomeStr}
            onChange={setIncomeStr}
            prefix="₹"
            min="0"
          />

          <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-50 border border-slate-200">
            <label htmlFor="tax-salaried" className="text-sm font-medium text-slate-700 cursor-pointer">
              Salaried / Pensioner (applies Standard Deduction)
            </label>
            <input
              id="tax-salaried"
              type="checkbox"
              checked={isSalaried}
              onChange={(e) => setIsSalaried(e.target.checked)}
              className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
            />
          </div>

          <SegmentedToggle
            label="Age Category (Affects Old Regime)"
            value={ageGroup}
            onChange={setAgeGroup}
            options={[
              { value: 'below60', label: '< 60 yrs' },
              { value: 'senior60to80', label: '60–80 yrs' },
              { value: 'superSenior80Plus', label: '80+ yrs' },
            ]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NumberField
              id="tax-80c"
              label="Section 80C (Old)"
              value={ded80cStr}
              onChange={setDed80cStr}
              prefix="₹"
              helper="Capped at ₹1.5L"
            />
            <NumberField
              id="tax-other"
              label="HRA / 80D / Home Loan (Old)"
              value={dedOtherStr}
              onChange={setDedOtherStr}
              prefix="₹"
              helper="Other Old Regime claims"
            />
          </div>

          <CalcActionBar
            onReset={() => {
              setYearId('ay-2026-27');
              setIncomeStr('1400000');
              setIsSalaried(true);
              setAgeGroup('below60');
              setDed80cStr('150000');
              setDedOtherStr('100000');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Old vs New Regime Comparison
          </h2>
          {!result ? (
            <ValidationNotice message="Enter a valid non-negative Gross Annual Income." />
          ) : (
            <>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-emerald-950">
                  {result.recommended === 'tie' ? (
                    <span className="font-semibold">
                      Both Old and New Regimes result in the exact same tax payable ({formatInr(result.newRegime.totalTax)}).
                    </span>
                  ) : (
                    <>
                      <span className="font-semibold">
                        {result.recommended === 'new' ? 'New Tax Regime' : 'Old Tax Regime'} saves you{' '}
                        <span className="font-mono tabular-nums">{formatInr(result.savings)}</span>
                      </span>{' '}
                      for {result.yearConfig.label}.
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="New Regime Total Tax"
                  value={formatInr(result.newRegime.totalTax)}
                  tone={result.recommended === 'new' ? 'positive' : 'default'}
                  sublabel={`Effective rate: ${formatPercent(result.newRegime.effectiveRate, 2)}`}
                />
                <MetricTile
                  label="Old Regime Total Tax"
                  value={formatInr(result.oldRegime.totalTax)}
                  tone={result.recommended === 'old' ? 'positive' : 'default'}
                  sublabel={`Effective rate: ${formatPercent(result.oldRegime.effectiveRate, 2)}`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3.5 font-medium">Computation Line</th>
                      <th className="py-2.5 px-3.5 font-medium text-right">New Regime</th>
                      <th className="py-2.5 px-3.5 font-medium text-right">Old Regime</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2 px-3.5 font-sans text-slate-700">Gross Income</td>
                      <td className="py-2 px-3.5 text-right">{formatInr(result.newRegime.grossIncome)}</td>
                      <td className="py-2 px-3.5 text-right">{formatInr(result.oldRegime.grossIncome)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3.5 font-sans text-slate-700">Standard Deduction</td>
                      <td className="py-2 px-3.5 text-right">−{formatInr(result.newRegime.standardDeduction)}</td>
                      <td className="py-2 px-3.5 text-right">−{formatInr(result.oldRegime.standardDeduction)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3.5 font-sans text-slate-700">Chapter VI-A / Exemptions</td>
                      <td className="py-2 px-3.5 text-right">₹0</td>
                      <td className="py-2 px-3.5 text-right">−{formatInr(result.oldRegime.otherDeductions)}</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="py-2 px-3.5 font-sans font-medium text-slate-900">Net Taxable Income</td>
                      <td className="py-2 px-3.5 text-right font-medium">{formatInr(result.newRegime.taxableIncome)}</td>
                      <td className="py-2 px-3.5 text-right font-medium">{formatInr(result.oldRegime.taxableIncome)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3.5 font-sans text-slate-700">Slab Tax (Before Rebate)</td>
                      <td className="py-2 px-3.5 text-right">{formatInr(result.newRegime.slabTax)}</td>
                      <td className="py-2 px-3.5 text-right">{formatInr(result.oldRegime.slabTax)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3.5 font-sans text-emerald-700">Sec 87A Rebate &amp; Relief</td>
                      <td className="py-2 px-3.5 text-right text-emerald-700">
                        −{formatInr(result.newRegime.rebate + result.newRegime.marginalRelief)}
                      </td>
                      <td className="py-2 px-3.5 text-right text-emerald-700">
                        −{formatInr(result.oldRegime.rebate)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3.5 font-sans text-slate-700">Health &amp; Ed. Cess (4%)</td>
                      <td className="py-2 px-3.5 text-right">{formatInr(result.newRegime.cess)}</td>
                      <td className="py-2 px-3.5 text-right">{formatInr(result.oldRegime.cess)}</td>
                    </tr>
                    <tr className="bg-[#EFF6FF]">
                      <td className="py-2.5 px-3.5 font-sans font-semibold text-[#1E3A8A]">Final Tax Payable</td>
                      <td className="py-2.5 px-3.5 text-right font-bold text-[#1E3A8A]">
                        {formatInr(result.newRegime.totalTax)}
                      </td>
                      <td className="py-2.5 px-3.5 text-right font-bold text-[#1E3A8A]">
                        {formatInr(result.oldRegime.totalTax)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-display font-semibold text-slate-900">
                    Slab-by-Slab Breakdown
                  </h3>
                  <SegmentedToggle
                    value={activeSlabView}
                    onChange={setActiveSlabView}
                    options={[
                      { value: 'new', label: 'New Slabs' },
                      { value: 'old', label: 'Old Slabs' },
                    ]}
                  />
                </div>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <tr>
                        <th className="py-2 px-3 font-medium">Income Slab</th>
                        <th className="py-2 px-3 font-medium text-right">Rate</th>
                        <th className="py-2 px-3 font-medium text-right">Taxed Amount</th>
                        <th className="py-2 px-3 font-medium text-right">Tax</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                      {(activeSlabView === 'new'
                        ? result.newRegime.slabBreakdown
                        : result.oldRegime.slabBreakdown
                      ).map((row) => (
                        <tr key={row.rangeLabel}>
                          <td className="py-2 px-3 font-sans text-slate-700">{row.rangeLabel}</td>
                          <td className="py-2 px-3 text-right text-slate-600">{row.rate}%</td>
                          <td className="py-2 px-3 text-right text-slate-700">
                            {formatInr(row.taxableAmount)}
                          </td>
                          <td className="py-2 px-3 text-right font-medium text-slate-900">
                            {formatInr(row.taxAmount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      }
    />
  );
}

// 10. CALIFORNIA PAYCHECK CALCULATOR
export function CaliforniaPaycheckCalculator() {
  const [payType, setPayType] = useState<'salary' | 'hourly'>('salary');
  const [annualSalaryStr, setAnnualSalaryStr] = useState('100000');
  const [hourlyRateStr, setHourlyRateStr] = useState('38');
  const [hoursPerWeekStr, setHoursPerWeekStr] = useState('40');
  const [overtimeHoursStr, setOvertimeHoursStr] = useState('0');
  const [frequency, setFrequency] = useState<'52' | '26' | '24' | '12'>('26');
  const [filingStatus, setFilingStatus] = useState<UsFilingStatus>('single');
  const [k401Str, setK401Str] = useState('5');
  const [healthPerPeriodStr, setHealthPerPeriodStr] = useState('120');

  let annualGross = NaN;
  if (payType === 'salary') {
    annualGross = parseSafeNumber(annualSalaryStr);
  } else {
    const rate = parseSafeNumber(hourlyRateStr);
    const hrs = parseSafeNumber(hoursPerWeekStr);
    const ot = parseSafeNumber(overtimeHoursStr) || 0;
    if (Number.isFinite(rate) && rate >= 0 && Number.isFinite(hrs) && hrs >= 0 && ot >= 0) {
      annualGross = (rate * hrs + rate * 1.5 * ot) * 52;
    }
  }

  const k401 = parseSafeNumber(k401Str);
  const health = parseSafeNumber(healthPerPeriodStr);
  const valid =
    Number.isFinite(annualGross) &&
    annualGross >= 0 &&
    Number.isFinite(k401) &&
    k401 >= 0 &&
    k401 <= 100 &&
    Number.isFinite(health) &&
    health >= 0;

  const result = valid
    ? calculateCaliforniaPaycheck({
        annualGross,
        periodsPerYear: Number(frequency),
        filingStatus,
        retirement401kPercent: k401,
        preTaxHealthPerPeriod: health,
      })
    : null;

  const freqLabel =
    frequency === '52'
      ? 'Weekly'
      : frequency === '26'
        ? 'Bi-Weekly'
        : frequency === '24'
          ? 'Semi-Monthly'
          : 'Monthly';

  const copyText = result
    ? `California Paycheck (${freqLabel}, ${filingStatus}): Gross ${formatUsd(result.periodGross)} -> Net Pay ${formatUsd(result.periodNetPay)}/paycheck (${formatUsd(result.annualNetPay)}/yr) | Fed: ${formatUsd(result.periodFederalTax)}, CA State: ${formatUsd(result.periodCaStateTax)}, FICA+SDI: ${formatUsd(result.periodSocialSecurity + result.periodMedicare + result.periodCaSdi)}`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            California Earnings &amp; Withholding
          </h2>
          <SegmentedToggle
            label="Pay Type"
            value={payType}
            onChange={setPayType}
            options={[
              { value: 'salary', label: 'Annual Salary' },
              { value: 'hourly', label: 'Hourly Wage' },
            ]}
          />

          {payType === 'salary' ? (
            <NumberField
              id="ca-salary"
              label="Gross Annual Salary"
              value={annualSalaryStr}
              onChange={setAnnualSalaryStr}
              prefix="$"
              min="0"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <NumberField
                id="ca-rate"
                label="Hourly Rate"
                value={hourlyRateStr}
                onChange={setHourlyRateStr}
                prefix="$"
                min="0"
              />
              <NumberField
                id="ca-hrs"
                label="Reg. Hrs/Wk"
                value={hoursPerWeekStr}
                onChange={setHoursPerWeekStr}
                suffix="hrs"
                min="0"
              />
              <NumberField
                id="ca-ot"
                label="OT Hrs/Wk (1.5×)"
                value={overtimeHoursStr}
                onChange={setOvertimeHoursStr}
                suffix="hrs"
                min="0"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="ca-freq" className="block text-sm font-medium text-slate-700">
                Pay Frequency
              </label>
              <select
                id="ca-freq"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as '52' | '26' | '24' | '12')}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              >
                <option value="52">Weekly (52/yr)</option>
                <option value="26">Bi-Weekly (26/yr)</option>
                <option value="24">Semi-Monthly (24/yr)</option>
                <option value="12">Monthly (12/yr)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ca-filing" className="block text-sm font-medium text-slate-700">
                Filing Status
              </label>
              <select
                id="ca-filing"
                value={filingStatus}
                onChange={(e) => setFilingStatus(e.target.value as UsFilingStatus)}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              >
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
                <option value="hoh">Head of Household</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NumberField
              id="ca-401k"
              label="Pre-Tax 401(k)"
              value={k401Str}
              onChange={setK401Str}
              suffix="%"
              min="0"
              max="100"
            />
            <NumberField
              id="ca-health"
              label="Pre-Tax Health / Period"
              value={healthPerPeriodStr}
              onChange={setHealthPerPeriodStr}
              prefix="$"
              min="0"
            />
          </div>

          <CalcActionBar
            onReset={() => {
              setPayType('salary');
              setAnnualSalaryStr('100000');
              setHourlyRateStr('38');
              setHoursPerWeekStr('40');
              setOvertimeHoursStr('0');
              setFrequency('26');
              setFilingStatus('single');
              setK401Str('5');
              setHealthPerPeriodStr('120');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Estimated California Pay Stub ({freqLabel})
          </h2>
          {!result ? (
            <ValidationNotice message="Enter valid non-negative pay, hours, 401(k) %, and pre-tax deduction amounts." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile
                  label={`Net Pay (${freqLabel})`}
                  value={formatUsd(result.periodNetPay)}
                  tone="primary"
                />
                <MetricTile
                  label="Annual Net Take-Home"
                  value={formatUsd(result.annualNetPay, 0)}
                  tone="positive"
                />
                <MetricTile
                  label="Effective Total Tax"
                  value={formatPercent(result.effectiveTotalTaxRate, 1)}
                  sublabel={`Gross ${formatUsd(result.annualGross, 0)}/yr`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Paycheck Line Item</th>
                      <th className="py-2.5 px-4 font-medium text-right">Per Paycheck</th>
                      <th className="py-2.5 px-4 font-medium text-right">Annual</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2 px-4 font-sans font-medium text-slate-900">Gross Pay</td>
                      <td className="py-2 px-4 text-right font-medium text-slate-900">
                        {formatUsd(result.periodGross)}
                      </td>
                      <td className="py-2 px-4 text-right font-medium text-slate-900">
                        {formatUsd(result.annualGross, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-slate-600">Pre-Tax 401(k)</td>
                      <td className="py-2 px-4 text-right text-slate-600">
                        −{formatUsd(result.periodPreTax401k)}
                      </td>
                      <td className="py-2 px-4 text-right text-slate-600">
                        −{formatUsd(result.periodPreTax401k * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-slate-600">Pre-Tax Health / Benefits</td>
                      <td className="py-2 px-4 text-right text-slate-600">
                        −{formatUsd(result.periodPreTaxHealth)}
                      </td>
                      <td className="py-2 px-4 text-right text-slate-600">
                        −{formatUsd(result.periodPreTaxHealth * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-rose-700">Federal Income Tax</td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodFederalTax)}
                      </td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodFederalTax * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-rose-700">California State Income Tax</td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodCaStateTax)}
                      </td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodCaStateTax * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-rose-700">Social Security (6.2%)</td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodSocialSecurity)}
                      </td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodSocialSecurity * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-rose-700">Medicare (1.45%+)</td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodMedicare)}
                      </td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodMedicare * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-sans text-rose-700">CA SDI (1.2%)</td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodCaSdi)}
                      </td>
                      <td className="py-2 px-4 text-right text-rose-700">
                        −{formatUsd(result.periodCaSdi * result.periodsPerYear, 0)}
                      </td>
                    </tr>
                    <tr className="bg-[#EFF6FF]">
                      <td className="py-2.5 px-4 font-sans font-semibold text-[#1E3A8A]">
                        Estimated Net Take-Home Pay
                      </td>
                      <td className="py-2.5 px-4 text-right font-bold text-[#1E3A8A]">
                        {formatUsd(result.periodNetPay)}
                      </td>
                      <td className="py-2.5 px-4 text-right font-bold text-[#1E3A8A]">
                        {formatUsd(result.annualNetPay, 0)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      }
    />
  );
}
