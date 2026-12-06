import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import {
  CalcActionBar,
  CalcLayout,
  MetricTile,
  NumberField,
  SegmentedToggle,
  ValidationNotice,
} from './CalcPrimitives';
import { formatNumber, formatPercent, parseSafeNumber } from '../../utils/formatters';

// 1. PERCENT CHANGE CALCULATOR
export function PercentChangeCalculator() {
  const [oldVal, setOldVal] = useState('250');
  const [newVal, setNewVal] = useState('310');

  const v1 = parseSafeNumber(oldVal);
  const v2 = parseSafeNumber(newVal);
  const hasInputs = Number.isFinite(v1) && Number.isFinite(v2);
  const isZeroOld = hasInputs && v1 === 0;

  const diff = hasInputs ? v2 - v1 : NaN;
  const pct = hasInputs && !isZeroOld ? (diff / Math.abs(v1)) * 100 : NaN;
  const ratio = hasInputs && !isZeroOld ? v2 / v1 : NaN;

  const direction = !Number.isFinite(pct)
    ? 'invalid'
    : pct > 0
      ? 'increase'
      : pct < 0
        ? 'decrease'
        : 'unchanged';

  const copySummary =
    hasInputs && !isZeroOld
      ? `Percent Change: ${formatPercent(pct, 2, true)} (${direction === 'increase' ? 'Increase' : direction === 'decrease' ? 'Decrease' : 'No Change'}) | Old: ${formatNumber(v1)} -> New: ${formatNumber(v2)} | Difference: ${diff >= 0 ? '+' : ''}${formatNumber(diff)}`
      : '';

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">Enter Values</h2>
          <NumberField
            id="pc-old"
            label="Original (Old) Value"
            value={oldVal}
            onChange={setOldVal}
            placeholder="e.g. 250"
          />
          <NumberField
            id="pc-new"
            label="New Value"
            value={newVal}
            onChange={setNewVal}
            placeholder="e.g. 310"
          />
          <CalcActionBar
            onReset={() => {
              setOldVal('250');
              setNewVal('310');
            }}
            copyText={copySummary}
            copyDisabled={!copySummary}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Result &amp; Step-by-Step Breakdown
          </h2>
          {!hasInputs ? (
            <ValidationNotice message="Enter valid numeric values for both Original Value and New Value to calculate percent change." />
          ) : isZeroOld ? (
            <ValidationNotice
              message={`Percentage change from 0 is mathematically undefined (division by zero). Absolute difference is ${diff >= 0 ? '+' : ''}${formatNumber(diff)}.`}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Percentage Change"
                  value={formatPercent(pct, 2, true)}
                  tone={
                    direction === 'increase'
                      ? 'positive'
                      : direction === 'decrease'
                        ? 'negative'
                        : 'primary'
                  }
                  sublabel={
                    direction === 'increase'
                      ? 'Positive Increase'
                      : direction === 'decrease'
                        ? 'Negative Decrease'
                        : 'No Change (0%)'
                  }
                />
                <MetricTile
                  label="Absolute Difference"
                  value={`${diff > 0 ? '+' : ''}${formatNumber(diff, 4)}`}
                  sublabel={`Multiplier: ${formatNumber(ratio, 4)}×`}
                />
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 pt-1">
                {direction === 'increase' && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    Increased by {formatPercent(Math.abs(pct), 2)}
                  </span>
                )}
                {direction === 'decrease' && (
                  <span className="inline-flex items-center gap-1 text-rose-700">
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                    Decreased by {formatPercent(Math.abs(pct), 2)}
                  </span>
                )}
                {direction === 'unchanged' && (
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <Minus className="w-4 h-4" aria-hidden="true" />
                    Values are identical
                  </span>
                )}
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Calculation Step</th>
                      <th className="py-2.5 px-4 font-medium text-right">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Difference (New − Old)</td>
                      <td className="py-2.5 px-4 text-right text-slate-900">
                        {formatNumber(v2)} − {formatNumber(v1)} = {formatNumber(diff, 4)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Divide by |Old Value|</td>
                      <td className="py-2.5 px-4 text-right text-slate-900">
                        {formatNumber(diff / Math.abs(v1), 6)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans text-slate-700">Multiply by 100</td>
                      <td className="py-2.5 px-4 text-right font-semibold text-slate-900">
                        {formatPercent(pct, 2, true)}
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

// 2. PERCENT INCREASE CALCULATOR (Forward + Reverse Modes)
export function PercentIncreaseCalculator() {
  const [mode, setMode] = useState<'forward' | 'reverse-original' | 'reverse-rate'>('forward');
  const [initialVal, setInitialVal] = useState('75000');
  const [percentVal, setPercentVal] = useState('12');
  const [finalVal, setFinalVal] = useState('84000');

  let errorMsg = '';
  let primaryLabel = 'Final Value';
  let primaryValue = '—';
  let secondaryLabel = 'Increase Amount';
  let secondaryValue = '—';
  let detailRows: { label: string; value: string }[] = [];
  let copyText = '';

  if (mode === 'forward') {
    const base = parseSafeNumber(initialVal);
    const pct = parseSafeNumber(percentVal);
    if (!Number.isFinite(base) || !Number.isFinite(pct)) {
      errorMsg = 'Enter a valid Initial Value and Percentage Increase.';
    } else {
      const inc = base * (pct / 100);
      const result = base + inc;
      primaryLabel = 'Final Value After Increase';
      primaryValue = formatNumber(result, 2);
      secondaryLabel = 'Increase Amount';
      secondaryValue = `${inc >= 0 ? '+' : ''}${formatNumber(inc, 2)}`;
      detailRows = [
        { label: 'Initial Value', value: formatNumber(base, 2) },
        { label: 'Percentage Applied', value: formatPercent(pct, 2, true) },
        { label: 'Multiplier (1 + r/100)', value: `${formatNumber(1 + pct / 100, 4)}×` },
        { label: 'Increase Amount', value: formatNumber(inc, 2) },
        { label: 'Final Result', value: formatNumber(result, 2) },
      ];
      copyText = `Percent Increase: ${formatNumber(base)} + ${pct}% = ${formatNumber(result, 2)} (Increase: ${formatNumber(inc, 2)})`;
    }
  } else if (mode === 'reverse-original') {
    const fin = parseSafeNumber(finalVal);
    const pct = parseSafeNumber(percentVal);
    if (!Number.isFinite(fin) || !Number.isFinite(pct)) {
      errorMsg = 'Enter a valid Final Value and Percentage Increase.';
    } else if (pct <= -100) {
      errorMsg = 'Percentage must be greater than −100% to reverse-calculate the original value.';
    } else {
      const mult = 1 + pct / 100;
      const orig = fin / mult;
      const inc = fin - orig;
      primaryLabel = 'Original Value Before Increase';
      primaryValue = formatNumber(orig, 2);
      secondaryLabel = 'Amount Added';
      secondaryValue = formatNumber(inc, 2);
      detailRows = [
        { label: 'Final Value', value: formatNumber(fin, 2) },
        { label: 'Applied Percentage', value: formatPercent(pct, 2, true) },
        { label: 'Divisor (1 + r/100)', value: formatNumber(mult, 4) },
        { label: 'Original Pre-Increase Value', value: formatNumber(orig, 2) },
        { label: 'Increase Portion', value: formatNumber(inc, 2) },
      ];
      copyText = `Reverse Percent Increase: Final ${formatNumber(fin)} with ${pct}% increase -> Original: ${formatNumber(orig, 2)} (Increase: ${formatNumber(inc, 2)})`;
    }
  } else {
    const base = parseSafeNumber(initialVal);
    const fin = parseSafeNumber(finalVal);
    if (!Number.isFinite(base) || !Number.isFinite(fin)) {
      errorMsg = 'Enter valid Starting and Final values.';
    } else if (base === 0) {
      errorMsg = 'Starting value cannot be 0 when computing percentage increase.';
    } else {
      const inc = fin - base;
      const pct = (inc / Math.abs(base)) * 100;
      primaryLabel = 'Percentage Increase';
      primaryValue = formatPercent(pct, 2, true);
      secondaryLabel = 'Net Increase Amount';
      secondaryValue = `${inc >= 0 ? '+' : ''}${formatNumber(inc, 2)}`;
      detailRows = [
        { label: 'Initial Value', value: formatNumber(base, 2) },
        { label: 'Final Value', value: formatNumber(fin, 2) },
        { label: 'Absolute Increase', value: formatNumber(inc, 2) },
        { label: 'Percentage Increase', value: formatPercent(pct, 2, true) },
      ];
      copyText = `From ${formatNumber(base)} to ${formatNumber(fin)} is ${formatPercent(pct, 2, true)} (${formatNumber(inc, 2)})`;
    }
  }

  return (
    <CalcLayout
      inputs={
        <>
          <SegmentedToggle
            label="Calculation Mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'forward', label: 'Add %' },
              { value: 'reverse-original', label: 'Find Original' },
              { value: 'reverse-rate', label: 'Find %' },
            ]}
          />

          {mode !== 'reverse-original' && (
            <NumberField
              id="pi-initial"
              label="Initial Value"
              value={initialVal}
              onChange={setInitialVal}
            />
          )}

          {mode !== 'reverse-rate' && (
            <NumberField
              id="pi-percent"
              label="Percentage Increase"
              value={percentVal}
              onChange={setPercentVal}
              suffix="%"
            />
          )}

          {mode !== 'forward' && (
            <NumberField
              id="pi-final"
              label="Final Value"
              value={finalVal}
              onChange={setFinalVal}
            />
          )}

          <CalcActionBar
            onReset={() => {
              setMode('forward');
              setInitialVal('75000');
              setPercentVal('12');
              setFinalVal('84000');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Calculated Output
          </h2>
          {errorMsg ? (
            <ValidationNotice message={errorMsg} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile label={primaryLabel} value={primaryValue} tone="primary" />
                <MetricTile label={secondaryLabel} value={secondaryValue} tone="positive" />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Component</th>
                      <th className="py-2.5 px-4 font-medium text-right">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {detailRows.map((r) => (
                      <tr key={r.label}>
                        <td className="py-2.5 px-4 text-slate-700">{r.label}</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums font-medium text-slate-900">
                          {r.value}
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

// 3. SLOPE CALCULATOR
export function SlopeCalculator() {
  const [x1Str, setX1Str] = useState('2');
  const [y1Str, setY1Str] = useState('3');
  const [x2Str, setX2Str] = useState('6');
  const [y2Str, setY2Str] = useState('11');

  const x1 = parseSafeNumber(x1Str);
  const y1 = parseSafeNumber(y1Str);
  const x2 = parseSafeNumber(x2Str);
  const y2 = parseSafeNumber(y2Str);

  const valid =
    Number.isFinite(x1) && Number.isFinite(y1) && Number.isFinite(x2) && Number.isFinite(y2);
  const dx = valid ? x2 - x1 : NaN;
  const dy = valid ? y2 - y1 : NaN;
  const samePoint = valid && dx === 0 && dy === 0;
  const isVertical = valid && dx === 0 && dy !== 0;
  const isHorizontal = valid && dy === 0 && dx !== 0;

  const slope = valid && !isVertical && !samePoint ? dy / dx : NaN;
  const yIntercept = Number.isFinite(slope) ? y1 - slope * x1 : NaN;
  const angleDeg = isVertical
    ? 90
    : Number.isFinite(slope)
      ? (Math.atan(slope) * 180) / Math.PI
      : NaN;
  const distance = valid ? Math.hypot(dx, dy) : NaN;
  const midX = valid ? (x1 + x2) / 2 : NaN;
  const midY = valid ? (y1 + y2) / 2 : NaN;

  let equation = '—';
  if (isVertical) {
    equation = `x = ${formatNumber(x1, 4)}`;
  } else if (isHorizontal) {
    equation = `y = ${formatNumber(y1, 4)}`;
  } else if (Number.isFinite(slope) && Number.isFinite(yIntercept)) {
    const mStr = formatNumber(slope, 4);
    const absC = formatNumber(Math.abs(yIntercept), 4);
    if (Math.abs(yIntercept) < 1e-9) {
      equation = `y = ${mStr}x`;
    } else {
      equation = `y = ${mStr}x ${yIntercept >= 0 ? '+' : '−'} ${absC}`;
    }
  }

  const copyText =
    valid && !samePoint
      ? `Points (${x1}, ${y1}) & (${x2}, ${y2}) | Slope m: ${isVertical ? 'Undefined (Vertical)' : formatNumber(slope, 4)} | Angle: ${formatNumber(angleDeg, 2)}° | Equation: ${equation} | Distance: ${formatNumber(distance, 4)}`
      : '';

  // Mini SVG coordinate preview bounds
  const minX = valid ? Math.min(x1, x2, 0) - 2 : -5;
  const maxX = valid ? Math.max(x1, x2, 0) + 2 : 5;
  const minY = valid ? Math.min(y1, y2, 0) - 2 : -5;
  const maxY = valid ? Math.max(y1, y2, 0) + 2 : 5;
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const mapX = (x: number) => 20 + ((x - minX) / spanX) * 260;
  const mapY = (y: number) => 150 - ((y - minY) / spanY) * 130;

  return (
    <CalcLayout
      inputs={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Coordinate Points
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <NumberField id="sl-x1" label="x₁" value={x1Str} onChange={setX1Str} />
            <NumberField id="sl-y1" label="y₁" value={y1Str} onChange={setY1Str} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <NumberField id="sl-x2" label="x₂" value={x2Str} onChange={setX2Str} />
            <NumberField id="sl-y2" label="y₂" value={y2Str} onChange={setY2Str} />
          </div>
          <CalcActionBar
            onReset={() => {
              setX1Str('2');
              setY1Str('3');
              setX2Str('6');
              setY2Str('11');
            }}
            copyText={copyText}
            copyDisabled={!copyText}
          />
        </>
      }
      results={
        <>
          <h2 className="text-base font-display font-semibold text-slate-900">
            Line Properties &amp; Graph
          </h2>
          {!valid ? (
            <ValidationNotice message="Enter valid numeric coordinates for both Point 1 and Point 2." />
          ) : samePoint ? (
            <ValidationNotice message="Point 1 and Point 2 are identical. Enter two distinct points to define a unique line and slope." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricTile
                  label="Slope (m)"
                  value={isVertical ? 'Undefined' : formatNumber(slope, 4)}
                  tone="primary"
                  sublabel={
                    isVertical
                      ? 'Vertical Line (Δx = 0)'
                      : isHorizontal
                        ? 'Horizontal Line (Δy = 0)'
                        : `Grade: ${formatNumber(slope * 100, 2)}%`
                  }
                />
                <MetricTile
                  label="Line Equation"
                  value={equation}
                  sublabel={`Angle θ = ${formatNumber(angleDeg, 2)}°`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-sm text-left">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-2 px-3.5 text-slate-600">Rise (Δy)</td>
                        <td className="py-2 px-3.5 text-right font-mono tabular-nums font-medium">
                          {formatNumber(dy, 4)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3.5 text-slate-600">Run (Δx)</td>
                        <td className="py-2 px-3.5 text-right font-mono tabular-nums font-medium">
                          {formatNumber(dx, 4)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3.5 text-slate-600">y-Intercept (c)</td>
                        <td className="py-2 px-3.5 text-right font-mono tabular-nums font-medium">
                          {isVertical ? 'None' : formatNumber(yIntercept, 4)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3.5 text-slate-600">Distance</td>
                        <td className="py-2 px-3.5 text-right font-mono tabular-nums font-medium">
                          {formatNumber(distance, 4)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3.5 text-slate-600">Midpoint</td>
                        <td className="py-2 px-3.5 text-right font-mono tabular-nums font-medium">
                          ({formatNumber(midX, 2)}, {formatNumber(midY, 2)})
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="border border-slate-200 rounded-lg bg-slate-50 p-2">
                  <svg
                    viewBox="0 0 300 170"
                    className="w-full h-40"
                    role="img"
                    aria-label={`Line segment from (${x1}, ${y1}) to (${x2}, ${y2})`}
                  >
                    {/* Axes */}
                    <line
                      x1="16"
                      y1={mapY(0)}
                      x2="284"
                      y2={mapY(0)}
                      stroke="#CBD5E1"
                      strokeWidth="1.2"
                    />
                    <line
                      x1={mapX(0)}
                      y1="14"
                      x2={mapX(0)}
                      y2="156"
                      stroke="#CBD5E1"
                      strokeWidth="1.2"
                    />
                    {/* Rise/Run guide */}
                    {!isVertical && !isHorizontal && (
                      <path
                        d={`M ${mapX(x1)} ${mapY(y1)} L ${mapX(x2)} ${mapY(y1)} L ${mapX(x2)} ${mapY(y2)}`}
                        fill="none"
                        stroke="#94A3B8"
                        strokeDasharray="4 3"
                        strokeWidth="1.2"
                      />
                    )}
                    {/* Main line segment */}
                    <line
                      x1={mapX(x1)}
                      y1={mapY(y1)}
                      x2={mapX(x2)}
                      y2={mapY(y2)}
                      stroke="#1D4ED8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx={mapX(x1)} cy={mapY(y1)} r="4.5" fill="#0F172A" />
                    <circle cx={mapX(x2)} cy={mapY(y2)} r="4.5" fill="#1D4ED8" />
                    <text
                      x={Math.min(245, mapX(x1) + 7)}
                      y={Math.max(18, mapY(y1) - 6)}
                      fontSize="10"
                      fill="#0F172A"
                      fontFamily="monospace"
                    >
                      P1({x1},{y1})
                    </text>
                    <text
                      x={Math.min(245, mapX(x2) + 7)}
                      y={Math.max(18, mapY(y2) - 6)}
                      fontSize="10"
                      fill="#1D4ED8"
                      fontFamily="monospace"
                    >
                      P2({x2},{y2})
                    </text>
                  </svg>
                </div>
              </div>
            </>
          )}
        </>
      }
    />
  );
}
