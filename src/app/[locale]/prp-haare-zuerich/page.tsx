import type { Metadata } from "next";
import { Cta, Faq, Hero, Items, Places, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { CENTRAL_PHONE } from "@/data/network";
import { ALTSTETTEN_TRAVEL, practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "prp-haare-zuerich";

const altstetten = practiceOf("altstetten");
const seefeld = practiceOf("seefeld");
const duebendorf = practiceOf("duebendorf");
const wald = practiceOf("wald");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "PRP Hair Treatment Zurich | Platelet-Rich Plasma Hair Loss Therapy | Jerumed"
    : "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed";

  const description = isEn
    ? "PRP hair treatment in Zurich (Altstetten, Seefeld, Dübendorf, Wald Felsenau): Natural autologous blood therapy for hair loss & hair growth at Praxen Jerumed. Book consultation."
    : "PRP Haarbehandlung in Zürich (Altstetten, Seefeld, Dübendorf, Wald Felsenau): Natürliche Eigenbluttherapie gegen Haarausfall & für Haarwachstum bei Praxen Jerumed. Jetzt beraten lassen!";

  const keywords = [
    "PRP Haare Zürich",
    "PRP gegen Haarausfall",
    "Eigenbluttherapie Haare",
    "Haarwachstum Behandlung Zürich",
    "PRP Haarbehandlung Altstetten, Seefeld, Dübendorf und Felsenau",
    "PRP Haare Zürich Altstetten",
    "PRP Seefeld",
    "PRP Dübendorf",
    "PRP Felsenau Wald ZH",
    "Eigenblutbehandlung Kopfhaut Zürich",
    "Haarausfall stoppen Zürich",
    "PRP Haare Kosten Schweiz",
    "Platelet Rich Plasma Hair Loss Zurich",
    "Autologous blood therapy hair growth",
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
          alt: "PRP Haarbehandlung Zürich – Praxen Jerumed",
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

export default async function PRPHaareZuerichPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How does PRP therapy work against hair loss?",
          answer:
            "Platelet-Rich Plasma (PRP) is obtained by centrifuging your own blood to isolate platelets packed with natural bioactive growth factors (PDGF, VEGF, EGF). When injected into the scalp, PRP stimulates microcirculation, revitalizes dormant hair follicles, and promotes healthy cellular hair regeneration.",
        },
        {
          question: "Can PRP hair treatment cause allergic reactions or side effects?",
          answer:
            "Allergic reactions are rare because your own blood is used. As with any injection, however, side effects are possible.",
        },
        {
          question: "How many PRP sessions are recommended for optimal hair growth?",
          answer:
            "A standard therapeutic protocol typically consists of 3 to 4 sessions spaced 4 to 6 weeks apart. To sustain long-term density and stimulate continuous follicle activity, a booster session every 6 to 12 months is recommended.",
        },
        {
          question: "When can initial results be noticed?",
          answer:
            "A noticeable reduction in hair shedding is frequently observed after the second session. Visible thickening of fine hair and new growth typically become apparent within 3 to 6 months as follicles transition back into the active anagen growth phase.",
        },
        {
          question: "At which Jerumed clinic locations is PRP hair treatment available?",
          answer:
            `PRP consultations and hair treatments are provided across our network at Zurich Altstetten (${altstetten.address}), Zurich Seefeld (${seefeld.address}), Dübendorf (${duebendorf.address}), and Praxis Felsenau in Wald ZH (${wald.address}).`,
        },
      ]
    : [
        {
          question: "Wie wirkt die PRP-Eigenbluttherapie gegen Haarausfall?",
          answer:
            "Durch die Zentrifugation einer geringen Menge Eigenblut wird thrombozytenreiches Plasma (PRP) gewonnen, das hochkonzentrierte natürliche Wachstumsfaktoren (wie PDGF, VEGF, TGF-β) enthält. An den Haarwurzeln der Kopfhaut regt dies die Durchblutung an, reaktiviert miniaturisierte Haarfollikel und unterstützt die biologische Zellregeneration.",
        },
        {
          question: "Besteht bei der PRP-Behandlung ein Allergierisiko?",
          answer:
            "Allergische Reaktionen sind selten, weil Ihr eigenes Blut verwendet wird. Wie bei jeder Injektion sind aber Nebenwirkungen möglich.",
        },
        {
          question: "Wie viele Sitzungen sind für ein spürbares Haarwachstum notwendig?",
          answer:
            "In der Regel empfiehlt sich eine initiale Aufbaukur von 3 bis 4 Behandlungen im Abstand von jeweils 4 bis 6 Wochen. Zur langfristigen Erhaltung der Haardichte reicht anschliessend eine Auffrischung alle 6 bis 12 Monate.",
        },
        {
          question: "Wann sind die ersten Ergebnisse sichtbar?",
          answer:
            "Der übermässige Haarausfall verlangsamt sich bei vielen Patientinnen und Patienten bereits nach der 2. Behandlung. Sichtbar kräftigeres Haar und nachwachsende Haare zeigen sich meist nach 3 bis 6 Monaten, da der natürliche Haarzyklus Zeit benötigt.",
        },
        {
          question: "An welchen Standorten wird die PRP-Haarbehandlung angeboten?",
          answer:
            `Die Behandlung wird in unseren Praxen in Zürich Altstetten (${altstetten.address}), Zürich Seefeld (${seefeld.address}), Dübendorf (${duebendorf.address}) sowie in der Praxis Felsenau in Wald ZH (${wald.address}) angeboten.`,
        },
      ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: isEn ? "PRP Hair Treatment Zurich | Platelet-Rich Plasma Hair Loss Therapy | Jerumed" : "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed",
    alternateName: isEn
      ? ["PRP hair Zurich", "PRP for hair loss", "Autologous blood therapy for hair", "PRP hair treatment Altstetten, Seefeld, Dübendorf and Felsenau"]
      : [
          "PRP Haare Zürich",
          "PRP gegen Haarausfall",
          "Eigenbluttherapie Haare",
          "Haarwachstum Behandlung Zürich",
          "PRP Haarbehandlung Altstetten, Seefeld, Dübendorf und Felsenau",
        ],
    description: isEn
      ? "PRP autologous blood therapy is a treatment method in which processed, platelet-rich plasma is injected into the scalp. It can be used supportively in certain forms of hair loss. Whether a treatment is appropriate is assessed individually."
      : "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.",
    howPerformed: isEn
      ? "Blood sample from a vein, preparation of the platelet-rich plasma in a centrifuge and targeted micro-injections into the affected areas of the scalp."
      : "Venöse Blutentnahme, Aufbereitung des plättchenreichen Plasmas mittels Zentrifugation und gezielte Mikroinjektionen in die betroffenen Areale der Kopfhaut.",
    bodyLocation: isEn ? "Scalp" : "Kopfhaut",
    procedureType: "https://schema.org/NoninvasiveProcedure",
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
    { name: isEn ? "PRP Hair Treatment" : "PRP Haarbehandlung", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={isEn
          ? "Aesthetic Medicine & Regenerative Therapies · Praxen Jerumed"
          : "Jerumed Ästhetik & Regenerative Medizin · PRP Haare Zürich"}
        title={isEn ? "PRP Hair Treatment Zurich:" : "PRP Haarbehandlung Zürich:"}
        accent={isEn ? "Platelet-Rich Plasma for Hair Loss" : "Eigenbluttherapie bei Haarausfall"}
        notice={isEn
          ? "“PRP autologous blood therapy is a treatment method in which processed, platelet-rich plasma is injected into the scalp. It can be used supportively in certain forms of hair loss. Whether a treatment is appropriate is assessed individually.”"
          : "„Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.“"}
        lead={isEn
          ? "Combat hair loss and stimulate natural hair growth with autologous Platelet-Rich Plasma. Available across all Jerumed practice hubs in Zurich Altstetten, Seefeld, Dübendorf, and Praxis Felsenau in Wald ZH."
          : "Stärken Sie Ihre Haarwurzeln mit der körpereigenen Kraft des Blutes. In den Praxen Jerumed bieten wir die schonende PRP-Behandlung an vier vernetzten Standorten in Zürich Altstetten, Zürich Seefeld, Dübendorf sowie in der Praxis Felsenau (Wald ZH) an."}
        badges={isEn
          ? ["From Your Own Blood", "Natural Growth Factors", "Medical Assessment by Doctors"]
          : ["Aus Ihrem eigenen Blut", "Aktive Wachstumsfaktoren", "Ärztliche Indikationsstellung"]}
        actions={[
          { label: isEn ? "Book Consultation Online" : "Beratungstermin online buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
      />

      <Section
        tint
        eyebrow={isEn ? "Indications & Scientific Principle" : "Einsatzbereiche & Wirkungsweise"}
        title={isEn ? "PRP for Hair Loss & Hair Growth Stimulation" : "Eigenbluttherapie für kräftiges Haarwachstum"}
        text={isEn
          ? "Platelet-Rich Plasma provides targeted nourishment for under-supplied hair follicles. It activates microcirculation and delivers regenerative signaling peptides directly where hair growth begins."
          : "Plättchenreiches Plasma ist ein natürliches Konzentrat körpereigener Thrombozyten. Es reaktiviert geschwächte Haarwurzeln und regt die Mikrozirkulation der Kopfhaut an, um bestehendes Haar zu stärken und neues Wachstum anzuregen."}
      >
        <Items
          cols={4}
          items={[
            {
              title: isEn ? "Androgenetic Hair Loss" : "Erblich bedingter Haarausfall",
              text: isEn
                ? "Slows thinning at the crown and receding hairline in both men and women by strengthening miniaturized follicles."
                : "Unterstützung bei lichter werdendem Haar am Scheitel, Geheimratsecken oder beginnender Glatzenbildung bei Männern und Frauen.",
            },
            {
              title: isEn ? "Diffuse Hair Thinning" : "Diffuser Haarausfall",
              text: isEn
                ? "Stimulates follicle recovery following periods of acute stress, hormonal shifts, or metabolic deficiencies."
                : "Gezielte Reaktivierung der Haarwurzeln nach körperlichem Stress, Infektionen, hormonellen Schwankungen oder Vitalstoffmangel.",
            },
            {
              title: isEn ? "Post-Transplant Support" : "Nach Haartransplantationen",
              text: isEn
                ? "Enhances graft survival and accelerates healing after surgical hair restoration procedures."
                : "Optimierung der Anwachsrate verpflanzter Grafts und Beschleunigung der Wundheilung nach Haartransplantationen.",
            },
            {
              title: isEn ? "Scalp Vitalization" : "Kopfhaut-Vitalisierung",
              text: isEn
                ? "Improves cellular tissue quality, reduces scalp inflammation, and enhances overall follicle density."
                : "Verbesserung der Gewebequalität, Beruhigung gereizter Kopfhautareale und Erhöhung der Nährstoffversorgung.",
            },
          ]}
        />
      </Section>

      <Section
        eyebrow={isEn ? "Procedure & Protocol" : "Ablauf der Behandlung"}
        title={isEn ? "How PRP Hair Therapy Works in 3 Steps" : "In 3 Schritten zu vitalerem Haar"}
      >
        <Items
          items={[
            {
              number: "1",
              title: isEn ? "Gentle Blood Draw" : "Schonende Blutentnahme",
              text: isEn
                ? "A small volume of venous blood (approx. 10–20 ml) is drawn from your arm into a specialized, sterile collection tube."
                : "Aus einer Armvene wird eine kleine Menge Blut (ca. 10 bis 20 ml) in ein steriles Spezialröhrchen entnommen.",
            },
            {
              number: "2",
              title: isEn ? "Precision Centrifugation" : "Spezial-Zentrifugation",
              text: isEn
                ? "A medical centrifuge separates red blood cells from the valuable platelet-rich plasma, concentrating vital growth factors."
                : "In einer medizinischen Zentrifuge trennen wir rote Blutkörperchen vom plättchenreichen Plasma mit seinen wertvollen Wachstumsfaktoren.",
            },
            {
              number: "3",
              title: isEn ? "Targeted Scalp Injections" : "Feine Mikroinjektion",
              text: isEn
                ? "Using ultra-fine micro-needles, the golden PRP concentrate is gently injected directly into the thinning scalp areas."
                : "Das aufbereitete Plasma wird mit feinsten Mikronadeln sanft und punktgenau in die Kopfhaut der betroffenen Areale injiziert.",
            },
          ]}
        />
      </Section>

      <Section
        tint
        eyebrow={isEn ? "Locations & Access" : "Standorte & Erreichbarkeit"}
        title={isEn ? "PRP Hair Treatment in Altstetten, Seefeld, Dübendorf & Felsenau" : "PRP Haarbehandlung in Altstetten, Seefeld, Dübendorf und Felsenau"}
        text={isEn
          ? "Receive professional aesthetic and regenerative PRP hair consultations near you across the greater Zurich area and Zurich Oberland."
          : "Wählen Sie den Jerumed-Standort in Ihrer Nähe für eine individuelle ärztliche Beratung und professionelle Eigenbluttherapie."}
      >
        <Places
          cols={4}
          more={isEn ? "Details & directions" : "Details & Anreise"}
          items={[
            { id: "altstetten", title: "Zürich Altstetten", sub: "Hausarztpraxis Altstetten", area: ALTSTETTEN_TRAVEL[isEn ? "en" : "de"] },
            { id: "seefeld", title: "Zürich Seefeld", sub: "Hausarztpraxis am Seefeld / MedEsthec", area: isEn ? "district 8" : "Kreis 8" },
            { id: "duebendorf", title: "Dübendorf", sub: "Hausarztpraxis Dübendorf", area: isEn ? "near Stettbach" : "nahe Stettbach" },
            { id: "wald", title: "Wald ZH (Felsenau)", sub: "Praxis Felsenau", area: isEn ? "Zurich Oberland" : "Zürcher Oberland" },
          ]}
        />
      </Section>

      <Faq
        eyebrow={isEn ? "FAQ" : "Häufige Fragen"}
        title={isEn ? "Questions & Answers About PRP Hair Treatment" : "Fragen & Antworten zur PRP-Haarbehandlung"}
        items={faqs}
      />

      <Cta
        title={isEn ? "Start Your Personalized PRP Hair Consultation" : "Vereinbaren Sie Ihre persönliche PRP-Haarberatung"}
        text={isEn
          ? "Contact Praxen Jerumed in Zurich Altstetten, Seefeld, Dübendorf, or Wald ZH to determine whether PRP autologous blood therapy is the right clinical approach for you."
          : "Lassen Sie individuell beurteilen, ob die PRP-Eigenbluttherapie für Ihr Haarwachstum geeignet ist. Unser Ärzteteam berät Sie gerne transparent und fundiert."}
        actions={[
          { label: isEn ? "Online Appointment" : "Termin online vereinbaren", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
      />
    </>
  );
}
