import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Stethoscope,
  Heart,
  Droplets,
  Activity,
  CheckCircle2,
  Calendar,
  HelpCircle,
  Bus,
  Sparkles,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { getClinicBySlug } from "@/data/clinics";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "hausarzt-zuerich-seefeld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Family Doctor Zurich Seefeld – Practice Seefeld"
    : "Hausarzt Zürich Seefeld – Praxis Seefeldstrasse";

  const description = isEn
    ? "Family doctor in Zurich Seefeld (Seefeldstrasse 187): Primary care, prevention & Iron Centre in Kreis 8. Consultations by appointment only."
    : "Hausarztpraxis Zürich Seefeld (Seefeldstrasse 187): Grundversorgung, Vorsorge & Eisenzentrum im Kreis 8. Sprechstunde nur mit Termin.";

  const keywords = [
    "Hausarzt Seefeld",
    "Hausarzt Zürich Seefeld",
    "Hausarzt 8008 Zürich",
    "Arzt Seefeld",
    "Seefeldstrasse 187 Zürich",
    "Praxis Seefeld",
    "Dr. med. Amin Zahran",
    "Dr. med. (CY) Christos Sergios Bachtsetzis",
    "Frauengesundheit Seefeld",
    "Eiseninfusion Seefeld",
    "Hausarzt Kreis 8 Zürich",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Zürich Seefeld" }],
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

export default async function HausarztSeefeldPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "Are new patients accepted at Hausarztpraxis Seefeld?",
          answer:
            "Yes, we welcome new patients living or working in Zurich Seefeld, Riesbach, Kreis 8, and the wider Zurich lake area. You can easily register online or by phone.",
        },
        {
          question: "Which health insurance models are accepted?",
          answer:
            "We accept all statutory Swiss compulsory health insurance providers (KVG / basic insurance) across all insurance models (Family Doctor model, Telmed, HMO, and standard free choice) as well as supplementary private insurances.",
        },
        {
          question: "Which doctors work at Hausarztpraxis Seefeld and which languages do they speak?",
          answer:
            "Dipl. Arzt Awad Abuawad (general practitioner; German, Arabic), Dr. med. Amin Zahran (specialist in general internal medicine; German, Arabic) and Dr. med. (CY) Christos Sergios Bachtsetzis (physician, prevention & longevity medicine; German, English, Greek).",
        },
        {
          question: "What medical services are available at Seefeldstrasse 187?",
          answer:
            "We offer comprehensive general medicine, women's health consultations, cervical cancer screening (Pap smears), blood laboratory tests, resting ECG, blood pressure management, preventive health checks, travel vaccinations, and intravenous iron infusions for iron deficiency.",
        },
        {
          question: "How do I reach the Seefeld clinic by public transit?",
          answer:
            "The practice is conveniently located at Seefeldstrasse 187, 8008 Zurich. Tram lines 2 and 4 stop within 2 minutes walk at 'Höschgasse' or 'Wildbachstrasse'. Tiefenbrunnen train station is only a short walk or one tram stop away.",
        },
      ]
    : [
        {
          question: "Nimmt die Hausarztpraxis Seefeld neue Patientinnen und Patienten auf?",
          answer:
            "Ja, wir nehmen neue Patientinnen und Patienten aus dem Zürcher Seefeld (Kreis 8), Riesbach, Tiefenbrunnen und dem gesamten Grossraum Zürich auf. Eine unkomplizierte Anmeldung ist jederzeit online oder per Telefon möglich.",
        },
        {
          question: "Werden alle Krankenkassenmodelle (KVG Grundversicherung) akzeptiert?",
          answer:
            "Ja. Wir sind bei allen Schweizer Krankenkassen (Grundversicherung KVG) zugelassen und betreuen Patientinnen und Patienten aller Modelle: Hausarztmodell, Telmed, HMO sowie das klassische Standardmodell mit freier Arztwahl.",
        },
        {
          question: "Welche Ärzte sind in der Hausarztpraxis Seefeld tätig und welche Sprachen sprechen sie?",
          answer:
            "Dipl. Arzt Awad Abuawad (Praktischer Arzt; Deutsch, Arabisch), Dr. med. Amin Zahran (Facharzt für Allgemeine Innere Medizin; Deutsch, Arabisch) und Dr. med. (CY) Christos Sergios Bachtsetzis (Arzt, Prävention & Longevity-Medizin; Deutsch, Englisch, Griechisch).",
        },
        {
          question: "Welche Schwerpunkte bietet die Praxis an der Seefeldstrasse 187?",
          answer:
            "Unser Leistungsspektrum umfasst die klassische Allgemeinmedizin, Frauengesundheit (gynäkologische Vorsorge, Abstriche), das spezialisierte Eisenzentrum mit Ferinject-Infusionen, praxiseigene Blutanalysen, EKG, Lungenfunktion, Impfungen und umfassende Check-ups.",
        },
        {
          question: "Wie erreiche ich die Praxis mit dem öffentlichen Verkehr?",
          answer:
            "Die Praxis befindet sich an der Seefeldstrasse 187 im Zürcher Kreis 8. Mit den Tramlinien 2 und 4 erreichen Sie uns bequem über die Haltestellen 'Höschgasse' oder 'Wildbachstrasse' (nur 2 Gehminuten). Der Bahnhof Tiefenbrunnen liegt wenige Minuten entfernt.",
        },
      ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/de/${SLUG}#clinic`,
    name: "Hausarztpraxis Zürich Seefeld – Praxen Jerumed",
    alternateName: "Praxis Seefeldstrasse 187",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: "+41 44 422 24 13",
    email: "praxis-seefeld@hin.ch",
    image: `${BASE_URL}/praxen-jerumed.png`,
    description:
      "Ihre persönliche Hausarztpraxis im Zürcher Seefeld an der Seefeldstrasse 187 (8008 Zürich). Allgemeinmedizin, Vorsorge und Eisenzentrum. Sprechstunde nur mit Termin.",
    isAcceptingNewPatients: true,
    medicalSpecialty: ["GeneralPractice", "PrimaryCare"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Seefeldstrasse 187",
      addressLocality: "Zürich",
      postalCode: "8008",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.3565,
      longitude: 8.5568,
    },
    openingHoursSpecification: openingHoursSpecification(getClinicBySlug("hausarztpraxis-seefeld")!.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    { name: isEn ? "Family Doctor Zurich Seefeld" : "Hausarzt Zürich Seefeld", path: `/${SLUG}` },
  ];

  return (
    <>
      <JsonLd data={clinicJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      <div className="min-h-screen bg-surface-dim dark:bg-surface-dark-dim">
        {/* Hero Section */}
        <section className="gradient-hero py-20 lg:py-28 border-b border-border-light dark:border-border-dark">
          <div className="container-wide">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 dark:bg-sky-500/10 rounded-full mb-6">
                <MapPin className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span className="text-sm font-semibold text-sky-700 dark:text-sky-300">
                  Zürich Seefeld (Kreis 8) · Seefeldstrasse 187 · 8008 Zürich
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Family Doctor <span className="gradient-text">Zurich Seefeld</span>
                  </>
                ) : (
                  <>
                    Hausarztpraxis <span className="gradient-text">Zürich Seefeld</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Attentive, personalized medical care in the heart of Zurich's Kreis 8. Our practice at Seefeldstrasse 187 combines primary care with prevention, women's health and the Iron Centre. Consultations in German, Arabic, English and Greek, depending on the doctor. New patients with any Swiss health insurance (KVG) are welcome. Consultations by appointment only."
                  : "Ihre persönliche Hausarztpraxis an der Seefeldstrasse 187 im Zürcher Seefeld (Kreis 8). Wir verbinden hausärztliche Grundversorgung mit Prävention, Frauengesundheit und Eisenzentrum. Sprechstunde je nach Arzt auf Deutsch, Arabisch, Englisch und Griechisch. Neue Patientinnen und Patienten aller Krankenkassen (KVG) willkommen. Sprechstunde nur mit Termin."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "All Swiss Insurances (KVG/VVG)" : "Alle Krankenkassen (KVG & VVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Heart className="w-4 h-4 text-rose-600" />
                  {isEn ? "Women's Health & Prevention" : "Frauengesundheit & Vorsorge"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Clock className="w-4 h-4 text-sky-600" />
                  {isEn ? "Accepting New Patients" : "Neue Patienten herzlich willkommen"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41444222413"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-semibold hover:bg-sky-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 422 24 13</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-sky-500 transition-all shadow-sm"
                >
                  <Calendar className="w-5 h-5 text-sky-600" />
                  <span>{isEn ? "Book Appointment Online" : "Termin online buchen"}</span>
                </a>
                <span className="text-sm text-text-muted">
                  Seefeldstrasse 187, 8008 Zürich · {isEn ? "Mon, Tue, Thu, Fri: 08:30–13:00 and 14:00–18:00" : "Mo, Di, Do, Fr: 08:30–13:00 und 14:00–18:00 Uhr"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Highlights & Specialties */}
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-sky-600 dark:text-sky-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Healthcare in Zurich Seefeld" : "Leistungsangebot Zürich Seefeld"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn
                  ? "Personalized Medicine with Warmth & Competence"
                  : "Umfassende Betreuung für Ihre Gesundheit im Seefeld"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "Our practice combines evidence-based medicine with time for your concerns, from acute treatments to ongoing chronic condition management."
                  : "In unserer Praxis an der Seefeldstrasse 187 nehmen wir uns Zeit für Sie. Wir bieten moderne Diagnostik, verlässliche Vorsorge und eine ganzheitliche hausärztliche Begleitung in angenehmer Atmosphäre."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-sky-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-500/20 text-sky-600 flex items-center justify-center mb-6">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Allgemeinmedizin & Hausarzt
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Erste Anlaufstelle bei allen gesundheitlichen Fragen: Abklärung und Behandlung akuter Infekte, Betreuung chronischer Krankheiten, Blutdruck-Einstellung und Vorsorge.
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Hausarztmodell aller Krankenkassen</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Umfassende Gesundheits-Check-ups</li>
                </ul>
              </div>

              {/* Card 2 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-sky-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Frauengesundheit & Vorsorge
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Grundversorgung in der Frauengesundheit: Krebsvorsorge (Pap-Abstrich), Beratung bei Menstruations- und Wechseljahresbeschwerden, Verhütungsberatung.
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Gynäkologische Basisvorsorge</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Persönliche Beratung</li>
                </ul>
              </div>

              {/* Card 3 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-sky-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 flex items-center justify-center mb-6">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Eisenzentrum Seefeld
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Ferritin-Diagnostik im Praxislabor und ärztlich überwachte intravenöse Eiseninfusionen (Ferinject) zur raschen Steigerung von Vitalität und Leistungsfähigkeit bei chronischer Erschöpfung.
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />KVG-Krankenkassen-anerkannt</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Entspannter Infusionsbereich</li>
                </ul>
              </div>

              {/* Card 4 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-sky-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Labor & EKG vor Ort
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Praxislabor für rasche Blutwerte (Entzündungsparameter CRP, Blutzucker, Cholesterin, Ferritin), Urindiagnostik sowie Ruhe-EKG zur Herz-Kreislauf-Kontrolle.
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Sofortresultate in der Sprechstunde</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Verlässliche Diagnosestellung</li>
                </ul>
              </div>

              {/* Card 5 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-sky-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Prävention & Reisemedizin
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  Impfberatung nach Schweizer Impfplan, Reiseberatung vor Auslandsaufenthalten, Tetanusauffrischung sowie kardiovaskuläre Risikobeurteilung für jedes Alter.
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Individuelle Reiseimpfungen</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Vorsorgepläne für Sie & Ihre Familie</li>
                </ul>
              </div>

              {/* Card 6 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-sky-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  Mehrsprachige Sprechstunden
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn ? "Depending on the doctor, consultations are held in German, Arabic, English and Greek." : "Je nach Arzt findet die Sprechstunde auf Deutsch, Arabisch, Englisch und Griechisch statt."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />طبيب عربي في زيورخ</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />English-speaking family doctor</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Doctor E-E-A-T Profile */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-card border border-border-light dark:border-border-dark">
              <span className="text-sky-600 dark:text-sky-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Doctors in Seefeld" : "Ärzte in Seefeld"}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-4">
                {isEn ? "Your doctors at the practice" : "Ihre Ärzte in der Praxis"}
              </h2>
              <p className="text-sky-600 dark:text-sky-400 font-medium mb-6">
                Dipl. Arzt Awad Abuawad · Dr. med. Amin Zahran · Dr. med. (CY) Christos Sergios Bachtsetzis
              </p>
              <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                {isEn ? "Dipl. Arzt Awad Abuawad is a general practitioner (Praktischer Arzt), Dr. med. Amin Zahran is a specialist in general internal medicine, and Dr. med. (CY) Christos Sergios Bachtsetzis is a physician for prevention & longevity medicine." : "Dipl. Arzt Awad Abuawad ist Praktischer Arzt, Dr. med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin und Dr. med. (CY) Christos Sergios Bachtsetzis ist Arzt für Prävention & Longevity-Medizin."}
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-xs text-text-muted">
                <div className="p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <strong>Sprachen:</strong> Deutsch, Arabisch, Englisch, Griechisch
                </div>
                <div className="p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <strong>Standort:</strong> Seefeldstrasse 187, 8008 Zürich (Kreis 8)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Directions & Accessibility */}
        <section className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sky-600 dark:text-sky-400 font-semibold text-sm uppercase tracking-wider">
                  {isEn ? "Directions" : "Standort & Anreise"}
                </span>
                <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-4">
                  {isEn ? "Located at Seefeldstrasse 187" : "Im Herzen des Seefelds (Kreis 8)"}
                </h2>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                  {isEn
                    ? "Our clinic is situated in Zurich's vibrant Seefeld quarter near the lake. Easily accessible by tram lines 2 and 4 or from Tiefenbrunnen station."
                    : "Die Praxis befindet sich an der Seefeldstrasse 187 im Zürcher Kreis 8, nur wenige Schritte vom Zürichsee entfernt. Mit den öffentlichen Verkehrsmitteln erreichen Sie uns schnell und direkt."}
                </p>

                <div className="space-y-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                  <div className="flex items-start gap-3">
                    <Bus className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Öffentlicher Verkehr (VBZ / SBB):</strong>
                      <p>Tram 2 & 4: Haltestelle <em>Höschgasse</em> oder <em>Wildbachstrasse</em> (2 Min. Fussweg)</p>
                      <p>Bus 33: Haltestelle <em>Fröhlichstrasse</em></p>
                      <p>S-Bahn: Bahnhof Zürich Tiefenbrunnen (S6, S16) – ca. 7 Gehminuten</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Parkmöglichkeiten:</strong>
                      <p>Blaue Zone und Parkplätze entlang der Seefeldstrasse und in den umliegenden Quartierstrassen vorhanden.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Box */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-center shadow-card">
                <MapPin className="w-12 h-12 text-sky-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  Hausarztpraxis Zürich Seefeld
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary mb-4">
                  Seefeldstrasse 187<br />
                  8008 Zürich (Kreis 8)
                </p>
                <div className="p-4 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark text-sm mb-6">
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary">{isEn ? "Opening hours:" : "Öffnungszeiten:"}</p>
                  <p className="text-text-secondary dark:text-text-dark-secondary">{isEn ? "Mon, Tue, Thu, Fri: 08:30 – 13:00 and 14:00 – 18:00" : "Mo, Di, Do, Fr: 08:30 – 13:00 und 14:00 – 18:00 Uhr"}</p>
                  <p className="text-text-muted text-xs mt-1">{isEn ? "Wed, Sat, Sun closed · Consultations by appointment only" : "Mi, Sa, So geschlossen · Sprechstunde nur mit Termin"}</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Seefeldstrasse+187+8008+Z%C3%BCrich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Google Maps Route öffnen</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-sky-600 dark:text-sky-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "FAQ" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Questions About Our Seefeld Practice" : "Fragen zur Hausarztpraxis Seefeld"}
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
                      <HelpCircle className="w-5 h-5 text-sky-600 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="transition group-open:rotate-180 text-sky-600 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed pl-8 border-l-2 border-sky-500/30 text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="py-16 bg-gradient-to-r from-sky-600 to-sky-900 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">
              {isEn ? "Looking for a Family Doctor in Zurich Seefeld?" : "Suchen Sie eine Hausarztpraxis im Zürcher Seefeld?"}
            </h2>
            <p className="text-sky-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "Our practice team looks forward to assisting you. Book online or call us directly."
                : "Unser Praxisteam freut sich darauf, Sie persönlich kennenzulernen. Sichern Sie sich Ihren Termin bequem online."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41444222413"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-sky-900 rounded-2xl font-bold text-lg hover:bg-sky-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-sky-600" />
                <span>044 422 24 13</span>
              </a>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-sky-800/80 hover:bg-sky-800 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{isEn ? "Book Online" : "Online Termin buchen"}</span>
              </a>
            </div>
            <p className="text-xs text-sky-200 mt-6">
              Schweizer Heilmittelgesetz-konform (HMG)
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
