import React, { useState } from 'react';
import { CheckCircle2, Plus, Trash2, XCircle, AlertTriangle } from 'lucide-react';
import {
  CalcActionBar,
  CalcLayout,
  MetricTile,
  SegmentedToggle,
  ValidationNotice,
} from './CalcPrimitives';
import { NDA_EXAM_CYCLES } from '../../data/ndaConfig';
import {
  calculateCalendarDiff,
  daysUntilNextBirthday,
  parseIsoDateUtc,
} from '../../utils/calculations';
import { formatDisplayDate, formatNumber, getTodayIsoDate } from '../../utils/formatters';

// 11. AGE CALCULATOR BETWEEN TWO DATES
export function AgeBetweenDatesCalculator() {
  const defaultEnd = getTodayIsoDate();
  const [startDate, setStartDate] = useState('1998-08-15');
  const [endDate, setEndDate] = useState(defaultEnd);

  const diff = calculateCalendarDiff(startDate, endDate, false);
  const nextBd = diff ? daysUntilNextBirthday(startDate, endDate) : null;

  const bornDate = parseIsoDateUtc(startDate);
  const bornWeekday = bornDate
    ? new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' }).format(bornDate)
    : '';

  const copyText = diff
    ? `Exact Age (${startDate} to ${endDate}): ${diff.years} years, ${diff.months} months, ${diff.days} days | Total: ${formatNumber(diff.totalDays, 0)} days (${formatNumber(diff.totalWeeks, 0)} weeks, ${diff.remainingWeekDays} days)`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">Select Dates</h2>
          <div className="space-y-1.5">
            <label htmlFor="age-dob" className="block text-sm font-medium text-slate-700">
              Start Date / Date of Birth
            </label>
            <input
              id="age-dob"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white font-mono text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="age-end" className="block text-sm font-medium text-slate-700">
              End Date (Target Date)
            </label>
            <input
              id="age-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white font-mono text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            />
          </div>
          <CalcActionBar
            onReset={() => {
              setStartDate('1998-08-15');
              setEndDate(getTodayIsoDate());
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Exact Age Breakdown
          </h2>
          {!diff ? (
            <ValidationNotice message="End Date must be on or after the Start Date (DOB), and both dates must be valid calendar dates." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Exact Calendar Age"
                  value={`${diff.years}y ${diff.months}m ${diff.days}d`}
                  tone="primary"
                  sublabel={`${diff.years} years, ${diff.months} months, ${diff.days} days`}
                />
                <MetricTile
                  label="Next Birthday Countdown"
                  value={
                    nextBd?.isToday
                      ? 'Today!'
                      : nextBd
                        ? `${formatNumber(nextBd.daysRemaining, 0)} days`
                        : '—'
                  }
                  tone="positive"
                  sublabel={
                    nextBd
                      ? `Turning ${nextBd.nextAge} on ${formatDisplayDate(nextBd.nextBirthdayIso)}`
                      : undefined
                  }
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Equivalent Unit</th>
                      <th className="py-2.5 px-4 font-medium text-right">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Total Months + Days</td>
                      <td className="py-2.5 px-4 text-right font-medium text-slate-900">
                        {formatNumber(diff.totalMonthsApprox, 0)} months, {diff.days} days
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Total Weeks + Days</td>
                      <td className="py-2.5 px-4 text-right font-medium text-slate-900">
                        {formatNumber(diff.totalWeeks, 0)} weeks, {diff.remainingWeekDays} days
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Total Calendar Days</td>
                      <td className="py-2.5 px-4 text-right font-medium text-slate-900">
                        {formatNumber(diff.totalDays, 0)} days
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Total Hours</td>
                      <td className="py-2.5 px-4 text-right text-slate-700">
                        {formatNumber(diff.totalHours, 0)} hrs
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Day of Week Born</td>
                      <td className="py-2.5 px-4 text-right font-sans text-slate-900">
                        {bornWeekday}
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

// 12. AGE CALCULATOR FOR NDA
export function AgeNdaCalculator() {
  const [dob, setDob] = useState('2008-05-14');
  const [mode, setMode] = useState<'cycle' | 'custom'>('cycle');
  const [selectedCycleId, setSelectedCycleId] = useState(NDA_EXAM_CYCLES[0].id);
  const [customCutoff, setCustomCutoff] = useState('2027-01-02');

  const activeCycle =
    NDA_EXAM_CYCLES.find((c) => c.id === selectedCycleId) ?? NDA_EXAM_CYCLES[0];

  const dobDate = parseIsoDateUtc(dob);
  const cutoffIso = mode === 'cycle' ? activeCycle.courseCommencement : customCutoff;
  const ageOnCutoff = calculateCalendarDiff(dob, cutoffIso, false);

  let isEligible = false;
  let eligibilityReason = '';

  if (dobDate && ageOnCutoff) {
    if (mode === 'cycle') {
      const start = parseIsoDateUtc(activeCycle.dobStart)!;
      const end = parseIsoDateUtc(activeCycle.dobEnd)!;
      if (dobDate.getTime() >= start.getTime() && dobDate.getTime() <= end.getTime()) {
        isEligible = true;
        eligibilityReason = `Your DOB falls inside the ${activeCycle.name} eligible window (${formatDisplayDate(activeCycle.dobStart)} to ${formatDisplayDate(activeCycle.dobEnd)}).`;
      } else if (dobDate.getTime() < start.getTime()) {
        isEligible = false;
        eligibilityReason = `Your DOB is earlier than the oldest permitted date (${formatDisplayDate(activeCycle.dobStart)}) for ${activeCycle.name}.`;
      } else {
        isEligible = false;
        eligibilityReason = `Your DOB is later than the youngest permitted date (${formatDisplayDate(activeCycle.dobEnd)}) for ${activeCycle.name}.`;
      }
    } else {
      // Custom cutoff check: age must be between 16.5 and 19.5 years
      const ageInMonths = ageOnCutoff.years * 12 + ageOnCutoff.months + ageOnCutoff.days / 30.4375;
      if (ageInMonths >= 198 && ageInMonths <= 234) {
        isEligible = true;
        eligibilityReason = 'Your age on the custom cutoff date falls within the standard 16.5 to 19.5 year NDA band.';
      } else if (ageInMonths < 198) {
        isEligible = false;
        eligibilityReason = 'Your age on the custom cutoff date is below the 16.5 year minimum threshold.';
      } else {
        isEligible = false;
        eligibilityReason = 'Your age on the custom cutoff date exceeds the 19.5 year upper limit.';
      }
    }
  }

  const copyText =
    dobDate && ageOnCutoff
      ? `NDA Eligibility (${mode === 'cycle' ? activeCycle.name : `Custom Cutoff ${cutoffIso}`}): DOB ${dob} | Age on Cutoff: ${ageOnCutoff.years}y ${ageOnCutoff.months}m ${ageOnCutoff.days}d | Status: ${isEligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}`
      : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Candidate DOB &amp; Exam Cycle
          </h2>
          <div className="space-y-1.5">
            <label htmlFor="nda-dob" className="block text-sm font-medium text-slate-700">
              Candidate Date of Birth
            </label>
            <input
              id="nda-dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white font-mono text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            />
          </div>

          <SegmentedToggle
            label="Cutoff Selection"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'cycle', label: 'UPSC NDA Cycle' },
              { value: 'custom', label: 'Custom Cutoff Date' },
            ]}
          />

          {mode === 'cycle' ? (
            <div className="space-y-1.5">
              <label htmlFor="nda-cycle" className="block text-sm font-medium text-slate-700">
                Select NDA Examination
              </label>
              <select
                id="nda-cycle"
                value={selectedCycleId}
                onChange={(e) => setSelectedCycleId(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              >
                {NDA_EXAM_CYCLES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.examPeriod})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="space-y-1.5">
              <label htmlFor="nda-cutoff" className="block text-sm font-medium text-slate-700">
                Course Commencement / Cutoff Date
              </label>
              <input
                id="nda-cutoff"
                type="date"
                value={customCutoff}
                onChange={(e) => setCustomCutoff(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white font-mono text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              />
            </div>
          )}

          <CalcActionBar
            onReset={() => {
              setDob('2008-05-14');
              setMode('cycle');
              setSelectedCycleId(NDA_EXAM_CYCLES[0].id);
              setCustomCutoff('2027-01-02');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            NDA Eligibility Result
          </h2>
          {!dobDate || !ageOnCutoff ? (
            <ValidationNotice message="Enter a valid Date of Birth that is earlier than the selected NDA cutoff date." />
          ) : (
            <>
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isEligible
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                {isEligible ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="space-y-0.5 text-sm">
                  <div className="font-display font-bold">
                    {isEligible ? 'Eligible by Age Limit' : 'Not Eligible by Age Limit'}
                  </div>
                  <p className="text-slate-700">{eligibilityReason}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Exact Age on Cutoff Date"
                  value={`${ageOnCutoff.years}y ${ageOnCutoff.months}m ${ageOnCutoff.days}d`}
                  tone="primary"
                  sublabel={`Cutoff: ${formatDisplayDate(cutoffIso)}`}
                />
                <MetricTile
                  label="Standard Age Requirement"
                  value="16.5 – 19.5 yrs"
                  sublabel="Unmarried candidates at course start"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-display font-semibold text-slate-900">
                  Your Eligibility Across Upcoming NDA Cycles
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <tr>
                        <th className="py-2.5 px-3 font-medium">Exam Cycle</th>
                        <th className="py-2.5 px-3 font-medium">Eligible DOB Window</th>
                        <th className="py-2.5 px-3 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {NDA_EXAM_CYCLES.map((cycle) => {
                        const s = parseIsoDateUtc(cycle.dobStart)!;
                        const e = parseIsoDateUtc(cycle.dobEnd)!;
                        const ok =
                          dobDate.getTime() >= s.getTime() && dobDate.getTime() <= e.getTime();
                        return (
                          <tr key={cycle.id}>
                            <td className="py-2 px-3 font-medium text-slate-900">{cycle.name}</td>
                            <td className="py-2 px-3 font-mono text-xs text-slate-600">
                              {formatDisplayDate(cycle.dobStart)} – {formatDisplayDate(cycle.dobEnd)}
                            </td>
                            <td
                              className={`py-2 px-3 text-right font-semibold ${
                                ok ? 'text-emerald-700' : 'text-slate-500'
                              }`}
                            >
                              {ok ? 'Eligible' : 'Not Eligible'}
                            </td>
                          </tr>
                        );
                      })}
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

// 13. EXPERIENCE CALCULATOR (MULTI-TENURE)
interface JobTenureRow {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

function daysToYmdApprox(totalDays: number): { years: number; months: number; days: number } {
  const years = Math.floor(totalDays / 365.2425);
  const remAfterYears = Math.round(totalDays - years * 365.2425);
  let months = Math.floor(remAfterYears / 30.436875);
  let days = Math.max(0, Math.round(remAfterYears - months * 30.436875));
  if (days >= 30) {
    months += Math.floor(days / 30);
    days = days % 30;
  }
  const extraYears = Math.floor(months / 12);
  return { years: years + extraYears, months: months % 12, days };
}

function sumCalendarDiffs(diffs: { years: number; months: number; days: number }[]): {
  years: number;
  months: number;
  days: number;
} {
  let years = 0;
  let months = 0;
  let days = 0;
  for (const d of diffs) {
    years += d.years;
    months += d.months;
    days += d.days;
  }
  if (days >= 30) {
    months += Math.floor(days / 30);
    days = days % 30;
  }
  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }
  return { years, months, days };
}

export function ExperienceCalculator() {
  const todayIso = getTodayIsoDate();
  const [rows, setRows] = useState<JobTenureRow[]>([
    { id: 'job-1', label: 'Role 1', startDate: '2021-06-01', endDate: '2023-08-31', current: false },
    { id: 'job-2', label: 'Role 2', startDate: '2023-09-01', endDate: todayIso, current: true },
  ]);

  const updateRow = (id: string, patch: Partial<JobTenureRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `job-${Date.now()}`,
        label: `Role ${prev.length + 1}`,
        startDate: '2024-01-01',
        endDate: todayIso,
        current: false,
      },
    ]);
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  // Compute each tenure + merged intervals for overlap detection
  const evaluated = rows.map((r) => {
    const effectiveEnd = r.current ? todayIso : r.endDate;
    const diff = calculateCalendarDiff(r.startDate, effectiveEnd, true);
    const s = parseIsoDateUtc(r.startDate);
    const e = parseIsoDateUtc(effectiveEnd);
    return { row: r, effectiveEnd, diff, startMs: s?.getTime() ?? null, endMs: e?.getTime() ?? null };
  });

  const hasInvalid = evaluated.some((item) => !item.diff);

  let summedDays = 0;
  let mergedDays = 0;
  let hasOverlap = false;

  if (!hasInvalid) {
    summedDays = evaluated.reduce((sum, item) => sum + (item.diff?.totalDays ?? 0), 0);

    // Merge intervals (inclusive days -> [startDay, endDay + 1])
    const intervals = evaluated
      .map((item) => ({
        start: Math.round((item.startMs ?? 0) / 86400000),
        end: Math.round((item.endMs ?? 0) / 86400000) + 1,
      }))
      .sort((a, b) => a.start - b.start);

    const merged: { start: number; end: number }[] = [];
    for (const iv of intervals) {
      if (merged.length === 0 || iv.start > merged[merged.length - 1].end) {
        merged.push({ ...iv });
      } else {
        if (iv.start < merged[merged.length - 1].end) {
          hasOverlap = true;
        }
        merged[merged.length - 1].end = Math.max(merged[merged.length - 1].end, iv.end);
      }
    }
    mergedDays = merged.reduce((sum, iv) => sum + (iv.end - iv.start), 0);
  }

  // Exact calendar addition across all tenures
  const totalYmd = !hasInvalid
    ? sumCalendarDiffs(
        evaluated
          .map((item) => item.diff)
          .filter((d): d is NonNullable<typeof d> => Boolean(d))
      )
    : { years: 0, months: 0, days: 0 };

  const netYmd = daysToYmdApprox(mergedDays);

  const copyText = !hasInvalid
    ? `Total Work Experience (${rows.length} ${rows.length === 1 ? 'role' : 'roles'}): ${totalYmd.years} yrs, ${totalYmd.months} mos, ${totalYmd.days} days (${formatNumber(summedDays, 0)} total days / ${(summedDays / 365.2425).toFixed(2)} years)`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-display font-semibold text-slate-900">
              Employment Tenures
            </h2>
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Tenure
            </button>
          </div>

          <div className="space-y-4">
            {rows.map((r, idx) => (
              <div key={r.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    aria-label={`Tenure ${idx + 1} label`}
                    value={r.label}
                    onChange={(e) => updateRow(r.id, { label: e.target.value })}
                    className="text-sm font-medium text-slate-900 bg-transparent border-b border-transparent focus:border-[#1D4ED8] focus:outline-none px-1 py-0.5 w-44"
                  />
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={r.current}
                        onChange={(e) => updateRow(r.id, { current: e.target.checked })}
                        className="accent-[#1D4ED8]"
                      />
                      Current
                    </label>
                    {rows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeRow(r.id)}
                        aria-label={`Remove ${r.label}`}
                        className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={r.startDate}
                      onChange={(e) => updateRow(r.id, { startDate: e.target.value })}
                      className="w-full h-10 px-2.5 rounded-lg border border-slate-300 bg-white font-mono text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">End Date</label>
                    <input
                      type="date"
                      value={r.current ? todayIso : r.endDate}
                      disabled={r.current}
                      onChange={(e) => updateRow(r.id, { endDate: e.target.value })}
                      className="w-full h-10 px-2.5 rounded-lg border border-slate-300 bg-white disabled:bg-slate-100 disabled:text-slate-500 font-mono text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <CalcActionBar
            onReset={() =>
              setRows([
                { id: 'job-1', label: 'Role 1', startDate: '2021-06-01', endDate: '2023-08-31', current: false },
                { id: 'job-2', label: 'Role 2', startDate: '2023-09-01', endDate: getTodayIsoDate(), current: true },
              ])
            }
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Combined Experience Summary
          </h2>
          {hasInvalid ? (
            <ValidationNotice message="Ensure every tenure has a valid Start Date that is on or before its End Date." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Total Combined Experience"
                  value={`${totalYmd.years}y ${totalYmd.months}m ${totalYmd.days}d`}
                  tone="primary"
                  sublabel={`${(summedDays / 365.2425).toFixed(2)} decimal years · ${formatNumber(summedDays, 0)} days`}
                />
                <MetricTile
                  label={hasOverlap ? 'Net Calendar Experience (No Overlap)' : 'Total Months'}
                  value={
                    hasOverlap
                      ? `${netYmd.years}y ${netYmd.months}m ${netYmd.days}d`
                      : `${formatNumber(Math.floor(summedDays / 30.436875), 0)} mos`
                  }
                  tone={hasOverlap ? 'positive' : 'default'}
                  sublabel={
                    hasOverlap
                      ? `${formatNumber(mergedDays, 0)} unique calendar days`
                      : `${formatNumber(Math.floor(summedDays / 7), 0)} total weeks`
                  }
                />
              </div>

              {hasOverlap && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                  <span>
                    Overlapping employment dates detected. Use <strong>Net Calendar Experience</strong> for HR forms that disallow counting concurrent roles twice.
                  </span>
                </div>
              )}

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3.5 font-medium">Role</th>
                      <th className="py-2.5 px-3.5 font-medium">Dates</th>
                      <th className="py-2.5 px-3.5 font-medium text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {evaluated.map(({ row, effectiveEnd, diff }) => (
                      <tr key={row.id}>
                        <td className="py-2.5 px-3.5 font-medium text-slate-900">{row.label}</td>
                        <td className="py-2.5 px-3.5 font-mono text-xs text-slate-600">
                          {formatDisplayDate(row.startDate)} –{' '}
                          {row.current ? 'Present' : formatDisplayDate(effectiveEnd)}
                        </td>
                        <td className="py-2.5 px-3.5 text-right font-mono tabular-nums text-slate-900">
                          {diff ? `${diff.years}y ${diff.months}m ${diff.days}d` : '—'}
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
