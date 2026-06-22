import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

// ─── Date Formatters ────────────────────────────────────────────────────────

/** Format a date string or Date to display format: "Jun 22, 2026" */
export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return '—';
  const d = dayjs(date);
  return d.isValid() ? d.format('MMM DD, YYYY') : '—';
}

/** Format to datetime: "Jun 22, 2026 14:30" */
export function formatDateTime(date: string | Date | null | undefined): string {
  if (!date) return '—';
  const d = dayjs(date);
  return d.isValid() ? d.format('MMM DD, YYYY HH:mm') : '—';
}

/** Format to time only: "14:30" */
export function formatTime(date: string | Date | null | undefined): string {
  if (!date) return '—';
  const d = dayjs(date);
  return d.isValid() ? d.format('HH:mm') : '—';
}

/** Format to relative time: "3 hours ago" */
export function formatRelativeTime(date: string | Date | null | undefined): string {
  if (!date) return '—';
  const d = dayjs(date);
  return d.isValid() ? d.fromNow() : '—';
}

/** Format to ISO date string: "2026-06-22" */
export function formatISODate(date: string | Date | null | undefined): string {
  if (!date) return '';
  const d = dayjs(date);
  return d.isValid() ? d.format('YYYY-MM-DD') : '';
}

// ─── Number Formatters ──────────────────────────────────────────────────────

/** Format number with locale-aware separators: 1234567 → "1,234,567" */
export function formatNumber(
  value: number | null | undefined,
  locale = 'en-US',
): string {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale).format(value);
}

/** Format compact number: 1234 → "1.2K", 1234567 → "1.2M" */
export function formatCompactNumber(
  value: number | null | undefined,
  locale = 'en-US',
): string {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Format with fixed decimal places */
export function formatDecimal(
  value: number | null | undefined,
  decimals = 2,
  locale = 'en-US',
): string {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

// ─── Currency Formatters ────────────────────────────────────────────────────

/** Format currency: 1234.5 → "$1,234.50" */
export function formatCurrency(
  value: number | null | undefined,
  currency = 'USD',
  locale = 'en-US',
): string {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Format compact currency: 1234567 → "$1.2M" */
export function formatCompactCurrency(
  value: number | null | undefined,
  currency = 'USD',
  locale = 'en-US',
): string {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

// ─── Percentage Formatter ───────────────────────────────────────────────────

/** Format percentage: 0.856 → "85.6%" */
export function formatPercentage(
  value: number | null | undefined,
  decimals = 1,
): string {
  if (value == null || isNaN(value)) return '—';
  return `${(value * 100).toFixed(decimals)}%`;
}

/** Format already-percentage value: 85.6 → "85.6%" */
export function formatPercentageRaw(
  value: number | null | undefined,
  decimals = 1,
): string {
  if (value == null || isNaN(value)) return '—';
  return `${value.toFixed(decimals)}%`;
}

// ─── File Size Formatter ────────────────────────────────────────────────────

/** Format bytes to human readable: 1234567 → "1.18 MB" */
export function formatFileSize(bytes: number | null | undefined): string {
  if (bytes == null || isNaN(bytes) || bytes < 0) return '—';
  if (bytes === 0) return '0 B';

  const units = ['B', 'KB', 'MB', 'GB', 'TB'] as const;
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / Math.pow(1024, exponent);

  return `${value.toFixed(exponent === 0 ? 0 : 2)} ${units[exponent]}`;
}

// ─── String Formatters ──────────────────────────────────────────────────────

/** Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

/** Capitalize first letter */
export function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/** Convert to title case */
export function titleCase(text: string): string {
  if (!text) return '';
  return text
    .split(/[\s_-]+/)
    .map((word) => capitalize(word))
    .join(' ');
}

/** Pluralize a word based on count */
export function pluralize(count: number, singular: string, plural?: string): string {
  const pluralForm = plural ?? `${singular}s`;
  return count === 1 ? singular : pluralForm;
}

/** Format full name */
export function formatFullName(firstName?: string, lastName?: string): string {
  return [firstName, lastName].filter(Boolean).join(' ') || '—';
}

/** Get initials from name */
export function getInitials(name: string, maxChars = 2): string {
  if (!name) return '';
  return name
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, maxChars)
    .join('');
}
