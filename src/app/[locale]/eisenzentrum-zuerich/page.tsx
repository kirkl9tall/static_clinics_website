import type { Metadata } from "next";
import { Cta, Faq, Hero, Items, Places, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { CENTRAL_PHONE } from "@/data/network";
import { practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "eisenzentrum-zuerich";

const altstetten = practiceOf("altstetten");
const seefeld = practiceOf("seefeld");
const duebendorf = practiceOf("duebendorf");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Iron Infusion Center Zurich – Ferinject Therapy"
    : "Eisenzentrum Zürich & Dübendorf – Eiseninfusionen";

  const description = isEn
    ? "Specialized iron center in Zurich & Dübendorf: Rapid ferritin blood test & Ferinject iron infusions for fatigue. By appointment."
    : "Eisenzentrum Zürich (Altstetten, Seefeld) & Dübendorf: Ferritin-Schnelltest & ärztliche Ferinject-Eiseninfusionen bei Müdigkeit. Nur mit Termin.";

  const keywords = isEn
    ? [
        "Iron infusion Zurich",
        "Iron center Zurich",
        "Ferinject infusion Switzerland",
        "Iron deficiency specialist near me",
        "Iron clinic Zurich",
        "Ferritin blood test Zurich",
        "Chronic fatigue iron Zurich",
        "Iron infusion cost Switzerland",
      ]
    : [
        "Eisenzentrum Zürich",
        "Eiseninfusion Zürich",
        "Eisenzentrum in der Nähe",
        "Eisenklinik",
        "Eisenzentrum Schweiz",
        "Eisenmangel Spezialist in der Nähe",
        "Ferinject Infusion Zürich",
        "Kosten Eiseninfusion Schweiz",
        "Wie schnell wirkt Eiseninfusion Ferinject",
        "Eisenzentrum Dübendorf",
        "Eiseninfusion Seefeld",
        "Eiseninfusion Altstetten",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Eisenzentrum Zürich Praxen Jerumed" }],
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

export default async function EisenzentrumZuerichPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "When is an intravenous iron infusion (Ferinject) medically indicated?",
          answer:
            "An intravenous iron infusion is recommended when oral iron tablets are poorly tolerated (causing nausea, stomach cramps, or constipation), when absorption in the gastrointestinal tract is insufficient, or when severe iron deficiency requires a rapid replenishment of bodily iron stores to alleviate debilitating exhaustion.",
        },
        {
          question: "How quickly do iron infusions work against chronic fatigue?",
          answer:
            "Most patients experience a noticeable boost in physical energy, improved mental concentration, and reduced sleepiness within 7 to 14 days following their Ferinject infusion, as cellular ferritin levels and hemoglobin synthesis normalize.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "When iron deficiency is laboratory-confirmed (low ferritin level and/or reduced transferrin saturation) accompanied by clinical symptoms (such as chronic fatigue, restless legs, or hair thinning), the assessment and infusion are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "How is the infusion administered and how long does an appointment take?",
          answer:
            "The infusion is administered comfortably in our quiet relaxation room under continuous medical supervision. The infusion itself takes approximately 15 to 20 minutes, followed by a short 20-minute resting period to ensure complete well-being before heading home or back to work.",
        },
        {
          question: "At which Jerumed locations in Zurich can I receive an iron infusion?",
          answer:
            `Our specialized iron deficiency services are offered at three central hubs: Zurich Altstetten (${altstetten.address}), Zurich Seefeld (${seefeld.address}), and Dübendorf (${duebendorf.address}).`,
        },
      ]
    : [
        {
          question: "Wann ist eine intravenöse Eiseninfusion (Ferinject) medizinisch sinnvoll?",
          answer:
            "Eine intravenöse Eiseninfusion ist angezeigt, wenn Eisenspeicher rasch aufgefüllt werden müssen, wenn orale Eisentabletten zu Magen-Darm-Beschwerden (Übelkeit, Verstopfung, Bauchkrämpfe) führen oder wenn die Aufnahme über den Darm ungenügend ist. Ferinject umgeht den Magen-Darm-Trakt und füllt die zellulären Depots direkt auf.",
        },
        {
          question: "Wie schnell wirkt eine Eiseninfusion gegen chronische Müdigkeit?",
          answer:
            "Die meisten Patientinnen und Patienten verspüren bereits nach 7 bis 14 Tagen eine deutliche Steigerung von Energie, Belastbarkeit und geistiger Frische sowie eine spürbare Minderung von Erschöpfung und Konzentrationsstörungen.",
        },
        {
          question: "Wie werden die Kosten der Eiseninfusion abgerechnet?",
          answer:
            "Liegt ein laboranalytisch nachgewiesener Ferritinmangel (niedriger Ferritinwert / verminderte Transferrinsättigung) in Verbindung mit klinischen Symptomen (Erschöpfung, Restless-Legs-Syndrom, Konzentrationsprobleme, Haarausfall) vor, werden Abklärung und Infusion über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "Wie läuft die Infusion ab und wie lange dauert der Termin?",
          answer:
            "Die Ferinject-Kurzinfusion wird in unserem ruhigen Infusionsbereich schmerzfrei über eine feine Venenverweilkanüle verabreicht. Die Infusion dauert rund 15 bis 20 Minuten, gefolgt von einer kurzen 20-minütigen Ruhephase zur ärztlichen Überwachung. Insgesamt dauert der Termin ca. 45 Minuten.",
        },
        {
          question: "An welchen Standorten in Zürich kann ich eine Eiseninfusion erhalten?",
          answer:
            `Wir bieten das spezialisierte Eisenzentrum an drei Standorten an: in Zürich Altstetten (${altstetten.address}), in Zürich Seefeld (${seefeld.address}) und in Dübendorf (${duebendorf.address}).`,
        },
      ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: "Eisenzentrum & Eiseninfusionen (Ferinject) Zürich – Praxen Jerumed",
    description:
      "Spezialisierte Diagnostik von Eisenmangel und ärztlich überwachte intravenöse Ferinject-Infusionen in Zürich Altstetten, Dübendorf und Seefeld.",
    howPerformed:
      "Venöse Blutentnahme zur Ferritin- und Transferrin-Analyse im Praxislabor, anschliessende intravenöse Ferinject-Kurzinfusion unter ärztlicher Aufsicht.",
    provider: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
      telephone: intlPhone(CENTRAL_PHONE),
      url: BASE_URL,
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Services" : "Leistungen", path: "/services" },
    { name: isEn ? "Iron Center Zurich" : "Eisenzentrum Zürich", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow="Eisenzentrum Zürich (Altstetten & Seefeld) & Dübendorf"
        title={isEn ? "Iron Infusion Clinic" : "Eisenzentrum Zürich:"}
        accent={isEn ? "Zurich & Dübendorf" : "Eiseninfusionen & Ferritinlabor"}
        lead={isEn
          ? "Reclaim your vitality and focus. Chronic exhaustion, morning tiredness, and brain fog are frequently caused by depleted iron stores. At Praxen Jerumed, we provide same-day ferritin laboratory tests and comfortable intravenous Ferinject infusions under medical supervision. Consultations by appointment only."
          : "Müde, erschöpft oder antriebslos? Eisenmangel gehört zu den häufigsten Ursachen chronischer Erschöpfung in der Schweiz – besonders bei Frauen, Sportlern und nach Infektionen. In unserem spezialisierten Eisenzentrum in Zürich und Dübendorf bestimmen wir Ihren Ferritinspiegel sofort im Praxislabor und füllen Ihre Eisenspeicher mit ärztlich überwachten Ferinject-Kurzinfusionen rasch auf. Sprechstunde nur mit Termin."}
        badges={isEn
          ? ["Recognised by health insurance (KVG)", "Same-Day Ferritin Blood Test", "Rapid 15-Min Ferinject Infusion"]
          : ["Krankenkassen-anerkannt (KVG)", "Ferritin-Schnellanalyse vor Ort", "15 Min. Kurzinfusion im Ruheraum"]}
        actions={[
          { label: isEn ? "Book Iron Consultation" : "Eisensprechstunde online buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
        info="Standorte: Zürich Altstetten · Zürich Seefeld · Dübendorf"
      />

      <Section
        tint
        eyebrow={isEn ? "Symptoms & Laboratory Assessment" : "Symptome & Labordiagnostik"}
        title={isEn ? "Do You Suffer From Iron Depletion?" : "Typische Anzeichen eines Eisenmangels"}
        text={isEn
          ? "Iron is essential for oxygen transport in the blood and mitochondrial energy production in every cell. When iron reserves fall below critical thresholds, patients frequently experience a cluster of debilitating symptoms."
          : "Eisen ist der lebensnotwendige Baustein für das Hämoglobin und die Energieversorgung jeder einzelnen Körperzelle. Ein Mangel führt schleichend zu einem Leistungsabfall, der mit Eisentabletten oft nur quälend langsam behoben werden kann."}
      >
        <Items
          cols={4}
          items={[
            { title: "Chronische Erschöpfung", text: "Ständige Müdigkeit trotz ausreichendem Schlaf, morgendliche Abgeschlagenheit und Antriebslosigkeit im Alltag." },
            { title: "Konzentrationsstörungen", text: "Vergesslichkeit, Brain Fog (Gehirnnebel), mentale Trägheit und verminderte Leistungsfähigkeit bei der Arbeit." },
            { title: "Körperliche Symptome", text: "Kopfschmerzen, Schwindel, Kurzatmigkeit bei Treppensteigen, Kälteempfindlichkeit und Frösteln." },
            { title: "Haare, Haut & Nägel", text: "Diffuser Haarausfall, brüchige Fingernägel, eingerissene Mundwinkel (Rhagaden) und blasse Hautfarbe." },
          ]}
        />
      </Section>

      <Section
        eyebrow={isEn ? "Clinical Advantages" : "Warum eine Eiseninfusion statt Tabletten?"}
        title={isEn ? "Targeted Replenishment with Maximum Bioavailability" : "Effektiver Ausgleich ohne Magen-Darm-Belastung"}
      >
        <Items
          cols={2}
          items={[
            {
              title: "Eisentabletten (Oral): Häufige Probleme",
              cons: true,
              points: [
                "Nur 5 bis 10% des Eisens wird über den Darm tatsächlich aufgenommen.",
                "Häufige Nebenwirkungen: Übelkeit, Magenbrennen, Verstopfung oder Durchfall.",
                "Oft sind monatelange Einnahmen nötig, um nennenswerte Effekte zu erzielen.",
              ],
            },
            {
              title: "Ferinject-Kurzinfusion (Intravenös): Der moderne Standard",
              points: [
                "100% Bioverfügbarkeit: Gelangt direkt ins Blut zu den Bildungsstätten der roten Blutkörperchen.",
                "Keinerlei Magenbeschwerden: Umgeht den Verdauungstrakt vollständig.",
                "Schnelle Erholung: Speicher werden in 1–2 Sitzungen komplett aufgefüllt.",
              ],
            },
          ]}
        />
      </Section>

      <Section
        tint
        eyebrow={isEn ? "Locations & Access" : "Unsere Eisenzentren im Grossraum Zürich"}
        title={isEn ? "Three Convenient Locations Across Zurich" : "Drei Standorte für Ihre Eisentherapie"}
      >
        <Places
          items={[
            { id: "altstetten", title: "Zürich Altstetten", note: "Tram 2 / Bus 31 / Bahnhof Altstetten" },
            { id: "duebendorf", title: "Dübendorf", note: "Bahnhof Dübendorf & Stettbach · Glattal / Zürich Nordost" },
            { id: "seefeld", title: "Zürich Seefeld", note: "Tram 11, 15 Haltestelle Wildbachstrasse" },
          ]}
        />
      </Section>

      <Faq
        eyebrow={isEn ? "FAQ" : "Häufige Fragen"}
        title={isEn ? "Questions About Iron Infusions" : "Fragen zur Eiseninfusion & Kostenübernahme"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Feel Energetic Again. Book Your Iron Test." : "Schluss mit Müdigkeit: Ferritinspiegel jetzt prüfen lassen."}
        text={isEn
          ? "Book your blood test or infusion consultation online in just two minutes. We will gladly analyze your values."
          : "Sichern Sie sich Ihren Beratungstermin bequem online oder rufen Sie uns direkt an. Unser Ärzteteam berät Sie kompetent und persönlich."}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Online Termin buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
        note="Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)"
      />
    </>
  );
}
