"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Filter, Hero, Items, Section } from "@/components/page/parts";
import { clinics } from "@/data/clinics";
import { PRACTICE_IDS, practices } from "@/data/practices";
import { useTerm } from "@/i18n/glossary";
import { fullAddress } from "@/lib/address";
import type { Clinic } from "@/types";

const cities = [...new Set(practices.map((p) => p.city))];
const others = clinics.filter((c) => !practices.some((p) => p.id === c.id));

export default function ClinicsPage() {
  const t = useTranslations("clinics");
  const tc = useTranslations("common");
  const term = useTerm();
  const [city, setCity] = useState("all");
  const filtered = practices.filter((c) => city === "all" || c.city === city);

  const toItem = (c: Clinic) => ({
    title: c.name,
    eyebrow: c.isComingSoon ? tc("comingSoon") : undefined,
    href: `/clinics/${c.slug}`,
    text: t(`descriptions.${c.id}` as Parameters<typeof t>[0]),
    note: fullAddress(c),
    practice: PRACTICE_IDS.find((id) => id === c.id),
    points: [
      ...c.services.slice(0, 3).map(term),
      ...(c.services.length > 3 ? [tc("moreServices", { count: c.services.length - 3 })] : []),
    ],
    actions: [
      { label: c.phone, tel: c.phone },
      { label: tc("learnMore"), about: c.name, href: `/clinics/${c.slug}` },
      ...(c.website !== "#" ? [{ label: t("detail.visitWebsite"), about: c.name, href: c.website }] : []),
    ],
  });

  return (
    <>
      <Hero
        eyebrow={t("hero.badge")}
        title={t("hero.title")}
        accent={t("hero.titleHighlight")}
        lead={t("network.subtitle")}
        badges={[t("network.stats.praxen"), t("network.stats.staedte")]}
      />
      <Section>
        <Filter
          label={t("filter.city")}
          options={[{ value: "all", label: t("filter.allCities") }, ...cities.map((c) => ({ value: c, label: c }))]}
          value={city}
          onChange={setCity}
          count={filtered.length === 1 ? t("filter.foundSingle") : t("filter.found", { count: filtered.length })}
        />
        <Items level={2} items={filtered.map(toItem)} />
      </Section>
      <Section tint title={t("detail.otherLocations")}>
        <Items items={others.map(toItem)} />
      </Section>
    </>
  );
}
