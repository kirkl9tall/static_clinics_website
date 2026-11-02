import { createLayoutMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const generateMetadata = createLayoutMetadata("/book-appointment", {
  de: {
    title: "Termin buchen",
    description: "Buchen Sie Ihren Arzttermin bei Praxen Jerumed online – in Zürich Altstetten, Seefeld, Dübendorf, Winterthur, Wald ZH oder Zug. KVG anerkannt.",
  },
  en: {
    title: "Book an Appointment",
    description: "Book your medical appointment online with Praxen Jerumed in Zurich, Dübendorf, Winterthur, Wald or Zug. Covered by Swiss health insurance (KVG).",
  },
});

export default async function BookAppointmentLayout({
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
          { name: locale === "en" ? "Appointment" : "Termin buchen", path: "/book-appointment" },
        ])}
      />
      {children}
    </>
  );
}
