import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/services", {
  de: {
    title: "Medizinische Leistungen: Notfall ohne Termin, Eisenzentrum, Urologie & Allgemeinmedizin",
    description: "Umfassende medizinische Leistungen bei Praxen Jerumed: Walk-in Notfallpraxis ohne Voranmeldung, Eisenzentrum Zürich & Dübendorf, professionelle Ohrenreinigung (Ear Wax Removal), Urologie, Digitales Röntgen, hauseigene Apotheke und Ästhetische Medizin.",
  },
  en: {
    title: "Medical Services: Walk-In Urgent Care, Iron Centre, Ear Wax Removal & Urology",
    description: "Medical services at Praxen Jerumed: Walk-in clinics without appointment, Iron Centre Zurich, professional ear wax removal & cleaning, urology, digital X-ray, in-house pharmacy, and aesthetic medicine in Zurich & Switzerland.",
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
