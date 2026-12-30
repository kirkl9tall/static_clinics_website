"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useTerm } from "@/i18n/glossary";
import { Link } from "@/navigation";
import { PRACTICE_IDS } from "@/data/practices";
import type { Doctor } from "@/types";
import s from "./page.module.css";

/** Photos in public/images/team, 760 px wide. */
export const teamPhoto = (id: string) => `/images/team/${id}.webp`;

/** Doctors with photo, title, practices and languages. Used on every page that shows doctors. */
export default function People({ doctors, level: H = "h3" }: { doctors: Doctor[]; level?: "h2" | "h3" }) {
  const t = useTranslations("home.team");
  const td = useTranslations("doctors");
  const place = useTranslations("home.places");
  const tc = useTranslations("common");
  const term = useTerm();
  return (
    <ul className={s.people}>
      {doctors.map((d) => {
        const at = PRACTICE_IDS.filter((id) => d.clinicIds.includes(id));
        return (
          <li key={d.id}>
            <Link href={`/team/${d.slug}`}>
              <Image src={teamPhoto(d.id)} alt={tc("profilePhoto", { name: `${d.name}, ${term(d.specialty)}` })} width={760} height={798} />
              <H className={s.peopleName}>{d.name}</H>
            </Link>
            <p className={s.role}>{td(`${d.id}.title`)}</p>
            <p>{at.length === PRACTICE_IDS.length ? t("allPractices") : at.map((id) => place(id)).join(", ")}</p>
            <p className={s.languages}>{d.languages.map(term).join(", ")}</p>
          </li>
        );
      })}
    </ul>
  );
}
