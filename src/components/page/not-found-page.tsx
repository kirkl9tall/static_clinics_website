"use client";

import { useTranslations } from "next-intl";
import { Hero } from "./parts";
import { CENTRAL_PHONE } from "@/data/network";

export default function NotFoundPage() {
  const t = useTranslations("notFound");
  return (
    <Hero
      eyebrow="404"
      title={t("title")}
      lead={t("text")}
      actions={[
        { label: t("home"), href: "/" },
        { label: t("practices"), href: "/clinics" },
        { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
      ]}
    />
  );
}
