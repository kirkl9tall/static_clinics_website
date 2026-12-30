import type { Metadata } from "next";
import { Block, Cta, Facts, Faq, Hero, Items, Photo, Section, Split } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "urologie-duebendorf-zug";

const altstetten = practiceOf("altstetten");
const winterthur = practiceOf("winterthur");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Urologist Zurich Altstetten & Winterthur"
    : "Urologe Zürich Altstetten & Winterthur";

  const description = isEn
    ? "Urology in Zurich Altstetten and Winterthur with Dr. med. Jamil Alsaaydeh: Prostate check-ups, kidney stones, bladder & men's health. By appointment only."
    : "Urologie in Zürich Altstetten und Winterthur mit Dr. med. Jamil Alsaaydeh: Prostatavorsorge, Nierensteine, Blase & Männergesundheit. Nur mit Termin.";

  const keywords = [
    "Urologe Zürich Altstetten",
    "Urologe Winterthur",
    "Urologie Zürich",
    "Urologie Winterthur",
    "Dr. med. Jamil Alsaaydeh",
    "Prostatavorsorge Zürich",
    "Prostatavorsorge Winterthur",
    "Männergesundheit Winterthur",
    "Nierensteine Arzt Zürich",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Urologie Zürich Altstetten & Winterthur" }],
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

export default async function UrologiePage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "When should men schedule their first routine prostate screening?",
          answer:
            "Urological guidelines recommend an initial prostate check-up starting at age 45. For men with a family history of prostate disease (father, brother), screenings should begin at age 40. The check includes a physical examination, ultrasound, and blood PSA measurement.",
        },
        {
          question: "Does Dr. Alsaaydeh treat female patients with bladder issues?",
          answer:
            "Yes! Urology treats urinary tract disorders in both men and women. We frequently see female patients for recurrent urinary tract infections (cystitis), bladder pain, overactive bladder syndrome, and urinary incontinence.",
        },
        {
          question: "What treatments are available for acute kidney stones?",
          answer:
            "We provide rapid diagnostic ultrasound and imaging to locate the stone, followed by pain management and medication to help the stone pass on its own.",
        },
        {
          question: "Which languages are spoken during consultations?",
          answer:
            "Dr. med. Jamil Alsaaydeh conducts consultations fluently in German, English, Arabic (طبيب مسالك بولية عربي في سويسرا), and Russian, ensuring personalized care for diverse patient communities.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "Medically necessary urological assessments are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
      ]
    : [
        {
          question: "Ab welchem Alter ist eine Prostatavorsorgeuntersuchung ratsam?",
          answer:
            "Fachgesellschaften empfehlen Männern eine jährliche Prostatavorsorge ab dem 45. Lebensjahr. Bei familiärer Vorbelastung (Prostataerkrankung beim Vater oder Bruder) wird die erste Kontrolle bereits ab dem 40. Lebensjahr empfohlen. Die Untersuchung umfasst ein Tastbefund, Ultraschall und die PSA-Blutwertbestimmung.",
        },
        {
          question: "Behandelt der Urologe auch Frauen bei Blasenbeschwerden?",
          answer:
            "Ja, absolut! Die Urologie ist für den gesamten Harntrakt von Frauen und Männern zuständig. Wir behandeln häufig Frauen mit chronischen Blasenentzündungen, schmerzhafter Reizblase, Beckenbodenschwäche und unwillkürlichem Harnverlust (Inkontinenz).",
        },
        {
          question: "Wie wird bei akuten Nierensteinen und Nierenkoliken geholfen?",
          answer:
            "Wir führen eine umgehende Ultraschall- und Urindiagnostik durch, leiten eine rasche Schmerztherapie ein und unterstützen den spontanen Steinabgang medikamentös.",
        },
        {
          question: "Welche Sprachen spricht Dr. med. Jamil Alsaaydeh?",
          answer:
            "Dr. med. Jamil Alsaaydeh berät Patientinnen und Patienten fliessend auf Deutsch, Englisch, Arabisch (طبيب مسالك بولية عربي) und Russisch. Dies ermöglicht eine vertrauensvolle Kommunikation bei sensiblen Themen.",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Medizinisch notwendige urologische Abklärungen werden über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
      ];

  const physicianJsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${BASE_URL}/de/${SLUG}#physician`,
    name: "Dr. med. Jamil Alsaaydeh",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    medicalSpecialty: "Urology",
    description: isEn
      ? "Specialist in urology FMH. Urology consultations in Zurich Altstetten and Winterthur, by appointment only."
      : "Facharzt für Urologie FMH. Urologische Sprechstunde in Zürich Altstetten und Winterthur, nur mit Termin.",
    telephone: intlPhone(winterthur.urologyPhone!),
    isAcceptingNewPatients: true,
    worksFor: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
    location: [
      {
        "@type": "MedicalClinic",
        name: "Hausarztpraxis Altstetten",
        telephone: intlPhone(altstetten.phone),
        address: {
          "@type": "PostalAddress",
          streetAddress: altstetten.address,
          addressLocality: altstetten.city,
          postalCode: altstetten.zip,
          addressRegion: "ZH",
          addressCountry: "CH",
        },
      },
      {
        "@type": "MedicalClinic",
        name: "Hausarztpraxis Winterthur",
        telephone: intlPhone(winterthur.urologyPhone!),
        address: {
          "@type": "PostalAddress",
          streetAddress: winterthur.address,
          addressLocality: winterthur.city,
          postalCode: winterthur.zip,
          addressRegion: "ZH",
          addressCountry: "CH",
        },
      },
    ],

  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Services" : "Leistungen", path: "/services" },
    { name: isEn ? "Urology Zurich Altstetten & Winterthur" : "Urologie Zürich Altstetten & Winterthur", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={physicianJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={`Zürich Altstetten (${altstetten.address}) & Winterthur (${winterthur.address})`}
        title={isEn ? "Urology" : "Urologie & Männergesundheit"}
        accent={isEn ? "Zurich Altstetten & Winterthur" : "Zürich Altstetten & Winterthur"}
        lead={isEn
          ? "Urology with Dr. med. Jamil Alsaaydeh (specialist in urology FMH). At the Altstetten and Winterthur practices we offer diagnostics and personal care for prostate, kidney and bladder conditions and men's health. Consultations by appointment only."
          : "Urologie mit Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH). In den Praxen Altstetten und Winterthur bieten wir Diagnostik und persönliche Betreuung bei Prostata-, Nieren-, Blasen- und Männerleiden. Sprechstunde nur mit Termin."}
        badges={isEn
          ? ["Recognised by health insurance (KVG & VVG)", "Specialist in Urology FMH", "For Men & Women"]
          : ["Krankenkassen-anerkannt (KVG & VVG)", "Facharzt für Urologie FMH", "Für Männer & Frauen"]}
        actions={[
          { label: isEn ? "Book Consultation" : "Sprechstunde online buchen", book: true },
          { label: `${winterthur.urologyPhone} (Winterthur)`, tel: winterthur.urologyPhone },
          { label: `${altstetten.phone} (Altstetten)`, tel: altstetten.phone },
        ]}
      />

      <Section
        tint
        eyebrow={isEn ? "Clinical Services" : "Urologisches Leistungsspektrum"}
        title={isEn ? "Modern Diagnostic & Therapeutic Care" : "Moderne Diagnostik & schonende Therapien"}
        text={isEn
          ? "Urological conditions call for precision and trust. We advise you discreetly and according to current medical knowledge."
          : "Urologische Erkrankungen verlangen hohe fachliche Präzision und ein tiefes Vertrauensverhältnis. Wir beraten Sie diskret und nach modernstem medizinischen Wissensstand."}
      >
        <Items
          cols={2}
          items={[
            {
              title: isEn ? "Prostate Diagnostics & Check-ups" : "Prostatadiagnostik & Vorsorge",
              text: isEn
                ? "Prostate check-up, PSA test, ultrasound of the prostate, and assessment and medication for benign prostate enlargement (BPH) and frequent urination at night."
                : "Ganzheitlicher Prostata-Check-up, PSA-Wert-Bestimmung, Ultraschall der Prostata sowie Abklärung und medikamentöse Therapie bei gutartiger Prostatavergrösserung (BPH) und häufigem nächtlichem Wasserlassen.",
              points: isEn ? ["Early detection of prostate cancer", "Gentle relief of urination problems"] : ["Früherkennung von Prostatakarzinomen", "Miktionsbeschwerden schonend lindern"],
            },
            {
              title: isEn ? "Kidney & Urinary Stones" : "Nierensteine & Harnsteine",
              text: isEn
                ? "Rapid assessment of kidney colic, ultrasound to locate the stone, and treatment with medication."
                : "Rasche Akutabklärung bei Nierenkoliken, bildgebende Sonographie zur Steinlokalisation und medikamentöse Behandlung.",
              points: isEn ? ["Pain relief for acute colic", "Prevention of new stones & dietary advice"] : ["Schmerzlinderung bei akuten Koliken", "Rezidivprophylaxe & Ernährungsberatung"],
            },
            {
              title: isEn ? "Bladder Health & Incontinence" : "Blasengesundheit & Inkontinenz",
              text: isEn
                ? "Diagnostics for recurrent urinary tract infections in women and men, overactive bladder, urge incontinence and stress incontinence. Individual treatment plans for quality of life."
                : "Umfassende Diagnostik bei wiederkehrenden Harnwegsinfekten bei Frauen und Männern, Reizblase, Dranginkontinenz und Belastungsinkontinenz. Individuelle Therapiepläne für Lebensqualität im Alltag.",
              points: isEn ? ["Diagnostics for women and men", "Modern treatment with medication"] : ["Diagnostik für Frauen und Männer", "Moderne medikamentöse Therapien"],
            },
            {
              title: isEn ? "Men's Health & Andrology" : "Männergesundheit & Andrologie",
              text: isEn
                ? "Consultations for erectile dysfunction, testosterone deficiency (hypogonadism / andropause), loss of libido and fertility assessments."
                : "Spezialisierte Sprechstunde bei Potenzstörungen (erektile Dysfunktion), Testosteronmangel (Hypogonadismus / Andropause), Libidoverlust und Fertilitätsabklärungen bei Kinderwunsch.",
              points: isEn ? ["Hormone status & targeted replacement", "Discreet, confidential atmosphere"] : ["Hormonstatus & gezielte Substitution", "Diskrete, vertrauensvolle Atmosphäre"],
            },
          ]}
        />
      </Section>

      <Split side={<Photo id="alsaaydeh" alt="Dr. med. Jamil Alsaaydeh" />}>
        <Block
          eyebrow={isEn ? "Urology Specialist" : "Facharztprofil"}
          title="Dr. med. Jamil Alsaaydeh"
          text={isEn
            ? "Dr. med. Jamil Alsaaydeh is a specialist in urology FMH and works at the Altstetten and Winterthur practices. He treats men and women and offers consultations in several languages."
            : "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie FMH und in den Praxen Altstetten und Winterthur tätig. Er behandelt Männer und Frauen und berät in mehreren Sprachen."}
        >
          <Facts
            items={[
              { term: isEn ? "Title" : "Titel", text: isEn ? "Specialist in Urology FMH" : "Facharzt für Urologie FMH" },
              { term: isEn ? "Languages:" : "Sprachen:", text: isEn ? "German, English, Russian, Arabic" : "Deutsch, Englisch, Russisch, Arabisch" },
              { term: isEn ? "Locations:" : "Standorte:", text: `Zürich Altstetten (${altstetten.address}) & Winterthur (${winterthur.address})` },
            ]}
          />
        </Block>
      </Split>

      <Faq
        tint
        eyebrow={isEn ? "FAQ" : "Häufige Fragen"}
        title={isEn ? "Questions About Urology & Screenings" : "Häufige Fragen zur urologischen Sprechstunde"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Schedule Your Urological Consultation Today" : "Vereinbaren Sie Ihren Termin beim Urologen"}
        text={isEn
          ? "Discreet and personal care in Zurich Altstetten and Winterthur. Consultations by appointment only."
          : "Diskrete und persönliche Abklärung in Zürich Altstetten und Winterthur. Sprechstunde nur mit Termin."}
        actions={[
          { label: `${winterthur.urologyPhone} (Winterthur)`, tel: winterthur.urologyPhone },
          { label: `${altstetten.phone} (Altstetten)`, tel: altstetten.phone },
        ]}
        note={isEn ? "Medically reviewed by Dr. med. Jamil Alsaaydeh (specialist in urology FMH) · Compliant with the Swiss Therapeutic Products Act (HMG)" : "Fachlich geprüft durch Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) · Schweizer Heilmittelgesetz-konform (HMG)"}
      />
    </>
  );
}
