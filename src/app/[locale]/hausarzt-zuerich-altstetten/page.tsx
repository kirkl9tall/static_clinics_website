import type { Metadata } from "next";
import { Block, Cta, Facts, Faq, Hero, Items, PracticeLine, Section, Split, Visit } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "hausarzt-zuerich-altstetten";

const altstetten = practiceOf("altstetten");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Family Doctor Zurich Altstetten – Badenerstrasse"
    : "Hausarzt Zürich Altstetten – Praxis Badenerstrasse";

  const description = isEn
    ? `Family doctor in Zurich Altstetten (${altstetten.address}): General internal medicine, cardiology, urology, laboratory, ECG & pharmacy. By appointment only.`
    : `Hausarztpraxis Zürich Altstetten (${altstetten.address}): Innere Medizin, Kardiologie, Urologie, Praxislabor, EKG & Apotheke. Nur mit Termin.`;

  const keywords = [
    "Hausarztpraxis Altstetten",
    "Hausarzt Altstetten",
    "Hausarzt Zürich Altstetten",
    "Arztpraxis Altstetten",
    "Praxis Altstetten",
    "Gemeinschaftspraxis Altstetten",
    "Arzt Altstetten",
    `${altstetten.address} Zürich`,
    "Hausarzt 8048 Zürich",
    "Akuttermin Altstetten",
    "Kardiologie Altstetten",
    "Urologie Altstetten",
    "Apotheke Altstetten",
    "Dipl. Arzt Awad Abuawad",
    "PD Dr. med. Mohammad Kassar",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Zürich Altstetten" }],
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

export default async function HausarztAltstettenPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How do I get an acute appointment in Zurich Altstetten?",
          answer:
            `Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Call ${altstetten.phone} or book online.`,
        },
        {
          question: "Which health insurances are accepted at the Altstetten practice?",
          answer:
            "We accept all compulsory Swiss statutory health insurance providers (KVG / basic insurance) across all care models (Telmed, HMO, Family Doctor model, and Standard free choice) as well as supplementary insurances and international travel health insurances.",
        },
        {
          question: "What diagnostic equipment is available on-site in Altstetten?",
          answer:
            "Our practice has its own laboratory (blood count, CRP, ferritin, troponin), resting and exercise ECG, 24h blood pressure monitoring, lung function tests (spirometry) and an in-house pharmacy. X-ray: assessment & referral.",
        },
        {
          question: "Which doctors work at Hausarztpraxis Altstetten?",
          answer:
            "The doctors in Altstetten are Dr. med. (RO) Saskia Rodriguez (general practitioner), Dipl. Arzt Awad Abuawad (general practitioner), Dr. med. Amin Zahran (specialist in general internal medicine), PD Dr. med. Mohammad Kassar (specialist in cardiology, Privatdozent), Dr. med. Jamil Alsaaydeh (specialist in urology FMH) and Dr. med. (CY) Christos Sergios Bachtsetzis (physician, prevention & longevity medicine).",
        },
        {
          question: "How do I reach the practice by public transport or car?",
          answer:
            `We are located directly at ${altstetten.address}, 8048 Zurich. Tram 2 stops right nearby at 'Kappeli' or 'Bachmattstrasse', Bus 31 stops at 'Micafil', and Zurich-Altstetten train station is just a 5-minute walk. Dedicated patient parking is available directly in front of the building.`,
        },
      ]
    : [
        {
          question: "Wie erhalte ich in Zürich Altstetten einen Akuttermin?",
          answer:
            `Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Rufen Sie ${altstetten.phone} an oder buchen Sie online.`,
        },
        {
          question: "Werden alle Krankenkassen (Grundversicherung KVG) akzeptiert?",
          answer:
            "Ja. Wir behandeln Patientinnen und Patienten aller Schweizer Krankenkassen (Grundversicherung KVG nach TARDOC) sowie aller Versicherungsmodelle (Hausarztmodell, Telmed, HMO und freie Arztwahl).",
        },
        {
          question: "Welche Diagnostik und Untersuchungen sind direkt vor Ort möglich?",
          answer:
            "Unsere Praxis verfügt über ein eigenes Labor (Blutbild, CRP, Ferritin, Troponin), Ruhe- und Belastungs-EKG, 24h-Blutdruckmessung, Lungenfunktionstest (Spirometrie) sowie eine hauseigene Apotheke. Röntgen: Abklärung & Zuweisung.",
        },
        {
          question: "Welche Ärztinnen und Ärzte sind in der Hausarztpraxis Altstetten tätig?",
          answer:
            "In Altstetten sind Dr. med. (RO) Saskia Rodriguez (Praktische Ärztin), Dipl. Arzt Awad Abuawad (Praktischer Arzt), Dr. med. Amin Zahran (Facharzt für Allgemeine Innere Medizin), PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie, Privatdozent), Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) und Dr. med. (CY) Christos Sergios Bachtsetzis (Arzt, Prävention & Longevity-Medizin) tätig.",
        },
        {
          question: "Wie erreiche ich die Praxis mit ÖV oder Auto in Zürich Altstetten?",
          answer:
            `Die Praxis liegt verkehrsgünstig an der ${altstetten.address} (8048 Zürich). Mit dem Tram 2 erreichen Sie uns über die Haltestellen 'Bachmattstrasse' oder 'Kappeli', mit dem Bus 31 via 'Micafil'. Der Bahnhof Zürich Altstetten ist nur wenige Gehminuten entfernt. Eigene Besucherparkplätze stehen direkt vor der Praxis zur Verfügung.`,
        },
      ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/de/${SLUG}#clinic`,
    name: "Hausarztpraxis Zürich Altstetten – Praxen Jerumed",
    alternateName: `Hausarztpraxis Altstetten ${altstetten.address}`,
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: intlPhone(altstetten.phone),
    email: altstetten.email,
    image: `${BASE_URL}/praxen-jerumed.png`,
    description:
      `Hausärztliche Grundversorgung, Kardiologie, Urologie, Praxislabor und hauseigene Apotheke an der ${altstetten.address} in 8048 Zürich. Sprechstunde nur mit Termin.`,
    isAcceptingNewPatients: true,
    medicalSpecialty: ["GeneralPractice", "Cardiovascular", "Urology"],
    address: {
      "@type": "PostalAddress",
      streetAddress: altstetten.address,
      addressLocality: altstetten.city,
      postalCode: altstetten.zip,
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: altstetten.coordinates.lat,
      longitude: altstetten.coordinates.lng,
    },
    openingHoursSpecification: openingHoursSpecification(altstetten.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    { name: isEn ? "Family Doctor Zurich Altstetten" : "Hausarzt Zürich Altstetten", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={clinicJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={`Zürich Altstetten (Kreis 9) · ${altstetten.address}`}
        title={isEn ? "Family Doctor" : "Hausarztpraxis"}
        accent={isEn ? "Zurich Altstetten" : "Zürich Altstetten"}
        lead={isEn
          ? `Your family practice at ${altstetten.address} in Zurich Altstetten. General internal medicine, cardiology, urology, laboratory and in-house pharmacy under one roof. New patients with any Swiss health insurance (KVG) are welcome. Consultations by appointment only.`
          : `Ihre verlässliche Hausarztpraxis und Akutversorgung an der ${altstetten.address} in Zürich Altstetten. Allgemeine Innere Medizin, Kardiologie, Urologie, Praxislabor und hauseigene Apotheke unter einem Dach. Neue Patientinnen und Patienten aller Krankenkassen (KVG) willkommen. Sprechstunde nur mit Termin.`}
        badges={isEn
          ? ["All Swiss Insurances (KVG/VVG)", "By appointment only", "Direct In-House Pharmacy"]
          : ["Alle Krankenkassen (KVG/VVG)", "Nur mit Termin", "Hauseigene Apotheke vor Ort"]}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Termin online buchen", book: true },
          { label: altstetten.phone, tel: altstetten.phone },
        ]}
        info={<PracticeLine id="altstetten" />}
      />

      <Section
        tint
        eyebrow={isEn ? "Clinical Services in Zurich Kreis 9" : "Leistungsspektrum Zürich Kreis 9"}
        title={isEn ? "Comprehensive Healthcare for You and Your Family" : "Umfassende Grundversorgung & Fachärzte unter einem Dach"}
        text={isEn
          ? "At our Altstetten practice, we combine general family medicine with specialized internal medicine, cardiology, on-site diagnostic technology, and direct medication dispensing."
          : "In unserer Hausarztpraxis Altstetten verbinden wir die persönliche, kontinuierliche Betreuung der Allgemeinmedizin mit kardiologischer Facharztkompetenz, modernster apparativer Diagnostik und sofortiger Medikamentenabgabe."}
      >
        <Items
          items={[
            {
              title: isEn ? "Family Medicine & General Practice" : "Hausärztliche Grundversorgung",
              text: isEn
                ? "Care for chronic illnesses (diabetes, hypertension, asthma), annual health check-ups, preventive screenings, vaccination advice, and travel medicine."
                : "Diagnostik und Therapie akuter sowie chronischer Erkrankungen (Bluthochdruck, Diabetes, Asthma), Vorsorgeuntersuchungen, Check-ups, Impfberatung und Reisemedizin.",
              points: ["Hausarztmodell & KVG anerkannt", "Fahreignungsabklärung StVA (Stufe 1 & 2)"],
            },
            {
              title: isEn ? "Acute Consultations by Appointment" : "Akutsprechstunde mit Termin",
              text: isEn
                ? "Care for acute infections, fever, gastrointestinal symptoms, minor burns, sprains, and cut wounds requiring stitches or dressings. We look for an appointment as soon as possible, if possible on the same day."
                : "Ärztliche Versorgung bei akuten Schmerzen, Infekten, Magen-Darm-Beschwerden, Wundversorgung, Nähten und kleineren Verletzungen. Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag.",
              points: ["Schnittwunden & chirurgische Verbände", "Sofortige Laboranalyse vor Ort"],
            },
            {
              title: isEn ? "Cardiology (PD Dr. med. Kassar)" : "Kardiologie (PD Dr. med. Kassar)",
              text: isEn
                ? "Cardiovascular examinations by PD Dr. med. Mohammad Kassar: resting and stress ECG, cardiac risk assessment, arrhythmia diagnosis, and hypertension control."
                : "Kardiologie durch PD Dr. med. Mohammad Kassar: Ruhe- und Belastungs-EKG, Herzrhythmusstörungen, Abklärung von Herzgeräuschen, KHK und Herzinsuffizienz.",
              points: ["Ergometrie & 24h-Blutdruckmonitoring", "Kardiovaskuläre Risiko-Checks"],
            },
            {
              title: isEn ? "Function Diagnostics" : "Funktionsdiagnostik",
              text: isEn
                ? "Basic cardiac and pulmonary diagnostics on site: resting and long-term ECG and spirometry. X-ray: assessment & referral."
                : "Kardiologische und pulmonale Basisdiagnostik direkt vor Ort: Ruhe- und Langzeit-EKG sowie Spirometrie. Röntgen: Abklärung & Zuweisung.",
              points: ["Sofortbefunde während der Konsultation", isEn ? "X-ray: assessment & referral" : "Röntgen: Abklärung & Zuweisung"],
            },
            {
              title: isEn ? "Iron Deficiency Clinic & Infusions" : "Eisenzentrum & Infusionen",
              text: isEn
                ? "Targeted blood ferritin analysis and medically supervised intravenous iron infusions (Ferinject) for rapid recovery from chronic fatigue, brain fog, and iron depletion."
                : "Fundierte Ferritin-Diagnostik im Praxislabor und ärztlich überwachte intravenöse Ferinject-Infusionen bei Erschöpfung, Haarausfall und chronischem Eisenmangel.",
              points: ["KVG-anerkannt bei Indikation", "Schmerzfreie Kurzinfusion im Ruheraum"],
            },
            {
              title: isEn ? "In-House Practice Pharmacy" : "Hauseigene Apotheke vor Ort",
              text: isEn
                ? "Prescription and OTC medications dispensed immediately following your medical consultation. No need to look for an external pharmacy when you feel unwell."
                : "Direkte Abgabe aller verordneten Medikamente direkt nach dem Arztgespräch. Sie erhalten Antibiotika, Schmerzmittel und Dauermedikation sofort vor Ort mit.",
              points: ["Direkte Abrechnung mit der Krankenkasse", "Persönliche Einnahmeberatung"],
            },
          ]}
        />
      </Section>

      <Section
        eyebrow={isEn ? "Doctors at the practice" : "Ärzte in der Praxis"}
        title={isEn ? "Your Doctors in Zurich Altstetten" : "Ihre behandelnden Ärzte in Zürich Altstetten"}
      >
        <Items
          cols={2}
          items={[
            {
              title: "Dipl. Arzt Awad Abuawad",
              sub: isEn ? "General Practitioner (Praktischer Arzt)" : "Praktischer Arzt",
              text: isEn
                ? "Dipl. Arzt Awad Abuawad looks after patients in primary care. Consultations are held in German and Arabic (طبيب عربي في زيورخ)."
                : "Dipl. Arzt Awad Abuawad betreut Patientinnen und Patienten in der hausärztlichen Grundversorgung. Die Sprechstunde findet auf Deutsch und Arabisch statt (طبيب عربي في زيورخ).",
              points: ["Schwerpunkte: Akutmedizin, Chronikerbetreuung, Vorsorgeuntersuchungen, Fahreignungsabklärung.", "Sprachen: Deutsch, Arabisch"],
            },
            {
              title: "PD Dr. med. Mohammad Kassar",
              sub: isEn ? "Specialist in Cardiology, Privatdozent" : "Facharzt für Kardiologie, Privatdozent",
              text: isEn
                ? `PD Dr. med. Mohammad Kassar carries out cardiovascular diagnostics directly at ${altstetten.address}.`
                : `PD Dr. med. Mohammad Kassar führt Herz-Kreislauf-Diagnostik direkt an der ${altstetten.address} durch.`,
              points: ["Schwerpunkte: Kardiologie, Bluthochdruck, Herzrhythmusstörungen, Ergometrie.", "Sprachen: Deutsch, Arabisch, Englisch"],
            },
          ]}
        />
      </Section>

      <Split
        tint
        side={
          <Visit
            id="altstetten" title="Hausarztpraxis Zürich Altstetten" area="Kreis 9"
            hoursTitle={isEn ? "Opening hours:" : "Öffnungszeiten:"}
            note={isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin"}
            route="Google Maps Route öffnen"
          />
        }
      >
        <Block
          eyebrow={isEn ? "Directions & Accessibility" : "Standort & Anreise"}
          title={isEn ? "Easy Access in Zurich Altstetten" : `Optimal erreichbar an der ${altstetten.address}`}
          text={isEn
            ? "Our practice is centrally located in Zurich Kreis 9 between Altstetten and Albisrieden. The practice is wheelchair accessible (barrier-free) with elevator access."
            : `Unsere Praxis liegt im Herzen von Zürich Altstetten (Kreis 9) an der ${altstetten.address}, optimal angebunden an den öffentlichen Nahverkehr und das Zürcher Strassennetz. Die Praxisräume sind rollstuhlgängig und barrierefrei.`}
        >
          <Facts
            items={[
              {
                term: isEn ? "Public Transit (VBZ):" : "Öffentlicher Verkehr (VBZ / SBB):",
                text: [
                  "Tram 2: Haltestelle Kappeli oder Bachmattstrasse (2 Min. Fussweg)",
                  "Bus 31: Haltestelle Micafil (direkt vor Ort)",
                  "S-Bahn: Bahnhof Zürich Altstetten (S5, S11, S12, S14, S19) – ca. 7 Min. Gehdistanz",
                ],
              },
              { term: isEn ? "Parking:" : "Parkplätze:", text: `Kostenlose Besucherparkplätze befinden sich direkt vor der Praxis an der ${altstetten.address}.` },
            ]}
          />
        </Block>
      </Split>

      <Faq
        eyebrow={isEn ? "Frequently Asked Questions" : "Häufige Fragen"}
        title={isEn ? "Questions About Our Altstetten Medical Practice" : "Fragen zur Hausarztpraxis Altstetten"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Need a Doctor in Zurich Altstetten Today?" : "Benötigen Sie heute einen Arzt in Zürich Altstetten?"}
        text={isEn
          ? "Call our friendly practice team directly or book your appointment online in just two minutes. We look forward to meeting you."
          : "Rufen Sie uns direkt an oder sichern Sie sich Ihren Wunschtermin bequem online. Unser Praxisteam freut sich auf Ihren Besuch."}
        actions={[
          { label: isEn ? "Book Online" : "Online Termin buchen", book: true },
          { label: altstetten.phone, tel: altstetten.phone },
        ]}
        note="Fachlich geprüft durch Dipl. Arzt Awad Abuawad · Schweizer Heilmittelgesetz-konform (HMG)"
      />
    </>
  );
}
