"use client";

import { useTranslations } from "next-intl";
import { practices } from "@/data/practices";
import { BOOKING_URL } from "@/lib/booking";
import { useHoursText } from "./use-hours-text";
import WeekTable from "./week-table";
import s from "./home.module.css";

export default function Hero() {
  const t = useTranslations("home.hero");
  const tw = useTranslations("home.week");
  const place = useTranslations("home.placesLong");
  const hoursText = useHoursText();

  return (
    <section className={s.hero} id="oeffnungszeiten">
      <div className="container-wide">
        <div className={s.top}>
          <h1>{t("title")}</h1>
          <div>
            <p>{t("text")}</p>
            <div className={s.cta}>
              <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{t("book")}</a>
              <a className="btn btn-secondary" href="#praxen">{t("practices")}</a>
            </div>
          </div>
        </div>
        <WeekTable
          rows={practices.map((p) => ({
            id: p.id,
            name: place(p.id),
            address: `${p.address}, ${p.zip} ${p.city}`,
            phone: p.phone,
            hours: p.openingHours,
            hoursText: hoursText(p.openingHours),
          }))}
        />
        <div className={s.key}>
          <span><i className={s.open} />{tw("open")}</span>
          <span><i className={s.arrangement} />{tw("arrangement")}</span>
          <span><i className={s.closed} />{tw("closed")}</span>
          <span>{tw("note")}</span>
        </div>
      </div>
    </section>
  );
}
