import type { Metadata } from "next";
import { Cta, Faq, Hero, Items, Places, Section } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { CENTRAL_PHONE } from "@/data/network";
import { ALTSTETTEN_TRAVEL, practiceOf } from "@/data/practices";
import { intlPhone } from "@/lib/phone";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "gesichtsverjuengung-anti-aging-zuerich";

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
    ? "Facial Rejuvenation and Anti-Aging Zurich | Jerumed"
    : "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed";

  const description = isEn
    ? "Facial rejuvenation & anti-aging treatments in Zurich: Medical wrinkle treatments, skin rejuvenation, hyaluronic acid, PRP, and Laser at Jerumed Aesthetics. Book a medical consultation."
    : "Gesichtsverjüngung und Anti-Aging Zürich: Ärztliche Faltenbehandlung, Hautverjüngung Gesicht, Hyaluron, PRP, Laser & Biostimulatoren bei Jerumed Ästhetik. Individuelle Beratung buchen.";

  const keywords = [
    "Gesichtsverjüngung Zürich",
    "Anti-Aging Behandlung Zürich",
    "Hautverjüngung Gesicht",
    "Behandlung feiner Falten",
    "Ästhetische Gesichtsbehandlung Zürich",
    "Faltenbehandlung Zürich",
    "Faltenunterspritzung Zürich",
    "Faltenglättung Zürich",
    "Hyaluron Zürich",
    "Skinbooster Zürich",
    "Endolifting Zürich",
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
          alt: "Gesichtsverjüngung und Anti-Aging Zürich – Jerumed",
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

export default async function GesichtsverjuengungPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "Can anti-aging treatments guarantee a specific rejuvenating result?",
          answer:
            "No. In compliance with strict Swiss medical law and dermatological reality, no guaranteed rejuvenation or treatment success can be promised. Every skin reacts individually based on age, genetics, tissue quality, and lifestyle factors. Before any procedure, our physicians provide a realistic, transparent consultation outlining expected improvements and potential limitations.",
        },
        {
          question: "Which methods are available for treating fine wrinkles?",
          answer:
            "Fine superficial wrinkles are typically addressed using skinboosters (low-viscosity hyaluronic acid), cellular PRP therapy, RF microneedling (SecretPro), gentle fruit acid peels, or therapeutic retinol protocols (ZO® Skin Health). Which wrinkle treatment is suitable is discussed in a personal medical consultation.",
        },
        {
          question: "How long do the results of facial rejuvenation treatments typically last?",
          answer:
            "Longevity varies depending on the chosen procedure and individual metabolic rate. Hyaluronic fillers and skinboosters typically last 6 to 12 months, and collagen-stimulating treatments like SecretPro, Endolift, or Sculptra build tissue density that can persist for 1 to 2 years.",
        },
        {
          question: "At which Jerumed clinic locations are anti-aging treatments offered?",
          answer:
            `Treatments and consultations are provided across our modern medical practices in Zurich Altstetten (${altstetten.address}), Zurich Seefeld (${seefeld.address}), and Dübendorf (${duebendorf.address}).`,
        },
        {
          question: "How can I book a personal medical consultation?",
          answer:
            `You can book an appointment online anytime via our central digital booking tool or call our medical reception at ${CENTRAL_PHONE}.`,
        },
      ]
    : [
        {
          question: "Gibt es eine Garantie für den Verjüngungserfolg?",
          answer:
            "Nein. Nach den Bestimmungen des Schweizer Heilmittelrechts und der ärztlichen Sorgfaltspflicht dürfen keine garantierten Verjüngungs- oder Behandlungserfolge versprochen werden. Die biologische Gewebereaktion, Haltbarkeit und das optische Ergebnis hängen massgeblich von individuellen Faktoren wie Hautbeschaffenheit, Alter, Lebensstil und genetischer Disposition ab. In einer ausführlichen ärztlichen Konsultation erläutern wir die realistischen Möglichkeiten für Ihr Hautbild.",
        },
        {
          question: "Welche Verfahren eignen sich speziell für die Behandlung feiner Falten?",
          answer:
            "Für feine Knitterfältchen und Trockenheitslinien kommen vor allem tiefenhydratisierende Skinbooster, Polynukleotide, die biologische PRP-Eigenbluttherapie, RF-Microneedling (SecretPro) sowie medizinische ZO® Skin Health Pflegeprotokolle in Frage. Welche Faltenbehandlung geeignet ist, wird im persönlichen ärztlichen Gespräch geklärt.",
        },
        {
          question: "Wie lange halten die Resultate einer Anti-Aging Behandlung an?",
          answer:
            "Die Wirkungsdauer ist verfahrensabhängig und vom individuellen Stoffwechsel bestimmt: Hyaluronsäure und Skinbooster ca. 6 bis 12 Monate; kollageninduzierende Verfahren wie Endolift, SecretPro oder Biostimulatoren (Sculptra®) regen die körpereigene Geweberegeneration über Monate an und halten oft 12 bis 24 Monate an.",
        },
        {
          question: "An welchen Standorten wird die Gesichtsverjüngung angeboten?",
          answer:
            `Unsere ästhetisch-medizinischen Behandlungen stehen Ihnen an den Standorten Zürich Altstetten (${altstetten.address}), Zürich Seefeld (${seefeld.address}) sowie Dübendorf (${duebendorf.address}) zur Verfügung.`,
        },
        {
          question: "Wie vereinbare ich einen Termin für eine Beratung?",
          answer:
            `Einen Termin für eine fundierte ärztliche Beratung können Sie jederzeit online über unser Buchungssystem oder telefonisch unter ${CENTRAL_PHONE} vereinbaren.`,
        },
      ];

  const procedures = isEn
    ? [
        {
          title: "Wrinkle Treatment",
          sub: "Individual medical consultation",
          desc: "After examining your skin, the doctor discusses with you which wrinkle treatment suits you, including benefits, limits and possible risks.",
          areas: "Face, according to individual findings",
        },
        {
          title: "Hyaluronic Acid Fillers",
          sub: "Structural volume restoration & contouring",
          desc: "High-purity, crosslinked hyaluronic acid precisely replenishes age-related volume loss in cheeks, jawline, and nasolabial folds, restoring natural facial balance and youthful proportions.",
          areas: "Cheeks, nasolabial folds, marionette lines, lips, jawline",
        },
        {
          title: "Skinbooster & Biorevitalisation",
          sub: "Deep intradermal hydration & fine line softening",
          desc: "Micro-injections of non-crosslinked hyaluronic acid, amino acids, and essential vitamins that enhance skin elasticity, replenish moisture reservoirs, and soften crepey fine lines.",
          areas: "Full face, neck, décolleté, hands",
        },
        {
          title: "PRP Autologous Blood Therapy (Vampire Lift)",
          sub: "Natural biological tissue regeneration",
          desc: "Uses bioactive platelet-rich plasma derived from your own blood. Natural growth factors stimulate fibroblasts, microcirculation, and the body's own collagen production. Allergic reactions are rare because your own blood is used. As with any injection, however, side effects are possible.",
          areas: "Full face, under-eye tear troughs, neck, scalp",
        },
        {
          title: "Endolifting Laser (Endolift®)",
          sub: "Minimally invasive interstitial laser tightening",
          desc: "Ultra-fine optical micro-fibres deliver targeted laser energy into the hypodermis, shrinking lax septa, stimulating long-term collagen remodeling, and defining jawline and lower face contours.",
          areas: "Jawline, double chin, lower cheeks, neck laxity",
        },
        {
          title: "SecretPro RF-Microneedling & Fractional CO₂",
          sub: "Combined mechanical and thermal collagen induction",
          desc: "Combines adjustable radiofrequency microneedling with precision fractional CO₂ laser resurfacing to address enlarged pores, uneven skin texture, fine wrinkles, and mild elastosis.",
          areas: "Full face, perioral lines, acne scars, décolleté",
        },
        {
          title: "Biostimulators (Sculptra® & Polynucleotides)",
          sub: "Sustained progressive neocollagenesis",
          desc: "Poly-L-lactic acid and DNA polynucleotides trigger the skin's natural fibroblasts to synthesize fresh, resilient collagen over several months, improving structural density from within.",
          areas: "Temples, midface, hollow cheeks, accordion lines",
        },
        {
          title: "Medical ZO® Skin Health Protocols",
          sub: "Dermatological cellular renewal according to Dr. Zein Obagi",
          desc: "Active complexes with retinol, AHAs and antioxidants that normalize cellular turnover, stabilize the barrier, and diminish photoaging.",
          areas: "Comprehensive daily facial medical regimen",
        },
      ]
    : [
        {
          title: "Faltenbehandlung",
          sub: "Individuelle ärztliche Beratung",
          desc: "Nach der Untersuchung Ihrer Haut bespricht die Ärztin oder der Arzt mit Ihnen, welche Faltenbehandlung für Sie geeignet ist – mit Nutzen, Grenzen und möglichen Risiken.",
          areas: "Gesicht, je nach persönlichem Befund",
        },
        {
          title: "Hyaluronsäure-Filler",
          sub: "Volumenaufbau & Konturierung",
          desc: "Hochreine, quervernetzte Hyaluronsäure gleicht altersbedingten Gewebe- und Fettverlust in Wangen, Schläfen, Jawline und Nasolabialfalten harmonisch aus und stellt jugendliche Konturen wieder her.",
          areas: "Wangen, Nasolabialfalten, Marionettenfalten, Jawline, Lippen",
        },
        {
          title: "Skinbooster & Biorevitalisierung",
          sub: "Tiefenhydratation & Glättung feiner Knitterfalten",
          desc: "Mikroinjektionen flüssiger, unvernetzter Hyaluronsäure und Aminosäuren versorgen die Dermis intensiv mit Feuchtigkeit, steigern die Elastizität und mindern feine Knitterfältchen spürbar.",
          areas: "Gesamtes Gesicht, Hals, Dekolleté, Handrücken",
        },
        {
          title: "PRP-Eigenbluttherapie (Vampir-Lifting)",
          sub: "Biologische Zellerneuerung durch körpereigene Wachstumsfaktoren",
          desc: "Aus einer kleinen Menge zentrifugiertem Eigenblut gewonnenes thrombozytenreiches Plasma regt Fibroblasten zur Neubildung von Kollagen und Elastin an. Allergische Reaktionen sind selten, weil Ihr eigenes Blut verwendet wird. Wie bei jeder Injektion sind aber Nebenwirkungen möglich.",
          areas: "Gesicht, Augenringe (Tränenrinne), Hals, Kopfhaut",
        },
        {
          title: "Endolifting Laser (Endolift®)",
          sub: "Minimal-invasive interstitielle Laserstraffung",
          desc: "Haardünne mikrooptische Fasern leiten Laserenergie direkt in das Unterhautgewebe, straffen erschlaffte Septen, schmelzen kleine Fettdepots und definieren die Kinn- und Kieferlinie ohne Skalpell.",
          areas: "Jawline, Doppelkinn, Wangenerschlaffung, Halspartie",
        },
        {
          title: "SecretPro RF-Microneedling & fraktionierter CO₂-Laser",
          sub: "Duale Kollageninduktion & Verfeinerung des Hautreliefs",
          desc: "Verbindet tiefenwirksame Radiofrequenz-Mikronadeln mit präzisem fraktioniertem CO₂-Laser, um Poren zu verfeinern, sonnengeschädigte Haut zu regenerieren und feine Falten zu glätten.",
          areas: "Gesicht, Wangen, Mundpartie, Aknenarben, Dekolleté",
        },
        {
          title: "Biostimulatoren (Sculptra® & Polynukleotide)",
          sub: "Nachhaltige, langfristige Kollagenneogenese",
          desc: "Poly-L-Milchsäure und Lachs-DNA-Polynukleotide aktivieren die körpereigene Kollagenproduktion tief im Gewebe. Die Haut gewinnt über mehrere Monate hinweg an Dichte, Spannkraft und Festigkeit.",
          areas: "Schläfen, Hohlwangen, Unterkiefer, Fältchenzonen",
        },
        {
          title: "ZO® Skin Health Pflegeprotokolle",
          sub: "Dermatologische Hautreprogrammierung nach Dr. Zein Obagi",
          desc: "Therapeutisch dosierte Wirkstoffsysteme mit Retinol, Antioxidantien und Fruchtsäuren reparieren die zelluläre Hautbarriere und unterstützen den Anti-Aging-Effekt von innen heraus.",
          areas: "Individuell abgestimmte Heimpflege & Praxis-Peelings",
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
      note: isEn ? "Zurich Seefeld (district 8), near Tiefenbrunnen" : "Zürich Seefeld (Kreis 8), nahe Tiefenbrunnen",
    },
    {
      id: "duebendorf",
      title: "Hausarztpraxis Dübendorf",
      note: isEn ? "Modern practice facility in Dübendorf" : "Moderne Praxis im Zentrum von Dübendorf",
    },
  ] as const;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: isEn ? "Facial Rejuvenation and Anti-Aging Zurich | Jerumed" : "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed",
    alternateName: isEn
      ? ["Facial rejuvenation Zurich", "Anti-aging treatment Zurich", "Facial skin rejuvenation", "Treatment of fine lines", "Aesthetic facial treatment Zurich"]
      : [
          "Gesichtsverjüngung Zürich",
          "Anti-Aging Behandlung Zürich",
          "Hautverjüngung Gesicht",
          "Behandlung feiner Falten",
          "Ästhetische Gesichtsbehandlung Zürich",
        ],
    description: isEn
      ? "Medical procedures for facial rejuvenation and anti-aging in Zurich (Altstetten, Seefeld, Dübendorf): wrinkle treatment, hyaluronic acid, skinboosters, PRP, Endolift and SecretPro. Individual advice, no guaranteed results."
      : "Ärztlich fundierte Verfahren zur Gesichtsverjüngung und Anti-Aging-Behandlung in Zürich (Altstetten, Seefeld, Dübendorf): Faltenbehandlung, Hyaluronsäure, Skinbooster, PRP, Endolift und SecretPro. Individuelle Beratung ohne Erfolgsgarantien.",
    procedureType: "https://schema.org/NoninvasiveProcedure",
    bodyLocation: isEn ? "Face" : "Gesicht",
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
    { name: isEn ? "Facial Rejuvenation & Anti-Aging" : "Gesichtsverjüngung & Anti-Aging", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <Hero
        eyebrow={isEn ? "Jerumed Aesthetics · Medical Anti-Aging & Skin Rejuvenation" : "Jerumed Ästhetik · Ärztliche Gesichtsverjüngung Zürich"}
        title={isEn ? "Facial Rejuvenation and Anti-Aging Zurich:" : "Gesichtsverjüngung und Anti-Aging Zürich:"}
        accent={isEn ? "Medical Solutions for Youthful Skin" : "Moderne Verfahren für frische Ausstrahlung"}
        lead={isEn
          ? "Discover evidence-based medical treatments for facial rejuvenation, treatment of fine lines, and skin quality improvement. Provided under experienced medical supervision across our clinics in Zurich Altstetten, Seefeld, and Dübendorf."
          : "Entdecken Sie evidenzbasierte, ärztlich geleitete Methoden für Gesichtsverjüngung Zürich, gezielte Anti-Aging Behandlung Zürich und die nachhaltige Behandlung feiner Falten. An unseren vernetzten Standorten in Altstetten, Seefeld und Dübendorf."}
        badges={isEn
          ? ["Facial Rejuvenation Zurich", "Anti-Aging Treatment Zurich", "Skin Rejuvenation", "Treatment of Fine Lines", "Aesthetic Facial Treatment Zurich"]
          : ["Gesichtsverjüngung Zürich", "Anti-Aging Behandlung Zürich", "Hautverjüngung Gesicht", "Behandlung feiner Falten", "Ästhetische Gesichtsbehandlung Zürich"]}
        actions={[
          { label: isEn ? "Book Medical Consultation Online" : "Ärztliche Beratung online vereinbaren", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
        notice={
          <>
            <strong>{isEn ? "Medical Information & Transparent Consultation:" : "Ärztlicher Hinweis zu Behandlungsergebnissen:"}</strong>{" "}
            {isEn
              ? "Biological tissue response, treatment longevity, and visual improvements vary individually based on personal skin condition, age, genetics, and lifestyle. In strict accordance with Swiss medical regulations, no guaranteed rejuvenation or success promises can be made. A comprehensive in-person medical evaluation is conducted prior to every treatment to establish realistic expectations."
              : "Die Wirkung, Haltbarkeit und das optische Ergebnis ästhetisch-medizinischer Behandlungen sind individuell und hängen von persönlichen Faktoren wie Hautbeschaffenheit, Alter, Lebensstil und genetischer Veranlagung ab. Es dürfen und können keine garantierten Verjüngungs- oder Behandlungserfolge versprochen werden. Vor jeder Behandlung erfolgt eine ausführliche ärztliche Beratung zur Festlegung realistischer Therapieziele."}
          </>
        }
      />

      <Section
        tint
        title={isEn ? "Our Rejuvenation Procedures" : "Unsere Verfahren zur Gesichtsverjüngung"}
        text={isEn
          ? "Each treatment method targets specific layers of the skin and facial anatomy. Our physicians develop a tailored concept combining these modalities to match your personal aesthetic desires."
          : "Jedes Verfahren setzt an einer spezifischen anatomischen Schicht an – von der oberflächlichen Zellschicht über die Dermis bis hin zum subdermalen Stützgewebe. Bei Jerumed Ästhetik werden die folgenden Methoden einzeln oder in sinnvollen Kombinationen eingesetzt:"}
      >
        <Items
          cols={2}
          items={procedures.map((proc, idx) => ({
            eyebrow: isEn ? `Procedure 0${idx + 1}` : `Verfahren 0${idx + 1}`,
            title: proc.title,
            sub: proc.sub,
            text: proc.desc,
            note: `${isEn ? "Target Areas: " : "Typische Areale: "}${proc.areas}`,
          }))}
        />
      </Section>

      <Section
        level={3}
        eyebrow={isEn ? "Medical Philosophy" : "Behandlungsphilosophie"}
        title={isEn ? "Subtle, Natural Harmony Without Artificial Changes" : "Natürliche Ästhetik statt künstlicher Veränderung"}
        text={isEn
          ? "Our medical standard prioritizes retaining your authentic facial expression. Aging is a multi-layered biological process involving skin thinning, loss of elasticity, and volume shift. A responsible treatment strategy aims for freshness and balance, avoiding unnatural over-correction."
          : "Das Ziel von Jerumed Ästhetik ist die Bewahrung Ihrer unverwechselbaren Mimik und Identität. Hautalterung ist ein mehrdimensionaler Prozess: Die Kollagensynthese verlangsamt sich, die elastischen Fasern ermüden und subkutanes Fettgewebe verlagert sich. Durch schonende, fein abgestimmte Verfahren unterstützen wir die natürliche Geweberegeneration – ohne Überkorrekturen."}
      >
        <Items
          level={4}
          items={[
            {
              title: isEn ? "Individual Assessment" : "Individuelle Beurteilung",
              text: isEn
                ? "Every face is unique. We analyze your skin elasticity, bone structure, and facial dynamics before recommending any therapy."
                : "Jede Haut und jedes Gesicht sind einzigartig. Wir analysieren Elastizität, Gewebestruktur und Hautqualität vor jeder Empfehlung.",
            },
            {
              title: isEn ? "Multi-Layered Concept" : "Mehrschichtiges Konzept",
              text: isEn
                ? "Addressing superficial texture with skinboosters or lasers, and deeper volume with biostimulators or hyaluronic acid."
                : "Gezielte Behandlung oberflächlicher Knitterfalten mit Skinboostern/PRP und tieferer Volumenverluste mit Fillern oder Biostimulatoren.",
            },
            {
              title: isEn ? "Safety & Transparency" : "Sicherheit & Transparenz",
              text: isEn
                ? "Strict clinical hygiene, CE-certified premium medical products, and clear explanations of realistic biological outcomes."
                : "Strengste klinische Hygienestandards, ausschliesslich CE-zertifizierte Originalprodukte und offene Aufklärung ohne leere Versprechungen.",
            },
          ]}
        />
      </Section>

      <Section
        tint
        level={3}
        title={isEn ? "Consultation Locations: Zurich Altstetten, Seefeld & Dübendorf" : "Standorte für Ihre Gesichtsverjüngung & Anti-Aging Beratung"}
        text={isEn
          ? "Our aesthetic medicine physicians welcome you across 3 accessible clinic locations:"
          : "Besuchen Sie uns an einem unserer modernen Standorte im Grossraum Zürich:"}
      >
        <Places level={4} items={[...locations]} more={isEn ? "Clinic Details" : "Standort"} />
      </Section>

      <Faq
        level={3}
        title={isEn ? "Frequently Asked Questions" : "Häufige Fragen zu Anti-Aging & Gesichtsverjüngung"}
        text={isEn ? "Transparent answers regarding procedures, longevity, and realistic expectations." : "Wichtige Fragen zu Verfahren, Haltbarkeit und realistischen Ergebnissen."}
        items={faqs}
      />

      <Cta
        level={3}
        title={isEn ? "Personal Medical Consultation for Facial Rejuvenation" : "Persönliche ärztliche Beratung zur Gesichtsverjüngung"}
        text={isEn
          ? "Schedule an appointment with our experienced aesthetic physicians in Zurich Altstetten, Seefeld, or Dübendorf."
          : "Lassen Sie sich individuell und unverbindlich von unseren erfahrenen Ärztinnen und Ärzten zu den Möglichkeiten für Ihr Hautbild beraten."}
        actions={[
          { label: isEn ? "Book Consultation Online" : "Termin online buchen", book: true },
          { label: CENTRAL_PHONE, tel: CENTRAL_PHONE },
        ]}
      />
    </>
  );
}
