import React, { useState } from 'react';
import { CheckCircle2, Plus, Trash2, AlertTriangle } from 'lucide-react';
import {
  CalcActionBar,
  CalcLayout,
  MetricTile,
  NumberField,
  ValidationNotice,
} from './CalcPrimitives';
import { VIT_GRADES, VIT_GRADE_POINTS, VitGradeOption } from '../../data/vitConfig';
import { formatNumber, formatPercent, parseSafeNumber } from '../../utils/formatters';

// 18. ATTENDANCE CALCULATOR
export function AttendanceCalculator() {
  const [heldStr, setHeldStr] = useState('40');
  const [attendedStr, setAttendedStr] = useState('27');
  const [targetStr, setTargetStr] = useState('75');

  const held = Math.round(parseSafeNumber(heldStr));
  const attended = Math.round(parseSafeNumber(attendedStr));
  const targetPct = parseSafeNumber(targetStr);

  let errorMsg = '';
  if (!Number.isFinite(held) || !Number.isFinite(attended) || !Number.isFinite(targetPct)) {
    errorMsg = 'Enter valid numeric values for total classes held, classes attended, and target percentage.';
  } else if (held <= 0) {
    errorMsg = 'Total classes held must be at least 1.';
  } else if (attended < 0 || attended > held) {
    errorMsg = 'Classes attended cannot be negative or greater than total classes held.';
  } else if (targetPct <= 0 || targetPct > 100) {
    errorMsg = 'Target attendance percentage must be between 1% and 100%.';
  }

  const currentPct = !errorMsg ? (attended / held) * 100 : 0;
  const targetDecimal = !errorMsg ? targetPct / 100 : 0.75;
  const isMeetingTarget = !errorMsg && currentPct + 1e-9 >= targetPct;

  let classesNeeded: number | 'impossible' = 0;
  let safeLeaves = 0;

  if (!errorMsg) {
    if (!isMeetingTarget) {
      if (targetDecimal >= 1) {
        classesNeeded = 'impossible';
      } else {
        classesNeeded = Math.max(
          0,
          Math.ceil((targetDecimal * held - attended) / (1 - targetDecimal) - 1e-12)
        );
      }
    } else {
      safeLeaves = Math.max(0, Math.floor(attended / targetDecimal - held + 1e-12));
    }
  }

  const projections = !errorMsg
    ? [1, 2, 3, 5, 8, 10].map((n) => ({
        n,
        ifAttendPct: ((attended + n) / (held + n)) * 100,
        ifMissPct: (attended / (held + n)) * 100,
      }))
    : [];

  const copyText = !errorMsg
    ? `Attendance: ${attended}/${held} (${formatPercent(currentPct, 2)}) vs ${targetPct}% target | ${
        isMeetingTarget
          ? `Safe leaves available: ${safeLeaves} class${safeLeaves === 1 ? '' : 'es'}`
          : classesNeeded === 'impossible'
            ? 'Cannot reach 100% after missing a class'
            : `Attend next ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to reach ${targetPct}%`
      }`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">Class Attendance Data</h2>
          <NumberField
            id="att-held"
            label="Total Classes Held"
            value={heldStr}
            onChange={setHeldStr}
            min="1"
            step="1"
          />
          <NumberField
            id="att-attended"
            label="Classes Attended"
            value={attendedStr}
            onChange={setAttendedStr}
            min="0"
            step="1"
          />
          <div className="space-y-2">
            <NumberField
              id="att-target"
              label="Target Attendance Requirement"
              value={targetStr}
              onChange={setTargetStr}
              suffix="%"
              min="1"
              max="100"
            />
            <div className="flex flex-wrap items-center gap-1.5">
              {['75', '80', '85', '90'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTargetStr(preset)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    targetStr === preset
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {preset}% Preset
                </button>
              ))}
            </div>
          </div>
          <CalcActionBar
            onReset={() => {
              setHeldStr('40');
              setAttendedStr('27');
              setTargetStr('75');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Attendance Standing &amp; Projections
          </h2>
          {errorMsg ? (
            <ValidationNotice message={errorMsg} />
          ) : (
            <>
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isMeetingTarget
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                {isMeetingTarget ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="text-sm">
                  {isMeetingTarget ? (
                    <>
                      <strong>On Track:</strong> You are at{' '}
                      <span className="font-mono font-semibold">{formatPercent(currentPct, 2)}</span>.
                      {safeLeaves > 0
                        ? ` You can safely miss up to ${safeLeaves} upcoming class${safeLeaves === 1 ? '' : 'es'} and remain at or above ${targetPct}%.`
                        : ` You have 0 safe leaves left—attend the next class to keep your buffer.`}
                    </>
                  ) : classesNeeded === 'impossible' ? (
                    <>
                      <strong>100% Unreachable:</strong> Because you have already missed{' '}
                      {held - attended} class{held - attended === 1 ? '' : 'es'}, reaching an exact 100% average is mathematically impossible.
                    </>
                  ) : (
                    <>
                      <strong>Action Needed:</strong> Attend the next{' '}
                      <span className="font-mono font-bold">{classesNeeded}</span> consecutive class
                      {classesNeeded === 1 ? '' : 'es'} without missing to reach{' '}
                      <span className="font-mono font-semibold">
                        {formatPercent(((attended + classesNeeded) / (held + classesNeeded)) * 100, 2)}
                      </span>
                      .
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile
                  label="Current Attendance"
                  value={formatPercent(currentPct, 2)}
                  tone={isMeetingTarget ? 'positive' : 'negative'}
                  sublabel={`${attended} / ${held} classes`}
                />
                <MetricTile
                  label={isMeetingTarget ? 'Safe Leaves Available' : 'Classes Needed'}
                  value={
                    isMeetingTarget
                      ? `${safeLeaves}`
                      : classesNeeded === 'impossible'
                        ? 'N/A'
                        : `${classesNeeded}`
                  }
                  tone="primary"
                  sublabel={isMeetingTarget ? `Staying ≥ ${targetPct}%` : `Consecutive to hit ${targetPct}%`}
                />
                <MetricTile
                  label="Classes Missed"
                  value={`${held - attended}`}
                  sublabel={`Target: ${targetPct}%`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Next N Classes</th>
                      <th className="py-2.5 px-4 font-medium text-right">If You Attend All N</th>
                      <th className="py-2.5 px-4 font-medium text-right">If You Miss All N</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {projections.map((p) => (
                      <tr key={p.n}>
                        <td className="py-2 px-4 font-sans text-slate-700">Next {p.n} class{p.n > 1 ? 'es' : ''}</td>
                        <td className="py-2 px-4 text-right text-emerald-700 font-medium">
                          {formatPercent(p.ifAttendPct, 2)}
                        </td>
                        <td className="py-2 px-4 text-right text-rose-700">
                          {formatPercent(p.ifMissPct, 2)}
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

// 19. GPA CALCULATOR VIT (10-POINT FFCS)
interface VitCourseRow {
  id: string;
  name: string;
  credits: string;
  grade: VitGradeOption['grade'];
}

const DEFAULT_VIT_COURSES: VitCourseRow[] = [
  { id: 'c1', name: 'Course 1', credits: '4', grade: 'S' },
  { id: 'c2', name: 'Course 2', credits: '4', grade: 'A' },
  { id: 'c3', name: 'Course 3', credits: '4', grade: 'A' },
  { id: 'c4', name: 'Course 4', credits: '3', grade: 'B' },
  { id: 'c5', name: 'Course 5 (Lab)', credits: '2', grade: 'S' },
];

export function GpaVitCalculator() {
  const [courses, setCourses] = useState<VitCourseRow[]>(DEFAULT_VIT_COURSES);
  const [prevCgpaStr, setPrevCgpaStr] = useState('');
  const [prevCreditsStr, setPrevCreditsStr] = useState('');

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, name: `Course ${prev.length + 1}`, credits: '3', grade: 'A' },
    ]);
  };

  const updateCourse = (id: string, patch: Partial<VitCourseRow>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const removeCourse = (id: string) => {
    if (courses.length <= 1) return;
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  let semCredits = 0;
  let semWeighted = 0;
  let invalidCredit = false;

  for (const c of courses) {
    const cr = parseSafeNumber(c.credits);
    if (!Number.isFinite(cr) || cr < 0 || cr > 25) {
      invalidCredit = true;
      break;
    }
    semCredits += cr;
    semWeighted += cr * VIT_GRADE_POINTS[c.grade];
  }

  const semGpa = !invalidCredit && semCredits > 0 ? semWeighted / semCredits : NaN;

  const hasPrevInput = prevCgpaStr.trim() !== '' || prevCreditsStr.trim() !== '';
  const prevCgpa = parseSafeNumber(prevCgpaStr);
  const prevCredits = parseSafeNumber(prevCreditsStr);
  const prevValid =
    hasPrevInput &&
    Number.isFinite(prevCgpa) &&
    prevCgpa >= 0 &&
    prevCgpa <= 10 &&
    Number.isFinite(prevCredits) &&
    prevCredits > 0;

  const updatedCgpa =
    Number.isFinite(semGpa) && prevValid
      ? (prevCgpa * prevCredits + semWeighted) / (prevCredits + semCredits)
      : semGpa;

  const totalCumulativeCredits = prevValid ? prevCredits + semCredits : semCredits;

  const copyText = Number.isFinite(semGpa)
    ? `VIT Semester GPA: ${semGpa.toFixed(2)} / 10 (${semCredits} credits)${
        prevValid ? ` | Updated CGPA: ${updatedCgpa.toFixed(2)} / 10 (${totalCumulativeCredits} total credits)` : ''
      }`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-display font-semibold text-slate-900">
              Semester Courses
            </h2>
            <button
              type="button"
              onClick={addCourse}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Course
            </button>
          </div>

          <div className="space-y-2.5">
            {courses.map((c, idx) => (
              <div
                key={c.id}
                className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-lg bg-slate-50 border border-slate-200"
              >
                <input
                  type="text"
                  aria-label={`Course ${idx + 1} name`}
                  value={c.name}
                  onChange={(e) => updateCourse(c.id, { name: e.target.value })}
                  className="col-span-5 h-9 px-2.5 rounded-md border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
                <input
                  type="number"
                  aria-label={`Course ${idx + 1} credits`}
                  min="0"
                  max="25"
                  step="0.5"
                  value={c.credits}
                  onChange={(e) => updateCourse(c.id, { credits: e.target.value })}
                  placeholder="Cr"
                  className="col-span-3 h-9 px-2 rounded-md border border-slate-300 bg-white font-mono text-xs sm:text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
                <select
                  aria-label={`Course ${idx + 1} grade`}
                  value={c.grade}
                  onChange={(e) =>
                    updateCourse(c.id, { grade: e.target.value as VitGradeOption['grade'] })
                  }
                  className="col-span-3 h-9 px-1.5 rounded-md border border-slate-300 bg-white font-mono text-xs sm:text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                >
                  {VIT_GRADES.map((g) => (
                    <option key={g.grade} value={g.grade}>
                      {g.label}
                    </option>
                  ))}
                </select>
                <div className="col-span-1 flex justify-end">
                  {courses.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCourse(c.id)}
                      aria-label={`Remove ${c.name}`}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2.5">
            <div className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
              Optional: Update Cumulative CGPA
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                id="vit-prev-cgpa"
                label="Previous CGPA"
                value={prevCgpaStr}
                onChange={setPrevCgpaStr}
                placeholder="e.g. 8.65"
                min="0"
                max="10"
              />
              <NumberField
                id="vit-prev-cr"
                label="Previous Credits"
                value={prevCreditsStr}
                onChange={setPrevCreditsStr}
                placeholder="e.g. 62"
                min="0"
              />
            </div>
          </div>

          <CalcActionBar
            onReset={() => {
              setCourses(DEFAULT_VIT_COURSES);
              setPrevCgpaStr('');
              setPrevCreditsStr('');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            VIT GPA &amp; Cumulative CGPA Summary
          </h2>
          {invalidCredit || semCredits <= 0 ? (
            <ValidationNotice message="Enter valid credit weights (0–25) with at least 1 total semester credit." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <MetricTile
                  label="Semester GPA"
                  value={semGpa.toFixed(2)}
                  tone="primary"
                  sublabel={`Out of 10.00 (${formatNumber(semCredits, 1)} cr)`}
                />
                <MetricTile
                  label={prevValid ? 'Updated Cumulative CGPA' : 'Equiv. Percentage'}
                  value={prevValid ? updatedCgpa.toFixed(2) : `${(semGpa * 10).toFixed(1)}%`}
                  tone="positive"
                  sublabel={
                    prevValid
                      ? `${formatNumber(totalCumulativeCredits, 1)} total credits`
                      : 'Approx. (GPA × 10)'
                  }
                />
                <MetricTile
                  label="Total Grade Points"
                  value={formatNumber(semWeighted, 1)}
                  sublabel={`${courses.length} courses`}
                />
              </div>

              {hasPrevInput && !prevValid && (
                <ValidationNotice message="To compute updated Cumulative CGPA, enter both Previous CGPA (0–10) and Previous Completed Credits (> 0)." />
              )}

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2 px-3.5 font-medium">VIT Grade</th>
                      <th className="py-2 px-3.5 font-medium text-right">Grade Points</th>
                      <th className="py-2 px-3.5 font-medium">Performance Standing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {VIT_GRADES.map((g) => (
                      <tr key={g.grade}>
                        <td className="py-1.5 px-3.5 font-mono font-semibold text-slate-900">
                          {g.grade}
                        </td>
                        <td className="py-1.5 px-3.5 text-right font-mono tabular-nums text-slate-800">
                          {g.points}
                        </td>
                        <td className="py-1.5 px-3.5 text-slate-600">{g.description}</td>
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
