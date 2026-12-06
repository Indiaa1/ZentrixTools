import React, { useState } from 'react';
import { Check, Copy, RotateCcw, AlertCircle } from 'lucide-react';

interface CalcActionBarProps {
  onReset: () => void;
  copyText: string;
  copyDisabled?: boolean;
}

export function CalcActionBar({ onReset, copyText, copyDisabled = false }: CalcActionBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (copyDisabled || !copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = copyText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-slate-200/80">
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
        Reset
      </button>
      <button
        type="button"
        onClick={handleCopy}
        disabled={copyDisabled}
        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg shadow-xs hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all whitespace-nowrap shrink-0 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" aria-hidden="true" />
            Copied Result
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" aria-hidden="true" />
            Copy Result
          </>
        )}
      </button>
    </div>
  );
}

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  prefix?: string;
  suffix?: string;
  step?: string;
  min?: string;
  max?: string;
  placeholder?: string;
  helper?: string;
  disabled?: boolean;
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 'any',
  min,
  max,
  placeholder,
  helper,
  disabled = false,
}: NumberFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-xs font-mono font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-1.5 py-0.5 rounded-md select-none"
          >
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          max={max}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-11 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono tabular-nums text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400 transition-colors ${
            prefix ? 'pl-11' : 'pl-3.5'
          } ${suffix ? 'pr-16' : 'pr-3.5'}`}
        />
        {suffix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 text-xs font-mono font-medium text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-md select-none"
          >
            {suffix}
          </span>
        )}
      </div>
      {helper && <p className="text-xs text-slate-500">{helper}</p>}
    </div>
  );
}

interface SegmentedToggleProps<T extends string> {
  label?: string;
  value: T;
  onChange: (val: T) => void;
  options: { value: T; label: string }[];
}

export function SegmentedToggle<T extends string>({
  label,
  value,
  onChange,
  options,
}: SegmentedToggleProps<T>) {
  return (
    <div className="space-y-1.5">
      {label && <span className="block text-sm font-medium text-slate-700">{label}</span>}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100/90 rounded-lg border border-slate-200">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface ValidationNoticeProps {
  message: string;
}

export function ValidationNotice({ message }: ValidationNoticeProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm"
    >
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  sublabel?: string;
  tone?: 'default' | 'primary' | 'positive' | 'negative';
}

export function MetricTile({ label, value, sublabel, tone = 'default' }: MetricCardProps) {
  const styles = {
    default: {
      card: 'bg-gradient-to-br from-slate-50 to-white border-slate-200',
      label: 'text-slate-600',
      value: 'text-slate-900',
      sub: 'text-slate-500',
    },
    primary: {
      card: 'bg-gradient-to-br from-indigo-50 via-blue-50/80 to-white border-indigo-200 shadow-xs',
      label: 'text-indigo-700',
      value: 'text-indigo-950',
      sub: 'text-indigo-700/80',
    },
    positive: {
      card: 'bg-gradient-to-br from-emerald-50 via-teal-50/70 to-white border-emerald-200 shadow-xs',
      label: 'text-emerald-700',
      value: 'text-emerald-950',
      sub: 'text-emerald-700/80',
    },
    negative: {
      card: 'bg-gradient-to-br from-rose-50 via-pink-50/70 to-white border-rose-200 shadow-xs',
      label: 'text-rose-700',
      value: 'text-rose-950',
      sub: 'text-rose-700/80',
    },
  }[tone];

  return (
    <div className={`p-4 rounded-xl border ${styles.card}`}>
      <div className={`text-xs font-semibold ${styles.label}`}>{label}</div>
      <div className={`mt-1 text-xl sm:text-2xl font-display font-bold font-mono tabular-nums tracking-tight ${styles.value}`}>
        {value}
      </div>
      {sublabel && <div className={`mt-1 text-xs ${styles.sub}`}>{sublabel}</div>}
    </div>
  );
}

export function CalcLayout({
  inputs,
  results,
}: {
  inputs: React.ReactNode;
  results: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500" />
        <div className="p-5 sm:p-6 space-y-5">{inputs}</div>
      </div>
      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500" />
        <div className="p-5 sm:p-6 space-y-5">{results}</div>
      </div>
    </div>
  );
}
