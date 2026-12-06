export function formatNumber(val: number, maxDecimals = 2, minDecimals = 0): string {
  if (!Number.isFinite(val)) return '—';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: maxDecimals,
  }).format(val);
}

export function formatInr(val: number, decimals = 0): string {
  if (!Number.isFinite(val)) return '—';
  const sign = val < 0 ? '−' : '';
  const abs = Math.abs(val);
  return `${sign}₹${new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs)}`;
}

export function formatUsd(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '—';
  const sign = val < 0 ? '−' : '';
  const abs = Math.abs(val);
  return `${sign}$${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs)}`;
}

export function formatPercent(val: number, decimals = 2, includePlus = false): string {
  if (!Number.isFinite(val)) return '—';
  const sign = val > 0 && includePlus ? '+' : val < 0 ? '−' : '';
  return `${sign}${Math.abs(val).toFixed(decimals)}%`;
}

export function parseSafeNumber(raw: string): number {
  if (raw.trim() === '') return NaN;
  const n = Number(raw);
  return Number.isFinite(n) ? n : NaN;
}

export function getTodayIsoDate(): string {
  // Stable deterministic date during SSR; real local date in browser
  if (typeof window === 'undefined') {
    return '2026-12-05';
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(iso: string): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return iso;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  if (Number.isNaN(dt.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}
