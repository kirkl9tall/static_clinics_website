import type { Metadata } from "next";
import { Cta, Faq, Hero, Items, Places, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { CENTRAL_PHONE } from "@/data/network";
import { ALTSTETTEN_TRAVEL, practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "gesichtsreinigung-zuerich";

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
    ? "Professional Facial Cleansing Zurich | Jerumed Aesthetics"
    : "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik";

  const description = isEn
    ? "Professional facial cleansing & deep skin cleansing in Zurich (Altstetten, Seefeld, Dübendorf): Medical cosmetics, pore refinement, and customized skin care at Jerumed Aesthetics. Book online."
    : "Professionelle Gesichtsreinigung & Tiefenreinigung Gesicht in Zürich (Altstetten, Seefeld, Dübendorf): Medizinisch fundierte Kosmetik, porentiefe Ausreinigung & Hautpflege bei Jerumed Ästhetik. Jetzt Termin buchen!";

  const keywords = [
    "Professionelle Gesichtsreinigung Zürich",
    "Tiefenreinigung Gesicht Zürich",
    "Kosmetische Gesichtsbehandlung",
    "Hautpflege und Gesichtsreinigung",
    "Gesichtsreinigung Altstetten, Seefeld und Dübendorf",
    "Gesichtsreinigung Zürich Altstetten",
    "Gesichtsreinigung Zürich Seefeld",
    "Gesichtsreinigung Dübendorf",
    "Medizinische Gesichtsreinigung Zürich",
    "Porenreinigung Zürich",
    "Ausreinigung Gesicht",
    "Aquafacial Zürich",
    "Jerumed Ästhetik",
  ];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${locale}/${SLUG}`,
      siteName: "Praxen Jerumed",
      locale: isEn ? "en_US" : "de_CH",
      images: [
        {
          url: `${BASE_URL}/praxen-jerumed.png`,
          width: 1200,
          height: 630,
          alt: "Professionelle Gesichtsreinigung Zürich – Jerumed Ästhetik",
        },
      ],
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

export default async function GesichtsreinigungZuerichPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How long does a professional facial cleansing treatment take?",
          answer:
            "A standard treatment session takes approximately 60 minutes. Depending on your skin's condition and required extractions, sessions typically range between 45 and 75 minutes.",
        },
        {
          question: "What is the difference between classic cosmetics and medical deep facial cleansing?",
          answer:
            "Unlike conventional wellness cosmetics that work only superficially, our medical facial cleansing combines dermatological skin assessment with potent active ingredients, sterile pore extraction, and medical-grade protocols (such as ZO® Skin Health and enzymatic/fruit acid peels) that treat the root causes of impurities and sebum congestion.",
        },
        {
          question: "How often should I get a professional facial cleansing?",
          answer:
            "For optimal pore clarity and balanced skin health, a cleansing cycle of every 4 to 6 weeks is recommended, harmonizing with your skin's natural cell renewal cycle.",
        },
        {
          question: "At which Jerumed locations is facial cleansing offered?",
          answer:
            `Facial cleansing treatments are available across our network at Zurich Altstetten (${altstetten.address}), Zurich Seefeld (${seefeld.address}), and Dübendorf (${duebendorf.address}).`,
        },
        {
          question: "How do I book an appointment?",
          answer:
            `You can easily book online 24/7 through our digital appointment scheduler or contact our central reception by telephone at ${CENTRAL_PHONE}.`,
        },
      ]
    : [
        {
          question: "Wie lange dauert eine professionelle Gesichtsreinigung?",
          answer:
            "Die Behandlungsdauer beträgt in der Regel ca. 60 Minuten. Je nach individuellem Hautzustand und Ausreinigungsbedarf liegt der Zeitaufwand zwischen 45 und 75 Minuten.",
        },
        {
          question: "Was unterscheidet die medizinische Tiefenreinigung von normaler Kosmetik?",
          answer:
            "Während klassische Kosmetik oft nur oberflächlich pflegt, setzt unsere medizinische Tiefenreinigung auf fundierte dermatologische Hautanalysen, sterile manuelle Ausreinigung und hochpotente Wirkstoffe (wie ZO® Skin Health, Fruchtsäure- und Enzympeelings). Verstopfte Talgdrüsen, Komedonen und Verhornungen werden gezielt an der Wurzel gelöst.",
        },
        {
          question: "Wie oft sollte eine kosmetische Gesichtsbehandlung durchgeführt werden?",
          answer:
            "Für ein dauerhaft klares, verfeinertes Hautbild empfehlen wir eine regelmässige Behandlung im Abstand von 4 bis 6 Wochen, abgestimmt auf den natürlichen 28-tägigen Regenerationszyklus der Haut.",
        },
        {
          question: "An welchen Standorten wird die Gesichtsreinigung angeboten?",
          answer:
            `Die Behandlung wird in unseren modernen Praxisräumen in Zürich Altstetten (${altstetten.address}), Zürich Seefeld (${seefeld.address}) sowie in Dübendorf (${duebendorf.address}) angeboten.`,
        },
        {
          question: "Wie kann ich einen Termin für die Gesichtsreinigung buchen?",
          answer:
            `Sie können Ihren Wunschtermin jederzeit bequem online über unser Terminsystem vereinbaren oder uns telefonisch unter ${CENTRAL_PHONE} kontaktieren.`,
        },
      ];

  const methods = isEn
    ? [
        {
          title: "Medical Deep Pore Cleansing",
          desc: "Sterile manual extraction of blackheads, microcysts, and excess sebum. Rebalances the skin barrier and prevents inflammatory breakouts.",
          badge: "Deep Purity",
        },
        {
          title: "Aquafacial & Hydro-Extraction",
          desc: "Apparative vortex hydrodermabrasion that cleanses pores deeply with gentle suction while infusing the skin with peptides, vitamins, and antioxidants.",
          badge: "Apparative Tech",
        },
        {
          title: "Enzyme & Fruit Acid Peels (AHA/BHA)",
          desc: "Gentle medical exfoliation removing dead corneocytes, regulating hyperkeratosis, and refining uneven skin texture.",
          badge: "Exfoliation",
        },
        {
          title: "ZO® Skin Health Protocols",
          desc: "Targeted clinical skincare protocols based on Dr. Zein Obagi's principles: GSR (Cleanse, Exfoliate, Tone) for cellular barrier health.",
          badge: "Medical Standard",
        },
      ]
    : [
        {
          title: "Medizinische Tiefenreinigung & Ausreinigung",
          desc: "Sterile, präzise manuelle Beseitigung von Mitessern, Talgpfropfen und Verhornungen. Normalisiert die Sebumproduktion und beugt entzündlichen Hautunreinheiten gezielt vor.",
          badge: "Porentiefe Reinheit",
        },
        {
          title: "Aquafacial & apparative Porenreinigung",
          desc: "Sanfte Hydrodermabrasion mit Vakuum-Technologie: Entfernt Unreinheiten und schleust zeitgleich feuchtigkeitsspendende Hyaluronsäure und Vitamine tief in die Haut ein.",
          badge: "Modernste Technik",
        },
        {
          title: "Fruchtsäure- & Enzympeeling (AHA/BHA)",
          desc: "Medizinisch abgestimmte Säurekombinationen lösen abgestorbene Hornlamellen, verfeinern vergrösserte Poren und schenken einen frischen, gleichmässigen Teint.",
          badge: "Zellerneuerung",
        },
        {
          title: "ZO® Skin Health Pflegekonzepte",
          desc: "Dermatologische Wirkstoffpflege nach Dr. Zein Obagi (USA): Getting Skin Ready (GSR) stärkt die hauteigene Barrierefunktion und schützt vor frühzeitiger Hautalterung.",
          badge: "Facharztstandard",
        },
      ];

  const steps = isEn
    ? [
        {
          step: "01",
          title: "Dermatological Skin Analysis",
          desc: "Detailed evaluation of your skin type, hydration levels, sebum distribution, and individual sensitivities.",
        },
        {
          step: "02",
          title: "Preparation & Pore Opening",
          desc: "Gentle cleansing and warm steam or enzymatic softening to relax the pores and prepare the skin tissue.",
        },
        {
          step: "03",
          title: "Deep Cleansing & Extraction",
          desc: "Meticulous manual and apparative extraction of blemishes, blackheads, and impurities under strict sterile hygiene.",
        },
        {
          step: "04",
          title: "Soothing Mask & Active Serum",
          desc: "Application of a calming, cooling mask combined with active antioxidants, hyaluronic acid, and barrier-repairing serums.",
        },
        {
          step: "05",
          title: "Final Care & Sun Protection",
          desc: "Medical moisturizer and broad-spectrum UV protection (SPF 50+) tailored to your skin, plus personalized homecare recommendations.",
        },
      ]
    : [
        {
          step: "01",
          title: "Dermatologische Hautanalyse",
          desc: "Sorgfältige Untersuchung des individuellen Hauttyps, des Feuchtigkeitsgehalts und der Talgdrüsenaktivität zur Wahl der optimalen Wirkstoffformel.",
        },
        {
          step: "02",
          title: "Vorbereitung & Porenöffnung",
          desc: "Gründliche Vorreinigung und schonende Dampf- oder Enzymanwendung zur Öffnung der Porenkanäle und Entlastung des Hautgewebes.",
        },
        {
          step: "03",
          title: "Tiefenreinigung & Ausreinigung",
          desc: "Hygienische manuelle und apparative Ausreinigung aller Unreinheiten, Mitesser und überschüssigen Talgablagerungen.",
        },
        {
          step: "04",
          title: "Beruhigende Maske & Wirkstoffzufuhr",
          desc: "Auflegen einer kühlenden, regenerierenden Intensivmaske sowie Einarbeitung hochkonzentrierter Seren (Hyaluron, Niacinamid, Antioxidantien).",
        },
        {
          step: "05",
          title: "Abschlusspflege & Lichtschutz",
          desc: "Aufbringen einer schützenden medizinischen Tagespflege mit UV-Filter (SPF 50+) und persönliche Beratung für die tägliche Hautpflege zu Hause.",
        },
      ];

  const locations = [
    {
      id: "altstetten",
      title: "Hausarztpraxis Altstetten",
      note: ALTSTETTEN_TRAVEL[isEn ? "en" : "de"],
    },
    {
      id: "seefeld",
      title: "Hausarztpraxis Seefeld / MedEsthec",
      note: isEn ? "Zurich Seefeld (district 8), near Tiefenbrunnen" : "Zürich Seefeld (Kreis 8), nahe Bahnhof Tiefenbrunnen",
    },
    {
      id: "duebendorf",
      title: "Hausarztpraxis Dübendorf",
      note: isEn ? "Modern practice in central Dübendorf" : "Moderne Praxis im Zentrum von Dübendorf",
    },
  ] as const;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: isEn ? "Professional Facial Cleansing Zurich | Jerumed Aesthetics" : "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik",
    alternateName: isEn
      ? ["Deep facial cleansing Zurich", "Cosmetic facial treatment", "Skin care and facial cleansing", "Facial cleansing Altstetten, Seefeld and Dübendorf"]
      : [
          "Tiefenreinigung Gesicht Zürich",
          "Kosmetische Gesichtsbehandlung",
          "Hautpflege und Gesichtsreinigung",
          "Gesichtsreinigung Altstetten, Seefeld und Dübendorf",
        ],
    description: isEn
      ? "Professional facial cleansing and deep pore cleansing in Zurich Altstetten, Seefeld and Dübendorf. Medically based cosmetic treatment for clear, fresh skin."
      : "Professionelle Gesichtsreinigung und Tiefenreinigung des Gesichts in Zürich Altstetten, Seefeld und Dübendorf. Medizinisch fundierte kosmetische Behandlung für ein reines, frisches Hautbild.",
    howPerformed: isEn
      ? "Dermatological skin analysis, opening of the pores, sterile extraction of blemishes and sebum, deep cleansing with Aquafacial and fruit acid, soothing mask and final sun protection."
      : "Dermatologische Hautanalyse, Porenöffnung, sterile Ausreinigung von Unreinheiten und Talg, Tiefenreinigung mit Aquafacial und Fruchtsäure, beruhigende Maske und abschliessender Lichtschutz.",
    bodyLocation: isEn ? "Face" : "Gesicht",
    procedureType: "https://schema.org/NoninvasiveProcedure",
    provider: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed – Jerumed Ästhetik",
      telephone: intlPhone(CENTRAL_PHONE),
      url: BASE_URL,
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Services" : "Leistungen", path: "/services" },
    { name: isEn ? "Facial Cleansing" : "Gesichtsreinigung", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={isEn ? "Jerumed Aesthetics · Medical Skincare & Beauty" : "Jerumed Ästhetik · Kosmetische Gesichtsbehandlung & Hautpflege"}
        title={isEn ? "Professional Facial Cleansing Zurich:" : "Professionelle Gesichtsreinigung Zürich:"}
        accent={isEn ? "Deep Pore Cleansing & Skin Care" : "Tiefenreinigung für reine, strahlende Haut"}
        lead={isEn
          ? "Experience medical deep cleansing, pore refinement, and customized active skincare across our modern practices in Zurich Altstetten, Seefeld, and Dübendorf. For a revitalized, healthy complexion."
          : "Erleben Sie dermatologisch fundierte Tiefenreinigung, gezielte Porenverfeinerung und nachhaltige Hautpflege und Gesichtsreinigung an unseren Standorten in Altstetten, Seefeld und Dübendorf."}
        badges={isEn
          ? ["Medical Dermatology Standard", "Duration: ca. 60 Minutes", "Altstetten · Seefeld · Dübendorf"]
          : ["Medizinisch-kosmetischer Standard", "Behandlungsdauer: ca. 60 Minuten", "Gesichtsreinigung Altstetten, Seefeld und Dübendorf"]}
        actions={[
          { label: isEn ? "Book Facial Appointment Online" : "Termin online vereinbaren", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
      />

      <Section
        tint
        title={isEn ? "Our Treatment Methods & Technology" : "Unsere Methoden der Gesichtsreinigung"}
        text={isEn
          ? "At Jerumed Aesthetics, we combine classical dermatological manual techniques with modern hydrodermabrasion and medical active ingredient systems to restore skin balance and purity."
          : "In den Praxen von Jerumed Ästhetik verbinden wir bewährte dermatologische Ausreinigungsmethoden mit modernen apparativen Verfahren und hochkonzentrierten Wirkstoffen. Wir behandeln verstopfte Poren, übermässigen Talg und müden Teint gezielt und schonend."}
      >
        <Items cols={2} items={methods.map((m) => ({ eyebrow: m.badge, title: m.title, text: m.desc }))} />
      </Section>

      <Section
        level={3}
        eyebrow={isEn ? "Treatment Protocol" : "Schritt-für-Schritt Ablauf"}
        title={isEn ? "The 5-Step Process for Clear & Glowing Skin" : "Der strukturierte Ablauf Ihrer Gesichtsreinigung"}
        text={isEn
          ? "Every session is customized to your individual skin condition, ensuring maximum pore clarity, relaxation, and protection."
          : "Jede Sitzung wird präzise auf Ihre Hautbedürfnisse abgestimmt – hygienisch, schonend und mit spürbarem Soforteffekt."}
      >
        <Items level={4} items={steps.map((st) => ({ number: st.step, title: st.title, text: st.desc }))} />
      </Section>

      <Section tint>
        <Items
          level={4}
          items={[
            {
              title: isEn ? "Treatment Duration" : "Behandlungsdauer",
              text: isEn
                ? "Approximately 60 minutes. Depending on extraction requirements, sessions take 45 to 75 minutes. No downtime—return to work or routine immediately."
                : "In der Regel ca. 60 Minuten (je nach Intensität der Tiefenreinigung 45 bis 75 Min.). Keine Ausfallzeit – Sie sind sofort wieder gesellschaftsfähig.",
            },
            {
              title: isEn ? "Target Skin Types" : "Für jeden Hauttyp",
              text: isEn
                ? "Ideal for oily skin, clogged pores, comedones, adult acne, dull smoker skin, or simply as regular maintenance for a radiant glow."
                : "Perfekt geeignet bei verstopften Poren, unreiner Haut, Akne, Mitessern, müdem Teint sowie als regelmässige Prävention gegen vorzeitige Hautalterung.",
            },
            {
              title: isEn ? "Easy Appointment Booking" : "Einfache Terminbuchung",
              text: isEn
                ? `Book 24/7 online via our booking tool or call reception at ${CENTRAL_PHONE} for flexible scheduling in Altstetten, Seefeld, or Dübendorf.`
                : `Buchen Sie 24/7 online mit wenigen Klicks Ihren Wunschtermin oder rufen Sie uns direkt an unter ${CENTRAL_PHONE}.`,
              actions: [{ label: isEn ? "Online Booking Portal ↗" : "Zum Online-Buchungstool ↗", book: true }],
            },
          ]}
        />
      </Section>

      <Section
        level={3}
        title={isEn ? "Practice Locations: Facial Cleansing in Altstetten, Seefeld & Dübendorf" : "Standorte: Gesichtsreinigung Altstetten, Seefeld und Dübendorf"}
        text={isEn
          ? "Jerumed Aesthetics offers professional facial cleansing across 3 centrally located medical clinics in the greater Zurich area:"
          : "Unsere qualifizierten Behandlerinnen und Behandler empfangen Sie in modern ausgestatteten Behandlungsräumen an drei verkehrsgünstigen Standorten:"}
      >
        <Places level={4} items={[...locations]} more={isEn ? "Details" : "Standort"} />
      </Section>

      <Faq
        tint
        level={3}
        title={isEn ? "Frequently Asked Questions" : "Häufig gestellte Fragen (FAQ)"}
        text={isEn ? "Key information about deep cleansing, appointments, and skin care." : "Wissenswertes rund um Ablauf, Behandlungsdauer und Pflege."}
        items={faqs}
      />

      <Cta
        level={3}
        title={isEn ? "Ready for Pure, Radiant Skin?" : "Bereit für ein klares, frisches Hautgefühl?"}
        text={isEn
          ? "Book your professional facial cleansing appointment in Zurich Altstetten, Seefeld, or Dübendorf easily online."
          : "Vereinbaren Sie Ihren Termin zur professionellen Gesichtsreinigung in Zürich Altstetten, Seefeld oder Dübendorf jetzt bequem online."}
        actions={[
          { label: isEn ? "Book Appointment Online" : "Termin online buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
      />
    </>
  );
}
