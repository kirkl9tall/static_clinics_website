"use client";

import { useTranslations } from "next-intl";
import People from "@/components/page/people";
import { doctors } from "@/data/doctors";
import s from "./home.module.css";

export const TEAM_ORDER = ["rodriguez", "abuawad", "kassar", "alsaaydeh", "bachtsetzis", "zahran"];

export default function Team() {
  const t = useTranslations("home.team");
  return (
    <section className={s.team} id="team">
      <div className="container-wide">
        <h2>{t("title")}</h2>
        <People doctors={TEAM_ORDER.map((id) => doctors.find((d) => d.id === id)!)} />
      </div>
    </section>
  );
}
