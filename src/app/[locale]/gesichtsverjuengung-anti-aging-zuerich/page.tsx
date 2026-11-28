import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Calendar,
  HelpCircle,
  Zap,
  ChevronRight,
  Info,
  Layers,
  HeartHandshake,
  AlertCircle,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "gesichtsverjuengung-anti-aging-zuerich";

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
    ? "Facial rejuvenation & anti-aging treatments in Zurich: Medical wrinkle treatments, skin rejuvenation, Botox, Hyaluron, PRP, and Laser at Jerumed Aesthetics. Book a medical consultation."
    : "Gesichtsverjüngung und Anti-Aging Zürich: Ärztliche Faltenbehandlung, Hautverjüngung Gesicht, Botox, Hyaluron, PRP, Laser & Biostimulatoren bei Jerumed Ästhetik. Individuelle Beratung buchen.";

  const keywords = [
    "Gesichtsverjüngung Zürich",
    "Anti-Aging Behandlung Zürich",
    "Hautverjüngung Gesicht",
    "Behandlung feiner Falten",
    "Ästhetische Gesichtsbehandlung Zürich",
    "Faltenbehandlung Zürich",
    "Faltenunterspritzung Zürich",
    "Botox Zürich",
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
            "Fine superficial wrinkles are typically addressed using skinboosters (low-viscosity hyaluronic acid), cellular PRP therapy, RF microneedling (SecretPro), gentle fruit acid peels, or therapeutic retinol protocols (ZO® Skin Health). Deeper dynamic expression lines are softened with targeted botulinum toxin.",
        },
        {
          question: "How long do the results of facial rejuvenation treatments typically last?",
          answer:
            "Longevity varies depending on the chosen procedure and individual metabolic rate. Hyaluronic fillers and skinboosters typically last 6 to 12 months; botulinum toxin lasts around 3 to 6 months; and collagen-stimulating treatments like SecretPro, Endolift, or Sculptra build tissue density that can persist for 1 to 2 years.",
        },
        {
          question: "At which Jerumed clinic locations are anti-aging treatments offered?",
          answer:
            "Treatments and consultations are provided across our modern medical practices in Zurich Altstetten (Badenerstrasse 621), Zurich Seefeld (Seefeldstrasse 187), and Dübendorf (Leepüntstrasse 5).",
        },
        {
          question: "How can I book a personal medical consultation?",
          answer:
            "You can book an appointment online anytime via our central digital booking tool or call our medical reception at 044 244 09 90.",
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
            "Für feine Knitterfältchen und Trockenheitslinien kommen vor allem tiefenhydratisierende Skinbooster, Polynukleotide, die biologische PRP-Eigenbluttherapie, RF-Microneedling (SecretPro) sowie medizinische ZO® Skin Health Pflegeprotokolle in Frage. Mimisch bedingte Linien (z.B. Zornesfalte, Krähenfüsse) werden gezielt mit Botulinumtoxin behandelt.",
        },
        {
          question: "Wie lange halten die Resultate einer Anti-Aging Behandlung an?",
          answer:
            "Die Wirkungsdauer ist verfahrensabhängig und vom individuellen Stoffwechsel bestimmt: Botulinumtoxin wirkt meist ca. 3 bis 6 Monate; Hyaluronsäure und Skinbooster ca. 6 bis 12 Monate; kollageninduzierende Verfahren wie Endolift, SecretPro oder Biostimulatoren (Sculptra®) regen die körpereigene Geweberegeneration über Monate an und halten oft 12 bis 24 Monate an.",
        },
        {
          question: "An welchen Standorten wird die Gesichtsverjüngung angeboten?",
          answer:
            "Unsere ästhetisch-medizinischen Behandlungen stehen Ihnen an den Standorten Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187) sowie Dübendorf (Leepüntstrasse 5) zur Verfügung.",
        },
        {
          question: "Wie vereinbare ich einen Termin für eine Beratung?",
          answer:
            "Einen Termin für eine fundierte ärztliche Beratung können Sie jederzeit online über unser Buchungssystem oder telefonisch unter 044 244 09 90 vereinbaren.",
        },
      ];

  const procedures = isEn
    ? [
        {
          title: "Botulinum Toxin (Botox®)",
          sub: "Targeted relaxation of dynamic expression lines",
          desc: "Relaxes hyperactive facial muscles responsible for frown lines, forehead furrows, and crow's feet. Helps smooth existing lines and prevents deeper crease formation without freezing natural expression.",
          areas: "Forehead, glabella (frown lines), crow's feet, perioral lines",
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
          desc: "Uses bioactive platelet-rich plasma derived from your own blood. Natural growth factors stimulate fibroblasts, microcirculation, and endogenous collagen production without synthetic foreign substances.",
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
          desc: "Prescription-grade therapeutic active complexes (high-dose retinol, AHAs, antioxidants) that normalize cellular turnover, stabilize the barrier, and diminish photoaging.",
          areas: "Comprehensive daily facial medical regimen",
        },
      ]
    : [
        {
          title: "Botulinumtoxin (Botox®)",
          sub: "Gezielte Entspannung mimischer Falten",
          desc: "Dämpft gezielt die übermässige Aktivität der mimischen Muskulatur an Stirn, Zornesfalte und Augenwinkeln (Krähenfüsse). Glättet bestehende Mimikfalten und beugt einem tieferen Eingraben vor, während die natürliche Mimik erhalten bleibt.",
          areas: "Zornesfalte, Stirnfalten, Krähenfüsse, Bunny Lines",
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
          desc: "Aus einer kleinen Menge zentrifugiertem Eigenblut gewonnenes thrombozytenreiches Plasma regt Fibroblasten zur Neubildung von Kollagen und Elastin an – 100 % biologisch und frei von Fremdstoffen.",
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
      name: "Hausarztpraxis Altstetten",
      addr: "Badenerstrasse 621, 8048 Zürich",
      tel: "044 244 09 90",
      desc: isEn ? "Central medical hub at Lindenplatz" : "Zentral am Lindenplatz in Zürich Altstetten",
      url: "/clinics/hausarztpraxis-altstetten",
    },
    {
      name: "Hausarztpraxis Seefeld / MedEsthec",
      addr: "Seefeldstrasse 187, 8008 Zürich",
      tel: "044 244 09 90",
      desc: isEn ? "Zurich Seefeld (Kreis 8) near Tiefenbrunnen" : "Zürich Seefeld (Kreis 8), nahe Tiefenbrunnen",
      url: "/clinics/hausarztpraxis-seefeld",
    },
    {
      name: "Hausarztpraxis Dübendorf",
      addr: "Leepüntstrasse 5, 8600 Dübendorf",
      tel: "044 244 09 90",
      desc: isEn ? "Modern practice facility in Dübendorf" : "Moderne Praxis im Zentrum von Dübendorf",
      url: "/clinics/hausarztpraxis-duebendorf",
    },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed",
    alternateName: [
      "Gesichtsverjüngung Zürich",
      "Anti-Aging Behandlung Zürich",
      "Hautverjüngung Gesicht",
      "Behandlung feiner Falten",
      "Ästhetische Gesichtsbehandlung Zürich",
    ],
    description:
      "Ärztlich fundierte Verfahren zur Gesichtsverjüngung und Anti-Aging-Behandlung in Zürich (Altstetten, Seefeld, Dübendorf): Botox, Hyaluronsäure, Skinbooster, PRP, Endolift und SecretPro. Individuelle Beratung ohne Erfolgsgarantien.",
    procedureType: "https://schema.org/NoninvasiveProcedure",
    bodyLocation: "Gesicht",
    provider: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed – Jerumed Ästhetik",
      telephone: "+41 44 244 09 90",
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

      <div className="min-h-screen bg-surface-dim dark:bg-surface-dark-dim">
        {/* Hero Section */}
        <section className="gradient-hero py-20 lg:py-28 border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-500/10 rounded-full mb-6 border border-primary-200/50 dark:border-primary-500/20">
                <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                  {isEn
                    ? "Jerumed Aesthetics · Medical Anti-Aging & Skin Rejuvenation"
                    : "Jerumed Ästhetik · Ärztliche Gesichtsverjüngung Zürich"}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Facial Rejuvenation and Anti-Aging Zurich:{" "}
                    <span className="gradient-text">Medical Solutions for Youthful Skin</span>
                  </>
                ) : (
                  <>
                    Gesichtsverjüngung und Anti-Aging Zürich:{" "}
                    <span className="gradient-text">Moderne Verfahren für frische Ausstrahlung</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                {isEn
                  ? "Discover evidence-based medical treatments for facial rejuvenation, treatment of fine lines, and skin quality improvement. Provided under experienced medical supervision across our clinics in Zurich Altstetten, Seefeld, and Dübendorf."
                  : "Entdecken Sie evidenzbasierte, ärztlich geleitete Methoden für Gesichtsverjüngung Zürich, gezielte Anti-Aging Behandlung Zürich und die nachhaltige Behandlung feiner Falten. An unseren vernetzten Standorten in Altstetten, Seefeld und Dübendorf."}
              </p>

              {/* Mandatory Medical Compliance Disclaimer: No Guarantees */}
              <div className="p-6 rounded-2xl bg-amber-500/10 border-l-4 border-l-amber-500 border border-amber-500/20 mb-8 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-text-primary dark:text-text-dark-primary leading-relaxed">
                    <strong>
                      {isEn ? "Medical Information & Transparent Consultation:" : "Ärztlicher Hinweis zu Behandlungsergebnissen:"}
                    </strong>{" "}
                    {isEn
                      ? "Biological tissue response, treatment longevity, and visual improvements vary individually based on personal skin condition, age, genetics, and lifestyle. In strict accordance with Swiss medical regulations, no guaranteed rejuvenation or success promises can be made. A comprehensive in-person medical evaluation is conducted prior to every treatment to establish realistic expectations."
                      : "Die Wirkung, Haltbarkeit und das optische Ergebnis ästhetisch-medizinischer Behandlungen sind individuell und hängen von persönlichen Faktoren wie Hautbeschaffenheit, Alter, Lebensstil und genetischer Veranlagung ab. Es dürfen und können keine garantierten Verjüngungs- oder Behandlungserfolge versprochen werden. Vor jeder Behandlung erfolgt eine ausführliche ärztliche Beratung zur Festlegung realistischer Therapieziele."}
                  </div>
                </div>
              </div>

              {/* Keyword Badges */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-xs font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />
                  Gesichtsverjüngung Zürich
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-xs font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />
                  Anti-Aging Behandlung Zürich
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-xs font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />
                  Hautverjüngung Gesicht
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-xs font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />
                  Behandlung feiner Falten
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-xs font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />
                  Ästhetische Gesichtsbehandlung Zürich
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 gradient-primary text-white font-semibold rounded-2xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  {isEn ? "Book Medical Consultation Online" : "Ärztliche Beratung online vereinbaren"}
                </a>
                <a
                  href="tel:+41442440990"
                  className="px-8 py-4 bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold rounded-2xl border border-border-light dark:border-border-dark hover:bg-surface-dim dark:hover:bg-surface-dark-dim transition-all text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 text-primary-600" />
                  044 244 09 90
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Individual Treatment Methods Explained */}
        <section className="py-16 lg:py-24">
          <div className="container-wide">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mb-4">
                {isEn
                  ? "Actually Offered Rejuvenation Procedures"
                  : "Tatsächlich angebotene Verfahren der Gesichtsverjüngung"}
              </h2>
              <p className="text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                {isEn
                  ? "Each treatment method targets specific layers of the skin and facial anatomy. Our physicians develop a tailored concept combining these modalities to match your personal aesthetic desires."
                  : "Jedes Verfahren setzt an einer spezifischen anatomischen Schicht an – von der oberflächlichen Zellschicht über die Dermis bis hin zum subdermalen Stützgewebe. Bei Jerumed Ästhetik werden die folgenden Methoden einzeln oder in sinnvollen Kombinationen eingesetzt:"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {procedures.map((proc, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full mb-3">
                      {isEn ? `Procedure 0${idx + 1}` : `Verfahren 0${idx + 1}`}
                    </div>
                    <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-1">
                      {proc.title}
                    </h3>
                    <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-3">
                      {proc.sub}
                    </p>
                    <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                      {proc.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border-light/60 dark:border-border-dark/60 text-xs text-text-muted">
                    <span className="font-semibold text-text-primary dark:text-text-dark-primary">
                      {isEn ? "Target Areas: " : "Typische Areale: "}
                    </span>
                    {proc.areas}
                  </div>
                </div>
              ))}
            </div>

            {/* Principles of Natural Rejuvenation & Individual Assessment */}
            <div className="p-8 lg:p-12 rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm mb-16">
              <div className="max-w-3xl mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-full mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {isEn ? "Medical Philosophy" : "Behandlungsphilosophie"}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn
                    ? "Subtle, Natural Harmony Without Artificial Changes"
                    : "Natürliche Ästhetik statt künstlicher Veränderung"}
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Our medical standard prioritizes retaining your authentic facial expression. Aging is a multi-layered biological process involving skin thinning, muscle tension, and volume shift. A responsible treatment strategy aims for freshness and balance, avoiding unnatural over-correction."
                    : "Das Ziel von Jerumed Ästhetik ist die Bewahrung Ihrer unverwechselbaren Mimik und Identität. Hautalterung ist ein mehrdimensionaler Prozess: Die Kollagensynthese verlangsamt sich, die elastischen Fasern ermüden und subkutanes Fettgewebe verlagert sich. Durch schonende, fein abgestimmte Verfahren unterstützen wir die natürliche Geweberegeneration – ohne Überkorrekturen."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light/60 dark:border-border-dark/60">
                  <HeartHandshake className="w-8 h-8 text-primary-600 mb-3" />
                  <h4 className="font-bold text-text-primary dark:text-text-dark-primary mb-2">
                    {isEn ? "Individual Assessment" : "Individuelle Beurteilung"}
                  </h4>
                  <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    {isEn
                      ? "Every face is unique. We analyze your skin elasticity, bone structure, and facial dynamics before recommending any therapy."
                      : "Jede Haut und jedes Gesicht sind einzigartig. Wir analysieren Elastizität, Gewebestruktur und mimische Dynamik vor jeder Empfehlung."}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light/60 dark:border-border-dark/60">
                  <Layers className="w-8 h-8 text-emerald-600 mb-3" />
                  <h4 className="font-bold text-text-primary dark:text-text-dark-primary mb-2">
                    {isEn ? "Multi-Layered Concept" : "Mehrschichtiges Konzept"}
                  </h4>
                  <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    {isEn
                      ? "Addressing superficial texture with skinboosters or lasers, and deeper volume with biostimulators or hyaluronic acid."
                      : "Gezielte Behandlung oberflächlicher Knitterfalten mit Skinboostern/PRP und tieferer Volumenverluste mit Fillern oder Biostimulatoren."}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light/60 dark:border-border-dark/60">
                  <ShieldCheck className="w-8 h-8 text-amber-600 mb-3" />
                  <h4 className="font-bold text-text-primary dark:text-text-dark-primary mb-2">
                    {isEn ? "Safety & Transparency" : "Sicherheit & Transparenz"}
                  </h4>
                  <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    {isEn
                      ? "Strict clinical hygiene, CE-certified premium medical products, and clear explanations of realistic biological outcomes."
                      : "Strengste klinische Hygienestandards, ausschliesslich CE-zertifizierte Originalprodukte und offene Aufklärung ohne leere Versprechungen."}
                  </p>
                </div>
              </div>
            </div>

            {/* Clinic Locations */}
            <div className="mb-16">
              <div className="max-w-3xl mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn
                    ? "Consultation Locations: Zurich Altstetten, Seefeld & Dübendorf"
                    : "Standorte für Ihre Gesichtsverjüngung & Anti-Aging Beratung"}
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Our aesthetic medicine physicians welcome you across 3 accessible clinic locations:"
                    : "Besuchen Sie uns an einem unserer modernen Standorte im Grossraum Zürich:"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {locations.map((loc, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-5 h-5 text-primary-600 flex-shrink-0" />
                        <h4 className="font-bold text-text-primary dark:text-text-dark-primary">
                          {loc.name}
                        </h4>
                      </div>
                      <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-2">
                        {loc.addr}
                      </p>
                      <p className="text-xs text-text-muted mb-4">{loc.desc}</p>
                    </div>
                    <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                      <a
                        href={`tel:${loc.tel.replace(/\s+/g, "")}`}
                        className="text-sm font-semibold text-text-primary dark:text-text-dark-primary flex items-center gap-1 hover:text-primary-600"
                      >
                        <Phone className="w-3.5 h-3.5 text-primary-500" />
                        {loc.tel}
                      </a>
                      <Link
                        href={loc.url as string}
                        className="text-xs text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-1"
                      >
                        {isEn ? "Clinic Details" : "Standort"}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="p-8 lg:p-12 rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary">
                    {isEn ? "Frequently Asked Questions" : "Häufige Fragen zu Anti-Aging & Gesichtsverjüngung"}
                  </h3>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
                    {isEn
                      ? "Transparent answers regarding procedures, longevity, and realistic expectations."
                      : "Wichtige Fragen zu Verfahren, Haltbarkeit und realistischen Ergebnissen."}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group border border-border-light dark:border-border-dark rounded-2xl p-6 open:bg-surface-dim/50 dark:open:bg-surface-dark-dim/50 transition-colors"
                  >
                    <summary className="font-semibold text-lg text-text-primary dark:text-text-dark-primary cursor-pointer list-none flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <ChevronRight className="w-5 h-5 text-text-muted group-open:rotate-90 transition-transform flex-shrink-0" />
                    </summary>
                    <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed border-t border-border-light/60 dark:border-border-dark/60 pt-4">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Bottom CTA Banner */}
            <div className="mt-16 p-8 lg:p-12 rounded-3xl gradient-primary text-white text-center relative overflow-hidden shadow-xl shadow-primary-500/20">
              <div className="max-w-2xl mx-auto relative z-10">
                <h3 className="text-3xl font-bold mb-4">
                  {isEn
                    ? "Personal Medical Consultation for Facial Rejuvenation"
                    : "Persönliche ärztliche Beratung zur Gesichtsverjüngung"}
                </h3>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                  {isEn
                    ? "Schedule an appointment with our experienced aesthetic physicians in Zurich Altstetten, Seefeld, or Dübendorf."
                    : "Lassen Sie sich individuell und unverbindlich von unseren erfahrenen Ärztinnen und Ärzten zu den Möglichkeiten für Ihr Hautbild beraten."}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:bg-blue-50 transition-colors shadow-md inline-flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    {isEn ? "Book Consultation Online" : "Termin online buchen"}
                  </a>
                  <a
                    href="tel:+41442440990"
                    className="px-8 py-4 bg-primary-800/80 hover:bg-primary-800 text-white font-bold rounded-2xl transition-colors border border-white/20 inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    044 244 09 90
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

