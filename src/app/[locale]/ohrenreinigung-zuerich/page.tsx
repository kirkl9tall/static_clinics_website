import type { Metadata } from "next";
import { Cta, Faq, Hero, Items, Places, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { ALTSTETTEN_TRAVEL, practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "ohrenreinigung-zuerich";

const altstetten = practiceOf("altstetten");
const seefeld = practiceOf("seefeld");
const winterthur = practiceOf("winterthur");
const wald = practiceOf("wald");
const duebendorf = practiceOf("duebendorf");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Ear Wax Removal Zurich & Dübendorf – Ear Cleaning"
    : "Ohrenreinigung & Ohrenspülung Zürich & Dübendorf";

  const description = isEn
    ? "Professional ear wax removal & gentle ear cleaning in Zurich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH. Medical care for blocked ears. Book online!"
    : "Professionelle Ohrenreinigung & sanfte Ohrenspülung in Zürich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH. Ärztliche Cerumen-Entfernung. Jetzt buchen!";

  const keywords = isEn
    ? [
        "Ear wax removal Zurich",
        "Ear cleaning Zurich",
        "Ear wax removal near me",
        "Ear wax removal Switzerland",
        "Ear wax removal Wald ZH",
        "Ear irrigation Zurich",
        "Ear syringing Zurich",
        "Blocked ear treatment Zurich",
        "Professional ear cleaning Zurich",
        "Microsuction ear cleaning Zurich",
        "Ear cleaning clinic near me",
      ]
    : [
        "Ohrenreinigung Zürich",
        "Ohrenspülung Zürich",
        "Ohrenreinigung Dübendorf",
        "Ohrenspülung Dübendorf",
        "Ohrenreinigung Wald ZH",
        "Ohrenschmalz entfernen Zürich",
        "Professionelle Ohrenreinigung",
        "Ohrspülung Zürich",
        "Ohren reinigen lassen Kosten Schweiz",
        "Ohrenreinigung Altstetten",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Ohrenreinigung Zürich Praxen Jerumed" }],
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

export default async function OhrenreinigungZuerichPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "Is professional ear wax removal painful?",
          answer:
            "We use body-temperature sterile water and specialized gentle irrigation or micro-suction instruments. Most patients feel only a slight tickle. Please tell us straight away if anything feels uncomfortable.",
        },
        {
          question: "Why should I not use cotton buds (Q-tips) to clean my ears?",
          answer:
            "Cotton buds push earwax deeper into the ear canal against the eardrum, forming a hard, impacted plug (cerumen plug). Furthermore, they carry a high risk of puncturing the delicate eardrum or injuring the sensitive skin of the canal, leading to painful infections.",
        },
        {
          question: "How long does the ear cleaning appointment take?",
          answer:
            "The entire consultation usually takes around 15 to 20 minutes. It includes an otoscopic examination of the eardrum before and after the procedure to ensure the canal is completely clean and healthy.",
        },
        {
          question: "I have suddenly lost hearing. Is ear irrigation the right thing?",
          answer:
            "No. If you have sudden hearing loss, please see a doctor immediately.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "When performed by a doctor for symptomatic ear blockage, pressure, or pain, the consultation and procedure are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "Where can I receive professional ear wax removal in Zurich?",
          answer:
            `We offer professional ear cleaning at all five practices: in Dübendorf (${duebendorf.address}), in Zurich Altstetten (${altstetten.address}), in Zurich Seefeld (${seefeld.address}), in Winterthur (${winterthur.address}) and in Wald ZH (Praxis Felsenau, ${wald.address}). Consultations are by appointment only.`,
        },
      ]
    : [
        {
          question: "Ist die professionelle Ohrenreinigung / Ohrenspülung schmerzhaft?",
          answer:
            "Wir verwenden körperwarmes Wasser und fein dosierte medizinische Spülsysteme. Die meisten Patientinnen und Patienten verspüren lediglich ein leichtes Kitzeln. Bitte sagen Sie sofort, wenn Ihnen etwas unangenehm ist.",
        },
        {
          question: "Warum sollte man keine Wattestäbchen (Q-Tips) im Ohr verwenden?",
          answer:
            "Wattestäbchen schieben den Ohrenschmalz meist wie einen Stempel tiefer in den Gehörgang direkt vor das Trommelfell. Dadurch verhärtet sich das Cerumen zu einem Pfropf. Zudem besteht die Gefahr, das empfindliche Trommelfell zu verletzen oder schmerzhafte Gehörgangsentzündungen zu verursachen.",
        },
        {
          question: "Wie lange dauert ein Termin zur Ohrenreinigung?",
          answer:
            "Der Termin dauert in der Regel 15 bis 20 Minuten. Vor und nach der Spülung führt die Ärztin oder der Arzt eine gründliche Otoskopie (Spiegelung des Gehörgangs) durch, um den Zustand von Trommelfell und Gehörgang genau zu überprüfen.",
        },
        {
          question: "Ich höre plötzlich nichts mehr. Hilft eine Ohrenspülung?",
          answer:
            "Nein. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen.",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Bei Beschwerden wie Druckgefühl, Schmerzen oder verstopftem Gehörgang handelt es sich um eine medizinisch indizierte Leistung, die über die Grundversicherung (KVG) nach TARDOC abgerechnet wird; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "An welchen Standorten in Zürich wird die Ohrenreinigung angeboten?",
          answer:
            `Wir bieten die professionelle Ohrenspülung und Cerumen-Entfernung in der Hausarztpraxis Dübendorf (${duebendorf.address}), in der Hausarztpraxis Zürich Altstetten (${altstetten.address}), in der Hausarztpraxis Seefeld (${seefeld.address}), in der Hausarztpraxis Winterthur (${winterthur.address}) und in der Praxis Felsenau in Wald ZH (${wald.address}) an. Sprechstunde nur mit Termin.`,
        },
      ];

  const procedureJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: isEn ? "Professional Ear Wax Removal & Ear Irrigation Zurich" : "Professionelle Ohrenreinigung & Ohrenspülung (Ear Wax Removal Zurich)",
    description: isEn
      ? "Medical examination of the ear canal (otoscopy) and gentle irrigation to remove ear wax plugs in Zurich Altstetten, Seefeld, Dübendorf, Winterthur and Wald ZH."
      : "Ärztliche Gehörgangsspiegelung (Otoskopie) und schonende Spülung zur Entfernung von Ohrenschmalzpfropfen in Zürich Altstetten, Seefeld, Dübendorf, Winterthur und Wald ZH.",
    howPerformed: isEn
      ? "Otoscopic inspection, then gentle irrigation with body-temperature water or micro-suction according to medical quality standards."
      : "Otoskopische Inspektion, anschliessend sanfte Spülung mit körperwarmem Wasser oder Mikrosaugung nach medizinischen Qualitätsstandards.",
    provider: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
      telephone: intlPhone(duebendorf.phone),
      url: BASE_URL,
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Services" : "Leistungen", path: "/services" },
    { name: isEn ? "Ear Wax Removal Zurich" : "Ohrenreinigung Zürich", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={procedureJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={isEn ? "Ear Wax Removal Zurich & Dübendorf" : "Ohrenreinigung Zürich & Dübendorf"}
        title={isEn ? "Professional Ear Wax Removal" : "Professionelle Ohrenreinigung &"}
        accent={isEn ? "Zurich & Dübendorf" : "Ohrenspülung Zürich"}
        lead={isEn
          ? "Blocked ear, uncomfortable ear pressure, or muffled sounds after showering or bathing? At Praxen Jerumed in Zurich Altstetten, Seefeld, Dübendorf, Winterthur and Wald ZH, our physicians perform gentle ear irrigation and cerumen extraction. Consultations by appointment only."
          : "Verstopftes Ohr, unangenehmes Druckgefühl oder dumpfes Hören nach dem Duschen oder Baden? Ein festsitzender Ohrenschmalzpfropf (Cerumen obturans) lässt sich mit Hausmitteln selten lösen. In unseren Praxen in Dübendorf, Zürich Altstetten, Seefeld, Winterthur und Wald ZH führen erfahrene Ärztinnen und Ärzte eine schonende Ohrenspülung durch. Sprechstunde nur mit Termin."}
        notice={isEn ? "If you have sudden hearing loss, please see a doctor immediately." : "Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen."}
        badges={isEn
          ? ["Recognised by health insurance (KVG)", "Fast 15-Minute Procedure", "Gentle irrigation"]
          : ["Krankenkassen-anerkannt (KVG)", "Schnelle 15-Minuten Behandlung", "Schonende Spülung"]}
        actions={[
          { label: isEn ? "Book Online" : "Online Termin buchen", book: true },
          { label: `${duebendorf.phone} (Dübendorf)`, tel: duebendorf.phone },
          { label: `${altstetten.phone} (Altstetten)`, tel: altstetten.phone },
        ]}
      />

      <Section
        tint
        eyebrow={isEn ? "Clinical Indications" : "Wann zum Arzt bei Ohrenproblemen?"}
        title={isEn ? "Signs of an Impacted Earwax Plug" : "Typische Symptome eines verstopften Gehörgangs"}
        text={isEn
          ? "Cerumen is naturally produced by ear glands. However, anatomical narrowness, frequent use of in-ear headphones, or cotton buds can compress wax into a tight plug that cannot resolve on its own."
          : "Ohrenschmalz ist eine natürliche Schutzschicht des Gehörgangs. Durch enge Gehörgänge, das Tragen von In-Ear-Kopfhörern oder Wattestäbchen wird das Cerumen jedoch oft tief ins Ohr geschoben und verdichtet sich zu einem festen Pfropfen."}
      >
        <Items
          cols={4}
          items={[
            { title: isEn ? "Muffled Sounds" : "Dumpfes Hören", text: isEn ? "Muted sounds, as if there were cotton wool in your ear – often after showering or swimming." : "Gedämpfte Töne, als ob Watte im Ohr wäre – häufig nach dem Duschen oder Schwimmen." },
            { title: isEn ? "Pressure & Fullness" : "Druckgefühl & Völlegefühl", text: isEn ? "Uncomfortable pressure in the ear that does not go away when you yawn or swallow." : "Unangenehmer Druck im Ohr, der durch Gähnen oder Schlucken nicht verschwindet." },
            { title: isEn ? "Tinnitus & Noise" : "Tinnitus & Rauschen", text: isEn ? "Quiet whistling, humming or rushing in the affected ear caused by pressure on the eardrum." : "Leises Pfeifen, Summen oder Rauschen im betroffenen Ohr durch Druck auf das Trommelfell." },
            { title: isEn ? "Itching & Discomfort" : "Juckreiz & Missempfindungen", text: isEn ? "A dry, rubbing feeling or itching in the ear canal that only gets worse with scratching." : "Trockenes Reibegefühl oder Jucken im Gehörgang, das durch Kratzen nur noch schlimmer wird." },
          ]}
        />
      </Section>

      <Section
        eyebrow={isEn ? "Procedure Steps" : "Ablauf der Ohrenreinigung in der Praxis"}
        title={isEn ? "Gentle, Safe, and Medically Supervised (15 Minutes)" : "In drei einfachen Schritten zum freien Gehör"}
      >
        <Items
          items={[
            { number: "1", title: isEn ? "Otoscopic Inspection" : "Otoskopische Inspektion", text: isEn ? "The doctor examines the ear canal with an illuminated magnifier to assess the position and hardness of the plug and to rule out inflammation." : "Die Ärztin oder der Arzt begutachtet den Gehörgang mit einer beleuchteten Lupe, um Lage und Härte des Pfropfens zu beurteilen und Entzündungen auszuschliessen." },
            { number: "2", title: isEn ? "Gentle Irrigation" : "Sanfte Spülung", text: isEn ? "The ear wax is loosened with body-temperature water and gentle, controlled pressure and rinsed out of the ear hygienically." : "Mit körperwarmem Wasser und sanftem, kontrolliertem Druck wird das Cerumen gelöst und hygienisch aus dem Ohr herausgespült." },
            { number: "3", title: isEn ? "Final Check" : "Abschlusskontrolle", text: isEn ? "Another look into the ear to confirm that the eardrum is intact and the ear canal is clear." : "Erneute Spiegelung zur Bestätigung, dass das Trommelfell intakt und der Gehörgang frei ist." },
          ]}
        />
      </Section>

      <Section
        tint
        eyebrow={isEn ? "Practice Locations" : "Standorte in der Region Zürich"}
        title={isEn ? "Where to Find Us for Ear Cleaning" : "Unsere Praxen für Ohrenspülung"}
      >
        <Places
          items={[
            {
              id: "duebendorf", title: "Hausarztpraxis Dübendorf", area: isEn ? "Glattal / north-east Zurich" : "Glattal / Zürich Nordost", note: isEn ? "Near Dübendorf & Stettbach stations" : "Nähe Bahnhof Dübendorf & Stettbach",
              hours: isEn ? "By appointment only" : "Sprechstunde nur mit Termin",
            },
            {
              id: "altstetten", title: "Hausarztpraxis Zürich Altstetten", area: isEn ? "district 9" : "Kreis 9", note: ALTSTETTEN_TRAVEL[isEn ? "en" : "de"],
              hours: isEn ? "By appointment only" : "Sprechstunde nur mit Termin",
            },
            {
              id: "seefeld", title: "Hausarztpraxis Zürich Seefeld", area: isEn ? "district 8" : "Kreis 8", note: isEn ? "Tram 11, 15 to Wildbachstrasse" : "Tram 11, 15 Haltestelle Wildbachstrasse",
              hours: isEn ? "By appointment only" : "Sprechstunde nur mit Termin",
            },
            {
              id: "winterthur", title: "Hausarztpraxis Winterthur", note: isEn ? "A few minutes on foot from Winterthur main station" : "Wenige Gehminuten vom Hauptbahnhof Winterthur",
              hours: isEn ? "By appointment only" : "Sprechstunde nur mit Termin",
            },
            {
              id: "wald", title: "Praxis Felsenau Wald ZH", area: isEn ? "Zurich Oberland" : "Zürcher Oberland", note: isEn ? "Wald ZH station within walking distance" : "Bahnhof Wald ZH in Gehdistanz",
              hours: isEn ? "By appointment only" : "Sprechstunde nur mit Termin",
            },
          ]}
        />
      </Section>

      <Faq
        eyebrow={isEn ? "FAQ" : "Häufige Fragen"}
        title={isEn ? "Questions About Ear Cleaning" : "Fragen zur professionellen Ohrenreinigung"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Blocked Ear? Book an Appointment." : "Verstopftes Ohr? Heute noch Termin sichern."}
        text={isEn
          ? "Call us or book your appointment online. Our practices in Dübendorf, Altstetten, Seefeld, Winterthur and Wald ZH will be glad to help."
          : "Rufen Sie uns an oder buchen Sie Ihren Termin online. Unsere Praxen in Dübendorf, Altstetten, Seefeld, Winterthur und Wald ZH helfen Ihnen schnell und unkompliziert."}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Online Termin buchen", book: true },
          { label: `${duebendorf.phone} (Dübendorf)`, tel: duebendorf.phone },
        ]}
        note={isEn ? "Medically reviewed by the Jerumed practice management · Compliant with the Swiss Therapeutic Products Act (HMG)" : "Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)"}
      />
    </>
  );
}
