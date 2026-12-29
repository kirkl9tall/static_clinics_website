"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Cta, Filter, Hero, Items, Section } from "@/components/page/parts";
import { serviceCategories, services } from "@/data/services";
import { messageKey } from "@/lib/message-key";

export default function ServicesPage() {
  const t = useTranslations("services");
  const [category, setCategory] = useState("all");
  const filtered = services.filter((s) => category === "all" || s.category === category);

  return (
    <>
      <Hero eyebrow={t("hero.badge")} title={t("hero.title")} accent={t("hero.titleHighlight")} lead={t("hero.subtitle")} />
      <Section>
        <Filter
          label={t("hero.titleHighlight")}
          options={[{ value: "all", label: t("filterAll") }, ...serviceCategories.map((c) => ({ value: c, label: t(`categories.${c}`) }))]}
          value={category}
          onChange={setCategory}
        />
        <Items
          level={2}
          items={filtered.map((s) => {
            const key = `items.${messageKey(s.id)}`;
            const name = t(`${key}.name`);
            const count = s.clinicIds.length;
            return {
              eyebrow: t(`categories.${s.category}`),
              title: name,
              href: `/services/${s.slug}`,
              text: t(`${key}.shortDescription`),
              points: (t.raw(`${key}.features`) as string[]).slice(0, 3),
              note: `${count} ${t(count === 1 ? "detail.clinic" : "detail.clinics")}`,
              actions: [{ label: t("detail.learnMore"), about: name, href: `/services/${s.slug}` }],
            };
          })}
        />
      </Section>
      <Cta title={t("cta.title")} text={t("cta.subtitle")} actions={[{ label: t("cta.button"), href: "/contact" }]} />
    </>
  );
}
