import type { Metadata } from "next";
import { Block, Cta, Facts, Faq, Hero, Items, PracticeLine, Section, Split, Visit } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { AERZTEFON } from "@/data/network";
import { practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "akuttermin-duebendorf";

const duebendorf = practiceOf("duebendorf");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Acute Appointment Dübendorf – Family Practice"
    : "Akuttermin Dübendorf – Hausarztpraxis";

  const description = isEn
    ? `Acute symptoms in Dübendorf? Consultations by appointment only at ${duebendorf.address} – we look for an appointment as soon as possible, if possible on the same day.`
    : `Akute Beschwerden in Dübendorf? Sprechstunde nur mit Termin an der ${duebendorf.address} – wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag.`;

  const keywords = [
    "Akuttermin Dübendorf",
    "Akutsprechstunde Dübendorf",
    "Acute appointment Dübendorf",
    "Hausarzt Dübendorf",
    `${duebendorf.address} Dübendorf`,
    "Arzt Stettbach",
    "Ohrenspülung Dübendorf",
    "Eisenzentrum Dübendorf",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Dübendorf" }],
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

export default async function AkutterminDuebendorfPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How do I get an acute appointment in Dübendorf?",
          answer:
            `Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Call ${duebendorf.phone} or book online. Outside opening hours, call AERZTEFON on ${AERZTEFON} in the canton of Zurich, or 144 if life is in danger.`,
        },
        {
          question: "Which acute symptoms are treated?",
          answer:
            "We treat acute respiratory infections, high fever, gastrointestinal symptoms, bladder infections, back and joint pain, minor burns, sprains, cut wounds needing stitches or surgical glue, allergic reactions, and blocked ears (ear wax removal).",
        },
        {
          question: "How are the costs billed?",
          answer:
            "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "Can I also choose this clinic as my permanent family doctor (Hausarzt)?",
          answer:
            "Yes. In addition to acute appointments, Hausarztpraxis Dübendorf offers continuous family medicine. New patients are welcome, also with the family doctor insurance model.",
        },
        {
          question: `How do I get to ${duebendorf.address} in Dübendorf?`,
          answer:
            `Our clinic is located in central Dübendorf at ${duebendorf.address}. We are within 5 minutes walking distance from Dübendorf train station and conveniently connected to Stettbach station by bus. Dedicated visitor parking spaces are available right at the building.`,
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer:
            "Yes. After the consultation you receive prescribed medication directly from our practice pharmacy.",
        },
      ]
    : [
        {
          question: "Wie erhalte ich in Dübendorf einen Akuttermin?",
          answer:
            `Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Rufen Sie ${duebendorf.phone} an oder buchen Sie online. Ausserhalb der Öffnungszeiten erreichen Sie im Kanton Zürich das AERZTEFON unter ${AERZTEFON}, bei Lebensgefahr wählen Sie 144.`,
        },
        {
          question: "Welche akuten Beschwerden werden behandelt?",
          answer:
            "Wir behandeln akute Infekte (Grippe, Angina, Bronchitis), Magen-Darm-Erkrankungen, Blasenentzündungen, akute Rückenschmerzen, Sportverletzungen, Prellungen, Schnitt- und Platzwunden (Wundnaht, Gewebekleber) sowie allergische Reaktionen und verstopfte Ohren (Ohrenschmalz).",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "Kann ich die Praxis auch als feste Hausarztpraxis wählen?",
          answer:
            "Ja. Neben Akutterminen bietet die Hausarztpraxis Dübendorf kontinuierliche Hausarztmedizin. Neue Patientinnen und Patienten sind willkommen, auch im Hausarztmodell.",
        },
        {
          question: `Wie erreiche ich die Praxis an der ${duebendorf.address} in Dübendorf?`,
          answer:
            `Die Praxis liegt im Herzen von Dübendorf an der ${duebendorf.address}. Sie liegt rund 5 Gehminuten vom Bahnhof Dübendorf (S9, S14). Vom Bahnhof Stettbach erreichen Sie uns mit dem Bus. Parkplätze für Besucher stehen unmittelbar vor der Praxis zur Verfügung.`,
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
    name: "Hausarztpraxis Dübendorf – Praxen Jerumed",
    alternateName: `Hausarztpraxis Dübendorf ${duebendorf.address}`,
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: intlPhone(duebendorf.phone),
    email: duebendorf.email,
    image: `${BASE_URL}/praxen-jerumed.png`,
    description: isEn
      ? `Family practice in Dübendorf at ${duebendorf.address}. Consultations by appointment only, acute appointments as soon as possible. Laboratory, wound care and Iron Centre.`
      : `Hausarztpraxis in Dübendorf an der ${duebendorf.address}. Sprechstunde nur mit Termin, Akuttermine so rasch wie möglich. Labor, Wundversorgung und Eisenzentrum.`,
    isAcceptingNewPatients: true,
    medicalSpecialty: "GeneralPractice",
    address: {
      "@type": "PostalAddress",
      streetAddress: duebendorf.address,
      addressLocality: duebendorf.city,
      postalCode: duebendorf.zip,
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: duebendorf.coordinates.lat,
      longitude: duebendorf.coordinates.lng,
    },
    openingHoursSpecification: openingHoursSpecification(duebendorf.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    { name: isEn ? "Acute Appointment Dübendorf" : "Akuttermin Dübendorf", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={clinicJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={`Dübendorf · ${duebendorf.address} (${isEn ? "central Dübendorf" : "Zentrum Dübendorf"})`}
        title={isEn ? "Acute Appointment" : "Akuttermin"}
        accent="Dübendorf"
        lead={isEn
          ? `Acute symptoms? At our practice at ${duebendorf.address} in Dübendorf we look for an appointment as soon as possible, if possible on the same day. We treat acute illnesses, pain, wounds and infections. Laboratory, wound care, Iron Centre and ear irrigation are available on site. Consultations by appointment only.`
          : `Akute Beschwerden? In unserer Praxis an der ${duebendorf.address} in Dübendorf suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Wir behandeln akute Erkrankungen, Schmerzen, Wunden und Infekte. Labor, Wundversorgung, Eisenzentrum und Ohrenspülung sind vor Ort. Sprechstunde nur mit Termin.`}
        badges={isEn
          ? ["By appointment only", "Billed via basic insurance (KVG)", "Rapid On-Site Diagnostics"]
          : ["Nur mit Termin", "Abrechnung über die Grundversicherung (KVG)", "Sofortlabor & EKG vor Ort"]}
        actions={[
          { label: isEn ? "Book appointment online" : "Termin online buchen", book: true },
          { label: duebendorf.phone, tel: duebendorf.phone },
        ]}
        info={<PracticeLine id="duebendorf" />}
      />

      <Section
        tint
        eyebrow={isEn ? "Acute & Primary Care in Dübendorf" : "Akut- & Hausarztleistungen Dübendorf"}
        title={isEn ? "Help with Acute Complaints & Long-Term Healthcare" : "Hilfe bei akuten Beschwerden & ganzheitliche Medizin in Ihrer Nähe"}
        text={isEn
          ? "Whether you need urgent wound stitches, rapid infection analysis, or a family doctor for your routine care: our Dübendorf practice is here for you – by appointment."
          : `Ob plötzliche Schnittverletzung, akuter Infekt mit hohem Fieber oder verlässliche Hausarztbetreuung: An der ${duebendorf.address} sind wir für Sie da – mit Termin.`}
      >
        <Items
          items={[
            {
              title: isEn ? "Acute Care by Appointment" : "Akutbehandlung mit Termin",
              text: isEn
                ? "Consultation for flu-like infections, acute bronchitis, severe sore throats, gastrointestinal distress, urinary infections, and acute pain syndromes."
                : "Behandlung akuter fieberhafter Infekte, Bronchitis, Mandelentzündungen, Magen-Darm-Erkrankungen, Blasenentzündungen und plötzlicher Schmerzzustände.",
              points: [isEn ? "No referral needed" : "Keine Überweisung nötig", isEn ? "If possible on the same day" : "Wenn möglich am selben Tag"],
            },
            {
              title: isEn ? "Wound Care & Minor Surgery" : "Wundversorgung & Kleinchirurgie",
              text: isEn
                ? "Sterile treatment of cuts, lacerations, burns, and abrasions. We perform wound stitching, tissue gluing, sterile dressing changes, and tetanus prophylaxis."
                : "Fachgerechte Wundversorgung bei Schnittverletzungen, Platzwunden und Verbrennungen. Wir führen Wundnähte, Klammern, Gewebeklebung und Tetanus-Auffrischungen durch.",
              points: isEn ? ["Surgical stitches & dressing changes", "Removal of foreign bodies"] : ["Chirurgische Naht & Verbandwechsel", "Entfernung von Fremdkörpern"],
            },
            {
              title: isEn ? "Rapid On-Site Laboratory" : "Praxiseigenes Sofortlabor",
              text: isEn
                ? "Point-of-care diagnostics with results available in 10-15 minutes: CRP (infection marker), full blood count, troponin (cardiac), D-dimer, urinalysis, and strep tests."
                : "Sofortige Laborergebnisse innerhalb von 15 Minuten: CRP zur Unterscheidung von Viren und Bakterien, Blutbild, Troponin bei Herzbeschwerden, Urinstatus und Schnelltests.",
              points: isEn ? ["Targeted decisions on antibiotics", "Reliable exclusion diagnostics"] : ["Gezielte Antibiotika-Entscheidung", "Sichere Ausschlussdiagnostik"],
            },
            {
              title: isEn ? "Iron Centre (Eisenzentrum)" : "Eisenzentrum Dübendorf",
              text: isEn
                ? "Ferritin blood level analysis and medically monitored iron infusions for iron deficiency. Side effects are possible, rarely also severe allergic reactions."
                : "Schnelle Ferritin-Messung und ärztlich überwachte Eiseninfusionen bei Eisenmangel. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen.",
              points: isEn ? ["Plan about one hour, including at least 30 minutes of observation", "Recognised by health insurance (KVG)"] : ["Etwa eine Stunde einplanen, davon mindestens 30 Minuten Beobachtung", "Krankenkassen-anerkannt (KVG)"],
            },
            {
              title: isEn ? "Professional Ear Wax Removal" : "Professionelle Ohrenreinigung",
              text: isEn
                ? "Safe, gentle ear irrigation and cerumen extraction for blocked ears and ear pressure. If you have sudden hearing loss, please see a doctor immediately."
                : "Sanfte Ohrenspülung und professionelle Cerumen-Entfernung bei verstopftem Gehörgang und Druckgefühl. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen.",
              points: isEn ? ["Examination before and after the irrigation", "For adults and children"] : ["Untersuchung vor und nach der Spülung", "Für Erwachsene und Kinder"],
            },
            {
              title: isEn ? "ECG & Lung Function" : "EKG & Lungenfunktion",
              text: isEn
                ? "Heart check with ECG and lung function tests (spirometry) on site. The cardiologist PD Dr. med. Mohammad Kassar sees patients in Altstetten and Winterthur."
                : "Herzuntersuchung mit EKG und Lungenfunktion (Spirometrie) in der Praxis. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in Altstetten und Winterthur.",
            },
          ]}
        />
      </Section>

      <Split
        side={
          <Visit
            id="duebendorf" title="Hausarztpraxis Dübendorf" area={isEn ? "Zurich Glattal" : "Zürich Glattal"}
            hoursTitle={isEn ? "Opening hours:" : "Öffnungszeiten:"}
            note={isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin"}
            route={isEn ? "Open route in Google Maps" : "Google Maps Route öffnen"}
          />
        }
      >
        <Block
          eyebrow={isEn ? "Clinic Location in Dübendorf" : "Lage & Erreichbarkeit Dübendorf"}
          title={isEn ? `Centrally Located at ${duebendorf.address}` : `Zentral an der ${duebendorf.address} gelegen`}
          text={isEn
            ? "Our Dübendorf practice is located near the city center and offers optimal connections to public transit and major roads connecting Stettbach, Wallisellen, Schwerzenbach, and Zurich."
            : `Unsere Praxis liegt zentral an der ${duebendorf.address} im Herzen von Dübendorf. Sie ist vom Bahnhof Dübendorf und mit dem Bus ab Stettbach gut erreichbar.`}
        >
          <Facts
            items={[
              {
                term: isEn ? "Public Transport:" : "Öffentlicher Verkehr:",
                text: isEn
                  ? [
                      "S-Bahn: Dübendorf station (S9, S14) – only about 5 minutes on foot",
                      "Bus: Leepünt / Stadthaus stop",
                      "Glattalbahn / tram 12: connection via Stettbach and Ringstrasse",
                    ]
                  : [
                      "S-Bahn: Bahnhof Dübendorf (S9, S14) – rund 5 Gehminuten",
                      "Bus: Haltestelle Leepünt / Stadthaus",
                      "Glattalbahn / Tram 12: Anbindung über Stettbach und Ringstrasse",
                    ],
              },
              { term: isEn ? "Parking:" : "Parkplätze vor Ort:", text: isEn ? `Visitor parking spaces are right at the building at ${duebendorf.address}.` : `Besucherparkplätze befinden sich direkt beim Praxisgebäude an der ${duebendorf.address}.` },
            ]}
          />
        </Block>
      </Split>

      <Faq
        tint
        eyebrow={isEn ? "Frequent questions" : "Häufige Fragen"}
        title={isEn ? "Questions about Acute Appointments in Dübendorf" : "Fragen zum Akuttermin in Dübendorf"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Acute symptoms? Call us." : "Akute Beschwerden? Rufen Sie uns an."}
        text={isEn
          ? "We look for an appointment as soon as possible, if possible on the same day. Consultations by appointment only."
          : "Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag. Sprechstunde nur mit Termin."}
        actions={[
          { label: isEn ? "Book appointment online" : "Termin online buchen", book: true },
          { label: duebendorf.phone, tel: duebendorf.phone },
        ]}
        note={isEn ? "Medically reviewed by the Jerumed practice management · Compliant with the Swiss Therapeutic Products Act (HMG)" : "Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)"}
      />
    </>
  );
}
