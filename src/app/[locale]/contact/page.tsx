"use client";

import { useTranslations } from "next-intl";
import { BoxLinks, Facts, Hero, Items, Section } from "@/components/page/parts";
import { clinics } from "@/data/clinics";
import { CENTRAL_EMAIL, CENTRAL_PHONE } from "@/data/network";
import { HEAD_OFFICE, PRACTICE_IDS } from "@/data/practices";
import { fullAddress } from "@/lib/address";

export default function ContactPage() {
  const t = useTranslations("contact");
  return (
    <>
      <Hero title={t("hero.title")} accent={t("hero.titleHighlight")} lead={t("hero.subtitle")} notice={t("emailNote")} />
      <Section>
        <Facts
          items={[
            { term: t("info.phone"), text: <BoxLinks items={[{ label: CENTRAL_PHONE, tel: CENTRAL_PHONE }]} /> },
            { term: t("info.email"), text: <BoxLinks items={[{ label: CENTRAL_EMAIL, href: `mailto:${CENTRAL_EMAIL}` }]} /> },
            { term: t("info.headOffice"), text: fullAddress(HEAD_OFFICE) },
          ]}
        />
      </Section>
      <Section tint title={t("locations")}>
        <Items
          items={clinics.filter((c) => !c.isComingSoon).map((c) => ({
            title: c.shortName,
            href: `/clinics/${c.slug}`,
            text: fullAddress(c),
            practice: PRACTICE_IDS.find((id) => id === c.id),
            actions: [{ label: c.phone, tel: c.phone }],
          }))}
        />
      </Section>
      <Section title={t("hours.title")} text={t("hours.note")}>
        <BoxLinks items={[{ label: t("hours.link"), href: "/clinics" }]} />
      </Section>
    </>
  );
}
