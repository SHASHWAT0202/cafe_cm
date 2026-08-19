export type ClassValue = string | false | null | undefined;

/** Minimal class joiner — no dependency needed for this surface area. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export const weekdayName = (d: Date) => WEEKDAYS[d.getDay()];
export const monthName = (d: Date) => MONTHS[d.getMonth()];

/** "Saturday 24 August" — the way a reservation card should read. */
export function formatLongDate(d: Date): string {
  return `${weekdayName(d)} ${d.getDate()} ${monthName(d)}`;
}

/** Stable YYYY-MM-DD key in local time (avoids the toISOString UTC shift). */
export function dateKey(d: Date): string {
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export const isSameDay = (a: Date, b: Date) => dateKey(a) === dateKey(b);

/** Deterministic 0..1 hash — lets mock availability stay stable per date/slot. */
export function hashUnit(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
