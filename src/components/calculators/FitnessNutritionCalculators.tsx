import React, { useState } from 'react';
import {
  CalcActionBar,
  CalcLayout,
  MetricTile,
  NumberField,
  SegmentedToggle,
  ValidationNotice,
} from './CalcPrimitives';
import {
  CHIPOTLE_ITEMS,
  ChipotleItem,
  STARBUCKS_DRINKS,
  STARBUCKS_MILKS,
  STARBUCKS_SYRUPS,
  STARBUCKS_TOPPINGS,
  StarbucksSize,
} from '../../data/nutritionConfig';
import { formatNumber, parseSafeNumber } from '../../utils/formatters';

// 14. TDEE CALCULATOR
const ACTIVITY_LEVELS = [
  { id: '1.2', label: 'Sedentary (Desk job, little/no exercise)', factor: 1.2 },
  { id: '1.375', label: 'Lightly Active (Light exercise 1–3 days/wk)', factor: 1.375 },
  { id: '1.55', label: 'Moderately Active (Moderate exercise 3–5 days/wk)', factor: 1.55 },
  { id: '1.725', label: 'Very Active (Hard exercise 6–7 days/wk)', factor: 1.725 },
  { id: '1.9', label: 'Extra Active (Physical job or 2×/day training)', factor: 1.9 },
];

export function TdeeCalculator() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [ageStr, setAgeStr] = useState('28');
  const [heightCmStr, setHeightCmStr] = useState('178');
  const [weightKgStr, setWeightKgStr] = useState('76');
  const [heightFtStr, setHeightFtStr] = useState('5');
  const [heightInStr, setHeightInStr] = useState('10');
  const [weightLbStr, setWeightLbStr] = useState('168');
  const [activityId, setActivityId] = useState('1.55');
  const [formula, setFormula] = useState<'mifflin' | 'harris'>('mifflin');

  const age = parseSafeNumber(ageStr);
  const weightKg =
    unit === 'metric'
      ? parseSafeNumber(weightKgStr)
      : parseSafeNumber(weightLbStr) * 0.45359237;
  const inchesVal = heightInStr.trim() === '' ? 0 : parseSafeNumber(heightInStr);
  const imperialInchesValid =
    unit === 'metric' || (Number.isFinite(inchesVal) && inchesVal >= 0 && inchesVal < 12);
  const heightCm =
    unit === 'metric'
      ? parseSafeNumber(heightCmStr)
      : (parseSafeNumber(heightFtStr) * 12 + inchesVal) * 2.54;

  const valid =
    imperialInchesValid &&
    Number.isFinite(age) &&
    age >= 13 &&
    age <= 110 &&
    Number.isFinite(weightKg) &&
    weightKg >= 25 &&
    weightKg <= 350 &&
    Number.isFinite(heightCm) &&
    heightCm >= 100 &&
    heightCm <= 250;

  let bmr = 0;
  let tdee = 0;
  const actFactor = ACTIVITY_LEVELS.find((a) => a.id === activityId)?.factor ?? 1.55;

  if (valid) {
    if (formula === 'mifflin') {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === 'male' ? 5 : -161);
    } else {
      bmr =
        gender === 'male'
          ? 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age
          : 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.33 * age;
    }
    tdee = bmr * actFactor;
  }

  const goals = valid
    ? [
        { label: 'Aggressive Fat Loss (~0.75 kg/wk)', delta: -750, kcal: Math.max(1200, tdee - 750) },
        { label: 'Standard Fat Loss (~0.5 kg/wk)', delta: -500, kcal: Math.max(1200, tdee - 500) },
        { label: 'Mild Fat Loss (~0.25 kg/wk)', delta: -250, kcal: Math.max(1200, tdee - 250) },
        { label: 'Maintenance (TDEE)', delta: 0, kcal: tdee },
        { label: 'Lean Muscle Gain (+250 kcal)', delta: 250, kcal: tdee + 250 },
        { label: 'Standard Bulk (+500 kcal)', delta: 500, kcal: tdee + 500 },
      ]
    : [];

  // Balanced 30% Protein / 40% Carbs / 30% Fat at Maintenance
  const maintProtein = valid ? Math.round((tdee * 0.3) / 4) : 0;
  const maintCarbs = valid ? Math.round((tdee * 0.4) / 4) : 0;
  const maintFat = valid ? Math.round((tdee * 0.3) / 9) : 0;

  const copyText = valid
    ? `TDEE Estimate: BMR ${Math.round(bmr)} kcal/day | Maintenance TDEE ${Math.round(tdee)} kcal/day | Fat Loss (−500): ${Math.round(Math.max(1200, tdee - 500))} kcal | Lean Gain (+250): ${Math.round(tdee + 250)} kcal`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-display font-semibold text-slate-900">Body Metrics</h2>
            <SegmentedToggle
              value={unit}
              onChange={setUnit}
              options={[
                { value: 'metric', label: 'Metric (cm/kg)' },
                { value: 'imperial', label: 'Imperial (ft/lb)' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <SegmentedToggle
              label="Biological Sex"
              value={gender}
              onChange={setGender}
              options={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
              ]}
            />
            <NumberField
              id="tdee-age"
              label="Age"
              value={ageStr}
              onChange={setAgeStr}
              suffix="yrs"
              min="13"
              max="110"
            />
          </div>

          {unit === 'metric' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NumberField
                id="tdee-hcm"
                label="Height"
                value={heightCmStr}
                onChange={setHeightCmStr}
                suffix="cm"
              />
              <NumberField
                id="tdee-wkg"
                label="Weight"
                value={weightKgStr}
                onChange={setWeightKgStr}
                suffix="kg"
              />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              <NumberField id="tdee-ft" label="Height (ft)" value={heightFtStr} onChange={setHeightFtStr} suffix="ft" />
              <NumberField id="tdee-in" label="Height (in)" value={heightInStr} onChange={setHeightInStr} suffix="in" />
              <NumberField id="tdee-lb" label="Weight" value={weightLbStr} onChange={setWeightLbStr} suffix="lb" />
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="tdee-act" className="block text-sm font-medium text-slate-700">
              Activity Level
            </label>
            <select
              id="tdee-act"
              value={activityId}
              onChange={(e) => setActivityId(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            >
              {ACTIVITY_LEVELS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          <SegmentedToggle
            label="BMR Equation"
            value={formula}
            onChange={setFormula}
            options={[
              { value: 'mifflin', label: 'Mifflin-St Jeor' },
              { value: 'harris', label: 'Harris-Benedict' },
            ]}
          />

          <CalcActionBar
            onReset={() => {
              setUnit('metric');
              setGender('male');
              setAgeStr('28');
              setHeightCmStr('178');
              setWeightKgStr('76');
              setHeightFtStr('5');
              setHeightInStr('10');
              setWeightLbStr('168');
              setActivityId('1.55');
              setFormula('mifflin');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Daily Energy &amp; Goal Calorie Targets
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter realistic age (13–110), height (100–250 cm), and weight (25–350 kg) values." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Maintenance Calories (TDEE)"
                  value={`${formatNumber(Math.round(tdee), 0)} kcal`}
                  tone="primary"
                  sublabel={`Weekly: ${formatNumber(Math.round(tdee * 7), 0)} kcal`}
                />
                <MetricTile
                  label="Basal Metabolic Rate (BMR)"
                  value={`${formatNumber(Math.round(bmr), 0)} kcal`}
                  sublabel="Resting daily energy burn"
                />
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="font-medium text-slate-700">Balanced Maintenance Macros (30/40/30):</span>
                <div className="flex items-center gap-4 font-mono tabular-nums text-slate-900">
                  <span>Protein: <strong>{maintProtein}g</strong></span>
                  <span>Carbs: <strong>{maintCarbs}g</strong></span>
                  <span>Fat: <strong>{maintFat}g</strong></span>
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Goal</th>
                      <th className="py-2.5 px-4 font-medium text-right">Daily Calories</th>
                      <th className="py-2.5 px-4 font-medium text-right">vs TDEE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {goals.map((g) => (
                      <tr key={g.label} className={g.delta === 0 ? 'bg-[#EFF6FF]/60 font-semibold' : ''}>
                        <td className="py-2 px-4 font-sans text-slate-800">{g.label}</td>
                        <td className="py-2 px-4 text-right text-slate-900">
                          {formatNumber(Math.round(g.kcal), 0)} kcal
                        </td>
                        <td
                          className={`py-2 px-4 text-right ${
                            g.delta < 0
                              ? 'text-emerald-700'
                              : g.delta > 0
                                ? 'text-[#1D4ED8]'
                                : 'text-slate-600'
                          }`}
                        >
                          {g.delta === 0 ? 'Baseline' : `${g.delta > 0 ? '+' : ''}${g.delta} kcal`}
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

// 15. BENCH PRESS CALCULATOR (1RM + TRAINING CHART)
export function BenchPressCalculator() {
  const [unit, setUnit] = useState<'lb' | 'kg'>('lb');
  const [weightStr, setWeightStr] = useState('185');
  const [repsStr, setRepsStr] = useState('5');

  const w = parseSafeNumber(weightStr);
  const r = Math.round(parseSafeNumber(repsStr));
  const valid = Number.isFinite(w) && w > 0 && Number.isFinite(r) && r >= 1 && r <= 12;

  const epley = valid ? (r === 1 ? w : w * (1 + r / 30)) : 0;
  const brzycki = valid ? (r === 1 ? w : (w * 36) / (37 - r)) : 0;
  const lombardi = valid ? (r === 1 ? w : w * Math.pow(r, 0.1)) : 0;
  const oconner = valid ? (r === 1 ? w : w * (1 + 0.025 * r)) : 0;
  const avg1rm = valid ? (epley + brzycki + lombardi + oconner) / 4 : 0;

  const percentages = [95, 90, 85, 80, 75, 70, 65, 60];
  const repGuide: Record<number, string> = {
    95: '2 reps · Peak Strength',
    90: '3–4 reps · Max Strength',
    85: '5–6 reps · Strength',
    80: '7–8 reps · Strength/Size',
    75: '9–10 reps · Hypertrophy',
    70: '11–12 reps · Hypertrophy',
    65: '13–15 reps · Volume',
    60: '15+ reps · Speed / Warmup',
  };

  const copyText = valid
    ? `Estimated Bench Press 1RM (${w} ${unit} × ${r} reps): ${formatNumber(avg1rm, 1)} ${unit} (Epley: ${formatNumber(epley, 1)}, Brzycki: ${formatNumber(brzycki, 1)}) | 85% working load: ${formatNumber(avg1rm * 0.85, 1)} ${unit}`
    : '';

  return (
    <CalcLayout
      inputs={
        <>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-display font-semibold text-slate-900">Lift Input</h2>
            <SegmentedToggle
              value={unit}
              onChange={setUnit}
              options={[
                { value: 'lb', label: 'lb (Pounds)' },
                { value: 'kg', label: 'kg (Kilograms)' },
              ]}
            />
          </div>
          <NumberField
            id="bp-weight"
            label="Weight Lifted"
            value={weightStr}
            onChange={setWeightStr}
            suffix={unit}
            min="1"
          />
          <NumberField
            id="bp-reps"
            label="Repetitions Completed (1–12)"
            value={repsStr}
            onChange={setRepsStr}
            suffix="reps"
            min="1"
            max="12"
            step="1"
            helper="1RM equations are most accurate between 1 and 12 clean repetitions."
          />
          <CalcActionBar
            onReset={() => {
              setUnit('lb');
              setWeightStr('185');
              setRepsStr('5');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Estimated 1RM &amp; Training Zones
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter a positive weight and a repetition count between 1 and 12." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Estimated One-Rep Max (Average)"
                  value={`${formatNumber(avg1rm, 1)} ${unit}`}
                  tone="primary"
                  sublabel={`From ${formatNumber(w, 1)} ${unit} × ${r} reps`}
                />
                <MetricTile
                  label="4-Formula Range"
                  value={`${formatNumber(Math.min(epley, brzycki, lombardi, oconner), 1)}–${formatNumber(Math.max(epley, brzycki, lombardi, oconner), 1)} ${unit}`}
                  sublabel={`Epley ${formatNumber(epley, 1)} · Brzycki ${formatNumber(brzycki, 1)}`}
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">% of 1RM</th>
                      <th className="py-2.5 px-4 font-medium text-right">Target Weight</th>
                      <th className="py-2.5 px-4 font-medium">Typical Rep Zone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {percentages.map((pct) => (
                      <tr key={pct}>
                        <td className="py-2 px-4 font-mono font-medium text-slate-900">{pct}%</td>
                        <td className="py-2 px-4 text-right font-mono tabular-nums font-semibold text-[#1D4ED8]">
                          {formatNumber((avg1rm * pct) / 100, 1)} {unit}
                        </td>
                        <td className="py-2 px-4 text-xs sm:text-sm text-slate-600">
                          {repGuide[pct]}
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

// 16. CHIPOTLE CALORIE CALCULATOR
type PortionLevel = 'light' | 'regular' | 'extra';

function getPortionMultiplier(item: ChipotleItem, portion: PortionLevel): number {
  if (portion === 'light') return 0.5;
  if (portion === 'extra') return item.extraMultiplier ?? 1.5;
  return 1;
}

export function ChipotleCalorieCalculator() {
  const [baseId, setBaseId] = useState('base-bowl');
  const [selected, setSelected] = useState<Record<string, PortionLevel>>({
    'pro-chicken': 'regular',
    'rice-white': 'regular',
    'beans-black': 'regular',
    'top-tomato': 'regular',
    'top-cheese': 'regular',
    'top-lettuce': 'regular',
  });

  const toggleItem = (id: string) => {
    setSelected((prev) => {
      if (prev[id]) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: 'regular' };
    });
  };

  const setPortion = (id: string, portion: PortionLevel) => {
    setSelected((prev) => ({ ...prev, [id]: portion }));
  };

  const baseItem = CHIPOTLE_ITEMS.find((i) => i.id === baseId) ?? CHIPOTLE_ITEMS[0];
  const activeLines = [
    { item: baseItem, portion: 'regular' as PortionLevel, mult: 1 },
    ...CHIPOTLE_ITEMS.filter((i) => i.group !== 'base' && selected[i.id]).map((item) => {
      const portion = selected[item.id];
      return { item, portion, mult: getPortionMultiplier(item, portion) };
    }),
  ];

  const totals = activeLines.reduce(
    (acc, line) => ({
      calories: acc.calories + line.item.calories * line.mult,
      protein: acc.protein + line.item.protein * line.mult,
      carbs: acc.carbs + line.item.carbs * line.mult,
      fat: acc.fat + line.item.fat * line.mult,
      sodium: acc.sodium + line.item.sodium * line.mult,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, sodium: 0 }
  );

  const rawMacroKcal = totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
  const pPct = rawMacroKcal > 0 ? Math.round(((totals.protein * 4) / rawMacroKcal) * 100) : 0;
  const cPct = rawMacroKcal > 0 ? Math.round(((totals.carbs * 4) / rawMacroKcal) * 100) : 0;
  const fPct = rawMacroKcal > 0 ? Math.max(0, 100 - pPct - cPct) : 0;

  const copyText = `Chipotle Meal (${baseItem.name}): ${Math.round(totals.calories)} kcal | Protein: ${formatNumber(totals.protein, 1)}g | Carbs: ${formatNumber(totals.carbs, 1)}g | Fat: ${formatNumber(totals.fat, 1)}g | Sodium: ${Math.round(totals.sodium)}mg`;

  const groups: { key: ChipotleItem['group']; label: string }[] = [
    { key: 'protein', label: 'Protein' },
    { key: 'rice', label: 'Rice' },
    { key: 'beans', label: 'Beans' },
    { key: 'toppings', label: 'Salsas & Toppings' },
  ];

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">Build Your Meal</h2>
          <div className="space-y-1.5">
            <label htmlFor="chip-base" className="block text-sm font-medium text-slate-700">
              1. Meal Format / Base
            </label>
            <select
              id="chip-base"
              value={baseId}
              onChange={(e) => setBaseId(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            >
              {CHIPOTLE_ITEMS.filter((i) => i.group === 'base').map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.calories} kcal)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4 max-h-[28rem] overflow-y-auto pr-1">
            {groups.map((grp) => (
              <div key={grp.key} className="space-y-2">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {grp.label}
                </div>
                <div className="space-y-1.5">
                  {CHIPOTLE_ITEMS.filter((i) => i.group === grp.key).map((item) => {
                    const activePortion = selected[item.id];
                    return (
                      <div
                        key={item.id}
                        className={`p-2.5 rounded-lg border transition-colors ${
                          activePortion
                            ? 'bg-[#EFF6FF]/60 border-[#BFDBFE]'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <label className="flex items-center gap-2 text-sm text-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(activePortion)}
                              onChange={() => toggleItem(item.id)}
                              className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                            />
                            <span className="font-medium">{item.name}</span>
                          </label>
                          <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                            {item.calories} kcal
                          </span>
                        </div>
                        {activePortion && (
                          <div className="mt-2 flex items-center gap-1.5 pl-6">
                            {(['light', 'regular', 'extra'] as PortionLevel[]).map((lvl) => (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => setPortion(item.id, lvl)}
                                className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                                  activePortion === lvl
                                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                                    : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                                }`}
                              >
                                {lvl === 'light'
                                  ? 'Light (0.5×)'
                                  : lvl === 'regular'
                                    ? 'Regular'
                                    : item.extraMultiplier === 2
                                      ? 'Double (2×)'
                                      : 'Extra (1.5×)'}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <CalcActionBar
            onReset={() => {
              setBaseId('base-bowl');
              setSelected({
                'pro-chicken': 'regular',
                'rice-white': 'regular',
                'beans-black': 'regular',
                'top-tomato': 'regular',
                'top-cheese': 'regular',
                'top-lettuce': 'regular',
              });
            }}
            copyText={copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Live Meal Nutrition &amp; Macros
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <MetricTile label="Total Calories" value={`${Math.round(totals.calories)}`} sublabel="kcal" tone="primary" />
            <MetricTile label="Protein" value={`${formatNumber(totals.protein, 1)}g`} sublabel={`${pPct}% kcal`} tone="positive" />
            <MetricTile label="Carbs" value={`${formatNumber(totals.carbs, 1)}g`} sublabel={`${cPct}% kcal`} />
            <MetricTile label="Fat" value={`${formatNumber(totals.fat, 1)}g`} sublabel={`${fPct}% kcal`} />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Macro Calorie Split (Protein / Carbs / Fat)</span>
              <span className="font-mono tabular-nums font-medium text-slate-800">
                Sodium: {formatNumber(Math.round(totals.sodium), 0)} mg
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100">
              <div style={{ width: `${pPct}%` }} className="bg-emerald-600" title={`Protein ${pPct}%`} />
              <div style={{ width: `${cPct}%` }} className="bg-[#1D4ED8]" title={`Carbs ${cPct}%`} />
              <div style={{ width: `${fPct}%` }} className="bg-amber-500" title={`Fat ${fPct}%`} />
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2 px-3 font-medium">Ingredient</th>
                  <th className="py-2 px-3 font-medium text-right">Cal</th>
                  <th className="py-2 px-3 font-medium text-right">P / C / F (g)</th>
                  <th className="py-2 px-3 font-medium text-right">Sodium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {activeLines.map(({ item, portion, mult }) => (
                  <tr key={item.id}>
                    <td className="py-2 px-3 font-sans text-slate-800">
                      {item.name}
                      {portion !== 'regular' && (
                        <span className="ml-1.5 text-xs text-slate-500">({portion})</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-right font-medium text-slate-900">
                      {Math.round(item.calories * mult)}
                    </td>
                    <td className="py-2 px-3 text-right text-slate-700">
                      {formatNumber(item.protein * mult, 0)} / {formatNumber(item.carbs * mult, 0)} /{' '}
                      {formatNumber(item.fat * mult, 1)}
                    </td>
                    <td className="py-2 px-3 text-right text-slate-600">
                      {Math.round(item.sodium * mult)} mg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      }
    />
  );
}

// 17. STARBUCKS CALORIE CALCULATOR
export function StarbucksCalorieCalculator() {
  const [drinkId, setDrinkId] = useState(STARBUCKS_DRINKS[0].id);
  const [size, setSize] = useState<StarbucksSize>('grande');
  const [milkId, setMilkId] = useState('2percent');
  const [syrupId, setSyrupId] = useState('none');
  const [pumpsStr, setPumpsStr] = useState('2');
  const [toppingIds, setToppingIds] = useState<string[]>([]);

  const drink = STARBUCKS_DRINKS.find((d) => d.id === drinkId) ?? STARBUCKS_DRINKS[0];
  const baseSpec = drink.sizes[size];
  const defaultMilk = STARBUCKS_MILKS.find((m) => m.id === drink.defaultMilkId) ?? STARBUCKS_MILKS[0];
  const selectedMilk = STARBUCKS_MILKS.find((m) => m.id === milkId) ?? defaultMilk;
  const syrup = STARBUCKS_SYRUPS.find((s) => s.id === syrupId) ?? STARBUCKS_SYRUPS[0];
  const pumps = Math.max(0, Math.min(12, Math.round(parseSafeNumber(pumpsStr) || 0)));

  const toggleTopping = (id: string) => {
    setToppingIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Milk delta when drink supports milk swap
  const milkOz = drink.supportsMilkSwap ? baseSpec.milkOunces : 0;
  const milkDelta = {
    calories: milkOz * (selectedMilk.calPerOz - defaultMilk.calPerOz),
    protein: milkOz * (selectedMilk.proteinPerOz - defaultMilk.proteinPerOz),
    carbs: milkOz * (selectedMilk.carbsPerOz - defaultMilk.carbsPerOz),
    sugar: milkOz * (selectedMilk.sugarPerOz - defaultMilk.sugarPerOz),
    fat: milkOz * (selectedMilk.fatPerOz - defaultMilk.fatPerOz),
  };

  const activeToppings = STARBUCKS_TOPPINGS.filter((t) => toppingIds.includes(t.id));
  const extraCaffeine = toppingIds.includes('extra-shot') ? 75 : 0;

  const totals = {
    calories: Math.max(
      0,
      baseSpec.calories +
        milkDelta.calories +
        syrup.calPerPump * pumps +
        activeToppings.reduce((s, t) => s + t.calories, 0)
    ),
    protein: Math.max(
      0,
      baseSpec.protein + milkDelta.protein + activeToppings.reduce((s, t) => s + t.protein, 0)
    ),
    carbs: Math.max(
      0,
      baseSpec.carbs +
        milkDelta.carbs +
        syrup.carbsPerPump * pumps +
        activeToppings.reduce((s, t) => s + t.carbs, 0)
    ),
    sugar: Math.max(
      0,
      baseSpec.sugar +
        milkDelta.sugar +
        syrup.sugarPerPump * pumps +
        activeToppings.reduce((s, t) => s + t.sugar, 0)
    ),
    fat: Math.max(
      0,
      baseSpec.fat +
        milkDelta.fat +
        syrup.fatPerPump * pumps +
        activeToppings.reduce((s, t) => s + t.fat, 0)
    ),
    caffeine: baseSpec.caffeine + extraCaffeine,
  };

  const copyText = `Starbucks ${size.charAt(0).toUpperCase() + size.slice(1)} ${drink.name}: ${Math.round(totals.calories)} kcal | Caffeine: ${totals.caffeine} mg | Sugar: ${formatNumber(totals.sugar, 0)}g | Protein: ${formatNumber(totals.protein, 0)}g | Carbs: ${formatNumber(totals.carbs, 0)}g | Fat: ${formatNumber(totals.fat, 1)}g`;

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Customize Your Drink
          </h2>
          <div className="space-y-1.5">
            <label htmlFor="sb-drink" className="block text-sm font-medium text-slate-700">
              Select Drink
            </label>
            <select
              id="sb-drink"
              value={drinkId}
              onChange={(e) => {
                const nextDrink = STARBUCKS_DRINKS.find((d) => d.id === e.target.value);
                setDrinkId(e.target.value);
                if (nextDrink) setMilkId(nextDrink.defaultMilkId);
              }}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
            >
              {STARBUCKS_DRINKS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.category})
                </option>
              ))}
            </select>
          </div>

          <SegmentedToggle
            label="Cup Size"
            value={size}
            onChange={setSize}
            options={[
              { value: 'tall', label: 'Tall (12 oz)' },
              { value: 'grande', label: 'Grande (16 oz)' },
              { value: 'venti', label: 'Venti (20–24 oz)' },
            ]}
          />

          {drink.supportsMilkSwap && (
            <div className="space-y-1.5">
              <label htmlFor="sb-milk" className="block text-sm font-medium text-slate-700">
                Milk Selection
              </label>
              <select
                id="sb-milk"
                value={milkId}
                onChange={(e) => setMilkId(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              >
                {STARBUCKS_MILKS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="sb-syrup" className="block text-sm font-medium text-slate-700">
                Add Flavor Syrup / Sauce
              </label>
              <select
                id="sb-syrup"
                value={syrupId}
                onChange={(e) => setSyrupId(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
              >
                {STARBUCKS_SYRUPS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.calPerPump} kcal/pump)
                  </option>
                ))}
              </select>
            </div>
            <NumberField
              id="sb-pumps"
              label="Pumps"
              value={pumpsStr}
              onChange={setPumpsStr}
              min="0"
              max="12"
              step="1"
              disabled={syrupId === 'none'}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-slate-700">Toppings &amp; Add-Ins</span>
            <div className="grid grid-cols-1 gap-1.5">
              {STARBUCKS_TOPPINGS.map((top) => (
                <label
                  key={top.id}
                  className={`flex items-center justify-between p-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                    toppingIds.includes(top.id)
                      ? 'bg-[#EFF6FF]/60 border-[#BFDBFE] text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={toppingIds.includes(top.id)}
                      onChange={() => toggleTopping(top.id)}
                      className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                    />
                    {top.name}
                  </span>
                  <span className="text-xs font-mono text-slate-500">+{top.calories} kcal</span>
                </label>
              ))}
            </div>
          </div>

          <CalcActionBar
            onReset={() => {
              setDrinkId(STARBUCKS_DRINKS[0].id);
              setSize('grande');
              setMilkId('2percent');
              setSyrupId('none');
              setPumpsStr('2');
              setToppingIds([]);
            }}
            copyText={copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Drink Nutrition &amp; Caffeine Estimate
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <MetricTile
              label="Total Calories"
              value={`${Math.round(totals.calories)} kcal`}
              tone="primary"
              sublabel={`${size.charAt(0).toUpperCase() + size.slice(1)} ${drink.name}`}
            />
            <MetricTile
              label="Caffeine"
              value={`${totals.caffeine} mg`}
              sublabel={`${Math.round((totals.caffeine / 400) * 100)}% of 400mg daily guide`}
            />
            <MetricTile
              label="Total Sugar"
              value={`${formatNumber(totals.sugar, 0)} g`}
              tone={totals.sugar > 30 ? 'negative' : 'default'}
              sublabel={`Carbs: ${formatNumber(totals.carbs, 0)} g`}
            />
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-4 font-medium">Nutrient</th>
                  <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                <tr>
                  <td className="py-2 px-4 font-sans text-slate-700">Calories</td>
                  <td className="py-2 px-4 text-right font-semibold text-slate-900">
                    {Math.round(totals.calories)} kcal
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-sans text-slate-700">Protein</td>
                  <td className="py-2 px-4 text-right text-slate-900">
                    {formatNumber(totals.protein, 1)} g
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-sans text-slate-700">Total Carbohydrates</td>
                  <td className="py-2 px-4 text-right text-slate-900">
                    {formatNumber(totals.carbs, 1)} g
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-sans text-slate-700">Sugars</td>
                  <td className="py-2 px-4 text-right text-slate-900">
                    {formatNumber(totals.sugar, 1)} g
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-sans text-slate-700">Total Fat</td>
                  <td className="py-2 px-4 text-right text-slate-900">
                    {formatNumber(totals.fat, 1)} g
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-sans text-slate-700">Estimated Caffeine</td>
                  <td className="py-2 px-4 text-right font-semibold text-[#1D4ED8]">
                    {totals.caffeine} mg
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      }
    />
  );
}
