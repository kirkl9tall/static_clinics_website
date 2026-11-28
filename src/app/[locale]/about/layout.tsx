import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/about", {
  de: {
    title: "Über uns",
    description: "Praxen Jerumed – ein wachsendes Netzwerk von Arztpraxen in der Schweiz mit dem Ziel, hochwertige, patientenorientierte Medizin in der Region zugänglich zu machen.",
  },
  en: {
    title: "About Us",
    description: "Praxen Jerumed – a growing network of medical practices in Switzerland dedicated to providing high-quality, patient-centred healthcare across the region.",
  },
});

import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export default async function AboutLayout({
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
          { name: locale === "en" ? "About Us" : "Über uns", path: "/about" },
        ])}
      />
      {children}
    </>
  );
}
