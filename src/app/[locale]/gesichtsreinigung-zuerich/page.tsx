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
  UserCheck,
  ChevronRight,
  Stethoscope,
  Info,
  Droplets,
  Layers,
  Smile,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "gesichtsreinigung-zuerich";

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
            "Facial cleansing treatments are available across our network at Zurich Altstetten (Badenerstrasse 621), Zurich Seefeld (Seefeldstrasse 187), and Dübendorf (Leepüntstrasse 5).",
        },
        {
          question: "How do I book an appointment?",
          answer:
            "You can easily book online 24/7 through our digital appointment scheduler or contact our central reception by telephone at 044 244 09 90.",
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
            "Die Behandlung wird in unseren modernen Praxisräumen in Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187) sowie in Dübendorf (Leepüntstrasse 5) angeboten.",
        },
        {
          question: "Wie kann ich einen Termin für die Gesichtsreinigung buchen?",
          answer:
            "Sie können Ihren Wunschtermin jederzeit bequem online über unser Terminsystem vereinbaren oder uns telefonisch unter 044 244 09 90 kontaktieren.",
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
          desc: "Gentle medical exfoliation removing dead corneocytes, regulating hyperkeratosis, and refining uneven skin texture without irritation.",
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
          desc: "Sanfte Hydrodermabrasion mit Vakuum-Technologie: Entfernt Unreinheiten schmerzfrei und schleust zeitgleich feuchtigkeitsspendende Hyaluronsäure und Vitamine tief in die Haut ein.",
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
          desc: "Schmerzfreie, hygienische manuelle und apparative Ausreinigung aller Unreinheiten, Mitesser und überschüssigen Talgablagerungen.",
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
      name: "Hausarztpraxis Altstetten",
      addr: "Badenerstrasse 621, 8048 Zürich",
      tel: "044 244 09 90",
      desc: isEn ? "Central location at Lindenplatz / Altstetten" : "Zentral gelegen am Lindenplatz / Altstetten",
      url: "/clinics/hausarztpraxis-altstetten",
    },
    {
      name: "Hausarztpraxis Seefeld / MedEsthec",
      addr: "Seefeldstrasse 187, 8008 Zürich",
      tel: "044 244 09 90",
      desc: isEn ? "Zurich Seefeld (Kreis 8), near Tiefenbrunnen" : "Zürich Seefeld (Kreis 8), nahe Bahnhof Tiefenbrunnen",
      url: "/clinics/hausarztpraxis-seefeld",
    },
    {
      name: "Hausarztpraxis Dübendorf",
      addr: "Leepüntstrasse 5, 8600 Dübendorf",
      tel: "044 244 09 90",
      desc: isEn ? "Modern practice hub in Dübendorf Zentrum" : "Moderne Praxisklinik im Zentrum von Dübendorf",
      url: "/clinics/hausarztpraxis-duebendorf",
    },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik",
    alternateName: [
      "Tiefenreinigung Gesicht Zürich",
      "Kosmetische Gesichtsbehandlung",
      "Hautpflege und Gesichtsreinigung",
      "Gesichtsreinigung Altstetten, Seefeld und Dübendorf",
    ],
    description:
      "Professionelle Gesichtsreinigung und Tiefenreinigung des Gesichts in Zürich Altstetten, Seefeld und Dübendorf. Medizinisch fundierte kosmetische Behandlung für ein reines, frisches Hautbild.",
    howPerformed:
      "Dermatologische Hautanalyse, Porenöffnung, sterile Ausreinigung von Unreinheiten und Talg, Tiefenreinigung mit Aquafacial und Fruchtsäure, beruhigende Maske und abschliessender Lichtschutz.",
    bodyLocation: "Gesicht",
    procedureType: "https://schema.org/NoninvasiveProcedure",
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
    { name: isEn ? "Facial Cleansing" : "Gesichtsreinigung", path: `/${SLUG}` },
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
                    ? "Jerumed Aesthetics · Medical Skincare & Beauty"
                    : "Jerumed Ästhetik · Kosmetische Gesichtsbehandlung & Hautpflege"}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Professional Facial Cleansing Zurich:{" "}
                    <span className="gradient-text">Deep Pore Cleansing & Skin Care</span>
                  </>
                ) : (
                  <>
                    Professionelle Gesichtsreinigung Zürich:{" "}
                    <span className="gradient-text">Tiefenreinigung für reine, strahlende Haut</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Experience medical deep cleansing, pore refinement, and customized active skincare across our modern practices in Zurich Altstetten, Seefeld, and Dübendorf. For a revitalized, healthy complexion."
                  : "Erleben Sie dermatologisch fundierte Tiefenreinigung, gezielte Porenverfeinerung und nachhaltige Hautpflege und Gesichtsreinigung an unseren Standorten in Altstetten, Seefeld und Dübendorf."}
              </p>

              {/* Trust & Keyword Highlights */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "Medical Dermatology Standard" : "Medizinisch-kosmetischer Standard"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Clock className="w-4 h-4 text-primary-600" />
                  {isEn ? "Duration: ca. 60 Minutes" : "Behandlungsdauer: ca. 60 Minuten"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  {isEn
                    ? "Altstetten · Seefeld · Dübendorf"
                    : "Gesichtsreinigung Altstetten, Seefeld und Dübendorf"}
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 gradient-primary text-white font-semibold rounded-2xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  {isEn ? "Book Facial Appointment Online" : "Termin online vereinbaren"}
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

        {/* Treatment Overview & Methods */}
        <section className="py-16 lg:py-24">
          <div className="container-wide">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mb-4">
                {isEn
                  ? "Actually Offered Treatment Methods & Technology"
                  : "Tatsächlich angebotene Methoden der Gesichtsreinigung"}
              </h2>
              <p className="text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                {isEn
                  ? "At Jerumed Aesthetics, we combine classical dermatological manual techniques with modern hydrodermabrasion and medical active ingredient systems to restore skin balance and purity."
                  : "In den Praxen von Jerumed Ästhetik verbinden wir bewährte dermatologische Ausreinigungsmethoden mit modernen apparativen Verfahren und hochkonzentrierten Wirkstoffen. Wir behandeln verstopfte Poren, übermässigen Talg und müden Teint gezielt und schonend."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {methods.map((method, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full mb-4">
                    {method.badge}
                  </div>
                  <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                    {method.title}
                  </h3>
                  <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    {method.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Step-by-Step Procedure (Ablauf) */}
            <div className="p-8 lg:p-12 rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm mb-16">
              <div className="max-w-3xl mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-full mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isEn ? "Treatment Protocol" : "Schritt-für-Schritt Ablauf"}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn
                    ? "The 5-Step Process for Clear & Glowing Skin"
                    : "Der strukturierte Ablauf Ihrer Gesichtsreinigung"}
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Every session is customized to your individual skin condition, ensuring maximum pore clarity, relaxation, and protection."
                    : "Jede Sitzung wird präzise auf Ihre Hautbedürfnisse abgestimmt – hygienisch, schmerzarm und mit spürbarem Soforteffekt."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {steps.map((st, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light/60 dark:border-border-dark/60 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl font-black text-primary-500/40 font-mono block mb-2">
                        {st.step}
                      </span>
                      <h4 className="font-bold text-text-primary dark:text-text-dark-primary mb-2 text-base">
                        {st.title}
                      </h4>
                      <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Treatment Facts: Duration, Suitability, Booking */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="p-8 rounded-3xl bg-primary-50 dark:bg-primary-950/20 border border-primary-200/50 dark:border-primary-500/20">
                <Clock className="w-8 h-8 text-primary-600 mb-4" />
                <h4 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Treatment Duration" : "Behandlungsdauer"}
                </h4>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Approximately 60 minutes. Depending on extraction requirements, sessions take 45 to 75 minutes. No downtime—return to work or routine immediately."
                    : "In der Regel ca. 60 Minuten (je nach Intensität der Tiefenreinigung 45 bis 75 Min.). Keine Ausfallzeit – Sie sind sofort wieder gesellschaftsfähig."}
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-500/20">
                <Layers className="w-8 h-8 text-emerald-600 mb-4" />
                <h4 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Target Skin Types" : "Für jeden Hauttyp"}
                </h4>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Ideal for oily skin, clogged pores, comedones, adult acne, dull smoker skin, or simply as regular maintenance for a radiant glow."
                    : "Perfekt geeignet bei verstopften Poren, unreiner Haut, Akne, Mitessern, müdem Teint sowie als regelmässige Prävention gegen vorzeitige Hautalterung."}
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-500/20">
                <Calendar className="w-8 h-8 text-amber-600 mb-4" />
                <h4 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Easy Appointment Booking" : "Einfache Terminbuchung"}
                </h4>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Book 24/7 online via our booking tool or call reception at 044 244 09 90 for flexible scheduling in Altstetten, Seefeld, or Dübendorf."
                    : "Buchen Sie 24/7 online mit wenigen Klicks Ihren Wunschtermin oder rufen Sie uns direkt an unter 044 244 09 90."}
                </p>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
                >
                  {isEn ? "Online Booking Portal ↗" : "Zum Online-Buchungstool ↗"}
                </a>
              </div>
            </div>

            {/* Practice Locations: Altstetten, Seefeld, Dübendorf */}
            <div className="mb-16">
              <div className="max-w-3xl mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn
                    ? "Practice Locations: Gesichtsreinigung Altstetten, Seefeld & Dübendorf"
                    : "Standorte: Gesichtsreinigung Altstetten, Seefeld und Dübendorf"}
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Jerumed Aesthetics offers professional facial cleansing across 3 centrally located medical clinics in the greater Zurich area:"
                    : "Unsere qualifizierten Behandlerinnen und Behandler empfangen Sie in modern ausgestatteten Behandlungsräumen an drei verkehrsgünstigen Standorten:"}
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
                        {isEn ? "Details" : "Standort"}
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
                    {isEn ? "Frequently Asked Questions" : "Häufig gestellte Fragen (FAQ)"}
                  </h3>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
                    {isEn
                      ? "Key information about deep cleansing, appointments, and skin care."
                      : "Wissenswertes rund um Ablauf, Behandlungsdauer und Pflege."}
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
                    ? "Ready for Pure, Radiant Skin?"
                    : "Bereit für ein klares, frisches Hautgefühl?"}
                </h3>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                  {isEn
                    ? "Book your professional facial cleansing appointment in Zurich Altstetten, Seefeld, or Dübendorf easily online."
                    : "Vereinbaren Sie Ihren Termin zur professionellen Gesichtsreinigung in Zürich Altstetten, Seefeld oder Dübendorf jetzt bequem online."}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:bg-blue-50 transition-colors shadow-md inline-flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    {isEn ? "Book Appointment Online" : "Termin online buchen"}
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

