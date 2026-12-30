"use client";

import { useTranslations } from "next-intl";
import { BoxLinks, Hero, Items, Section } from "@/components/page/parts";
import { practices } from "@/data/practices";
import { fullAddress } from "@/lib/address";
import { MEDESTHEC_CONTACT_URL } from "@/lib/booking";

// Old links with ?clinic=, ?service= or ?doctor= still open this page; the parameters are ignored.
export default function BookAppointmentPage() {
  const t = useTranslations("booking");
  const td = useTranslations("clinics.detail");
  return (
    <>
      <Hero
        eyebrow={t("badge")}
        title={t("title")}
        lead={t("subtitle")}
        actions={[{ label: t("button"), book: true }]}
        info={t("appointmentOnly")}
      />
      <Section tint title={t("practicesTitle")}>
        <Items
          items={practices.map((p) => ({
            title: p.name,
            text: fullAddress(p),
            practice: p.id,
            hours: td("openingHours"),
            actions: [
              { label: p.phone, tel: p.phone },
              ...(p.urologyPhone ? [{ label: `${p.urologyPhone} (${t("urology")})`, tel: p.urologyPhone }] : []),
            ],
          }))}
        />
      </Section>
      <Section title="MedEsthec" text={t("medesthec")}>
        <BoxLinks items={[{ label: t("medesthecLink"), href: MEDESTHEC_CONTACT_URL }]} />
      </Section>
    </>
  );
}
