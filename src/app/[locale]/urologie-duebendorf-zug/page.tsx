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
  Building2,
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
    ? "Urology Practice Dübendorf & Zug | Specialized Practice (Dr. Jamil Alsaaydeh)"
    : "Urologie Praxis Dübendorf & Zug – UroHealth Center (Dr. med. Jamil Alsaaydeh)";

  const description = isEn
    ? "Specialized urological center in Dübendorf and Zug (Baarerstrasse 82). Comprehensive care by FMH urologist Dr. med. Jamil Alsaaydeh: prostate health, kidney stones, bladder disorders, men's health & pediatric urology. All Swiss health insurances (KVG) accepted."
    : "Spezialisierte Urologie-Praxis in Dübendorf und Zug (UroHealth Center Baarerstrasse 82). Fachärztliche Betreuung durch Dr. med. Jamil Alsaaydeh (Facharzt für Urologie & Kinderurologie, Belegarzt): Prostatavorsorge, Nierensteine, Blasenleiden, Männergesundheit. KVG-Grundversicherung anerkannt.";

  const keywords = [
    "Urologe Dübendorf",
    "Urologe Zug",
    "Urologie Zürich",
    "UroHealth Center",
    "Dr med Jamil Alsaaydeh",
    "Prostatavorsorge Zug",
    "Männergesundheit Dübendorf",
    "Urologe Stettbach",
    "Nierensteine Arzt Zug",
    "Kinderurologie Zürich",
  ];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | Praxen Jerumed`,
      description,
      url: `${BASE_URL}/${locale}/${SLUG}`,
      siteName: "Praxen Jerumed",
      locale: isEn ? "en_US" : "de_CH",
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Urologie Dübendorf Zug UroHealth Center" }],
    },
    alternates: {
      canonical: `${BASE_URL}/${locale}/${SLUG}`,
      languages: {
        "de-CH": `${BASE_URL}/de/${SLUG}`,
        en: `${BASE_URL}/en/${SLUG}`,
        "x-default": `${BASE_URL}/de/${SLUG}`,
      },
    },
  };
}

export default async function UrologieDuebendorfZugPage({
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
          question: "Are consultations covered by compulsory Swiss health insurance (KVG)?",
          answer:
            "Yes, all urological examinations, ultrasound evaluations, and surgical consultations are recognized medical services fully covered under compulsory basic health insurance (KVG) by all Swiss health funds.",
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
          question: "Werden die Kosten von der Schweizer Grundversicherung (KVG) bezahlt?",
          answer:
            "Ja. Urologische Konsultationen, Ultraschalluntersuchungen, Labortests und operative Eingriffe gehören zu den Pflichtleistungen der Schweizer Grundversicherung (KVG) und werden von allen Krankenkassen vollumfänglich übernommen.",
        },
      ];

  const physicianJsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${BASE_URL}/de/${SLUG}#physician`,
    name: "Dr. med. Jamil Alsaaydeh – Facharzt für Urologie & Kinderurologie",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    medicalSpecialty: "Urology",
    description:
      "Facharzt für Urologie, Kinderurologie und Belegarzt. Leitung des UroHealth Centers in Zug und urologische Sprechstunde in Dübendorf.",
    telephone: "+41 44 244 09 90",
    isAcceptingNewPatients: true,
    worksFor: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed / UroHealth Center",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Baarerstrasse 82",
      addressLocality: "Zug",
      postalCode: "6300",
      addressRegion: "ZG",
      addressCountry: "CH",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Services" : "Leistungen", path: "/services" },
    { name: isEn ? "Urology Dübendorf & Zug" : "Urologie Dübendorf & Zug", path: `/${SLUG}` },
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
                  UroHealth Center · Zug (Baarerstrasse 82) & Dübendorf (Leepuntstrasse 5)
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Specialized Urology <span className="gradient-text">Dübendorf & Zug</span>
                  </>
                ) : (
                  <>
                    Urologie & Männergesundheit <span className="gradient-text">Dübendorf & Zug</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Expert urological care by FMH board-certified specialist Dr. med. Jamil Alsaaydeh. Comprehensive diagnostics, prostate screening, kidney stone therapy, bladder health, men's vitality, and pediatric urology. Compassionate, confidential care in Zug and Dübendorf. Covered by all Swiss health insurances (KVG)."
                  : "Erstklassige urologische Facharztversorgung unter der Leitung von Dr. med. Jamil Alsaaydeh (Facharzt für Urologie & Kinderurologie, erfahrener Belegarzt). Am UroHealth Center in Zug sowie in der Hausarztpraxis Dübendorf bieten wir modernste Diagnostik und einfühlsame Betreuung bei Prostata-, Nieren-, Blasen- und Männerleiden. 100% KVG-Krankenkassen-anerkannt."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "Covered by KVG Basic Insurance" : "Krankenkassen-anerkannt (KVG & VVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Stethoscope className="w-4 h-4 text-indigo-600" />
                  {isEn ? "FMH Certified Urologist & Attending Doctor" : "Facharzt & Belegarzt FMH"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Heart className="w-4 h-4 text-rose-600" />
                  {isEn ? "For Men, Women & Children" : "Männer, Frauen & Kinderurologie"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41442440990"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 244 09 90 (UroHealth Zug)</span>
                </a>
                <a
                  href="tel:+41448201020"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-indigo-500 transition-all shadow-sm"
                >
                  <Phone className="w-5 h-5 text-indigo-600" />
                  <span>044 820 10 20 (Dübendorf)</span>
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

              {/* Service 5 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-500/20 text-sky-600 flex items-center justify-center mb-6">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Kinderurologie
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Einfühlsame kinderurologische Abklärung bei Hodenhochstand (Kryptorchismus), Vorhautverengung (Phimose), Bettnässen (Enuresis) und kindlichen Harnwegsinfekten durch Dr. Alsaaydeh.
                </p>
                <ul className="text-xs space-y-1 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Kindgerechte und angstfreie Untersuchung</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Konservative & operative Methoden</li>
                </ul>
              </div>

              {/* Service 6 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Belegarzt-Chirurgie
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Als erfahrener Belegarzt führt Dr. Alsaaydeh urologische Eingriffe und ambulante Operationen in Partnerspitälern und Kliniken im Kanton Zürich und Zug persönlich durch.
                </p>
                <ul className="text-xs space-y-1 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Kontinuierliche Betreuung von A bis Z</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Ambulant & stationär für alle Kassen</li>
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
                Facharzt für Urologie & Kinderurologie · Belegarzt · UroHealth Center
              </p>
              <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                Dr. med. Jamil Alsaaydeh verfügt über mehr als 14 Jahre spezialisierte klinische Erfahrung in der Diagnostik und operativen Urologie in renommierten Schweizer und internationalen Kliniken. Sein Schwerpunkt liegt auf minimal-invasiven Behandlungsformen und einer patientenzentrierten, vertrauensvollen Beratung in mehreren Sprachen.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-xs text-text-muted">
                <div className="p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <strong>Sprachen:</strong> Deutsch, Englisch, Arabisch, Russisch
                </div>
                <div className="p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <strong>Standorte:</strong> Zug (Baarerstrasse 82) & Dübendorf (Leepuntstrasse 5)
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
                ? "Discreet, expert, and comprehensive care in Zug and Dübendorf. We look forward to assisting you."
                : "Kompetente, diskrete und persönliche Abklärung in Zug und Dübendorf. Wir freuen uns auf Ihre Kontaktaufnahme."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41442440990"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-900 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-indigo-600" />
                <span>044 244 09 90 (Zug)</span>
              </a>
              <a
                href="tel:+41448201020"
                className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-800/80 hover:bg-indigo-800 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>044 820 10 20 (Dübendorf)</span>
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
