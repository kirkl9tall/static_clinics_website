import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/team", {
  de: {
    title: "Unser Ärzteteam",
    description: "Lernen Sie unsere erfahrenen Ärztinnen und Ärzte kennen – Hausarztmedizin, Kardiologie, Urologie und Longevity-Medizin im Netzwerk Praxen Jerumed.",
  },
  en: {
    title: "Our Medical Team",
    description: "Meet our experienced physicians – family medicine, cardiology, urology and longevity medicine across the Praxen Jerumed network.",
  },
});

import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export default async function TeamLayout({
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
          { name: "Team", path: "/team" },
        ])}
      />
      {children}
    </>
  );
}
