import type { Metadata } from "next";
import { Block, Cta, Facts, Faq, Hero, Items, PracticeLine, Section, Split, Visit } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { practiceOf } from "@/data/practices";
import { fullAddress } from "@/lib/address";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "hausarzt-zuerich-seefeld";

const seefeld = practiceOf("seefeld");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Family Doctor Zurich Seefeld – Practice Seefeld"
    : "Hausarzt Zürich Seefeld – Praxis Seefeldstrasse";

  const description = isEn
    ? `Family doctor in Zurich Seefeld (${seefeld.address}): Primary care, prevention & Iron Centre in district 8. Consultations by appointment only.`
    : `Hausarztpraxis Zürich Seefeld (${seefeld.address}): Grundversorgung, Vorsorge & Eisenzentrum im Kreis 8. Sprechstunde nur mit Termin.`;

  const keywords = [
    "Hausarzt Seefeld",
    "Hausarzt Zürich Seefeld",
    "Hausarzt 8008 Zürich",
    "Arzt Seefeld",
    `${seefeld.address} Zürich`,
    "Praxis Seefeld",
    "Dr. med. Amin Zahran",
    "Dr. med. (CY) Christos Sergios Bachtsetzis",
    "Frauengesundheit Seefeld",
    "Eiseninfusion Seefeld",
    "Hausarzt Kreis 8 Zürich",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Zürich Seefeld" }],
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

export default async function HausarztSeefeldPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "Are new patients accepted at Hausarztpraxis Seefeld?",
          answer:
            "Yes, we welcome new patients living or working in Zurich Seefeld, Riesbach, district 8, and the wider Zurich lake area. You can easily register online or by phone.",
        },
        {
          question: "Which health insurance models are accepted?",
          answer:
            "We accept all statutory Swiss compulsory health insurance providers (KVG / basic insurance) across all insurance models (Family Doctor model, Telmed, HMO, and standard free choice) as well as supplementary private insurances.",
        },
        {
          question: "Which doctors work at Hausarztpraxis Seefeld and which languages do they speak?",
          answer:
            "Dipl. Arzt Awad Abuawad (general practitioner; German, Arabic), Dr. med. Amin Zahran (specialist in general internal medicine; German, Arabic) and Dr. med. (CY) Christos Sergios Bachtsetzis (physician, prevention & longevity medicine; German, English, Greek).",
        },
        {
          question: `What medical services are available at ${seefeld.address}?`,
          answer:
            "We offer comprehensive general medicine, women's health consultations, cervical cancer screening (Pap smears), blood laboratory tests, resting ECG, lung function tests, ear irrigation, blood pressure management, preventive health checks, travel vaccinations, and intravenous iron infusions for iron deficiency.",
        },
        {
          question: "How do I reach the Seefeld clinic by public transit?",
          answer:
            `The practice is conveniently located at ${seefeld.address}, 8008 Zurich. Tram lines 11 and 15 stop within 2 minutes walk at 'Wildbachstrasse'. Tiefenbrunnen train station is only a short walk or one tram stop away.`,
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer:
            "Yes. After the consultation you receive prescribed medication directly from our practice pharmacy.",
        },
      ]
    : [
        {
          question: "Nimmt die Hausarztpraxis Seefeld neue Patientinnen und Patienten auf?",
          answer:
            "Ja, wir nehmen neue Patientinnen und Patienten aus dem Zürcher Seefeld (Kreis 8), Riesbach, Tiefenbrunnen und dem gesamten Grossraum Zürich auf. Eine unkomplizierte Anmeldung ist jederzeit online oder per Telefon möglich.",
        },
        {
          question: "Werden alle Krankenkassenmodelle (KVG Grundversicherung) akzeptiert?",
          answer:
            "Ja. Wir sind bei allen Schweizer Krankenkassen (Grundversicherung KVG) zugelassen und betreuen Patientinnen und Patienten aller Modelle: Hausarztmodell, Telmed, HMO sowie das klassische Standardmodell mit freier Arztwahl.",
        },
        {
          question: "Welche Ärzte sind in der Hausarztpraxis Seefeld tätig und welche Sprachen sprechen sie?",
          answer:
            "Dipl. Arzt Awad Abuawad (Praktischer Arzt; Deutsch, Arabisch), Dr. med. Amin Zahran (Facharzt für Allgemeine Innere Medizin; Deutsch, Arabisch) und Dr. med. (CY) Christos Sergios Bachtsetzis (Arzt, Prävention & Longevity-Medizin; Deutsch, Englisch, Griechisch).",
        },
        {
          question: `Welche Schwerpunkte bietet die Praxis an der ${seefeld.address}?`,
          answer:
            "Unser Leistungsspektrum umfasst die klassische Allgemeinmedizin, Frauengesundheit (gynäkologische Vorsorge, Abstriche), das spezialisierte Eisenzentrum mit Eiseninfusionen, praxiseigene Blutanalysen, EKG, Lungenfunktion, Ohrenspülung, Impfungen und umfassende Check-ups.",
        },
        {
          question: "Wie erreiche ich die Praxis mit dem öffentlichen Verkehr?",
          answer:
            `Die Praxis befindet sich an der ${seefeld.address} im Zürcher Kreis 8. Mit den Tramlinien 11 und 15 erreichen Sie uns bequem über die Haltestelle 'Wildbachstrasse' (nur 2 Gehminuten). Der Bahnhof Tiefenbrunnen liegt wenige Minuten entfernt.`,
        },
        {
          question: "Kann ich verordnete Medikamente direkt mitnehmen?",
          answer:
            "Ja. Verordnete Medikamente erhalten Sie nach der Konsultation direkt aus unserer Praxisapotheke.",
        },
      ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/de/${SLUG}#clinic`,
    name: "Hausarztpraxis Zürich Seefeld – Praxen Jerumed",
    alternateName: `Praxis ${seefeld.address}`,
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: intlPhone(seefeld.phone),
    email: seefeld.email,
    image: `${BASE_URL}/praxen-jerumed.png`,
    description: isEn
      ? `Your personal family practice in Zurich Seefeld at ${seefeld.address} (8008 Zurich). General medicine, prevention and Iron Centre. Consultations by appointment only.`
      : `Ihre persönliche Hausarztpraxis im Zürcher Seefeld an der ${seefeld.address} (8008 Zürich). Allgemeinmedizin, Vorsorge und Eisenzentrum. Sprechstunde nur mit Termin.`,
    isAcceptingNewPatients: true,
    medicalSpecialty: ["GeneralPractice", "PrimaryCare"],
    address: {
      "@type": "PostalAddress",
      streetAddress: seefeld.address,
      addressLocality: seefeld.city,
      postalCode: seefeld.zip,
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: seefeld.coordinates.lat,
      longitude: seefeld.coordinates.lng,
    },
    openingHoursSpecification: openingHoursSpecification(seefeld.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    { name: isEn ? "Family Doctor Zurich Seefeld" : "Hausarzt Zürich Seefeld", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={clinicJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={`${isEn ? "Zurich Seefeld (district 8)" : "Zürich Seefeld (Kreis 8)"} · ${seefeld.address} · 8008 Zürich`}
        title={isEn ? "Family Doctor" : "Hausarztpraxis"}
        accent={isEn ? "Zurich Seefeld" : "Zürich Seefeld"}
        lead={isEn
          ? `Attentive, personalized medical care in the heart of Zurich's district 8. Our practice at ${seefeld.address} combines primary care with prevention, women's health and the Iron Centre. Consultations in German, Arabic, English and Greek, depending on the doctor. New patients with any Swiss health insurance (KVG) are welcome. Consultations by appointment only.`
          : `Ihre persönliche Hausarztpraxis an der ${seefeld.address} im Zürcher Seefeld (Kreis 8). Wir verbinden hausärztliche Grundversorgung mit Prävention, Frauengesundheit und Eisenzentrum. Sprechstunde je nach Arzt auf Deutsch, Arabisch, Englisch und Griechisch. Neue Patientinnen und Patienten aller Krankenkassen (KVG) willkommen. Sprechstunde nur mit Termin.`}
        badges={isEn
          ? ["All Swiss Insurances (KVG/VVG)", "Women's Health & Prevention", "Accepting New Patients"]
          : ["Alle Krankenkassen (KVG & VVG)", "Frauengesundheit & Vorsorge", "Neue Patienten herzlich willkommen"]}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Termin online buchen", book: true },
          { label: seefeld.phone, tel: seefeld.phone },
        ]}
        info={<PracticeLine id="seefeld" />}
      />

      <Section
        tint
        eyebrow={isEn ? "Healthcare in Zurich Seefeld" : "Leistungsangebot Zürich Seefeld"}
        title={isEn ? "Personalized Medicine with Warmth & Competence" : "Umfassende Betreuung für Ihre Gesundheit im Seefeld"}
        text={isEn
          ? "Our practice combines evidence-based medicine with time for your concerns, from acute treatments to ongoing chronic condition management."
          : `In unserer Praxis an der ${seefeld.address} nehmen wir uns Zeit für Sie. Wir bieten moderne Diagnostik, verlässliche Vorsorge und eine ganzheitliche hausärztliche Begleitung in angenehmer Atmosphäre.`}
      >
        <Items
          items={[
            {
              title: isEn ? "General Medicine & Family Doctor" : "Allgemeinmedizin & Hausarzt",
              text: isEn
                ? "Your first point of contact for all health questions: assessment and treatment of acute infections, care for chronic conditions, blood pressure management and prevention."
                : "Erste Anlaufstelle bei allen gesundheitlichen Fragen: Abklärung und Behandlung akuter Infekte, Betreuung chronischer Krankheiten, Blutdruck-Einstellung und Vorsorge.",
              points: isEn ? ["Family doctor model of all health insurers", "Comprehensive health check-ups"] : ["Hausarztmodell aller Krankenkassen", "Umfassende Gesundheits-Check-ups"],
            },
            {
              title: isEn ? "Women's Health & Prevention" : "Frauengesundheit & Vorsorge",
              text: isEn
                ? "Primary care in women's health: cancer screening (Pap smear), advice on menstrual and menopausal complaints, contraception advice."
                : "Grundversorgung in der Frauengesundheit: Krebsvorsorge (Pap-Abstrich), Beratung bei Menstruations- und Wechseljahresbeschwerden, Verhütungsberatung.",
              points: isEn ? ["Basic gynaecological check-ups", "Personal advice"] : ["Gynäkologische Basisvorsorge", "Persönliche Beratung"],
            },
            {
              title: isEn ? "Iron Centre Seefeld" : "Eisenzentrum Seefeld",
              text: isEn
                ? "Ferritin test in the practice laboratory and medically supervised iron infusions for iron deficiency. Side effects are possible, rarely also severe allergic reactions."
                : "Ferritin-Diagnostik im Praxislabor und ärztlich überwachte Eiseninfusionen bei Eisenmangel. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen.",
              points: isEn ? ["Recognised by health insurance (KVG)", "Plan about one hour, including at least 30 minutes of observation"] : ["KVG-Krankenkassen-anerkannt", "Etwa eine Stunde einplanen, davon mindestens 30 Minuten Beobachtung"],
            },
            {
              title: isEn ? "Laboratory, ECG & Lung Function on Site" : "Labor, EKG & Lungenfunktion vor Ort",
              text: isEn
                ? "Practice laboratory for fast blood values (inflammation marker CRP, blood sugar, cholesterol, ferritin), urine tests, resting ECG for cardiovascular checks and lung function tests (spirometry). The cardiologist PD Dr. med. Mohammad Kassar sees patients in Altstetten and Winterthur."
                : "Praxislabor für rasche Blutwerte (Entzündungsparameter CRP, Blutzucker, Cholesterin, Ferritin), Urindiagnostik, Ruhe-EKG zur Herz-Kreislauf-Kontrolle sowie Lungenfunktion (Spirometrie). Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in Altstetten und Winterthur.",
              points: isEn ? ["Immediate results during the consultation", "Reliable diagnosis"] : ["Sofortresultate in der Sprechstunde", "Verlässliche Diagnosestellung"],
            },
            {
              title: isEn ? "Prevention & Travel Medicine" : "Prävention & Reisemedizin",
              text: isEn
                ? "Vaccination advice according to the Swiss schedule, travel advice before trips abroad, tetanus boosters and cardiovascular risk assessment for every age."
                : "Impfberatung nach Schweizer Impfplan, Reiseberatung vor Auslandsaufenthalten, Tetanusauffrischung sowie kardiovaskuläre Risikobeurteilung für jedes Alter.",
              points: isEn ? ["Individual travel vaccinations", "Prevention plans for you & your family"] : ["Individuelle Reiseimpfungen", "Vorsorgepläne für Sie & Ihre Familie"],
            },
            {
              title: isEn ? "Consultations in Several Languages" : "Mehrsprachige Sprechstunden",
              text: isEn
                ? "Depending on the doctor, consultations are held in German, Arabic, English and Greek."
                : "Je nach Arzt findet die Sprechstunde auf Deutsch, Arabisch, Englisch und Griechisch statt.",
              points: ["طبيب عربي في زيورخ", "English-speaking family doctor"],
            },
            {
              title: isEn ? "Ear Irrigation" : "Ohrenspülung",
              text: isEn
                ? "Gentle ear irrigation for blocked ears and ear pressure. If you have sudden hearing loss, please see a doctor immediately."
                : "Schonende Ohrenspülung bei verstopftem Gehörgang und Druckgefühl. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen.",
              points: isEn ? ["Examination before and after the irrigation", "For adults and children"] : ["Untersuchung vor und nach der Spülung", "Für Erwachsene und Kinder"],
            },
          ]}
        />
      </Section>

      <Section
        eyebrow={isEn ? "Doctors in Seefeld" : "Ärzte in Seefeld"}
        title={isEn ? "Your doctors at the practice" : "Ihre Ärzte in der Praxis"}
        text={isEn
          ? "Dipl. Arzt Awad Abuawad is a general practitioner (Praktischer Arzt), Dr. med. Amin Zahran is a specialist in general internal medicine, and Dr. med. (CY) Christos Sergios Bachtsetzis is a physician for prevention & longevity medicine."
          : "Dipl. Arzt Awad Abuawad ist Praktischer Arzt, Dr. med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin und Dr. med. (CY) Christos Sergios Bachtsetzis ist Arzt für Prävention & Longevity-Medizin."}
      >
        <Facts
          items={[
            { term: isEn ? "Doctors" : "Ärzte", text: "Dipl. Arzt Awad Abuawad · Dr. med. Amin Zahran · Dr. med. (CY) Christos Sergios Bachtsetzis" },
            { term: isEn ? "Languages:" : "Sprachen:", text: isEn ? "German, Arabic, English, Greek" : "Deutsch, Arabisch, Englisch, Griechisch" },
            { term: isEn ? "Location:" : "Standort:", text: `${fullAddress(seefeld)} (${isEn ? "district 8" : "Kreis 8"})` },
          ]}
        />
      </Section>

      <Split
        tint
        side={
          <Visit
            id="seefeld" title="Hausarztpraxis Zürich Seefeld" area={isEn ? "district 8" : "Kreis 8"}
            hoursTitle={isEn ? "Opening hours:" : "Öffnungszeiten:"}
            note={isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin"}
            route={isEn ? "Open route in Google Maps" : "Google Maps Route öffnen"}
          />
        }
      >
        <Block
          eyebrow={isEn ? "Directions" : "Standort & Anreise"}
          title={isEn ? `Located at ${seefeld.address}` : "Im Herzen des Seefelds (Kreis 8)"}
          text={isEn
            ? "Our clinic is situated in Zurich's vibrant Seefeld quarter near the lake. Easily accessible by tram lines 11 and 15 or from Tiefenbrunnen station."
            : `Die Praxis befindet sich an der ${seefeld.address} im Zürcher Kreis 8, nur wenige Schritte vom Zürichsee entfernt. Mit den öffentlichen Verkehrsmitteln erreichen Sie uns schnell und direkt.`}
        >
          <Facts
            items={[
              {
                term: isEn ? "Public Transit (VBZ / SBB):" : "Öffentlicher Verkehr (VBZ / SBB):",
                text: isEn
                  ? [
                      "Tram 11 & 15: Wildbachstrasse stop (2 minutes on foot)",
                      "Bus 33: Fröhlichstrasse stop",
                      "S-Bahn: Zurich Tiefenbrunnen station (S6, S16) – about 7 minutes on foot",
                    ]
                  : [
                      "Tram 11 & 15: Haltestelle Wildbachstrasse (2 Min. Fussweg)",
                      "Bus 33: Haltestelle Fröhlichstrasse",
                      "S-Bahn: Bahnhof Zürich Tiefenbrunnen (S6, S16) – ca. 7 Gehminuten",
                    ],
              },
              { term: isEn ? "Parking:" : "Parkmöglichkeiten:", text: isEn ? "Blue zone and parking spaces along Seefeldstrasse and in the surrounding streets." : "Blaue Zone und Parkplätze entlang der Seefeldstrasse und in den umliegenden Quartierstrassen vorhanden." },
            ]}
          />
        </Block>
      </Split>

      <Faq
        eyebrow={isEn ? "FAQ" : "Häufige Fragen"}
        title={isEn ? "Questions About Our Seefeld Practice" : "Fragen zur Hausarztpraxis Seefeld"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Looking for a Family Doctor in Zurich Seefeld?" : "Suchen Sie eine Hausarztpraxis im Zürcher Seefeld?"}
        text={isEn
          ? "Our practice team looks forward to assisting you. Book online or call us directly."
          : "Unser Praxisteam freut sich darauf, Sie persönlich kennenzulernen. Sichern Sie sich Ihren Termin bequem online."}
        actions={[
          { label: isEn ? "Book Online" : "Online Termin buchen", book: true },
          { label: seefeld.phone, tel: seefeld.phone },
        ]}
        note={isEn ? "Compliant with the Swiss Therapeutic Products Act (HMG)" : "Schweizer Heilmittelgesetz-konform (HMG)"}
      />
    </>
  );
}
