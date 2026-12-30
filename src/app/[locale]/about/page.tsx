"use client";

import { useTranslations } from "next-intl";
import { Cta, Hero, Items, Section } from "@/components/page/parts";
import { practices } from "@/data/practices";

const values = ["patientFirst", "excellence", "innovation", "integration"] as const;

export default function AboutPage() {
  const t = useTranslations("about");
  return (
    <>
      <Hero
        eyebrow={t("hero.badge")}
        title={t("hero.title")}
        accent={t("hero.titleHighlight")}
        lead={t("hero.subtitle")}
        badges={[
          `${practices.length} ${t("stats.practices")}`,
          `${new Set(practices.map((p) => p.city)).size} ${t("stats.cities")}`,
        ]}
      />
      <Section>
        <Items
          cols={2}
          level={2}
          items={[
            { title: t("mission.title"), text: t("mission.description") },
            { title: t("vision.title"), text: t("vision.description") },
          ]}
        />
      </Section>
      <Section tint eyebrow={t("values.badge")} title={t("values.title")} text={t("values.subtitle")}>
        <Items cols={4} items={values.map((v) => ({ title: t(`values.${v}.title`), text: t(`values.${v}.description`) }))} />
      </Section>
      <Cta title={t("teamCta.title")} text={t("teamCta.subtitle")} actions={[{ label: t("teamCta.button"), href: "/team" }]} />
    </>
  );
}
