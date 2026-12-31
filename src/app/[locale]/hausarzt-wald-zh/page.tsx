import type { Metadata } from "next";
import { Facts, Faq, Hero, Items, PracticeHours, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { practiceOf } from "@/data/practices";
import { fullAddress } from "@/lib/address";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "hausarzt-wald-zh";

const wald = practiceOf("wald");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Family Doctor Wald ZH – Praxis Felsenau"
    : "Hausarzt Wald ZH – Praxis Felsenau Rosenthalstrasse";

  const description = isEn
    ? `Family doctor clinic Praxis Felsenau in Wald ZH (${wald.address}): Primary healthcare, check-ups, acute appointments. Consultations by appointment only.`
    : `Hausarztpraxis Felsenau in Wald ZH (${wald.address}): Medizinische Grundversorgung für Wald & Zürcher Oberland. Sprechstunde nur mit Termin.`;

  const keywords = [
    "Hausarzt Wald ZH",
    "Praxis Felsenau",
    "Praxis Felsenau Wald",
    "Arzt Wald",
    "Ärzte Wald ZH",
    "Arztpraxis Wald ZH",
    "Felsenau Praxis",
    `${wald.address} Wald`,
    "Hausarztpraxis Wald",
    "Gemeinschaftspraxis Wald",
  ];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | Jerumed`,
      description,
      url: `${BASE_URL}/${locale}/${SLUG}`,
      siteName: "Praxen Jerumed",
      locale: isEn ? "en_US" : "de_CH",
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Praxis Felsenau Wald ZH" }],
    },
    alternates: {
      canonical: `${BASE_URL}/${locale}/${SLUG}`,
      languages: {
        de: `${BASE_URL}/de/${SLUG}`,
        "de-CH": `${BASE_URL}/de/${SLUG}`,
        en: `${BASE_URL}/en/${SLUG}`,
        "x-default": `${BASE_URL}/de/${SLUG}`,
      },
    },
  };
}

export default async function HausarztWaldZhPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "Where is Praxis Felsenau located in Wald ZH?",
          answer:
            `Our clinic is centrally situated at ${wald.address} in 8636 Wald ZH, with convenient parking and accessible public transport connections in the Zürcher Oberland region.`,
        },
        {
          question: "Are new patients accepted at Praxis Felsenau Wald?",
          answer:
            "Yes, we are actively welcoming new patients of all ages from Wald ZH, Laupen, Goldingen, Rüti, and surrounding communities for primary family care.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer:
            "Yes. After the consultation you receive prescribed medication directly from our practice pharmacy.",
        },
      ]
    : [
        {
          question: "Wo befindet sich die Praxis Felsenau in Wald ZH?",
          answer:
            `Unsere Praxis liegt zentral an der ${wald.address} in 8636 Wald ZH, gut erreichbar mit öffentlichen Verkehrsmitteln und Parkmöglichkeiten in unmittelbarer Nähe.`,
        },
        {
          question: "Werden in Wald ZH neue Patientinnen und Patienten aufgenommen?",
          answer:
            "Ja, die Praxis Felsenau nimmt gerne neue Patientinnen und Patienten aus Wald ZH, Laupen, Eschenbach, Rüti und dem gesamten Zürcher Oberland auf.",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "Kann ich verordnete Medikamente direkt mitnehmen?",
          answer:
            "Ja. Verordnete Medikamente erhalten Sie nach der Konsultation direkt aus unserer Praxisapotheke.",
        },
      ];

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    {
      name: isEn ? "Praxis Felsenau Wald" : "Hausarzt Wald ZH",
      path: `/${SLUG}`,
    },
  ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/${locale}/${SLUG}#clinic`,
    name: "Hausarztpraxis Felsenau Wald ZH – Praxen Jerumed",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: wald.phone,
    email: wald.email,
    description: isEn
      ? `Family doctor practice Praxis Felsenau in Wald ZH (${wald.address}). Reliable primary care for Wald and Zürcher Oberland.`
      : `Hausarztpraxis Felsenau an der ${wald.address} in Wald ZH. Vertrauensvolle hausärztliche Grundversorgung für Wald und Umgebung.`,
    medicalSpecialty: "GeneralPractice",
    isAcceptingNewPatients: true,
    currenciesAccepted: "CHF",
    paymentAccepted: "KVG Grundversicherung, TWINT, Maestro, Mastercard, Visa, Bar",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: wald.address,
      addressLocality: wald.city,
      postalCode: wald.zip,
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: wald.coordinates.lat,
      longitude: wald.coordinates.lng,
    },
    openingHoursSpecification: openingHoursSpecification(wald.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  return (
    <>
      <JsonLd data={clinicJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={isEn ? "Praxis Felsenau · Wald ZH & Zurich Oberland" : "Praxis Felsenau · Wald ZH & Zürcher Oberland"}
        title={isEn ? "Family Doctor Wald ZH –" : "Hausarzt Wald ZH –"}
        accent="Praxis Felsenau"
        lead={isEn
          ? `Your trusted primary healthcare clinic at ${fullAddress(wald)}. Family medicine, acute consultations by appointment, preventive check-ups and laboratory services for Wald and the Zürcher Oberland.`
          : `Ihre zuverlässige Hausarztpraxis an der ${wald.address} in Wald ZH. Wir bieten ganzheitliche Familienmedizin, Akutbehandlungen, Vorsorgeuntersuchungen und persönliche Betreuung für Wald und das Zürcher Oberland.`}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Online Termin buchen", href: "/book-appointment" },
          { label: wald.phone, tel: wald.phone },
        ]}
      />

      <Section>
        <Facts
          items={[
            { term: fullAddress(wald), text: isEn ? "Central Wald location in Zürcher Oberland" : "Zentral gelegen in Wald ZH mit Parkplätzen vor Ort" },
            { term: isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin", text: <PracticeHours id="wald" /> },
            { term: isEn ? "Billed via basic insurance (KVG)" : "Abrechnung über die Grundversicherung (KVG)", text: isEn ? "New patients warmly welcome" : "Neue Patientinnen und Patienten willkommen" },
          ]}
        />
      </Section>

      <Section
        tint
        title={isEn ? "Medical Services at Praxis Felsenau" : "Leistungen der Praxis Felsenau in Wald ZH"}
        text={isEn ? "Comprehensive medical care from childhood to advanced age." : "Umfassende Betreuung bei akuten und chronischen Erkrankungen für die ganze Familie."}
      >
        <Items
          items={[
            {
              title: isEn ? "Family Medicine & Primary Care" : "Hausärztliche Grundversorgung",
              text: isEn
                ? "Long-term personal physician care for adults and seniors in Wald ZH."
                : "Persönliche hausärztliche Betreuung, Behandlung akuter und chronischer Erkrankungen.",
            },
            {
              title: isEn ? "Preventive Health & Check-ups" : "Vorsorge & Check-ups",
              text: isEn
                ? "Cardiovascular health screenings, cancer prevention, and annual health checks."
                : "Ganzheitliche Gesundheits-Check-ups, Blutdruckkontrollen und Krebsvorsorge.",
            },
            {
              title: isEn ? "Practice Laboratory" : "Praxislabor & Blutanalysen",
              text: isEn
                ? "Fast in-house analysis of blood inflammation markers, cholesterol, and diabetes."
                : "Schnellanalysen vor Ort für Blutwerte, Entzündungsparameter und Blutzuckermessungen.",
            },
            {
              title: isEn ? "Vaccinations & Travel Medicine" : "Impfungen & Reisemedizin",
              text: isEn
                ? "Vaccination reviews according to Swiss schedule, booster shots, and travel advice."
                : "Überprüfung des Impfstatus, Auffrischimpfungen (z.B. Tetanus, Zecken/FSME) und Beratung.",
            },
            {
              title: isEn ? "Driving Fitness Assessments" : "Fahreignungsabklärung (StVA)",
              text: isEn
                ? "Medical driving fitness assessments levels 1 to 3 for the road traffic office (StVA)."
                : "Fahreignungsabklärungen der Stufen 1 bis 3 für das Strassenverkehrsamt Zürich.",
            },
            {
              title: isEn ? "Wound Care & Minor Surgery" : "Wundversorgung & Akutbehandlung",
              text: isEn
                ? "Prompt treatment of cuts, minor burns, sprains, and acute infections."
                : "Fachgerechte Wundversorgung, Verbandswechsel, Nähte und Behandlung kleinerer Verletzungen.",
            },
            {
              title: isEn ? "ECG & Lung Function" : "EKG & Lungenfunktion",
              text: isEn
                ? "Heart check with ECG and lung function tests (spirometry) on site. The cardiologist PD Dr. med. Mohammad Kassar sees patients in Altstetten and Winterthur."
                : "Herzuntersuchung mit EKG und Lungenfunktion (Spirometrie) in der Praxis. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in Altstetten und Winterthur.",
            },
            {
              title: isEn ? "Iron Infusions" : "Eiseninfusionen",
              text: isEn
                ? "Ferritin test in the practice laboratory and medically supervised iron infusions for iron deficiency. Side effects are possible, rarely also severe allergic reactions. Plan about one hour, including at least 30 minutes of observation."
                : "Ferritin-Messung im Praxislabor und ärztlich überwachte Eiseninfusionen bei Eisenmangel. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen. Planen Sie etwa eine Stunde ein, davon mindestens 30 Minuten Beobachtung.",
            },
            {
              title: isEn ? "Ear Irrigation" : "Ohrenspülung",
              text: isEn
                ? "Gentle ear irrigation for blocked ears and ear pressure. If you have sudden hearing loss, please see a doctor immediately."
                : "Schonende Ohrenspülung bei verstopftem Gehörgang und Druckgefühl. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen.",
            },
          ]}
        />
      </Section>

      <Faq headings title={isEn ? "Frequently Asked Questions" : "Häufige Fragen (FAQ)"} items={faqs} />
    </>
  );
}
