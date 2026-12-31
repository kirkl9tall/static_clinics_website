import type { Metadata } from "next";
import { Block, Checks, Facts, Faq, Hero, Items, Photo, PracticeHours, Section, Split } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { AERZTEFON } from "@/data/network";
import { practiceOf } from "@/data/practices";
import { fullAddress } from "@/lib/address";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "akuttermin-winterthur";

const winterthur = practiceOf("winterthur");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Acute Appointment Winterthur – Family Practice"
    : "Akuttermin Winterthur – Hausarztpraxis";

  const description = isEn
    ? `Acute symptoms in Winterthur? Consultations by appointment only at ${winterthur.address} – we look for an appointment as soon as possible, if possible on the same day.`
    : `Akute Beschwerden in Winterthur? Sprechstunde nur mit Termin an der ${winterthur.address} – wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag.`;

  const keywords = [
    "Akuttermin Winterthur",
    "Akutsprechstunde Winterthur",
    "Arzttermin Winterthur",
    "Acute appointment Winterthur",
    "Hausarztpraxis Winterthur",
    "Eichgutpraxis Winterthur",
    `${winterthur.address} Winterthur`,
    "Dipl. Arzt Awad Abuawad Winterthur",
    "Hausarzt Winterthur",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Winterthur" }],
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

export default async function AkutterminWinterthurPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How do I get an acute appointment in Winterthur?",
          answer:
            `Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Call ${winterthur.phone} or book online. Outside opening hours, call AERZTEFON on ${AERZTEFON} in the canton of Zurich, or 144 if life is in danger.`,
        },
        {
          question: "Which doctors work in Winterthur?",
          answer:
            `The doctors in Winterthur are Dipl. Arzt Awad Abuawad (general practitioner), PD Dr. med. Mohammad Kassar (specialist in cardiology, Privatdozent) and Dr. med. Jamil Alsaaydeh (specialist in urology FMH). The urology phone number is ${winterthur.urologyPhone}.`,
        },
        {
          question: "Which acute symptoms are treated?",
          answer:
            "We treat sudden respiratory infections, high fever, acute stomach or bladder pain, minor wound suturing and care, tick bites and ear pain, and provide sick notes and rapid lab analyses.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "Is there a practice pharmacy in Winterthur?",
          answer:
            "There is no practice pharmacy in Winterthur. You receive a prescription after the consultation.",
        },
      ]
    : [
        {
          question: "Wie erhalte ich in Winterthur einen Akuttermin?",
          answer:
            `Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Rufen Sie ${winterthur.phone} an oder buchen Sie online. Ausserhalb der Öffnungszeiten erreichen Sie im Kanton Zürich das AERZTEFON unter ${AERZTEFON}, bei Lebensgefahr wählen Sie 144.`,
        },
        {
          question: "Welche Ärzte sind in Winterthur tätig?",
          answer:
            `In Winterthur sind Dipl. Arzt Awad Abuawad (Praktischer Arzt), PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie, Privatdozent) und Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) tätig. Die Urologie erreichen Sie unter ${winterthur.urologyPhone}.`,
        },
        {
          question: "Welche akuten Beschwerden werden behandelt?",
          answer:
            "Wir behandeln akute Infekte, Fieber, Blasenentzündungen, Schnitt- und Schürfwunden, Ohrenschmerzen, Zeckenbisse und Rückenschmerzen und stellen Arbeitsunfähigkeitszeugnisse (AUZ) aus.",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "Gibt es in Winterthur eine Praxisapotheke?",
          answer:
            "In Winterthur gibt es keine Praxisapotheke. Sie erhalten nach der Konsultation ein Rezept.",
        },
      ];

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    {
      name: isEn ? "Acute Appointment Winterthur" : "Akuttermin Winterthur",
      path: `/${SLUG}`,
    },
  ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/${locale}/${SLUG}#clinic`,
    name: "Hausarztpraxis Winterthur",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: winterthur.phone,
    email: winterthur.email,
    description: isEn
      ? `Family practice in Winterthur (Eichgutpraxis, ${winterthur.address}). Consultations by appointment only, acute appointments as soon as possible.`
      : `Hausarztpraxis in Winterthur (Eichgutpraxis, ${winterthur.address}). Sprechstunde nur mit Termin, Akuttermine so rasch wie möglich.`,
    medicalSpecialty: ["GeneralPractice", "Cardiovascular", "Urology"],
    isAcceptingNewPatients: true,
    currenciesAccepted: "CHF",
    paymentAccepted: "KVG Grundversicherung, TWINT, Maestro, Mastercard, Visa, Bar",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: winterthur.address,
      addressLocality: winterthur.city,
      postalCode: winterthur.zip,
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: winterthur.coordinates.lat,
      longitude: winterthur.coordinates.lng,
    },
    openingHoursSpecification: openingHoursSpecification(winterthur.openingHours),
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
        eyebrow={isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin"}
        title={isEn ? "Acute Appointment Winterthur –" : "Akuttermin Winterthur –"}
        accent={isEn ? "Eichgutpraxis" : "Eichgutpraxis Zentrum"}
        lead={isEn
          ? `Acute symptoms? At Hausarztpraxis Winterthur (Eichgutpraxis, ${winterthur.address}) we look for an appointment as soon as possible, if possible on the same day. Primary care, wound care, laboratory & lung function tests.`
          : `Akute Beschwerden? In der Hausarztpraxis Winterthur (Eichgutpraxis, ${winterthur.address}) suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Hausärztliche Grundversorgung, Wundversorgung, Labor & Lungenfunktion.`}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Online Termin buchen", href: "/book-appointment" },
          { label: winterthur.phone, tel: winterthur.phone },
        ]}
      />

      <Section>
        <Facts
          items={[
            { term: fullAddress(winterthur), text: isEn ? "Central location near Winterthur main station" : "Zentral gelegen, wenige Gehminuten vom HB Winterthur" },
            { term: isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin", text: <PracticeHours id="winterthur" /> },
            { term: isEn ? "Billed via basic insurance (KVG)" : "Abrechnung über die Grundversicherung (KVG)", text: isEn ? "You pay deductible and co-payment · New patients welcome" : "Sie bezahlen Franchise und Selbstbehalt · Neue Patienten willkommen" },
          ]}
        />
      </Section>

      <Section
        tint
        title={isEn ? "Acute & Primary Care in Winterthur" : "Akute Beschwerden & Grundversorgung in Winterthur"}
        text={isEn
          ? "Medical help for acute symptoms and long-term primary care – by appointment."
          : "Medizinische Hilfe bei akuten Beschwerden sowie langfristige hausärztliche Betreuung – mit Termin."}
      >
        <Items
          items={[
            {
              title: isEn ? "Acute Illnesses & Infections" : "Akute Infekte & Schmerzen",
              text: isEn
                ? "Rapid assessment of fever, bronchitis, tonsillitis, flu-like symptoms, and abdominal pain."
                : "Rasche Abklärung von Atemwegsinfekten, Fieber, Blasenentzündungen und Magen-Darm-Beschwerden.",
            },
            {
              title: isEn ? "Lung Function (Spirometry)" : "Lungenfunktion (Spirometrie)",
              text: isEn
                ? "Lung function tests on site, for example for asthma and COPD."
                : "Lungenfunktionsprüfung in der Praxis, zum Beispiel bei Asthma und COPD.",
            },
            {
              title: isEn ? "Wound Care & Minor Trauma" : "Wundversorgung & Kleinchirurgie",
              text: isEn
                ? "Disinfection, wound closure (sutures, medical glue), bandage changes, and tetanus updates."
                : "Schnitt-, Riss- und Schürfwunden, Nähte, Verbände, Fremdkörperentfernung und Tetanusimpfung.",
            },
            {
              title: isEn ? "Rapid Point-of-Care Lab" : "Praxiseigenes Schnelllabor",
              text: isEn
                ? "Instant blood tests (CRP, blood count, glucose, cardiac markers) and urinalysis within minutes."
                : "Sofortbefunde für Entzündungswerte (CRP), Blutbild, Blutzucker, Streptokokken und Urinstatus.",
            },
            {
              title: isEn ? "Sick Notes & Medical Certificates" : "Arbeitsunfähigkeitszeugnis (AUZ)",
              text: isEn
                ? "Professional doctor certification for employers, universities, and insurance."
                : "Ärztliche Bescheinigungen für Arbeitgeber, Schulen und Versicherungen nach Konsultation.",
            },
            {
              title: isEn ? "Family Doctor & Long-term Care" : "Hausarzt-Grundversorgung",
              text: isEn
                ? "Continuous primary healthcare for adults, chronic condition management, and medication reviews."
                : "Persönliche hausärztliche Betreuung, Behandlung chronischer Erkrankungen und Vorsorgeuntersuchungen.",
            },
            {
              title: isEn ? "Heart Check with ECG" : "Herzuntersuchung mit EKG",
              text: isEn
                ? "ECG on site. The cardiologist PD Dr. med. Mohammad Kassar sees patients in Altstetten and Winterthur."
                : "EKG in der Praxis. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in Altstetten und Winterthur.",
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

      <Split side={<Photo id="abuawad" alt={isEn ? "Dipl. Arzt Awad Abuawad – General Practitioner" : "Dipl. Arzt Awad Abuawad – Praktischer Arzt"} />}>
        <Block
          eyebrow={isEn ? "Your doctor in Winterthur" : "Ihr Arzt in Winterthur"}
          title="Dipl. Arzt Awad Abuawad"
          text={isEn
            ? "General practitioner (Praktischer Arzt). Consultations in German and Arabic. Cardiology with PD Dr. med. Mohammad Kassar and urology with Dr. med. Jamil Alsaaydeh are also available in Winterthur."
            : "Praktischer Arzt. Sprechstunde auf Deutsch und Arabisch. In Winterthur gibt es ausserdem Kardiologie mit PD Dr. med. Mohammad Kassar und Urologie mit Dr. med. Jamil Alsaaydeh."}
        >
          <Checks
            items={isEn
              ? ["General Practitioner", `Urology: ${winterthur.urologyPhone}`, "Languages: German, Arabic"]
              : ["Praktischer Arzt", `Urologie: ${winterthur.urologyPhone}`, "Sprachen: Deutsch, Arabisch"]}
          />
        </Block>
      </Split>

      <Faq tint headings title={isEn ? "Frequently Asked Questions" : "Häufige Fragen (FAQ)"} items={faqs} />
    </>
  );
}
