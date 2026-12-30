"use client";

import { useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { openStatus, swissNow, type SwissNow, type Weekday } from "@/lib/hours";
import { isHoliday } from "@/lib/holidays";
import type { OpeningHours } from "@/types";
import s from "./home.module.css";

function subscribe(update: () => void) {
  const id = setInterval(update, 30_000);
  document.addEventListener("visibilitychange", update);
  return () => {
    clearInterval(id);
    document.removeEventListener("visibilitychange", update);
  };
}
const snapshot = () => {
  const n = swissNow();
  return `${n.day} ${n.time} ${n.date}`;
};

/** Swiss time, or null in the server HTML and during hydration, so both always match. */
export function useSwissNow(): SwissNow | null {
  const value = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!value) return null;
  const [day, time, date] = value.split(" ");
  return { day: day as Weekday, time, date };
}

/** The day to highlight in tables of regular hours; none on a public holiday, when they may not apply. */
export function useToday(): Weekday | undefined {
  const now = useSwissNow();
  return now && !isHoliday(now.date) ? now.day : undefined;
}

/** "Jetzt geöffnet bis 18:00". Until the time is known it shows `fallback`. */
export default function OpenStatus({ practice, hours, fallback = "" }: { practice: string; hours: OpeningHours[]; fallback?: string }) {
  const t = useTranslations("home.status");
  const td = useTranslations("common.daysShort");
  const locale = useLocale();
  const now = useSwissNow();
  const status = now && openStatus(practice, hours, now);

  let text = fallback;
  if (status?.kind === "arrangement" || status?.kind === "holiday") text = t(status.kind);
  else if (status?.kind === "open" || status?.kind === "later") text = t(status.kind, { time: status.time });
  else if (status) {
    const { kind, time, inDays } = status;
    if (inDays === 1) text = t(`${kind}Tomorrow`, { time });
    else if (inDays < 7) text = t(kind, { day: td(status.day), time });
    else {
      const date = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "de-CH", { day: "numeric", month: "long", timeZone: "UTC" })
        .format(new Date(`${status.date}T00:00:00Z`));
      text = t(`${kind}Date`, { date, time });
    }
  }

  return <span className={`${s.status} ${status?.kind === "open" ? s.statusOpen : ""}`}>{text}</span>;
}
