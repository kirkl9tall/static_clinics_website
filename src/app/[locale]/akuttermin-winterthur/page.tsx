import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  AlertCircle,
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
const SLUG = "akuttermin-winterthur";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Acute Appointment Winterthur – Family Practice"
    : "Akuttermin Winterthur – Hausarztpraxis";

  const description = isEn
    ? "Acute symptoms in Winterthur? Consultations by appointment only at Eichgutstrasse 1 – we look for an appointment as soon as possible, if possible on the same day."
    : "Akute Beschwerden in Winterthur? Sprechstunde nur mit Termin an der Eichgutstrasse 1 – wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag.";

  const keywords = [
    "Akuttermin Winterthur",
    "Akutsprechstunde Winterthur",
    "Arzttermin Winterthur",
    "Acute appointment Winterthur",
    "Hausarztpraxis Winterthur",
    "Eichgutpraxis Winterthur",
    "Eichgutstrasse 1 Winterthur",
    "Dipl. Arzt Awad Abuawad Winterthur",
    "Ear wax removal Winterthur",
    "Hausarzt Winterthur",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Winterthur" }],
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

export default async function AkutterminWinterthurPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How do I get an acute appointment in Winterthur?",
          answer:
            "Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Call 052 212 35 36 or book online. Outside opening hours, call AERZTEFON on 0800 33 66 55 in the canton of Zurich, or 144 if life is in danger.",
        },
        {
          question: "Which doctors work in Winterthur?",
          answer:
            "The doctors in Winterthur are Dipl. Arzt Awad Abuawad (general practitioner), PD Dr. med. Mohammad Kassar (specialist in cardiology, Privatdozent) and Dr. med. Jamil Alsaaydeh (specialist in urology FMH). The urology phone number is 052 551 00 49.",
        },
        {
          question: "Which acute symptoms are treated?",
          answer:
            "We treat sudden respiratory infections, high fever, acute stomach or bladder pain, minor wound suturing and care, tick bites, ear blockages (ear wax removal), and provide sick notes and rapid lab analyses.",
        },
        {
          question: "How are the costs billed?",
          answer:
            "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
      ]
    : [
        {
          question: "Wie erhalte ich in Winterthur einen Akuttermin?",
          answer:
            "Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Rufen Sie 052 212 35 36 an oder buchen Sie online. Ausserhalb der Öffnungszeiten erreichen Sie im Kanton Zürich das AERZTEFON unter 0800 33 66 55, bei Lebensgefahr wählen Sie 144.",
        },
        {
          question: "Welche Ärzte sind in Winterthur tätig?",
          answer:
            "In Winterthur sind Dipl. Arzt Awad Abuawad (Praktischer Arzt), PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie, Privatdozent) und Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) tätig. Die Urologie erreichen Sie unter 052 551 00 49.",
        },
        {
          question: "Welche akuten Beschwerden werden behandelt?",
          answer:
            "Wir behandeln akute Infekte, Fieber, Blasenentzündungen, Schnitt- und Schürfwunden, Ohrenschmerzen & verstopfte Ohren (Ohrenspülung), Zeckenbisse, Rückenschmerzen sowie Arbeitsunfähigkeitszeugnisse (AUZ).",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
      ];

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    {
      name: isEn ? "Acute Appointment Winterthur" : "Akuttermin Winterthur",
      path: `/${SLUG}`,
    },
  ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/${locale}/${SLUG}#clinic`,
    name: "Hausarztpraxis Winterthur",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: "052 212 35 36",
    email: "praxis-winterthur@hin.ch",
    description: isEn
      ? "Family practice in Winterthur (Eichgutpraxis, Eichgutstrasse 1). Consultations by appointment only, acute appointments as soon as possible."
      : "Hausarztpraxis in Winterthur (Eichgutpraxis, Eichgutstrasse 1). Sprechstunde nur mit Termin, Akuttermine so rasch wie möglich.",
    medicalSpecialty: ["GeneralPractice", "Cardiovascular", "Urology"],
    isAcceptingNewPatients: true,
    currenciesAccepted: "CHF",
    paymentAccepted: "KVG Grundversicherung, TWINT, Maestro, Mastercard, Visa, Bar",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Eichgutstrasse 1",
      addressLocality: "Winterthur",
      postalCode: "8400",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.4997,
      longitude: 8.7278,
    },
    openingHoursSpecification: openingHoursSpecification(getClinicBySlug("hausarztpraxis-winterthur")!.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  return (
    <article className="min-h-screen bg-surface-light dark:bg-surface-dark text-text-primary dark:text-text-dark-primary">
      <JsonLd data={clinicJsonLd} />
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd data={faqPageSchema(faqs)} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/70 via-background to-background dark:from-primary-950/20 dark:via-surface-dark dark:to-surface-dark border-b border-border dark:border-border-dark pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="container-wide">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-100/80 dark:bg-primary-900/40 text-primary-800 dark:text-primary-300 text-xs sm:text-sm font-semibold mb-6">
              <AlertCircle className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span>{isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin"}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-text-primary dark:text-text-dark-primary mb-6">
              {isEn ? "Acute Appointment Winterthur" : "Akuttermin Winterthur"} –{" "}
              <span className="gradient-text">{isEn ? "Eichgutpraxis" : "Eichgutpraxis Zentrum"}</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
              {isEn
                ? "Acute symptoms? At Hausarztpraxis Winterthur (Eichgutpraxis, Eichgutstrasse 1) we look for an appointment as soon as possible, if possible on the same day. Primary care, wound care, laboratory & ear irrigation."
                : "Akute Beschwerden? In der Hausarztpraxis Winterthur (Eichgutpraxis, Eichgutstrasse 1) suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Hausärztliche Grundversorgung, Wundversorgung, Labor & Ohrenspülung."}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:+41522123536"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-md shadow-primary-500/20 transition-all text-base"
              >
                <Phone className="w-5 h-5" />
                <span>052 212 35 36</span>
              </a>
              <Link
                href={`/${locale}/book-appointment`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-white dark:bg-surface-dark border border-border dark:border-border-dark text-text-primary dark:text-text-dark-primary hover:border-primary-500 transition-all text-base shadow-sm"
              >
                <Calendar className="w-5 h-5 text-primary-600" />
                <span>{isEn ? "Book Appointment Online" : "Online Termin buchen"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Strip */}
      <section className="py-8 bg-surface-light dark:bg-surface-dark/50 border-b border-border dark:border-border-dark">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm">
              <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary dark:text-text-dark-primary">Eichgutstrasse 1, 8400 Winterthur</p>
                <p className="text-text-secondary dark:text-text-dark-secondary text-xs mt-0.5">
                  {isEn ? "Central location near Winterthur main station" : "Zentral gelegen, wenige Gehminuten vom HB Winterthur"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm">
              <Clock className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary dark:text-text-dark-primary">
                  {isEn ? "Mon, Tue, Thu: 09:00 – 13:00 / 14:00 – 18:00" : "Mo, Di, Do: 09:00 – 13:00 / 14:00 – 18:00"}
                </p>
                <p className="text-text-secondary dark:text-text-dark-secondary text-xs mt-0.5">
                  {isEn ? "Consultations by appointment only" : "Sprechstunde nur mit Termin"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary dark:text-text-dark-primary">
                  {isEn ? "Billed via basic insurance (KVG)" : "Abrechnung über die Grundversicherung (KVG)"}
                </p>
                <p className="text-text-secondary dark:text-text-dark-secondary text-xs mt-0.5">
                  {isEn ? "You pay deductible and co-payment · New patients welcome" : "Sie bezahlen Franchise und Selbstbehalt · Neue Patienten willkommen"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Treated */}
      <section className="py-16 lg:py-20">
        <div className="container-wide">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              {isEn ? "Acute & Primary Care in Winterthur" : "Akute Beschwerden & Grundversorgung in Winterthur"}
            </h2>
            <p className="text-text-secondary dark:text-text-dark-secondary">
              {isEn
                ? "Medical help for acute symptoms and long-term primary care – by appointment."
                : "Medizinische Hilfe bei akuten Beschwerden sowie langfristige hausärztliche Betreuung – mit Termin."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Stethoscope,
                title: isEn ? "Acute Illnesses & Infections" : "Akute Infekte & Schmerzen",
                desc: isEn
                  ? "Rapid assessment of fever, bronchitis, tonsillitis, flu-like symptoms, and abdominal pain."
                  : "Rasche Abklärung von Atemwegsinfekten, Fieber, Blasenentzündungen und Magen-Darm-Beschwerden.",
              },
              {
                icon: Droplets,
                title: isEn ? "Ear Wax Removal (Ohrenspülung)" : "Professionelle Ohrenreinigung",
                desc: isEn
                  ? "Gentle ear irrigation and wax removal for clogged ears, hearing loss, and ear pressure."
                  : "Schonende Ohrenspülung bei verstopften Gehörgängen, Druckgefühl und Hörminderung.",
              },
              {
                icon: Heart,
                title: isEn ? "Wound Care & Minor Trauma" : "Wundversorgung & Kleinchirurgie",
                desc: isEn
                  ? "Disinfection, wound closure (sutures, medical glue), bandage changes, and tetanus updates."
                  : "Schnitt-, Riss- und Schürfwunden, Nähte, Verbände, Fremdkörperentfernung und Tetanusimpfung.",
              },
              {
                icon: Activity,
                title: isEn ? "Rapid Point-of-Care Lab" : "Praxiseigenes Schnelllabor",
                desc: isEn
                  ? "Instant blood tests (CRP, blood count, glucose, cardiac markers) and urinalysis within minutes."
                  : "Sofortbefunde für Entzündungswerte (CRP), Blutbild, Blutzucker, Streptokokken und Urinstatus.",
              },
              {
                icon: Sparkles,
                title: isEn ? "Sick Notes & Medical Certificates" : "Arbeitsunfähigkeitszeugnis (AUZ)",
                desc: isEn
                  ? "Professional doctor certification for employers, universities, and insurance."
                  : "Ärztliche Bescheinigungen für Arbeitgeber, Schulen und Versicherungen nach Konsultation.",
              },
              {
                icon: CheckCircle2,
                title: isEn ? "Family Doctor & Long-term Care" : "Hausarzt-Grundversorgung",
                desc: isEn
                  ? "Continuous primary healthcare for adults, chronic condition management, and medication reviews."
                  : "Persönliche hausärztliche Betreuung, Behandlung chronischer Erkrankungen und Vorsorgeuntersuchungen.",
              },
            ].map((s, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm hover:border-primary-500/50 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 mb-5">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="py-16 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-950 text-white">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 lg:gap-12">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-2xl overflow-hidden shrink-0 border-2 border-white/20 shadow-xl bg-white/10">
              <img
                src="/doc2.webp"
                alt="Dipl. Arzt Awad Abuawad – Praktischer Arzt"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-primary-300 font-bold mb-2">
                {isEn ? "Your doctor in Winterthur" : "Ihr Arzt in Winterthur"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">Dipl. Arzt Awad Abuawad</h2>
              <p className="text-sm sm:text-base text-primary-100 leading-relaxed mb-4">
                {isEn
                  ? "General practitioner (Praktischer Arzt). Consultations in German and Arabic. Cardiology with PD Dr. med. Mohammad Kassar and urology with Dr. med. Jamil Alsaaydeh are also available in Winterthur."
                  : "Praktischer Arzt. Sprechstunde auf Deutsch und Arabisch. In Winterthur gibt es ausserdem Kardiologie mit PD Dr. med. Mohammad Kassar und Urologie mit Dr. med. Jamil Alsaaydeh."}
              </p>
              <div className="flex flex-wrap gap-4 text-xs">
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 font-medium">
                  {isEn ? "General Practitioner" : "Praktischer Arzt"}
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 font-medium">
                  {isEn ? "Urology: 052 551 00 49" : "Urologie: 052 551 00 49"}
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 font-medium">
                  {isEn ? "Languages: German, Arabic" : "Sprachen: Deutsch, Arabisch"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 lg:py-24">
        <div className="container-wide max-w-3xl">
          <div className="text-center mb-12">
            <HelpCircle className="w-10 h-10 text-primary-600 mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold">
              {isEn ? "Frequently Asked Questions" : "Häufige Fragen (FAQ)"}
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm"
              >
                <h3 className="font-bold text-base sm:text-lg mb-2 text-text-primary dark:text-text-dark-primary">
                  {f.question}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

