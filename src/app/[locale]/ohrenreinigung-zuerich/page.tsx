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
  Ear,
  Sparkles,
  Volume2,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "ohrenreinigung-zuerich";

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
    ? "Professional ear wax removal & gentle ear cleaning in Zurich & Dübendorf. Fast, painless medical relief for blocked ears. Book online!"
    : "Professionelle Ohrenreinigung & sanfte Ohrenspülung in Zürich Altstetten & Dübendorf. Schnelle, schmerzfreie Cerumen-Entfernung. Jetzt buchen!";

  const keywords = isEn
    ? [
        "Ear wax removal Zurich",
        "Ear cleaning Zurich",
        "Ear wax removal near me",
        "Ear wax removal Switzerland",
        "Ear wax removal Winterthur",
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
        "Ohrenreinigung Winterthur",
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
            "No, the procedure is completely painless. We use body-temperature sterile water and specialized gentle irrigation or micro-suction instruments. Most patients feel only a slight tickle and experience immediate relief from ear blockage.",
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
          question: "How are the costs billed?",
          answer:
            "When performed by a doctor for symptomatic ear blockage, hearing impairment, or pain, the consultation and procedure are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "Where can I receive professional ear wax removal in Zurich?",
          answer:
            "We offer professional ear cleaning at two convenient practice hubs: in Dübendorf (Leepüntstrasse 5) and in Zurich Altstetten (Badenerstrasse 621). Consultations are by appointment only.",
        },
      ]
    : [
        {
          question: "Ist die professionelle Ohrenreinigung / Ohrenspülung schmerzhaft?",
          answer:
            "Nein, die Behandlung ist vollkommen schmerzfrei. Wir verwenden körperwarmes Wasser und fein dosierte medizinische Spülsysteme. Die meisten Patientinnen und Patienten verspüren lediglich ein leichtes Kitzeln und erleben sofort nach dem Eingriff eine befreiende Verbesserung des Hörvermögens.",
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
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Bei Beschwerden wie Hörminderung, Druckgefühl, Schmerzen oder verstopftem Gehörgang handelt es sich um eine medizinisch indizierte Leistung, die über die Grundversicherung (KVG) nach TARDOC abgerechnet wird; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "An welchen Standorten in Zürich wird die Ohrenreinigung angeboten?",
          answer:
            "Wir bieten die professionelle Ohrenspülung und Cerumen-Entfernung in der Hausarztpraxis Dübendorf (Leepüntstrasse 5) sowie in der Hausarztpraxis Zürich Altstetten (Badenerstrasse 621) an. Sprechstunde nur mit Termin.",
        },
      ];

  const procedureJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: "Professionelle Ohrenreinigung & Ohrenspülung (Ear Wax Removal Zurich)",
    description:
      "Ärztliche Gehörgangsspiegelung (Otoskopie) und schonende Spülung zur schmerzfreien Entfernung von Ohrenschmalzpfropfen in Zürich Altstetten und Dübendorf.",
    howPerformed:
      "Otoskopische Inspektion, anschliessend sanfte Spülung mit körperwarmem Wasser oder Mikrosaugung nach medizinischen Qualitätsstandards.",
    provider: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
      telephone: "+41 44 820 10 20",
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

      <div className="min-h-screen bg-surface-dim dark:bg-surface-dark-dim">
        {/* Hero Section */}
        <section className="gradient-hero py-20 lg:py-28 border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 dark:bg-teal-500/10 rounded-full mb-6">
                <Volume2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span className="text-sm font-semibold text-teal-700 dark:text-teal-300">
                  {isEn ? "Ear Wax Removal Zurich & Dübendorf" : "Ohrenreinigung Zürich & Dübendorf"}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Professional Ear Wax Removal <span className="gradient-text">Zurich & Dübendorf</span>
                  </>
                ) : (
                  <>
                    Professionelle Ohrenreinigung & <span className="gradient-text">Ohrenspülung Zürich</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Sudden hearing loss, uncomfortable ear pressure, or feeling like your ear is blocked with water? At Praxen Jerumed in Zurich Altstetten and Dübendorf, our medical physicians perform gentle, painless ear irrigation and cerumen extraction. Consultations by appointment only."
                  : "Verstopftes Ohr, unangenehmes Druckgefühl oder dumpfes Hören nach dem Duschen oder Baden? Ein festsitzender Ohrenschmalzpfropf (Cerumen obturans) lässt sich mit Hausmitteln selten lösen. In unseren Praxen in Dübendorf und Zürich Altstetten führen erfahrene Ärztinnen und Ärzte eine schonende, vollkommen schmerzfreie Ohrenspülung durch. Sprechstunde nur mit Termin."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "Recognised by health insurance (KVG)" : "Krankenkassen-anerkannt (KVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Clock className="w-4 h-4 text-teal-600" />
                  {isEn ? "Fast 15-Minute Procedure" : "Schnelle 15-Minuten Behandlung"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Droplets className="w-4 h-4 text-primary-600" />
                  {isEn ? "Painless & gentle" : "Schmerzfrei & schonend"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41448201020"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 820 10 20 (Dübendorf)</span>
                </a>
                <a
                  href="tel:+41442440999"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-teal-500 transition-all shadow-sm"
                >
                  <Phone className="w-5 h-5 text-teal-600" />
                  <span>044 244 09 99 (Altstetten)</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-50 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 font-semibold border border-teal-200 dark:border-teal-500/30 hover:bg-teal-100 transition-all"
                >
                  <Calendar className="w-5 h-5" />
                  <span>{isEn ? "Book Online" : "Online Termin buchen"}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Symptoms & Why Professional Cleaning */}
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Clinical Indications" : "Wann zum Arzt bei Ohrenproblemen?"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Signs of an Impacted Earwax Plug" : "Typische Symptome eines verstopften Gehörgangs"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "Cerumen is naturally produced by ear glands. However, anatomical narrowness, frequent use of in-ear headphones, or cotton buds can compress wax into a tight plug that cannot resolve on its own."
                  : "Ohrenschmalz ist eine natürliche Schutzschicht des Gehörgangs. Durch enge Gehörgänge, das Tragen von In-Ear-Kopfhörern oder Wattestäbchen wird das Cerumen jedoch oft tief ins Ohr geschoben und verdichtet sich zu einem festen Pfropfen."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Volume2 className="w-8 h-8 text-teal-600 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Plötzliche Hörminderung
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Gedämpfte Töne, als ob Watte im Ohr wäre – häufig plötzlich nach dem Duschen oder Schwimmen ausgelöst.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Activity className="w-8 h-8 text-primary-600 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Druckgefühl & Völlegefühl
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Unangenehmer Druck im Ohr, der durch Gähnen oder Schlucken nicht verschwindet.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Droplets className="w-8 h-8 text-sky-600 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Tinnitus & Rauschen
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Leises Pfeifen, Summen oder Rauschen im betroffenen Ohr durch Druck auf das Trommelfell.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <ShieldCheck className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  Juckreiz & Missempfindungen
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  Trockenes Reibegefühl oder Jucken im Gehörgang, das durch Kratzen nur noch schlimmer wird.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Steps */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-card border border-border-light dark:border-border-dark">
              <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Procedure Steps" : "Ablauf der Ohrenreinigung in der Praxis"}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-6">
                {isEn
                  ? "Gentle, Safe, and Medically Supervised (15 Minutes)"
                  : "In drei einfachen Schritten zum freien Gehör"}
              </h2>

              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 font-bold flex items-center justify-center mb-4">
                    1
                  </div>
                  <h3 className="font-bold text-base text-text-primary dark:text-text-dark-primary mb-2">
                    Otoskopische Inspektion
                  </h3>
                  <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    Die Ärztin oder der Arzt begutachtet den Gehörgang mit einer beleuchteten Lupe, um Lage und Härte des Pfropfens zu beurteilen und Entzündungen auszuschliessen.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 font-bold flex items-center justify-center mb-4">
                    2
                  </div>
                  <h3 className="font-bold text-base text-text-primary dark:text-text-dark-primary mb-2">
                    Sanfte Spülung
                  </h3>
                  <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    Mit körperwarmem Wasser und sanftem, kontrolliertem Druck wird das Cerumen gelöst und hygienisch aus dem Ohr herausgespült – völlig schmerzfrei.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 font-bold flex items-center justify-center mb-4">
                    3
                  </div>
                  <h3 className="font-bold text-base text-text-primary dark:text-text-dark-primary mb-2">
                    Abschlusskontrolle
                  </h3>
                  <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    Erneute Spiegelung zur Bestätigung, dass das Trommelfell intakt und der Gehörgang vollkommen frei ist. Sie hören sofort wieder glasklar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="text-center mb-12">
              <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Practice Locations" : "Standorte in der Region Zürich"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Where to Find Us for Ear Cleaning" : "Unsere Praxen für Ohrenspülung"}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <MapPin className="w-8 h-8 text-teal-600 mb-3" />
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  Hausarztpraxis Dübendorf
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-3">
                  Leepüntstrasse 5, 8600 Dübendorf (Glattal / Zürich Nordost)
                </p>
                <p className="text-xs text-text-muted mb-4">
                  Nähe Bahnhof Dübendorf & Stettbach · {isEn ? "Mon, Tue, Thu, Sat: 09:00–13:00 and 14:00–18:00 · By appointment only" : "Mo, Di, Do, Sa: 09:00–13:00 und 14:00–18:00 Uhr · Sprechstunde nur mit Termin"}
                </p>
                <a
                  href="tel:+41448201020"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>044 820 10 20</span>
                </a>
              </div>

              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <MapPin className="w-8 h-8 text-teal-600 mb-3" />
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  Hausarztpraxis Zürich Altstetten
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-3">
                  Badenerstrasse 621, 8048 Zürich (Kreis 9)
                </p>
                <p className="text-xs text-text-muted mb-4">
                  Tram 2 Kappeli / Bus 31 / Bahnhof Altstetten · {isEn ? "Mon–Fri: 08:30–13:00 and 14:00–18:00, Sat by arrangement · By appointment only" : "Mo–Fr: 08:30–13:00 und 14:00–18:00 Uhr, Sa nach Vereinbarung · Sprechstunde nur mit Termin"}
                </p>
                <a
                  href="tel:+41442440999"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>044 244 09 99</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "FAQ" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Questions About Ear Cleaning" : "Fragen zur professionellen Ohrenreinigung"}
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
                      <HelpCircle className="w-5 h-5 text-teal-600 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="transition group-open:rotate-180 text-teal-600 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed pl-8 border-l-2 border-teal-500/30 text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="py-16 bg-gradient-to-r from-teal-600 to-teal-900 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">
              {isEn ? "Blocked Ear? Get Fast Relief Today." : "Verstopftes Ohr? Heute noch Termin sichern."}
            </h2>
            <p className="text-teal-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "Contact our clinics in Dübendorf or Altstetten. We quickly and painlessly clear your ear canal."
                : "Rufen Sie uns an oder buchen Sie Ihren Termin online. Unsere Praxen in Dübendorf und Altstetten helfen Ihnen schnell und unkompliziert."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41448201020"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-900 rounded-2xl font-bold text-lg hover:bg-teal-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-teal-600" />
                <span>044 820 10 20 (Dübendorf)</span>
              </a>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-teal-800/80 hover:bg-teal-800 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{isEn ? "Book Appointment Online" : "Online Termin buchen"}</span>
              </a>
            </div>
            <p className="text-xs text-teal-200 mt-6">
              Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
