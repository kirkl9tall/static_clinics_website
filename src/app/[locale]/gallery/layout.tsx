import { createLayoutMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const generateMetadata = createLayoutMetadata("/gallery", {
  de: {
    title: "Galerie & Praxiseinblicke",
    description: "Moderne Praxisräume, Diagnostik und Behandlungsräume der Praxen Jerumed in Zürich, Dübendorf, Winterthur und Wald ZH.",
  },
  en: {
    title: "Clinic Gallery & Facilities",
    description: "Explore our modern clinics, laboratories, and patient rooms across Zurich, Dübendorf, Winterthur, and Wald ZH.",
  },
});

export default async function GalleryLayout({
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
          { name: locale === "en" ? "Gallery" : "Galerie", path: "/gallery" },
        ])}
      />
      {children}
    </>
  );
}
