import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Stethoscope,
  Heart,
  Pill,
  Activity,
  CheckCircle2,
  Calendar,
  AlertCircle,
  HelpCircle,
  Bus,
  Sparkles,
} from "lucide-react";
import { JsonLd, breadcrumbSchema, faqPageSchema, openingHoursSpecification } from "@/components/seo/JsonLd";
import { getClinicBySlug } from "@/data/clinics";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "hausarzt-zuerich-altstetten";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Family Doctor Zurich Altstetten – Badenerstrasse"
    : "Hausarzt Zürich Altstetten – Praxis Badenerstrasse";

  const description = isEn
    ? "Family doctor in Zurich Altstetten (Badenerstrasse 621): General internal medicine, cardiology, urology, laboratory, ECG & pharmacy. By appointment only."
    : "Hausarztpraxis Zürich Altstetten (Badenerstrasse 621): Innere Medizin, Kardiologie, Urologie, Praxislabor, EKG & Apotheke. Nur mit Termin.";

  const keywords = [
    "Hausarztpraxis Altstetten",
    "Hausarzt Altstetten",
    "Hausarzt Zürich Altstetten",
    "Arztpraxis Altstetten",
    "Praxis Altstetten",
    "Gemeinschaftspraxis Altstetten",
    "Arzt Altstetten",
    "Badenerstrasse 621 Zürich",
    "Hausarzt 8048 Zürich",
    "Akuttermin Altstetten",
    "Kardiologie Altstetten",
    "Urologie Altstetten",
    "Apotheke Altstetten",
    "Dipl. Arzt Awad Abuawad",
    "PD Dr. med. Mohammad Kassar",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Zürich Altstetten" }],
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

export default async function HausarztAltstettenPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How do I get an acute appointment in Zurich Altstetten?",
          answer:
            "Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Call 044 244 09 99 or book online.",
        },
        {
          question: "Which health insurances are accepted at the Altstetten practice?",
          answer:
            "We accept all compulsory Swiss statutory health insurance providers (KVG / basic insurance) across all care models (Telmed, HMO, Family Doctor model, and Standard free choice) as well as supplementary insurances and international travel health insurances.",
        },
        {
          question: "What diagnostic equipment is available on-site in Altstetten?",
          answer:
            "Our practice has its own laboratory (blood count, CRP, ferritin, troponin), resting and exercise ECG, 24h blood pressure monitoring, lung function tests (spirometry) and an in-house pharmacy. X-ray: assessment & referral.",
        },
        {
          question: "Which doctors work at Hausarztpraxis Altstetten?",
          answer:
            "The doctors in Altstetten are Dr. med. (RO) Saskia Rodriguez (general practitioner), Dipl. Arzt Awad Abuawad (general practitioner), Dr. med. Amin Zahran (specialist in general internal medicine), PD Dr. med. Mohammad Kassar (specialist in cardiology, Privatdozent), Dr. med. Jamil Alsaaydeh (specialist in urology FMH) and Dr. med. (CY) Christos Sergios Bachtsetzis (physician, prevention & longevity medicine).",
        },
        {
          question: "How do I reach the practice by public transport or car?",
          answer:
            "We are located directly at Badenerstrasse 621, 8048 Zurich. Tram 2 stops right nearby at 'Kappeli' or 'Bachmattstrasse', Bus 31 stops at 'Micafil', and Zurich-Altstetten train station is just a 5-minute walk. Dedicated patient parking is available directly in front of the building.",
        },
      ]
    : [
        {
          question: "Wie erhalte ich in Zürich Altstetten einen Akuttermin?",
          answer:
            "Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Rufen Sie 044 244 09 99 an oder buchen Sie online.",
        },
        {
          question: "Werden alle Krankenkassen (Grundversicherung KVG) akzeptiert?",
          answer:
            "Ja. Wir behandeln Patientinnen und Patienten aller Schweizer Krankenkassen (Grundversicherung KVG nach TARDOC) sowie aller Versicherungsmodelle (Hausarztmodell, Telmed, HMO und freie Arztwahl).",
        },
        {
          question: "Welche Diagnostik und Untersuchungen sind direkt vor Ort möglich?",
          answer:
            "Unsere Praxis verfügt über ein eigenes Labor (Blutbild, CRP, Ferritin, Troponin), Ruhe- und Belastungs-EKG, 24h-Blutdruckmessung, Lungenfunktionstest (Spirometrie) sowie eine hauseigene Apotheke. Röntgen: Abklärung & Zuweisung.",
        },
        {
          question: "Welche Ärztinnen und Ärzte sind in der Hausarztpraxis Altstetten tätig?",
          answer:
            "In Altstetten sind Dr. med. (RO) Saskia Rodriguez (Praktische Ärztin), Dipl. Arzt Awad Abuawad (Praktischer Arzt), Dr. med. Amin Zahran (Facharzt für Allgemeine Innere Medizin), PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie, Privatdozent), Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) und Dr. med. (CY) Christos Sergios Bachtsetzis (Arzt, Prävention & Longevity-Medizin) tätig.",
        },
        {
          question: "Wie erreiche ich die Praxis mit ÖV oder Auto in Zürich Altstetten?",
          answer:
            "Die Praxis liegt verkehrsgünstig an der Badenerstrasse 621 (8048 Zürich). Mit dem Tram 2 erreichen Sie uns über die Haltestellen 'Bachmattstrasse' oder 'Kappeli', mit dem Bus 31 via 'Micafil'. Der Bahnhof Zürich Altstetten ist nur wenige Gehminuten entfernt. Eigene Besucherparkplätze stehen direkt vor der Praxis zur Verfügung.",
        },
      ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/de/${SLUG}#clinic`,
    name: "Hausarztpraxis Zürich Altstetten – Praxen Jerumed",
    alternateName: "Hausarztpraxis Altstetten Badenerstrasse 621",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: "+41 44 244 09 99",
    email: "praxis-altstetten@hin.ch",
    image: `${BASE_URL}/praxen-jerumed.png`,
    description:
      "Hausärztliche Grundversorgung, Kardiologie, Urologie, Praxislabor und hauseigene Apotheke an der Badenerstrasse 621 in 8048 Zürich. Sprechstunde nur mit Termin.",
    isAcceptingNewPatients: true,
    medicalSpecialty: ["GeneralPractice", "Cardiovascular", "Urology"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Badenerstrasse 621",
      addressLocality: "Zürich",
      postalCode: "8048",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.3886,
      longitude: 8.4882,
    },
    openingHoursSpecification: openingHoursSpecification(getClinicBySlug("hausarztpraxis-altstetten")!.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    { name: isEn ? "Family Doctor Zurich Altstetten" : "Hausarzt Zürich Altstetten", path: `/${SLUG}` },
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-500/10 rounded-full mb-6">
                <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                  Zürich Altstetten (Kreis 9) · Badenerstrasse 621
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Family Doctor <span className="gradient-text">Zurich Altstetten</span>
                  </>
                ) : (
                  <>
                    Hausarztpraxis <span className="gradient-text">Zürich Altstetten</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Your family practice at Badenerstrasse 621 in Zurich Altstetten. General internal medicine, cardiology, urology, laboratory and in-house pharmacy under one roof. New patients with any Swiss health insurance (KVG) are welcome. Consultations by appointment only."
                  : "Ihre verlässliche Hausarztpraxis und Akutversorgung an der Badenerstrasse 621 in Zürich Altstetten. Allgemeine Innere Medizin, Kardiologie, Urologie, Praxislabor und hauseigene Apotheke unter einem Dach. Neue Patientinnen und Patienten aller Krankenkassen (KVG) willkommen. Sprechstunde nur mit Termin."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {isEn ? "All Swiss Insurances (KVG/VVG)" : "Alle Krankenkassen (KVG/VVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Clock className="w-4 h-4 text-primary-600" />
                  {isEn ? "By appointment only" : "Nur mit Termin"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Pill className="w-4 h-4 text-purple-600" />
                  {isEn ? "Direct In-House Pharmacy" : "Hauseigene Apotheke vor Ort"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41442440999"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 244 09 99</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-primary-500 transition-all shadow-sm"
                >
                  <Calendar className="w-5 h-5 text-primary-600" />
                  <span>{isEn ? "Book Appointment Online" : "Termin online buchen"}</span>
                </a>
                <span className="text-sm text-text-muted">
                  Badenerstrasse 621, 8048 Zürich · {isEn ? "Mon–Fri: 08:30–13:00 and 14:00–18:00" : "Mo–Fr: 08:30–13:00 und 14:00–18:00 Uhr"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Highlights & Medical Specialties */}
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Clinical Services in Zurich Kreis 9" : "Leistungsspektrum Zürich Kreis 9"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn
                  ? "Comprehensive Healthcare for You and Your Family"
                  : "Umfassende Grundversorgung & Fachärzte unter einem Dach"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "At our Altstetten practice, we combine general family medicine with specialized internal medicine, cardiology, on-site diagnostic technology, and direct medication dispensing."
                  : "In unserer Hausarztpraxis Altstetten verbinden wir die persönliche, kontinuierliche Betreuung der Allgemeinmedizin mit kardiologischer Facharztkompetenz, modernster apparativer Diagnostik und sofortiger Medikamentenabgabe."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1: Allgemeinmedizin */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-500/20 text-primary-600 flex items-center justify-center mb-6">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Family Medicine & General Practice" : "Hausärztliche Grundversorgung"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Care for chronic illnesses (diabetes, hypertension, asthma), annual health check-ups, preventive screenings, vaccination advice, and travel medicine."
                    : "Diagnostik und Therapie akuter sowie chronischer Erkrankungen (Bluthochdruck, Diabetes, Asthma), Vorsorgeuntersuchungen, Check-ups, Impfberatung und Reisemedizin."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Hausarztmodell & KVG anerkannt</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Fahreignungsabklärung StVA (Stufe 1 & 2)</li>
                </ul>
              </div>

              {/* Card 2: Akutsprechstunde */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center mb-6">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Acute Consultations by Appointment" : "Akutsprechstunde mit Termin"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Care for acute infections, fever, gastrointestinal symptoms, minor burns, sprains, and cut wounds requiring stitches or dressings. We look for an appointment as soon as possible, if possible on the same day."
                    : "Ärztliche Versorgung bei akuten Schmerzen, Infekten, Magen-Darm-Beschwerden, Wundversorgung, Nähten und kleineren Verletzungen. Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Schnittwunden & chirurgische Verbände</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Sofortige Laboranalyse vor Ort</li>
                </ul>
              </div>

              {/* Card 3: Kardiologie */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Cardiology (PD Dr. med. Kassar)" : "Kardiologie (PD Dr. med. Kassar)"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Cardiovascular examinations by PD Dr. med. Mohammad Kassar: resting and stress ECG, cardiac risk assessment, arrhythmia diagnosis, and hypertension control."
                    : "Kardiologie durch PD Dr. med. Mohammad Kassar: Ruhe- und Belastungs-EKG, Herzrhythmusstörungen, Abklärung von Herzgeräuschen, KHK und Herzinsuffizienz."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Ergometrie & 24h-Blutdruckmonitoring</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Kardiovaskuläre Risiko-Checks</li>
                </ul>
              </div>

              {/* Card 4: Funktionsdiagnostik */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Function Diagnostics" : "Funktionsdiagnostik"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Basic cardiac and pulmonary diagnostics on site: resting and long-term ECG and spirometry. X-ray: assessment & referral."
                    : "Kardiologische und pulmonale Basisdiagnostik direkt vor Ort: Ruhe- und Langzeit-EKG sowie Spirometrie. Röntgen: Abklärung & Zuweisung."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Sofortbefunde während der Konsultation</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />{isEn ? "X-ray: assessment & referral" : "Röntgen: Abklärung & Zuweisung"}</li>
                </ul>
              </div>

              {/* Card 5: Eisenzentrum */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-500/20 text-sky-600 flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Iron Deficiency Clinic & Infusions" : "Eisenzentrum & Infusionen"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Targeted blood ferritin analysis and medically supervised intravenous iron infusions (Ferinject) for rapid recovery from chronic fatigue, brain fog, and iron depletion."
                    : "Fundierte Ferritin-Diagnostik im Praxislabor und ärztlich überwachte intravenöse Ferinject-Infusionen bei Erschöpfung, Haarausfall und chronischem Eisenmangel."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />KVG-anerkannt bei Indikation</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Schmerzfreie Kurzinfusion im Ruheraum</li>
                </ul>
              </div>

              {/* Card 6: Apotheke */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-primary-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 flex items-center justify-center mb-6">
                  <Pill className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "In-House Practice Pharmacy" : "Hauseigene Apotheke vor Ort"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Prescription and OTC medications dispensed immediately following your medical consultation. No need to look for an external pharmacy when you feel unwell."
                    : "Direkte Abgabe aller verordneten Medikamente direkt nach dem Arztgespräch. Sie erhalten Antibiotika, Schmerzmittel und Dauermedikation sofort vor Ort mit."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Direkte Abrechnung mit der Krankenkasse</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Persönliche Einnahmeberatung</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Doctor E-E-A-T Profile Section */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-card border border-border-light dark:border-border-dark">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Doctors at the practice" : "Ärzte in der Praxis"}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-6">
                {isEn
                  ? "Your Doctors in Zurich Altstetten"
                  : "Ihre behandelnden Ärzte in Zürich Altstetten"}
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Doctor 1 */}
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary">
                    Dipl. Arzt Awad Abuawad
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-3">
                    {isEn ? "General Practitioner (Praktischer Arzt)" : "Praktischer Arzt"}
                  </p>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                    {isEn ? "Dipl. Arzt Awad Abuawad looks after patients in primary care. Consultations are held in German and Arabic (طبيب عربي في زيورخ)." : "Dipl. Arzt Awad Abuawad betreut Patientinnen und Patienten in der hausärztlichen Grundversorgung. Die Sprechstunde findet auf Deutsch und Arabisch statt (طبيب عربي في زيورخ)."}
                  </p>
                  <div className="text-xs text-text-muted space-y-1">
                    <p><strong>Schwerpunkte:</strong> Akutmedizin, Chronikerbetreuung, Vorsorgeuntersuchungen, Fahreignungsabklärung.</p>
                    <p><strong>Sprachen:</strong> Deutsch, Arabisch</p>
                  </div>
                </div>

                {/* Doctor 2 */}
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary">
                    PD Dr. med. Mohammad Kassar
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-3">
                    {isEn ? "Specialist in Cardiology, Privatdozent" : "Facharzt für Kardiologie, Privatdozent"}
                  </p>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                    {isEn ? "PD Dr. med. Mohammad Kassar carries out cardiovascular diagnostics directly at Badenerstrasse 621." : "PD Dr. med. Mohammad Kassar führt Herz-Kreislauf-Diagnostik direkt an der Badenerstrasse 621 durch."}
                  </p>
                  <div className="text-xs text-text-muted space-y-1">
                    <p><strong>Schwerpunkte:</strong> Kardiologie, Bluthochdruck, Herzrhythmusstörungen, Ergometrie.</p>
                    <p><strong>Sprachen:</strong> Deutsch, Arabisch, Englisch</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location, Public Transport & Directions */}
        <section className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                  {isEn ? "Directions & Accessibility" : "Standort & Anreise"}
                </span>
                <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-4">
                  {isEn ? "Easy Access in Zurich Altstetten" : "Optimal erreichbar an der Badenerstrasse 621"}
                </h2>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                  {isEn
                    ? "Our practice is centrally located in Zurich Kreis 9 between Altstetten and Albisrieden. The practice is wheelchair accessible (barrier-free) with elevator access."
                    : "Unsere Praxis liegt im Herzen von Zürich Altstetten (Kreis 9) an der Badenerstrasse 621, optimal angebunden an den öffentlichen Nahverkehr und das Zürcher Strassennetz. Die Praxisräume sind rollstuhlgängig und barrierefrei."}
                </p>

                <div className="space-y-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                  <div className="flex items-start gap-3">
                    <Bus className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>{isEn ? "Public Transit (VBZ):" : "Öffentlicher Verkehr (VBZ / SBB):"}</strong>
                      <p>Tram 2: Haltestelle <em>Kappeli</em> oder <em>Bachmattstrasse</em> (2 Min. Fussweg)</p>
                      <p>Bus 31: Haltestelle <em>Micafil</em> (direkt vor Ort)</p>
                      <p>S-Bahn: Bahnhof Zürich Altstetten (S5, S11, S12, S14, S19) – ca. 7 Min. Gehdistanz</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>{isEn ? "Parking:" : "Parkplätze:"}</strong>
                      <p>Kostenlose Besucherparkplätze befinden sich direkt vor der Praxis an der Badenerstrasse 621.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map embed / Card */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-center">
                <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  Hausarztpraxis Zürich Altstetten
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary mb-4">
                  Badenerstrasse 621<br />
                  8048 Zürich (Kreis 9)
                </p>
                <div className="p-4 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark text-sm mb-6">
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary">{isEn ? "Opening hours:" : "Öffnungszeiten:"}</p>
                  <p className="text-text-secondary dark:text-text-dark-secondary">{isEn ? "Monday – Friday: 08:30 – 13:00 and 14:00 – 18:00" : "Montag – Freitag: 08:30 – 13:00 und 14:00 – 18:00 Uhr"}</p>
                  <p className="text-text-muted text-xs mt-1">{isEn ? "Saturday by arrangement, Sunday closed · Consultations by appointment only" : "Samstag nach Vereinbarung, Sonntag geschlossen · Sprechstunde nur mit Termin"}</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Badenerstrasse+621+8048+Z%C3%BCrich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Google Maps Route öffnen</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section (1:1 with FAQPage Schema) */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Frequently Asked Questions" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Questions About Our Altstetten Medical Practice" : "Fragen zur Hausarztpraxis Altstetten"}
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
                      <HelpCircle className="w-5 h-5 text-primary-600 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="transition group-open:rotate-180 text-primary-600 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed pl-8 border-l-2 border-primary-500/30 text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">
              {isEn ? "Need a Doctor in Zurich Altstetten Today?" : "Benötigen Sie heute einen Arzt in Zürich Altstetten?"}
            </h2>
            <p className="text-primary-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "Call our friendly practice team directly or book your appointment online in just two minutes. We look forward to meeting you."
                : "Rufen Sie uns direkt an oder sichern Sie sich Ihren Wunschtermin bequem online. Unser Praxisteam freut sich auf Ihren Besuch."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41442440999"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 rounded-2xl font-bold text-lg hover:bg-primary-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-primary-600" />
                <span>044 244 09 99</span>
              </a>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary-700/80 hover:bg-primary-700 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{isEn ? "Book Online" : "Online Termin buchen"}</span>
              </a>
            </div>
            <p className="text-xs text-primary-200 mt-6">
              Fachlich geprüft durch Dipl. Arzt Awad Abuawad · Schweizer Heilmittelgesetz-konform (HMG)
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
