import { closures } from "@/data/closures";

/** All dates are Swiss calendar dates as "YYYY-MM-DD"; calculated in UTC, so no time zone can shift them. */
const iso = (d: Date) => d.toISOString().slice(0, 10);

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return iso(d);
}

/** Easter Sunday in the Gregorian calendar (Meeus/Jones/Butcher). */
export function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return iso(new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1)));
}

const FIXED = ["01-01", "01-02", "05-01", "08-01", "12-25", "12-26"];
/** Days from Easter Sunday: Good Friday, Easter Monday, Ascension Day, Whit Monday. */
const FROM_EASTER = [-2, 1, 39, 50];

export function isHoliday(date: string): boolean {
  if (FIXED.includes(date.slice(5))) return true;
  const easter = easterSunday(Number(date.slice(0, 4)));
  return FROM_EASTER.some((days) => addDays(easter, days) === date);
}

/** Is this practice closed on this date according to src/data/closures.ts? */
export const isExtraClosed = (practice: string, date: string) =>
  closures.some((c) => c.practice === practice && c.from <= date && date <= c.to);
