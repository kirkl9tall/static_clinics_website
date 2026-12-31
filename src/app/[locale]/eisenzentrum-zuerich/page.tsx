import type { Metadata } from "next";
import { Cta, Faq, Hero, Items, Places, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { CENTRAL_PHONE } from "@/data/network";
import { ALTSTETTEN_TRAVEL, practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "eisenzentrum-zuerich";

const altstetten = practiceOf("altstetten");
const seefeld = practiceOf("seefeld");
const duebendorf = practiceOf("duebendorf");
const winterthur = practiceOf("winterthur");
const wald = practiceOf("wald");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Iron Infusion Center Zurich & Dübendorf"
    : "Eisenzentrum Zürich & Dübendorf – Eiseninfusionen";

  const description = isEn
    ? "Iron center in Zurich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH: Rapid ferritin blood test & iron infusions for iron deficiency. By appointment."
    : "Eisenzentrum Zürich (Altstetten, Seefeld), Dübendorf, Winterthur & Wald ZH: Ferritin-Schnelltest & ärztliche Eiseninfusionen bei Eisenmangel. Nur mit Termin.";

  const keywords = isEn
    ? [
        "Iron infusion Zurich",
        "Iron center Zurich",
        "Iron infusion Switzerland",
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
        "Kosten Eiseninfusion Schweiz",
        "Wie schnell wirkt eine Eiseninfusion",
        "Eisenzentrum Dübendorf",
        "Eiseninfusion Seefeld",
        "Eiseninfusion Altstetten",
        "Eiseninfusion Winterthur",
        "Eiseninfusion Wald ZH",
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
          question: "When is an intravenous iron infusion medically indicated?",
          answer:
            "An intravenous iron infusion is recommended when oral iron tablets are poorly tolerated (causing nausea, stomach cramps, or constipation), when absorption in the gastrointestinal tract is insufficient, or when severe iron deficiency requires a rapid replenishment of bodily iron stores to alleviate debilitating exhaustion.",
        },
        {
          question: "How quickly do iron infusions work against chronic fatigue?",
          answer:
            "Most patients experience a noticeable boost in physical energy, improved mental concentration, and reduced sleepiness within 7 to 14 days following their iron infusion, as cellular ferritin levels and hemoglobin synthesis normalize.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "When iron deficiency is laboratory-confirmed (low ferritin level and/or reduced transferrin saturation) accompanied by clinical symptoms (such as chronic fatigue, restless legs, or hair thinning), the assessment and infusion are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "How is the infusion administered and how long does an appointment take?",
          answer:
            "The iron infusion is given through a vein under medical supervision. Afterwards you stay at the practice for at least 30 minutes for observation. Please plan about one hour in total.",
        },
        {
          question: "What side effects can an iron infusion have?",
          answer:
            "Side effects are possible, rarely also severe allergic reactions. That is why you stay at the practice for at least 30 minutes after the infusion for observation.",
        },
        {
          question: "At which Jerumed locations in Zurich can I receive an iron infusion?",
          answer:
            `Iron infusions are offered at all five practices: Zurich Altstetten (${altstetten.address}), Zurich Seefeld (${seefeld.address}), Dübendorf (${duebendorf.address}), Winterthur (${winterthur.address}) and Wald ZH (Praxis Felsenau, ${wald.address}).`,
        },
      ]
    : [
        {
          question: "Wann ist eine intravenöse Eiseninfusion medizinisch sinnvoll?",
          answer:
            "Eine intravenöse Eiseninfusion ist angezeigt, wenn Eisenspeicher rasch aufgefüllt werden müssen, wenn orale Eisentabletten zu Magen-Darm-Beschwerden (Übelkeit, Verstopfung, Bauchkrämpfe) führen oder wenn die Aufnahme über den Darm ungenügend ist. Die Eiseninfusion umgeht den Magen-Darm-Trakt.",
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
            "Die Eiseninfusion wird unter ärztlicher Aufsicht über eine Vene verabreicht. Danach bleiben Sie mindestens 30 Minuten zur Beobachtung in der Praxis. Planen Sie insgesamt etwa eine Stunde ein.",
        },
        {
          question: "Welche Nebenwirkungen kann eine Eiseninfusion haben?",
          answer:
            "Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen. Deshalb bleiben Sie nach der Infusion mindestens 30 Minuten zur Beobachtung in der Praxis.",
        },
        {
          question: "An welchen Standorten in Zürich kann ich eine Eiseninfusion erhalten?",
          answer:
            `Wir bieten das spezialisierte Eisenzentrum an fünf Standorten an: in Zürich Altstetten (${altstetten.address}), in Zürich Seefeld (${seefeld.address}), in Dübendorf (${duebendorf.address}), in Winterthur (${winterthur.address}) und in Wald ZH (Praxis Felsenau, ${wald.address}).`,
        },
      ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: isEn ? "Iron Centre & Iron Infusions Zurich – Praxen Jerumed" : "Eisenzentrum & Eiseninfusionen Zürich – Praxen Jerumed",
    description: isEn
      ? "Diagnosis of iron deficiency and medically supervised iron infusions in Zurich Altstetten, Seefeld, Dübendorf, Winterthur and Wald ZH."
      : "Spezialisierte Diagnostik von Eisenmangel und ärztlich überwachte Eiseninfusionen in Zürich Altstetten, Seefeld, Dübendorf, Winterthur und Wald ZH.",
    howPerformed: isEn
      ? "Blood sample for ferritin and transferrin analysis in the practice laboratory, followed by an iron infusion under medical supervision and at least 30 minutes of observation."
      : "Venöse Blutentnahme zur Ferritin- und Transferrin-Analyse im Praxislabor, anschliessend Eiseninfusion unter ärztlicher Aufsicht und mindestens 30 Minuten Beobachtung.",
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
        eyebrow={isEn ? "Iron Centre Zurich (Altstetten & Seefeld), Dübendorf, Winterthur & Wald ZH" : "Eisenzentrum Zürich (Altstetten & Seefeld), Dübendorf, Winterthur & Wald ZH"}
        title={isEn ? "Iron Infusion Clinic" : "Eisenzentrum Zürich:"}
        accent={isEn ? "Zurich & Dübendorf" : "Eiseninfusionen & Ferritinlabor"}
        lead={isEn
          ? "Tired, exhausted or lacking drive? Chronic exhaustion, morning tiredness, and brain fog can be caused by depleted iron stores. At Praxen Jerumed, we provide same-day ferritin laboratory tests and iron infusions under medical supervision. Consultations by appointment only."
          : "Müde, erschöpft oder antriebslos? Eisenmangel gehört zu den häufigsten Ursachen chronischer Erschöpfung in der Schweiz – besonders bei Frauen, Sportlern und nach Infektionen. In unserem spezialisierten Eisenzentrum in Zürich, Dübendorf, Winterthur und Wald ZH bestimmen wir Ihren Ferritinspiegel sofort im Praxislabor und behandeln einen Eisenmangel, wenn nötig, mit ärztlich überwachten Eiseninfusionen. Sprechstunde nur mit Termin."}
        badges={isEn
          ? ["Recognised by health insurance (KVG)", "Same-Day Ferritin Blood Test", "Plan about one hour"]
          : ["Krankenkassen-anerkannt (KVG)", "Ferritin-Schnellanalyse vor Ort", "Etwa eine Stunde einplanen"]}
        actions={[
          { label: isEn ? "Book Iron Consultation" : "Eisensprechstunde online buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
        info={isEn ? "Locations: Zurich Altstetten · Zurich Seefeld · Dübendorf · Winterthur · Wald ZH" : "Standorte: Zürich Altstetten · Zürich Seefeld · Dübendorf · Winterthur · Wald ZH"}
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
            { title: isEn ? "Chronic Exhaustion" : "Chronische Erschöpfung", text: isEn ? "Constant tiredness despite enough sleep, morning fatigue and lack of drive in everyday life." : "Ständige Müdigkeit trotz ausreichendem Schlaf, morgendliche Abgeschlagenheit und Antriebslosigkeit im Alltag." },
            { title: isEn ? "Poor Concentration" : "Konzentrationsstörungen", text: isEn ? "Forgetfulness, brain fog, mental sluggishness and reduced performance at work." : "Vergesslichkeit, Brain Fog (Gehirnnebel), mentale Trägheit und verminderte Leistungsfähigkeit bei der Arbeit." },
            { title: isEn ? "Physical Symptoms" : "Körperliche Symptome", text: isEn ? "Headaches, dizziness, shortness of breath when climbing stairs, sensitivity to cold and shivering." : "Kopfschmerzen, Schwindel, Kurzatmigkeit bei Treppensteigen, Kälteempfindlichkeit und Frösteln." },
            { title: isEn ? "Hair, Skin & Nails" : "Haare, Haut & Nägel", text: isEn ? "Diffuse hair loss, brittle fingernails, cracked corners of the mouth and pale skin." : "Diffuser Haarausfall, brüchige Fingernägel, eingerissene Mundwinkel (Rhagaden) und blasse Hautfarbe." },
          ]}
        />
      </Section>

      <Section
        eyebrow={isEn ? "Why an Iron Infusion Instead of Tablets?" : "Warum eine Eiseninfusion statt Tabletten?"}
        title={isEn ? "Iron Tablets and Iron Infusion Compared" : "Eisentabletten und Eiseninfusion im Vergleich"}
      >
        <Items
          cols={2}
          items={[
            {
              title: isEn ? "Iron Tablets (Oral): Common Problems" : "Eisentabletten (Oral): Häufige Probleme",
              cons: true,
              points: isEn
                ? [
                    "Only 5 to 10% of the iron is actually absorbed through the bowel.",
                    "Common side effects: nausea, heartburn, constipation or diarrhoea.",
                    "They often have to be taken for months to achieve a noticeable effect.",
                  ]
                : [
                    "Nur 5 bis 10% des Eisens wird über den Darm tatsächlich aufgenommen.",
                    "Häufige Nebenwirkungen: Übelkeit, Magenbrennen, Verstopfung oder Durchfall.",
                    "Oft sind monatelange Einnahmen nötig, um nennenswerte Effekte zu erzielen.",
                  ],
            },
            {
              title: isEn ? "Iron Infusion (Intravenous): What You Should Know" : "Eiseninfusion (Intravenös): Das sollten Sie wissen",
              points: isEn
                ? [
                    "The iron goes directly into the blood and bypasses the digestive tract.",
                    "Side effects are possible, rarely also severe allergic reactions.",
                    "You stay at least 30 minutes for observation. Plan about one hour.",
                  ]
                : [
                    "Das Eisen gelangt direkt ins Blut und umgeht den Verdauungstrakt.",
                    "Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen.",
                    "Sie bleiben mindestens 30 Minuten zur Beobachtung. Planen Sie etwa eine Stunde ein.",
                  ],
            },
          ]}
        />
      </Section>

      <Section
        tint
        eyebrow={isEn ? "Locations & Access" : "Unsere Eisenzentren im Grossraum Zürich"}
        title={isEn ? "Five Locations for Your Iron Therapy" : "Fünf Standorte für Ihre Eisentherapie"}
      >
        <Places
          cols={2}
          items={[
            { id: "altstetten", title: "Zürich Altstetten", note: ALTSTETTEN_TRAVEL[isEn ? "en" : "de"] },
            { id: "duebendorf", title: "Dübendorf", note: isEn ? "Dübendorf & Stettbach stations · Glattal / north-east Zurich" : "Bahnhof Dübendorf & Stettbach · Glattal / Zürich Nordost" },
            { id: "seefeld", title: "Zürich Seefeld", note: isEn ? "Tram 11, 15 to Wildbachstrasse" : "Tram 11, 15 Haltestelle Wildbachstrasse" },
            { id: "winterthur", title: "Winterthur", note: isEn ? "A few minutes on foot from Winterthur main station" : "Wenige Gehminuten vom Hauptbahnhof Winterthur" },
            { id: "wald", title: "Wald ZH (Praxis Felsenau)", note: isEn ? "Wald ZH station within walking distance · Zurich Oberland" : "Bahnhof Wald ZH in Gehdistanz · Zürcher Oberland" },
          ]}
        />
      </Section>

      <Faq
        eyebrow={isEn ? "FAQ" : "Häufige Fragen"}
        title={isEn ? "Questions About Iron Infusions" : "Fragen zur Eiseninfusion & Kostenübernahme"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Tired? Have Your Ferritin Level Checked." : "Müde? Lassen Sie Ihren Ferritinspiegel prüfen."}
        text={isEn
          ? "Book your blood test or infusion consultation online in just two minutes. We will gladly analyze your values."
          : "Sichern Sie sich Ihren Beratungstermin bequem online oder rufen Sie uns direkt an. Unser Ärzteteam berät Sie kompetent und persönlich."}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Online Termin buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
        note={isEn ? "Medically reviewed by the Jerumed practice management · Compliant with the Swiss Therapeutic Products Act (HMG)" : "Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)"}
      />
    </>
  );
}
