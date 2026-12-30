import type { OpeningHours } from "@/types";
import { addDays, isExtraClosed, isHoliday } from "@/lib/holidays";

/** Monday first, as in clinics.ts. */
export const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export type Weekday = (typeof WEEK)[number];

export const blocksOf = (h: OpeningHours) =>
  h.isClosed || h.byArrangement ? [] : (h.blocks ?? [{ open: h.open, close: h.close }]);

const dayOf = (hours: OpeningHours[], day: Weekday) => hours.find((h) => h.day === day);

export type DayState = "open" | "arrangement" | "closed";
export function dayState(hours: OpeningHours[], day: Weekday): DayState {
  const h = dayOf(hours, day);
  if (!h || h.isClosed) return "closed";
  return h.byArrangement ? "arrangement" : "open";
}

/** "Mo–Fr 08:30–13:00 und 14:00–18:00, Sa nach Vereinbarung" */
export function formatWeek(
  hours: OpeningHours[],
  label: { day: (d: Weekday) => string; and: string; byArrangement: string }
): string {
  const groups = new Map<string, number[]>();
  WEEK.forEach((day, i) => {
    const h = dayOf(hours, day);
    if (!h || h.isClosed) return;
    const text = h.byArrangement
      ? label.byArrangement
      : blocksOf(h).map((b) => `${b.open}–${b.close}`).join(` ${label.and} `);
    groups.set(text, [...(groups.get(text) ?? []), i]);
  });
  return [...groups]
    .map(([text, days]) => {
      const runs: number[][] = [];
      for (const d of days) {
        const last = runs[runs.length - 1];
        if (last && last[last.length - 1] === d - 1) last.push(d);
        else runs.push([d]);
      }
      const names = runs.map((r) =>
        r.length > 2
          ? `${label.day(WEEK[r[0]])}–${label.day(WEEK[r[r.length - 1]])}`
          : r.map((d) => label.day(WEEK[d])).join(", ")
      );
      return `${names.join(", ")} ${text}`;
    })
    .join(", ");
}

/** Swiss day, time and calendar date ("YYYY-MM-DD"). */
export type SwissNow = { day: Weekday; time: string; date: string };

export function swissNow(at = new Date()): SwissNow {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Zurich", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(at).map((p) => [p.type, p.value])
  );
  return {
    day: parts.weekday as Weekday,
    time: `${parts.hour}:${parts.minute}`,
    date: `${parts.year}-${parts.month}-${parts.day}`,
  };
}

export type OpenStatus =
  | { kind: "open"; time: string }
  | { kind: "later"; time: string }
  | { kind: "arrangement" }
  | { kind: "holiday" }
  | { kind: "closedNow" | "closedToday"; inDays: number; day: Weekday; date: string; time: string };

export function openStatus(practice: string, hours: OpeningHours[], now: SwissNow): OpenStatus | null {
  const extraClosed = isExtraClosed(practice, now.date);
  // It is not known yet which practice is closed on a public holiday, so the website does not guess.
  if (!extraClosed && isHoliday(now.date)) return { kind: "holiday" };

  const today = extraClosed ? undefined : dayOf(hours, now.day);
  const blocks = today ? blocksOf(today) : [];
  for (const b of blocks) {
    if (now.time < b.open) return { kind: "later", time: b.open };
    if (now.time < b.close) return { kind: "open", time: b.close };
  }
  if (today?.byArrangement) return { kind: "arrangement" };

  // Next regular opening day, without public holidays and extra closed days.
  const start = WEEK.indexOf(now.day);
  for (let i = 1; i <= 370; i++) {
    const day = WEEK[(start + i) % 7];
    const date = addDays(now.date, i);
    const h = dayOf(hours, day);
    const next = h && blocksOf(h)[0];
    if (next && !isHoliday(date) && !isExtraClosed(practice, date))
      return { kind: blocks.length ? "closedNow" : "closedToday", inDays: i, day, date, time: next.open };
  }
  return null;
}
