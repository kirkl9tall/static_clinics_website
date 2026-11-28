import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Sparkles,
  Activity,
  CheckCircle2,
  Calendar,
  HelpCircle,
  Zap,
  HeartPulse,
  UserCheck,
  ChevronRight,
  Stethoscope,
  Info,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "prp-haare-zuerich";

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
    "PRP Haarbehandlung Altstetten, Seefeld und Dübendorf felsenau",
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
          question: "Is PRP hair treatment safe and free of allergic reactions?",
          answer:
            "Yes, absolutely. Because PRP uses 100% autologous blood without any synthetic foreign additives, allergic reactions, rejection, or biocompatibility issues are virtually eliminated.",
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
            "PRP consultations and hair treatments are provided across our network at Zurich Altstetten (Badenerstrasse 621), Zurich Seefeld (Seefeldstrasse 187), Dübendorf (Leepüntstrasse 5), and Praxis Felsenau in Wald ZH (Rosenthalstrasse 7A).",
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
            "Nein. Da ausschliesslich körpereigenes Blut ohne chemische oder körperfremde Fremdstoffe verwendet wird, sind Unverträglichkeiten oder allergische Reaktionen ausgeschlossen.",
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
            "Die Behandlung wird in unseren Praxen in Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187), Dübendorf (Leepüntstrasse 5) sowie in der Praxis Felsenau in Wald ZH (Rosenthalstrasse 7A) angeboten.",
        },
      ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/de/${SLUG}#procedure`,
    name: "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed",
    alternateName: [
      "PRP Haare Zürich",
      "PRP gegen Haarausfall",
      "Eigenbluttherapie Haare",
      "Haarwachstum Behandlung Zürich",
      "PRP Haarbehandlung Altstetten, Seefeld und Dübendorf felsenau",
    ],
    description:
      "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.",
    howPerformed:
      "Venöse Blutentnahme, Aufbereitung des plättchenreichen Plasmas mittels Zentrifugation und gezielte Mikroinjektionen in die betroffenen Areale der Kopfhaut.",
    bodyLocation: "Kopfhaut",
    procedureType: "https://schema.org/NoninvasiveProcedure",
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
    { name: isEn ? "PRP Hair Treatment" : "PRP Haarbehandlung", path: `/${SLUG}` },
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
                    ? "Aesthetic Medicine & Regenerative Therapies · Praxen Jerumed"
                    : "Jerumed Ästhetik & Regenerative Medizin · PRP Haare Zürich"}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    PRP Hair Treatment Zurich:{" "}
                    <span className="gradient-text">Platelet-Rich Plasma for Hair Loss</span>
                  </>
                ) : (
                  <>
                    PRP Haarbehandlung Zürich:{" "}
                    <span className="gradient-text">Eigenbluttherapie bei Haarausfall</span>
                  </>
                )}
              </h1>

              {/* Exact Required Web Text Box */}
              <div className="p-6 rounded-2xl bg-white/90 dark:bg-surface-dark/90 border-l-4 border-l-primary-500 border border-border-light dark:border-border-dark shadow-sm mb-8 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                  <p className="text-lg text-text-primary dark:text-text-dark-primary font-medium leading-relaxed italic">
                    {isEn
                      ? "“PRP autologous blood therapy is a treatment method in which processed, platelet-rich plasma is injected into the scalp. It can be used supportively in certain forms of hair loss. Whether a treatment is appropriate is assessed individually.”"
                      : "„Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.“"}
                  </p>
                </div>
              </div>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Combat hair loss and stimulate natural hair growth with autologous Platelet-Rich Plasma. Available across all Jerumed practice hubs in Zurich Altstetten, Seefeld, Dübendorf, and Praxis Felsenau in Wald ZH."
                  : "Stärken Sie Ihre Haarwurzeln mit der körpereigenen Kraft des Blutes. In den Praxen Jerumed bieten wir die schonende PRP-Behandlung an vier vernetzten Standorten in Zürich Altstetten, Zürich Seefeld, Dübendorf sowie in der Praxis Felsenau (Wald ZH) an."}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "100% Autologous & Biocompatible" : "100% körpereigen & biologisch"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Zap className="w-4 h-4 text-amber-500" />
                  {isEn ? "Natural Growth Factors" : "Aktive Wachstumsfaktoren"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <UserCheck className="w-4 h-4 text-primary-600" />
                  {isEn ? "Medical Assessment by Doctors" : "Ärztliche Indikationsstellung"}
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41442440990"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 244 09 90</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-primary-500 transition-all shadow-sm"
                >
                  <Calendar className="w-5 h-5 text-primary-600" />
                  <span>{isEn ? "Book Consultation Online" : "Beratungstermin online buchen"}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Indications & How it works */}
        <section className="py-16 bg-white dark:bg-surface-dark border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Indications & Scientific Principle" : "Einsatzbereiche & Wirkungsweise"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn
                  ? "PRP for Hair Loss & Hair Growth Stimulation"
                  : "Eigenbluttherapie für kräftiges Haarwachstum"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "Platelet-Rich Plasma provides targeted nourishment for under-supplied hair follicles. It activates microcirculation and delivers regenerative signaling peptides directly where hair growth begins."
                  : "Plättchenreiches Plasma ist ein natürliches Konzentrat körpereigener Thrombozyten. Es reaktiviert geschwächte Haarwurzeln und regt die Mikrozirkulation der Kopfhaut an, um bestehendes Haar zu stärken und neues Wachstum anzuregen."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Zap className="w-8 h-8 text-amber-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Androgenetic Hair Loss" : "Erblich bedingter Haarausfall"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Slows thinning at the crown and receding hairline in both men and women by strengthening miniaturized follicles."
                    : "Unterstützung bei lichter werdendem Haar am Scheitel, Geheimratsecken oder beginnender Glatzenbildung bei Männern und Frauen."}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <Activity className="w-8 h-8 text-primary-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Diffuse Hair Thinning" : "Diffuser Haarausfall"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Stimulates follicle recovery following periods of acute stress, hormonal shifts, or metabolic deficiencies."
                    : "Gezielte Reaktivierung der Haarwurzeln nach körperlichem Stress, Infektionen, hormonellen Schwankungen oder Vitalstoffmangel."}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <HeartPulse className="w-8 h-8 text-rose-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Post-Transplant Support" : "Nach Haartransplantationen"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Enhances graft survival and accelerates healing after surgical hair restoration procedures."
                    : "Optimierung der Anwachsrate verpflanzter Grafts und Beschleunigung der Wundheilung nach Haartransplantationen."}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <ShieldCheck className="w-8 h-8 text-emerald-500 mb-4" />
                <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Scalp Vitalization" : "Kopfhaut-Vitalisierung"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Improves cellular tissue quality, reduces scalp inflammation, and enhances overall follicle density."
                    : "Verbesserung der Gewebequalität, Beruhigung gereizter Kopfhautareale und Erhöhung der Nährstoffversorgung."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Step by Step Treatment Flow */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Procedure & Protocol" : "Ablauf der Behandlung"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "How PRP Hair Therapy Works in 3 Steps" : "In 3 Schritten zu vitalerem Haar"}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark relative">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold flex items-center justify-center mb-4">
                  1
                </div>
                <h3 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Gentle Blood Draw" : "Schonende Blutentnahme"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "A small volume of venous blood (approx. 10–20 ml) is drawn from your arm into a specialized, sterile collection tube."
                    : "Aus einer Armvene wird eine kleine Menge Blut (ca. 10 bis 20 ml) in ein steriles Spezialröhrchen entnommen."}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark relative">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold flex items-center justify-center mb-4">
                  2
                </div>
                <h3 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Precision Centrifugation" : "Spezial-Zentrifugation"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "A medical centrifuge separates red blood cells from the valuable platelet-rich plasma, concentrating vital growth factors."
                    : "In einer medizinischen Zentrifuge trennen wir rote Blutkörperchen vom plättchenreichen Plasma mit seinen wertvollen Wachstumsfaktoren."}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark relative">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold flex items-center justify-center mb-4">
                  3
                </div>
                <h3 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {isEn ? "Targeted Scalp Injections" : "Feine Mikroinjektion"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {isEn
                    ? "Using ultra-fine micro-needles, the golden PRP concentrate is gently injected directly into the thinning scalp areas."
                    : "Das aufbereitete Plasma wird mit feinsten Mikronadeln sanft und punktgenau in die Kopfhaut der betroffenen Areale injiziert."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Locations Section: Altstetten, Seefeld, Dübendorf, Felsenau */}
        <section className="py-16 bg-white dark:bg-surface-dark border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Locations & Access" : "Standorte & Erreichbarkeit"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn
                  ? "PRP Hair Treatment in Altstetten, Seefeld, Dübendorf & Felsenau"
                  : "PRP Haarbehandlung in Altstetten, Seefeld, Dübendorf und Felsenau"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "Receive professional aesthetic and regenerative PRP hair consultations near you across the greater Zurich area and Zurich Oberland."
                  : "Wählen Sie den Jerumed-Standort in Ihrer Nähe für eine individuelle ärztliche Beratung und professionelle Eigenbluttherapie."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Altstetten */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-400 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">
                    Zürich Altstetten
                  </h3>
                  <p className="text-xs font-semibold text-primary-600 mb-3">Hausarztpraxis Altstetten</p>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-4">
                    Badenerstrasse 621<br />
                    8048 Zürich (3 Min. ab Bahnhof)
                  </p>
                </div>
                <div className="pt-4 border-t border-border-light dark:border-border-dark">
                  <a
                    href="tel:+41442440999"
                    className="text-sm font-semibold text-primary-600 hover:underline flex items-center gap-1 mb-2"
                  >
                    <Phone className="w-3.5 h-3.5" /> 044 244 09 99
                  </a>
                  <Link
                    href="/clinics/hausarztpraxis-altstetten"
                    className="text-xs text-text-muted hover:text-text-primary flex items-center gap-1"
                  >
                    Details & Anreise <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Seefeld */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-400 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">
                    Zürich Seefeld
                  </h3>
                  <p className="text-xs font-semibold text-primary-600 mb-3">Hausarztpraxis am Seefeld / MedEsthec</p>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-4">
                    Seefeldstrasse 187<br />
                    8008 Zürich (Kreis 8)
                  </p>
                </div>
                <div className="pt-4 border-t border-border-light dark:border-border-dark">
                  <a
                    href="tel:+41444222413"
                    className="text-sm font-semibold text-primary-600 hover:underline flex items-center gap-1 mb-2"
                  >
                    <Phone className="w-3.5 h-3.5" /> 044 422 24 13
                  </a>
                  <Link
                    href="/clinics/hausarztpraxis-seefeld"
                    className="text-xs text-text-muted hover:text-text-primary flex items-center gap-1"
                  >
                    Details & Anreise <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Dübendorf */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-400 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">
                    Dübendorf
                  </h3>
                  <p className="text-xs font-semibold text-primary-600 mb-3">Hausarztpraxis Dübendorf</p>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-4">
                    Leepüntstrasse 5<br />
                    8600 Dübendorf (nahe Stettbach)
                  </p>
                </div>
                <div className="pt-4 border-t border-border-light dark:border-border-dark">
                  <a
                    href="tel:+41448201020"
                    className="text-sm font-semibold text-primary-600 hover:underline flex items-center gap-1 mb-2"
                  >
                    <Phone className="w-3.5 h-3.5" /> 044 820 10 20
                  </a>
                  <Link
                    href="/clinics/hausarztpraxis-duebendorf"
                    className="text-xs text-text-muted hover:text-text-primary flex items-center gap-1"
                  >
                    Details & Anreise <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Felsenau / Wald ZH */}
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-400 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-1">
                    Wald ZH (Felsenau)
                  </h3>
                  <p className="text-xs font-semibold text-primary-600 mb-3">Praxis Felsenau</p>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-4">
                    Rosenthalstrasse 7A<br />
                    8636 Wald ZH (Zürcher Oberland)
                  </p>
                </div>
                <div className="pt-4 border-t border-border-light dark:border-border-dark">
                  <a
                    href="tel:+41552461855"
                    className="text-sm font-semibold text-primary-600 hover:underline flex items-center gap-1 mb-2"
                  >
                    <Phone className="w-3.5 h-3.5" /> 055 246 18 55
                  </a>
                  <Link
                    href="/clinics/hausarztpraxis-wald"
                    className="text-xs text-text-muted hover:text-text-primary flex items-center gap-1"
                  >
                    Details & Anreise <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-b border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "FAQ" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn
                  ? "Questions & Answers About PRP Hair Treatment"
                  : "Fragen & Antworten zur PRP-Haarbehandlung"}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark overflow-hidden transition-all duration-200"
                >
                  <summary className="flex items-center justify-between p-5 font-semibold text-text-primary dark:text-text-dark-primary cursor-pointer list-none select-none hover:text-primary-600">
                    <span className="text-base">{faq.question}</span>
                    <span className="ml-4 flex-shrink-0 transition-transform duration-200 group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed border-t border-border-light/60 dark:border-border-dark/60 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="py-20 bg-primary-600 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {isEn
                ? "Start Your Personalized PRP Hair Consultation"
                : "Vereinbaren Sie Ihre persönliche PRP-Haarberatung"}
            </h2>
            <p className="text-primary-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "Contact Praxen Jerumed in Zurich Altstetten, Seefeld, Dübendorf, or Wald ZH to determine whether PRP autologous blood therapy is the right clinical approach for you."
                : "Lassen Sie individuell beurteilen, ob die PRP-Eigenbluttherapie für Ihr Haarwachstum geeignet ist. Unser Ärzteteam berät Sie gerne transparent und fundiert."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+41442440990"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-primary-700 font-bold hover:bg-primary-50 transition-all shadow-lg"
              >
                <Phone className="w-5 h-5" />
                <span>044 244 09 90</span>
              </a>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary-700 text-white font-bold hover:bg-primary-800 border border-primary-500 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{isEn ? "Online Appointment" : "Termin online vereinbaren"}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

