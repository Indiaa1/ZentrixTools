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
      // Fallback textarea copy if clipboard API unavailable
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
    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
        Reset
      </button>
      <button
        type="button"
        onClick={handleCopy}
        disabled={copyDisabled}
        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
            className="pointer-events-none absolute left-3.5 text-sm font-mono font-medium text-slate-500 select-none"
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
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-11 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono tabular-nums text-sm focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors ${
            prefix ? 'pl-9' : 'pl-3.5'
          } ${suffix ? 'pr-14' : 'pr-3.5'}`}
        />
        {suffix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 text-xs font-mono font-medium text-slate-500 select-none"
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
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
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
      className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm"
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
  const toneClasses = {
    default: 'bg-slate-50/80 border-slate-200 text-slate-900',
    primary: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E3A8A]',
    positive: 'bg-emerald-50/70 border-emerald-200 text-emerald-900',
    negative: 'bg-rose-50/70 border-rose-200 text-rose-900',
  }[tone];

  return (
    <div className={`p-4 rounded-xl border ${toneClasses}`}>
      <div className="text-xs font-medium text-slate-600">{label}</div>
      <div className="mt-1 text-xl sm:text-2xl font-display font-bold font-mono tabular-nums tracking-tight">
        {value}
      </div>
      {sublabel && <div className="mt-1 text-xs text-slate-600">{sublabel}</div>}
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
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        {inputs}
      </div>
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        {results}
      </div>
    </div>
  );
}
