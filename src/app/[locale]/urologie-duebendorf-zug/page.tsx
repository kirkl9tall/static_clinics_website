import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Calendar,
  HelpCircle,
  Sparkles,
  Heart,
  Stethoscope,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "urologie-duebendorf-zug";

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
            "We provide rapid diagnostic ultrasound and imaging to locate the stone, followed by pain management, medication to facilitate spontaneous stone passage, or minimally invasive surgical extraction when indicated.",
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
            "Wir führen eine umgehende Ultraschall- und Urindiagnostik durch, leiten eine rasche Schmerztherapie ein und unterstützen den spontanen Steinabgang medikamentös oder planen minimal-invasive Eingriffe bei grösseren Steinen.",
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
    description:
      "Facharzt für Urologie FMH. Urologische Sprechstunde in Zürich Altstetten und Winterthur, nur mit Termin.",
    telephone: "+41 52 551 00 49",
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
        telephone: "+41 44 244 09 99",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Badenerstrasse 621",
          addressLocality: "Zürich",
          postalCode: "8048",
          addressRegion: "ZH",
          addressCountry: "CH",
        },
      },
      {
        "@type": "MedicalClinic",
        name: "Hausarztpraxis Winterthur",
        telephone: "+41 52 551 00 49",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Eichgutstrasse 1",
          addressLocality: "Winterthur",
          postalCode: "8400",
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

      <div className="min-h-screen bg-surface-dim dark:bg-surface-dark-dim">
        {/* Hero Section */}
        <section className="gradient-hero py-20 lg:py-28 border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-full mb-6">
                <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                  Zürich Altstetten (Badenerstrasse 621) & Winterthur (Eichgutstrasse 1)
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Urology <span className="gradient-text">Zurich Altstetten & Winterthur</span>
                  </>
                ) : (
                  <>
                    Urologie & Männergesundheit <span className="gradient-text">Zürich Altstetten & Winterthur</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Urology with Dr. med. Jamil Alsaaydeh (specialist in urology FMH). At the Altstetten and Winterthur practices we offer diagnostics and personal care for prostate, kidney and bladder conditions and men's health. Consultations by appointment only."
                  : "Urologie mit Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH). In den Praxen Altstetten und Winterthur bieten wir Diagnostik und persönliche Betreuung bei Prostata-, Nieren-, Blasen- und Männerleiden. Sprechstunde nur mit Termin."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "Recognised by health insurance (KVG & VVG)" : "Krankenkassen-anerkannt (KVG & VVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Stethoscope className="w-4 h-4 text-indigo-600" />
                  {isEn ? "Specialist in Urology FMH" : "Facharzt für Urologie FMH"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Heart className="w-4 h-4 text-rose-600" />
                  {isEn ? "For Men & Women" : "Für Männer & Frauen"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41525510049"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>052 551 00 49 (Winterthur)</span>
                </a>
                <a
                  href="tel:+41442440999"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-indigo-500 transition-all shadow-sm"
                >
                  <Phone className="w-5 h-5 text-indigo-600" />
                  <span>044 244 09 99 (Altstetten)</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-semibold border border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-100 transition-all"
                >
                  <Calendar className="w-5 h-5" />
                  <span>{isEn ? "Book Consultation" : "Sprechstunde online buchen"}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Urological Specialties */}
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Clinical Services" : "Urologisches Leistungsspektrum"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Modern Diagnostic & Therapeutic Care" : "Moderne Diagnostik & schonende Therapien"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "We offer modern, minimally invasive solutions for the entire spectrum of urological health in a calm and confidential atmosphere."
                  : "Urologische Erkrankungen verlangen hohe fachliche Präzision und ein tiefes Vertrauensverhältnis. Wir beraten Sie diskret und nach modernstem medizinischen Wissensstand."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Prostatadiagnostik & Vorsorge
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Ganzheitlicher Prostata-Check-up, PSA-Wert-Bestimmung, Ultraschall der Prostata sowie Abklärung und medikamentöse Therapie bei gutartiger Prostatavergrösserung (BPH) und häufigem nächtlichem Wasserlassen.
                </p>
                <ul className="text-xs space-y-1 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Früherkennung von Prostatakarzinomen</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Miktionsbeschwerden schonend lindern</li>
                </ul>
              </div>

              {/* Service 2 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Nierensteine & Harnsteine
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Rasche Akutabklärung bei Nierenkoliken, bildgebende Sonographie zur Steinlokalisation, medikamentöse Litholyse sowie endourologische minimal-invasive Steinentfernung (Ureterorenoskopie / URS).
                </p>
                <ul className="text-xs space-y-1 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Schmerzlinderung bei akuten Koliken</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Rezidivprophylaxe & Ernährungsberatung</li>
                </ul>
              </div>

              {/* Service 3 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Blasengesundheit & Inkontinenz
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Umfassende Diagnostik bei wiederkehrenden Harnwegsinfekten bei Frauen und Männern, Reizblase, Dranginkontinenz und Belastungsinkontinenz. Individuelle Therapiepläne für Lebensqualität im Alltag.
                </p>
                <ul className="text-xs space-y-1 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Diagnostik für Frauen und Männer</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Moderne medikamentöse Therapien</li>
                </ul>
              </div>

              {/* Service 4 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Männergesundheit & Andrologie
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Spezialisierte Sprechstunde bei Potenzstörungen (erektile Dysfunktion), Testosteronmangel (Hypogonadismus / Andropause), Libidoverlust und Fertilitätsabklärungen bei Kinderwunsch.
                </p>
                <ul className="text-xs space-y-1 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Hormonstatus & gezielte Substitution</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Diskrete, vertrauensvolle Atmosphäre</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Doctor E-E-A-T Profile */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-card border border-border-light dark:border-border-dark">
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Urology Specialist" : "Facharztprofil"}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-4">
                Dr. med. Jamil Alsaaydeh
              </h2>
              <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-6">
                {isEn ? "Specialist in Urology FMH" : "Facharzt für Urologie FMH"}
              </p>
              <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                {isEn ? "Dr. med. Jamil Alsaaydeh is a specialist in urology FMH and works at the Altstetten and Winterthur practices. He treats men and women and offers consultations in several languages." : "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie FMH und in den Praxen Altstetten und Winterthur tätig. Er behandelt Männer und Frauen und berät in mehreren Sprachen."}
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-xs text-text-muted">
                <div className="p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <strong>Sprachen:</strong> Deutsch, Englisch, Russisch, Arabisch
                </div>
                <div className="p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <strong>Standorte:</strong> Zürich Altstetten (Badenerstrasse 621) & Winterthur (Eichgutstrasse 1)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "FAQ" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Questions About Urology & Screenings" : "Häufige Fragen zur urologischen Sprechstunde"}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-surface-dim dark:bg-surface-dark-dim rounded-2xl border border-border-light dark:border-border-dark p-6 [&_summary::-webkit-details-marker]:hidden transition-all"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg text-text-primary dark:text-text-dark-primary">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="transition group-open:rotate-180 text-indigo-600 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed pl-8 border-l-2 border-indigo-500/30 text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="py-16 bg-gradient-to-r from-indigo-700 to-indigo-950 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">
              {isEn ? "Schedule Your Urological Consultation Today" : "Vereinbaren Sie Ihren Termin beim Urologen"}
            </h2>
            <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "Discreet and personal care in Zurich Altstetten and Winterthur. Consultations by appointment only."
                : "Diskrete und persönliche Abklärung in Zürich Altstetten und Winterthur. Sprechstunde nur mit Termin."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41525510049"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-900 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-indigo-600" />
                <span>052 551 00 49 (Winterthur)</span>
              </a>
              <a
                href="tel:+41442440999"
                className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-800/80 hover:bg-indigo-800 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>044 244 09 99 (Altstetten)</span>
              </a>
            </div>
            <p className="text-xs text-indigo-200 mt-6">
              Fachlich geprüft durch Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) · Schweizer Heilmittelgesetz-konform (HMG)
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
