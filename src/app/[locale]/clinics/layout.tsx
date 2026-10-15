import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/clinics", {
  de: {
    title: "Hausarztpraxen & Ärztezentren in Zürich, Dübendorf, Winterthur, Wald & Zug",
    description: "Entdecken Sie die Jerumed-Praxisstandorte: Hausarztpraxis Altstetten (Badenerstrasse 621), Seefeld (Seefeldstrasse 187), Dübendorf (Walk-in Notfall ohne Termin), Winterthur (Eichgutpraxis), Praxis Felsenau Wald und UroHealth Zug. Neue Patienten willkommen!",
  },
  en: {
    title: "Medical Clinics & Family Doctor Practices in Zurich, Dübendorf, Winterthur & Zug",
    description: "Explore Praxen Jerumed clinics: General practice in Zurich Altstetten & Seefeld, Dübendorf walk-in clinic without appointment, Winterthur, Wald, and UroHealth Center Zug. English-speaking staff.",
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
