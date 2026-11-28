import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Droplets,
  Activity,
  CheckCircle2,
  Calendar,
  HelpCircle,
  Sparkles,
  Zap,
  Heart,
  Smile,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "eisenzentrum-zuerich";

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
    ? "Specialized iron center in Zurich & Dübendorf: Rapid ferritin blood test & Ferinject iron infusions for fatigue. Covered by Swiss KVG insurance."
    : "Eisenzentrum Zürich (Altstetten, Seefeld) & Dübendorf: Ferritin-Schnelltest & ärztliche Ferinject-Eiseninfusionen bei Müdigkeit. KVG-gedeckt.";

  const keywords = isEn
    ? [
        "Iron infusion Zurich",
        "Iron center Zurich",
        "Ferinject infusion Switzerland",
        "Iron deficiency specialist near me",
        "Iron clinic Zurich",
        "Ferritin blood test Zurich",
        "Chronic fatigue iron Zurich",
        "Iron infusion covered by KVG",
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
          question: "Are the costs covered by compulsory Swiss health insurance (KVG)?",
          answer:
            "Yes! When iron deficiency is laboratory-confirmed (low ferritin level and/or reduced transferrin saturation) accompanied by clinical symptoms (such as chronic fatigue, restless legs, or hair thinning), the costs of the diagnostic blood work and the Ferinject infusion are fully covered by compulsory basic health insurance (KVG) across all health insurers in Switzerland.",
        },
        {
          question: "How is the infusion administered and how long does an appointment take?",
          answer:
            "The infusion is administered comfortably in our quiet relaxation room under continuous medical supervision. The infusion itself takes approximately 15 to 20 minutes, followed by a short 20-minute resting period to ensure complete well-being before heading home or back to work.",
        },
        {
          question: "At which Jerumed locations in Zurich can I receive an iron infusion?",
          answer:
            "Our specialized iron deficiency services are offered at three central hubs: Zurich Altstetten (Badenerstrasse 621), Zurich Seefeld (Seefeldstrasse 187), and Dübendorf (Leepüntstrasse 5).",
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
          question: "Werden die Kosten der Eiseninfusion von der Krankenkasse (KVG) übernommen?",
          answer:
            "Ja! Liegt ein laboranalytisch nachgewiesener Ferritinmangel (niedriger Ferritinwert / verminderte Transferrinsättigung) in Verbindung mit klinischen Symptomen (Erschöpfung, Restless-Legs-Syndrom, Konzentrationsprobleme, Haarausfall) vor, übernimmt die Schweizer Grundversicherung (KVG) aller Kassen die Kosten der Untersuchung und Infusion.",
        },
        {
          question: "Wie läuft die Infusion ab und wie lange dauert der Termin?",
          answer:
            "Die Ferinject-Kurzinfusion wird in unserem ruhigen Infusionsbereich schmerzfrei über eine feine Venenverweilkanüle verabreicht. Die Infusion dauert rund 15 bis 20 Minuten, gefolgt von einer kurzen 20-minütigen Ruhephase zur ärztlichen Überwachung. Insgesamt dauert der Termin ca. 45 Minuten.",
        },
        {
          question: "An welchen Standorten in Zürich kann ich eine Eiseninfusion erhalten?",
          answer:
            "Wir bieten das spezialisierte Eisenzentrum an drei Standorten an: in Zürich Altstetten (Badenerstrasse 621), in Zürich Seefeld (Seefeldstrasse 187) und in Dübendorf (Leepüntstrasse 5).",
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
      telephone: "+41 44 244 09 90",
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

      <div className="min-h-screen bg-surface-dim dark:bg-surface-dark-dim">
        {/* Hero Section */}
        <section className="gradient-hero py-20 lg:py-28 border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-50 dark:bg-rose-500/10 rounded-full mb-6">
                <Droplets className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                  Eisenzentrum Zürich (Altstetten & Seefeld) & Dübendorf
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Iron Infusion Clinic <span className="gradient-text">Zurich & Dübendorf</span>
                  </>
                ) : (
                  <>
                    Eisenzentrum Zürich: <span className="gradient-text">Eiseninfusionen & Ferritinlabor</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Reclaim your vitality and focus. Chronic exhaustion, morning tiredness, and brain fog are frequently caused by depleted iron stores. At Praxen Jerumed, we provide same-day ferritin laboratory tests and comfortable intravenous Ferinject infusions under medical supervision. Covered by all Swiss health insurances (KVG)."
                  : "Müde, erschöpft oder antriebslos? Eisenmangel gehört zu den häufigsten Ursachen chronischer Erschöpfung in der Schweiz – besonders bei Frauen, Sportlern und nach Infektionen. In unserem spezialisierten Eisenzentrum in Zürich und Dübendorf bestimmen wir Ihren Ferritinspiegel sofort im Praxislabor und füllen Ihre Eisenspeicher mit ärztlich überwachten Ferinject-Kurzinfusionen rasch auf. 100% KVG-Krankenkassen-anerkannt."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "Covered by KVG Basic Insurance" : "Krankenkassen-anerkannt (KVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Activity className="w-4 h-4 text-primary-600" />
                  {isEn ? "Same-Day Ferritin Blood Test" : "Ferritin-Schnellanalyse vor Ort"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Zap className="w-4 h-4 text-amber-600" />
                  {isEn ? "Rapid 15-Min Ferinject Infusion" : "15 Min. Kurzinfusion im Ruheraum"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41442440990"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-rose-600 text-white font-semibold hover:bg-rose-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 244 09 90</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-rose-500 transition-all shadow-sm"
                >
                  <Calendar className="w-5 h-5 text-rose-600" />
                  <span>{isEn ? "Book Iron Consultation" : "Eisensprechstunde online buchen"}</span>
                </a>
                <span className="text-sm text-text-muted">
                  Standorte: Zürich Altstetten · Zürich Seefeld · Dübendorf
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Symptoms & Diagnosis */}
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-rose-600 dark:text-rose-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Symptoms & Laboratory Assessment" : "Symptome & Labordiagnostik"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Do You Suffer From Iron Depletion?" : "Typische Anzeichen eines Eisenmangels"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "Iron is essential for oxygen transport in the blood and mitochondrial energy production in every cell. When iron reserves fall below critical thresholds, patients frequently experience a cluster of debilitating symptoms."
                  : "Eisen ist der lebensnotwendige Baustein für das Hämoglobin und die Energieversorgung jeder einzelnen Körperzelle. Ein Mangel führt schleichend zu einem Leistungsabfall, der mit Eisentabletten oft nur quälend langsam behoben werden kann."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Zap className="w-8 h-8 text-amber-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Chronische Erschöpfung
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Ständige Müdigkeit trotz ausreichendem Schlaf, morgendliche Abgeschlagenheit und Antriebslosigkeit im Alltag.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Activity className="w-8 h-8 text-primary-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Konzentrationsstörungen
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Vergesslichkeit, Brain Fog (Gehirnnebel), mentale Trägheit und verminderte Leistungsfähigkeit bei der Arbeit.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Heart className="w-8 h-8 text-rose-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Körperliche Symptome
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Kopfschmerzen, Schwindel, Kurzatmigkeit bei Treppensteigen, Kälteempfindlichkeit und Frösteln.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Sparkles className="w-8 h-8 text-purple-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Haare, Haut & Nägel
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Diffuser Haarausfall, brüchige Fingernägel, eingerissene Mundwinkel (Rhagaden) und blasse Hautfarbe.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Infusion over Tablets */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-card border border-border-light dark:border-border-dark">
              <span className="text-rose-600 dark:text-rose-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Clinical Advantages" : "Warum eine Eiseninfusion statt Tabletten?"}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-6">
                {isEn
                  ? "Targeted Replenishment with Maximum Bioavailability"
                  : "Effektiver Ausgleich ohne Magen-Darm-Belastung"}
              </h2>

              <div className="grid md:grid-cols-2 gap-8 text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                <div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                    Eisentabletten (Oral): Häufige Probleme
                  </h3>
                  <ul className="space-y-2 text-text-secondary dark:text-text-dark-secondary">
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
                      <span>Nur 5 bis 10% des Eisens wird über den Darm tatsächlich aufgenommen.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
                      <span>Häufige Nebenwirkungen: Übelkeit, Magenbrennen, Verstopfung oder Durchfall.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
                      <span>Oft sind monatelange Einnahmen nötig, um nennenswerte Effekte zu erzielen.</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                    Ferinject-Kurzinfusion (Intravenös): Der moderne Standard
                  </h3>
                  <ul className="space-y-2 text-text-secondary dark:text-text-dark-secondary">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>100% Bioverfügbarkeit:</strong> Gelangt direkt ins Blut zu den Bildungsstätten der roten Blutkörperchen.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Keinerlei Magenbeschwerden:</strong> Umgeht den Verdauungstrakt vollständig.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Schnelle Erholung:</strong> Speicher werden in 1–2 Sitzungen komplett aufgefüllt.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Locations for Iron Therapy */}
        <section className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="text-center mb-12">
              <span className="text-rose-600 dark:text-rose-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Locations & Access" : "Unsere Eisenzentren im Grossraum Zürich"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Three Convenient Locations Across Zurich" : "Drei Standorte für Ihre Eisentherapie"}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Hub 1 */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <MapPin className="w-6 h-6 text-rose-600 mb-3" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">Zürich Altstetten</h3>
                <p className="text-xs text-text-secondary dark:text-text-dark-secondary mb-3">Badenerstrasse 621, 8048 Zürich</p>
                <p className="text-xs text-text-muted mb-4">Leitung: Dipl. Arzt Awad Abuawad · Tram 2 / Bus 31 / Bahnhof Altstetten</p>
                <a href="tel:+41442440999" className="text-sm font-semibold text-rose-600 hover:underline">044 244 09 99</a>
              </div>

              {/* Hub 2 */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <MapPin className="w-6 h-6 text-rose-600 mb-3" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">Dübendorf</h3>
                <p className="text-xs text-text-secondary dark:text-text-dark-secondary mb-3">Leepüntstrasse 5, 8600 Dübendorf</p>
                <p className="text-xs text-text-muted mb-4">Bahnhof Dübendorf & Stettbach · Glattal / Zürich Nordost</p>
                <a href="tel:+41448201020" className="text-sm font-semibold text-rose-600 hover:underline">044 820 10 20</a>
              </div>

              {/* Hub 3 */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <MapPin className="w-6 h-6 text-rose-600 mb-3" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">Zürich Seefeld</h3>
                <p className="text-xs text-text-secondary dark:text-text-dark-secondary mb-3">Seefeldstrasse 187, 8008 Zürich</p>
                <p className="text-xs text-text-muted mb-4">Leitung: Dr. med. Saskia Rodriguez · Tram 2, 4 Haltestelle Höschgasse/Wildbach</p>
                <a href="tel:+41444222413" className="text-sm font-semibold text-rose-600 hover:underline">044 422 24 13</a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-rose-600 dark:text-rose-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "FAQ" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Questions About Iron Infusions" : "Fragen zur Eiseninfusion & Kostenübernahme"}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark p-6 [&_summary::-webkit-details-marker]:hidden transition-all"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg text-text-primary dark:text-text-dark-primary">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="transition group-open:rotate-180 text-rose-600 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed pl-8 border-l-2 border-rose-500/30 text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="py-16 bg-gradient-to-r from-rose-600 to-rose-900 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">
              {isEn ? "Feel Energetic Again. Book Your Iron Test." : "Schluss mit Müdigkeit: Ferritinspiegel jetzt prüfen lassen."}
            </h2>
            <p className="text-rose-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "Book your blood test or infusion consultation online in just two minutes. We will gladly analyze your values."
                : "Sichern Sie sich Ihren Beratungstermin bequem online oder rufen Sie uns direkt an. Unser Ärzteteam berät Sie kompetent und persönlich."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41442440990"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-rose-900 rounded-2xl font-bold text-lg hover:bg-rose-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-rose-600" />
                <span>044 244 09 90</span>
              </a>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-rose-800/80 hover:bg-rose-800 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{isEn ? "Book Appointment Online" : "Online Termin buchen"}</span>
              </a>
            </div>
            <p className="text-xs text-rose-200 mt-6">
              Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
