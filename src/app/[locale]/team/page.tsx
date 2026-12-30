"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Cta, Filter, Hero, Section } from "@/components/page/parts";
import People from "@/components/page/people";
import { doctors, specialties } from "@/data/doctors";

const specialtyKeys: Record<string, "hausarztmedizin" | "kardiologie" | "urologie" | "longevity"> = {
  "Hausarztmedizin": "hausarztmedizin",
  "Kardiologie": "kardiologie",
  "Urologie": "urologie",
  "Prävention & Longevity-Medizin": "longevity",
};

export default function TeamPage() {
  const t = useTranslations("team");
  const [specialty, setSpecialty] = useState("all");

  return (
    <>
      <Hero eyebrow={t("hero.badge")} title={t("hero.title")} accent={t("hero.titleHighlight")} lead={t("hero.subtitle")} />
      <Section>
        <Filter
          label={t("filter.allSpecialties")}
          options={[
            { value: "all", label: t("filter.allSpecialties") },
            ...specialties.map((s) => ({ value: s, label: specialtyKeys[s] ? t(`specialties.${specialtyKeys[s]}`) : s })),
          ]}
          value={specialty}
          onChange={setSpecialty}
        />
        <People level="h2" doctors={doctors.filter((d) => specialty === "all" || d.specialty === specialty)} />
      </Section>
      <Cta title={t("cta.title")} text={t("cta.subtitle")} actions={[{ label: t("cta.button"), href: "/contact" }]} />
    </>
  );
}
