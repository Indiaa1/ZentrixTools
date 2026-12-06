import React, { useState } from 'react';
import {
  CalcActionBar,
  CalcLayout,
  MetricTile,
  NumberField,
  SegmentedToggle,
  ValidationNotice,
} from './CalcPrimitives';
import { INDIA_SAVINGS_DEFAULTS } from '../../data/financeConfig';
import { formatInr, formatNumber, formatPercent, formatUsd, parseSafeNumber } from '../../utils/formatters';

// 4. RD CALCULATOR (Recurring Deposit)
export function RdCalculator() {
  const [monthlyDeposit, setMonthlyDeposit] = useState('5000');
  const [annualRate, setAnnualRate] = useState(String(INDIA_SAVINGS_DEFAULTS.rdAnnualRate));
  const [tenureVal, setTenureVal] = useState('5');
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
  const [compounding, setCompounding] = useState<'quarterly' | 'monthly'>('quarterly');

  const p = parseSafeNumber(monthlyDeposit);
  const rPct = parseSafeNumber(annualRate);
  const tRaw = parseSafeNumber(tenureVal);

  const months =
    Number.isFinite(tRaw) && tRaw > 0
      ? Math.round(tenureUnit === 'years' ? tRaw * 12 : tRaw)
      : NaN;

  const valid =
    Number.isFinite(p) &&
    p > 0 &&
    Number.isFinite(rPct) &&
    rPct >= 0 &&
    rPct <= 50 &&
    Number.isFinite(months) &&
    months >= 1 &&
    months <= 600;

  let maturity = 0;
  let totalInvested = 0;
  let totalInterest = 0;
  const yearlyRows: { year: number; deposited: number; interest: number; balance: number }[] = [];

  if (valid) {
    const r = rPct / 100;
    const n = compounding === 'quarterly' ? 4 : 12;
    totalInvested = p * months;

    const calcMaturityAtMonth = (mCount: number): number => {
      let sum = 0;
      for (let i = 0; i < mCount; i++) {
        const remainingYears = (mCount - i) / 12;
        sum += p * Math.pow(1 + r / n, n * remainingYears);
      }
      return sum;
    };

    maturity = calcMaturityAtMonth(months);
    totalInterest = maturity - totalInvested;

    const totalYears = Math.ceil(months / 12);
    for (let yr = 1; yr <= totalYears; yr++) {
      const mAtYr = Math.min(months, yr * 12);
      const bal = calcMaturityAtMonth(mAtYr);
      const dep = p * mAtYr;
      yearlyRows.push({
        year: yr,
        deposited: dep,
        interest: bal - dep,
        balance: bal,
      });
    }
  }

  const copyText = valid
    ? `RD Estimate: ${formatInr(p)}/mo @ ${rPct}% (${compounding}) for ${months} months -> Maturity: ${formatInr(maturity)} | Invested: ${formatInr(totalInvested)} | Interest: ${formatInr(totalInterest)}`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">RD Parameters</h2>
          <NumberField
            id="rd-deposit"
            label="Monthly Deposit Amount"
            value={monthlyDeposit}
            onChange={setMonthlyDeposit}
            prefix="₹"
            min="100"
          />
          <NumberField
            id="rd-rate"
            label="Annual Interest Rate"
            value={annualRate}
            onChange={setAnnualRate}
            suffix="% p.a."
            min="0"
            max="50"
          />
          <div className="space-y-3">
            <SegmentedToggle
              label="Tenure Unit"
              value={tenureUnit}
              onChange={setTenureUnit}
              options={[
                { value: 'years', label: 'Years' },
                { value: 'months', label: 'Months' },
              ]}
            />
            <NumberField
              id="rd-tenure"
              label={tenureUnit === 'years' ? 'Tenure (Years)' : 'Tenure (Months)'}
              value={tenureVal}
              onChange={setTenureVal}
              suffix={tenureUnit === 'years' ? 'yrs' : 'mos'}
              min="1"
            />
          </div>
          <SegmentedToggle
            label="Compounding Frequency"
            value={compounding}
            onChange={setCompounding}
            options={[
              { value: 'quarterly', label: 'Quarterly (Standard)' },
              { value: 'monthly', label: 'Monthly' },
            ]}
          />
          <CalcActionBar
            onReset={() => {
              setMonthlyDeposit('5000');
              setAnnualRate(String(INDIA_SAVINGS_DEFAULTS.rdAnnualRate));
              setTenureVal('5');
              setTenureUnit('years');
              setCompounding('quarterly');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Maturity Summary &amp; Schedule
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter a positive monthly deposit, an interest rate between 0% and 50%, and a tenure between 1 and 600 months." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile
                  label="Maturity Value"
                  value={formatInr(maturity)}
                  tone="primary"
                  sublabel={`After ${months} months`}
                />
                <MetricTile label="Total Invested" value={formatInr(totalInvested)} />
                <MetricTile
                  label="Interest Earned"
                  value={formatInr(totalInterest)}
                  tone="positive"
                  sublabel={`${formatPercent((totalInterest / totalInvested) * 100, 1)} total gain`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg max-h-72 overflow-y-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 sticky top-0">
                    <tr>
                      <th className="py-2.5 px-3.5 font-medium">Year</th>
                      <th className="py-2.5 px-3.5 font-medium text-right">Total Deposited</th>
                      <th className="py-2.5 px-3.5 font-medium text-right">Accrued Interest</th>
                      <th className="py-2.5 px-3.5 font-medium text-right">Year-End Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {yearlyRows.map((row) => (
                      <tr key={row.year} className="hover:bg-slate-50/70">
                        <td className="py-2 px-3.5 font-sans text-slate-700">Year {row.year}</td>
                        <td className="py-2 px-3.5 text-right text-slate-700">
                          {formatInr(row.deposited)}
                        </td>
                        <td className="py-2 px-3.5 text-right text-emerald-700">
                          {formatInr(row.interest)}
                        </td>
                        <td className="py-2 px-3.5 text-right font-semibold text-slate-900">
                          {formatInr(row.balance)}
                        </td>
                      </tr>
                    ))}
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

// 5. CAGR CALCULATOR
export function CagrCalculator() {
  const [initialVal, setInitialVal] = useState('100000');
  const [finalVal, setFinalVal] = useState('185000');
  const [periodVal, setPeriodVal] = useState('5');
  const [periodUnit, setPeriodUnit] = useState<'years' | 'months'>('years');

  const v0 = parseSafeNumber(initialVal);
  const v1 = parseSafeNumber(finalVal);
  const pRaw = parseSafeNumber(periodVal);
  const years = Number.isFinite(pRaw) ? (periodUnit === 'years' ? pRaw : pRaw / 12) : NaN;

  const valid =
    Number.isFinite(v0) &&
    v0 > 0 &&
    Number.isFinite(v1) &&
    v1 > 0 &&
    Number.isFinite(years) &&
    years > 0 &&
    years <= 100;

  const cagr = valid ? (Math.pow(v1 / v0, 1 / years) - 1) * 100 : NaN;
  const totalReturn = valid ? ((v1 - v0) / v0) * 100 : NaN;
  const absProfit = valid ? v1 - v0 : NaN;

  const projectionYears = valid ? Math.min(20, Math.max(1, Math.ceil(years))) : 0;
  const rows = valid
    ? Array.from({ length: projectionYears }, (_, idx) => {
        const y = idx + 1;
        const effectiveY = y > years ? years : y;
        const val = v0 * Math.pow(1 + cagr / 100, effectiveY);
        return {
          label: y > years ? `End (${formatNumber(years, 2)} yrs)` : `Year ${y}`,
          value: val,
          gain: val - v0,
        };
      })
    : [];

  const copyText = valid
    ? `CAGR: ${formatPercent(cagr, 2, true)} | Total Return: ${formatPercent(totalReturn, 2, true)} | Profit/Loss: ${absProfit >= 0 ? '+' : ''}${formatNumber(absProfit, 2)} over ${formatNumber(years, 2)} years`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">Investment Values</h2>
          <NumberField
            id="cagr-init"
            label="Initial Investment Value"
            value={initialVal}
            onChange={setInitialVal}
            min="0.01"
          />
          <NumberField
            id="cagr-final"
            label="Final Investment Value"
            value={finalVal}
            onChange={setFinalVal}
            min="0.01"
          />
          <SegmentedToggle
            label="Duration Unit"
            value={periodUnit}
            onChange={setPeriodUnit}
            options={[
              { value: 'years', label: 'Years' },
              { value: 'months', label: 'Months' },
            ]}
          />
          <NumberField
            id="cagr-period"
            label={periodUnit === 'years' ? 'Time Period (Years)' : 'Time Period (Months)'}
            value={periodVal}
            onChange={setPeriodVal}
            suffix={periodUnit === 'years' ? 'yrs' : 'mos'}
            min="0.1"
          />
          <CalcActionBar
            onReset={() => {
              setInitialVal('100000');
              setFinalVal('185000');
              setPeriodVal('5');
              setPeriodUnit('years');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            CAGR &amp; Smoothed Growth Schedule
          </h2>
          {!valid ? (
            <ValidationNotice message="Initial Value, Final Value, and Time Period must all be positive numbers (up to 100 years) to compute CAGR." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile
                  label="CAGR (Annualized)"
                  value={formatPercent(cagr, 2, true)}
                  tone={cagr >= 0 ? 'primary' : 'negative'}
                  sublabel={`Over ${formatNumber(years, 2)} years`}
                />
                <MetricTile
                  label="Total Return"
                  value={formatPercent(totalReturn, 2, true)}
                  tone={totalReturn >= 0 ? 'positive' : 'negative'}
                />
                <MetricTile
                  label="Absolute Gain / Loss"
                  value={`${absProfit >= 0 ? '+' : ''}${formatNumber(absProfit, 2)}`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg max-h-64 overflow-y-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 sticky top-0">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Milestone</th>
                      <th className="py-2.5 px-4 font-medium text-right">Smoothed Value</th>
                      <th className="py-2.5 px-4 font-medium text-right">Cumulative Gain</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {rows.map((r) => (
                      <tr key={r.label}>
                        <td className="py-2 px-4 font-sans text-slate-700">{r.label}</td>
                        <td className="py-2 px-4 text-right text-slate-900 font-medium">
                          {formatNumber(r.value, 2)}
                        </td>
                        <td
                          className={`py-2 px-4 text-right ${
                            r.gain >= 0 ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {r.gain >= 0 ? '+' : ''}
                          {formatNumber(r.gain, 2)}
                        </td>
                      </tr>
                    ))}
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

// 6. NSC CALCULATOR (National Savings Certificate)
export function NscCalculator() {
  const [principalStr, setPrincipalStr] = useState('100000');
  const [rateStr, setRateStr] = useState(String(INDIA_SAVINGS_DEFAULTS.nscAnnualRate));
  const [tenureStr, setTenureStr] = useState(String(INDIA_SAVINGS_DEFAULTS.nscTenureYears));

  const p = parseSafeNumber(principalStr);
  const rPct = parseSafeNumber(rateStr);
  const years = Math.round(parseSafeNumber(tenureStr));

  const valid =
    Number.isFinite(p) &&
    p > 0 &&
    Number.isFinite(rPct) &&
    rPct >= 0 &&
    rPct <= 30 &&
    Number.isFinite(years) &&
    years >= 1 &&
    years <= 30;

  const schedule: { year: number; opening: number; interest: number; closing: number; note: string }[] = [];
  let maturity = 0;
  let totalInterest = 0;

  if (valid) {
    let bal = p;
    for (let y = 1; y <= years; y++) {
      const interest = bal * (rPct / 100);
      const closing = bal + interest;
      schedule.push({
        year: y,
        opening: bal,
        interest,
        closing,
        note: y < years ? 'Reinvested (80C Old Regime)' : 'Maturity Payout',
      });
      bal = closing;
    }
    maturity = bal;
    totalInterest = maturity - p;
  }

  const copyText = valid
    ? `NSC Maturity (${years} yrs @ ${rPct}%): Principal ${formatInr(p)} -> Maturity ${formatInr(maturity)} (Total Interest: ${formatInr(totalInterest)})`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">NSC Investment Details</h2>
          <NumberField
            id="nsc-amount"
            label="Investment Amount"
            value={principalStr}
            onChange={setPrincipalStr}
            prefix="₹"
            min="1000"
          />
          <NumberField
            id="nsc-rate"
            label="Annual Interest Rate"
            value={rateStr}
            onChange={setRateStr}
            suffix="% p.a."
            helper="Current baseline NSC VIII Issue rate is 7.7% compounded annually."
          />
          <NumberField
            id="nsc-tenure"
            label="Tenure (Years)"
            value={tenureStr}
            onChange={setTenureStr}
            suffix="yrs"
            min="1"
            max="30"
            helper="Standard NSC lock-in period is 5 years."
          />
          <CalcActionBar
            onReset={() => {
              setPrincipalStr('100000');
              setRateStr(String(INDIA_SAVINGS_DEFAULTS.nscAnnualRate));
              setTenureStr(String(INDIA_SAVINGS_DEFAULTS.nscTenureYears));
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Year-by-Year NSC Compounding Table
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter a positive investment amount, interest rate (0%–30%), and tenure (1–30 years)." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile label="Maturity Amount" value={formatInr(maturity)} tone="primary" />
                <MetricTile label="Invested Principal" value={formatInr(p)} />
                <MetricTile
                  label="Total Interest Earned"
                  value={formatInr(totalInterest)}
                  tone="positive"
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3 font-medium">Year</th>
                      <th className="py-2.5 px-3 font-medium text-right">Opening</th>
                      <th className="py-2.5 px-3 font-medium text-right">Interest</th>
                      <th className="py-2.5 px-3 font-medium text-right">Closing</th>
                      <th className="py-2.5 px-3 font-medium hidden sm:table-cell">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {schedule.map((row) => (
                      <tr key={row.year}>
                        <td className="py-2.5 px-3 font-sans text-slate-700">Year {row.year}</td>
                        <td className="py-2.5 px-3 text-right text-slate-700">
                          {formatInr(row.opening)}
                        </td>
                        <td className="py-2.5 px-3 text-right text-emerald-700">
                          +{formatInr(row.interest)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-semibold text-slate-900">
                          {formatInr(row.closing)}
                        </td>
                        <td className="py-2.5 px-3 font-sans text-xs text-slate-500 hidden sm:table-cell">
                          {row.note}
                        </td>
                      </tr>
                    ))}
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

// 9. BANK CERTIFICATE (CD) CALCULATOR
export function BankCertificateCalculator() {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  const [principalStr, setPrincipalStr] = useState('25000');
  const [rateStr, setRateStr] = useState('4.75');
  const [termStr, setTermStr] = useState('12');
  const [termUnit, setTermUnit] = useState<'months' | 'years'>('months');
  const [compounding, setCompounding] = useState<'365' | '12' | '4' | '2' | '1'>('12');

  const p = parseSafeNumber(principalStr);
  const rPct = parseSafeNumber(rateStr);
  const tRaw = parseSafeNumber(termStr);
  const years = Number.isFinite(tRaw) ? (termUnit === 'years' ? tRaw : tRaw / 12) : NaN;
  const n = Number(compounding);

  const valid =
    Number.isFinite(p) &&
    p > 0 &&
    Number.isFinite(rPct) &&
    rPct >= 0 &&
    rPct <= 40 &&
    Number.isFinite(years) &&
    years > 0 &&
    years <= 50;

  const fmt = (v: number) => (currency === 'USD' ? formatUsd(v, 2) : formatInr(v, 0));

  const r = valid ? rPct / 100 : 0;
  const maturity = valid ? p * Math.pow(1 + r / n, n * years) : 0;
  const interestEarned = valid ? maturity - p : 0;
  const effectiveApy = valid ? (Math.pow(1 + r / n, n) - 1) * 100 : 0;

  const checkpoints = valid
    ? Array.from({ length: Math.min(12, Math.max(1, Math.ceil(years))) }, (_, idx) => {
        const yr = idx + 1;
        const t = Math.min(years, yr);
        const bal = p * Math.pow(1 + r / n, n * t);
        return {
          label: t < yr ? `Maturity (${formatNumber(years, 2)} yrs)` : `Year ${yr}`,
          balance: bal,
          interest: bal - p,
        };
      })
    : [];

  const copyText = valid
    ? `Bank CD Estimate: ${fmt(p)} @ ${rPct}% for ${termStr} ${termUnit} -> Maturity: ${fmt(maturity)} | Interest: ${fmt(interestEarned)} | Effective APY: ${formatPercent(effectiveApy, 3)}`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-display font-semibold text-slate-900">CD Deposit Terms</h2>
            <SegmentedToggle
              value={currency}
              onChange={setCurrency}
              options={[
                { value: 'USD', label: '$ USD' },
                { value: 'INR', label: '₹ INR' },
              ]}
            />
          </div>
          <NumberField
            id="cd-principal"
            label="Initial Deposit"
            value={principalStr}
            onChange={setPrincipalStr}
            prefix={currency === 'USD' ? '$' : '₹'}
            min="1"
          />
          <NumberField
            id="cd-rate"
            label="Annual Interest Rate (Nominal)"
            value={rateStr}
            onChange={setRateStr}
            suffix="%"
          />
          <div className="space-y-3">
            <SegmentedToggle
              label="Term Unit"
              value={termUnit}
              onChange={setTermUnit}
              options={[
                { value: 'months', label: 'Months' },
                { value: 'years', label: 'Years' },
              ]}
            />
            <NumberField
              id="cd-term"
              label={termUnit === 'months' ? 'Term Length (Months)' : 'Term Length (Years)'}
              value={termStr}
              onChange={setTermStr}
              suffix={termUnit === 'months' ? 'mos' : 'yrs'}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cd-comp" className="block text-sm font-medium text-slate-700">
              Compounding Frequency
            </label>
            <select
              id="cd-comp"
              value={compounding}
              onChange={(e) => setCompounding(e.target.value as '365' | '12' | '4' | '2' | '1')}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            >
              <option value="365">Daily (365/yr)</option>
              <option value="12">Monthly (12/yr)</option>
              <option value="4">Quarterly (4/yr)</option>
              <option value="2">Semi-Annually (2/yr)</option>
              <option value="1">Annually (1/yr)</option>
            </select>
          </div>
          <CalcActionBar
            onReset={() => {
              setCurrency('USD');
              setPrincipalStr('25000');
              setRateStr('4.75');
              setTermStr('12');
              setTermUnit('months');
              setCompounding('12');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            CD Maturity &amp; APY Breakdown
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter a positive deposit amount, rate (0%–40%), and valid term length (up to 50 years)." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile label="Maturity Value" value={fmt(maturity)} tone="primary" />
                <MetricTile
                  label="Total Interest Earned"
                  value={fmt(interestEarned)}
                  tone="positive"
                />
                <MetricTile
                  label="Effective APY"
                  value={formatPercent(effectiveApy, 3)}
                  sublabel={`Nominal ${formatPercent(rPct, 2)}`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Period</th>
                      <th className="py-2.5 px-4 font-medium text-right">Cumulative Interest</th>
                      <th className="py-2.5 px-4 font-medium text-right">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {checkpoints.map((c) => (
                      <tr key={c.label}>
                        <td className="py-2.5 px-4 font-sans text-slate-700">{c.label}</td>
                        <td className="py-2.5 px-4 text-right text-emerald-700">
                          +{fmt(c.interest)}
                        </td>
                        <td className="py-2.5 px-4 text-right font-semibold text-slate-900">
                          {fmt(c.balance)}
                        </td>
                      </tr>
                    ))}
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
