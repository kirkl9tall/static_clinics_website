import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/clinics", {
  de: {
    title: "Standorte & Hausarztpraxen",
    description: "Jerumed Praxisstandorte in Zürich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH. Öffnungszeiten, Adressen & Termine.",
  },
  en: {
    title: "Medical Clinics & Locations",
    description: "Praxen Jerumed clinic locations in Zurich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH. Opening hours, addresses & appointments.",
  },
});

import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export default async function ClinicsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: "Home", path: "" },
          { name: locale === "en" ? "Clinics" : "Standorte", path: "/clinics" },
        ])}
      />
      {children}
    </>
  );
}
