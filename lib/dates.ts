// Dates are plain `YYYY-MM-DD` strings. Names are written out here rather than taken from Intl so that
// the static export and the browser always produce identical text.
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** The date the static pages are rendered with, before the browser swaps in today. */
export const ANCHOR_DATE = '2026-08-23';

const pad = (value: number) => String(value).padStart(2, '0');
const parse = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** The visitor's local calendar day. */
export const toIso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export function addDays(iso: string, days: number) {
  const date = parse(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export const longDate = (iso: string) => {
  const date = parse(iso);
  return `${WEEKDAYS[date.getUTCDay()]}, ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
};

export const shortDate = (iso: string) => {
  const date = parse(iso);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()].slice(0, 3)}`;
};

export const monthName = (iso: string, monthsAgo: number) => MONTHS[(parse(iso).getUTCMonth() - monthsAgo + 12) % 12].slice(0, 3);

/** Pass -1 when the hour is not known yet. */
export const greeting = (hour: number) =>
  hour < 0 ? 'Hello' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
