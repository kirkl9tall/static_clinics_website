"use client";

import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { dayState, WEEK } from "@/lib/hours";
import { telHref } from "@/lib/phone";
import type { OpeningHours } from "@/types";
import OpenStatus, { useToday } from "./open-status";
import s from "./home.module.css";

export interface WeekRow {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: OpeningHours[];
  hoursText: string;
}

// The roles are repeated because phones show the table as cards (display: grid), which removes them.
export default function WeekTable({ rows }: { rows: WeekRow[] }) {
  const t = useTranslations("home.week");
  const td = useTranslations("common.daysShort");
  const today = useToday();

  return (
    <table className={s.week} role="table">
      <caption className="sr-only">{t("caption")}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">{t("practice")}</th>
          {WEEK.map((day) => (
            <th key={day} scope="col" role="columnheader" className={`${s.day} ${day === today ? s.today : ""}`}>
              {td(day)}
              {day === today && <span className="sr-only"> ({t("today")})</span>}
            </th>
          ))}
          <th scope="col" role="columnheader" className={s.tel}>{t("phone")}</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row.id} role="row">
            <th scope="row" role="rowheader">
              <a href={`#${row.id}`}>{row.name}</a>
              <small>{row.address}</small>
              <OpenStatus practice={row.id} hours={row.hours} fallback={row.hoursText} />
            </th>
            {WEEK.map((day) => {
              const state = dayState(row.hours, day);
              return (
                <td key={day} role="cell" data-day={td(day)} className={`${s.day} ${day === today ? s.today : ""}`}>
                  <span className={s[state]} />
                  <span className="sr-only">{t(state)}</span>
                </td>
              );
            })}
            <td role="cell" className={s.tel}>
              <a href={telHref(row.phone)}><Phone size={18} aria-hidden="true" />{row.phone}</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
