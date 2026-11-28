import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/services", {
  de: {
    title: "Medizinische Leistungen",
    description: "Medizinische Leistungen bei Praxen Jerumed: Hausarztmedizin, Akutsprechstunde & Notfalltermine, Eisenzentrum, Ohrenspülung, Urologie & Labor. KVG.",
  },
  en: {
    title: "Medical Services & Treatments",
    description: "Medical services at Praxen Jerumed: Primary care, walk-in urgent care, iron center, ear wax removal, urology, and on-site lab tests.",
  },
});

import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export default async function ServicesLayout({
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
          { name: locale === "en" ? "Services" : "Leistungen", path: "/services" },
        ])}
      />
      {children}
    </>
  );
}
