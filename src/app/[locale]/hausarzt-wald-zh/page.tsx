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
import { JsonLd, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const BASE_URL = "https://praxen-jerumed.ch";
const SLUG = "hausarzt-wald-zh";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Family Doctor Wald ZH – Praxis Felsenau"
    : "Hausarzt Wald ZH – Praxis Felsenau Rosenthalstrasse";

  const description = isEn
    ? "Family doctor clinic Praxis Felsenau in Wald ZH (Rosenthalstrasse 7A): Primary healthcare, check-ups, acute appointments. KVG insurance covered."
    : "Hausarztpraxis Felsenau in Wald ZH (Rosenthalstrasse 7A): Medizinische Grundversorgung für Wald & Zürcher Oberland. Akuttermine & KVG.";

  const keywords = [
    "Hausarzt Wald ZH",
    "Praxis Felsenau",
    "Praxis Felsenau Wald",
    "Arzt Wald",
    "Ärzte Wald ZH",
    "Arztpraxis Wald ZH",
    "Felsenau Praxis",
    "Rosenthalstrasse 7A Wald",
    "Hausarztpraxis Wald",
    "Gemeinschaftspraxis Wald",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Praxis Felsenau Wald ZH" }],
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

export default async function HausarztWaldZhPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "Where is Praxis Felsenau located in Wald ZH?",
          answer:
            "Our clinic is centrally situated at Rosenthalstrasse 7A in 8636 Wald ZH, with convenient parking and accessible public transport connections in the Zürcher Oberland region.",
        },
        {
          question: "Are new patients accepted at Praxis Felsenau Wald?",
          answer:
            "Yes, we are actively welcoming new patients of all ages from Wald ZH, Laupen, Goldingen, Rüti, and surrounding communities for primary family care.",
        },
        {
          question: "Are treatments covered by Swiss mandatory basic insurance?",
          answer:
            "Yes, all consultations, laboratory tests, and medications are billed through Swiss basic health insurance (KVG) across all health insurers.",
        },
      ]
    : [
        {
          question: "Wo befindet sich die Praxis Felsenau in Wald ZH?",
          answer:
            "Unsere Praxis liegt zentral an der Rosenthalstrasse 7A in 8636 Wald ZH, gut erreichbar mit öffentlichen Verkehrsmitteln und Parkmöglichkeiten in unmittelbarer Nähe.",
        },
        {
          question: "Werden in Wald ZH neue Patientinnen und Patienten aufgenommen?",
          answer:
            "Ja, die Praxis Felsenau nimmt gerne neue Patientinnen und Patienten aus Wald ZH, Laupen, Eschenbach, Rüti und dem gesamten Zürcher Oberland auf.",
        },
        {
          question: "Sind alle Behandlungen über die Grundversicherung (KVG) gedeckt?",
          answer:
            "Ja, sämtliche Leistungen und Untersuchungen werden über die Grundversicherung (KVG) aller Schweizer Krankenkassen abgerechnet.",
        },
      ];

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    {
      name: isEn ? "Praxis Felsenau Wald" : "Hausarzt Wald ZH",
      path: `/${SLUG}`,
    },
  ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/${locale}/${SLUG}#clinic`,
    name: "Hausarztpraxis Felsenau Wald ZH – Praxen Jerumed",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: "055 246 18 55",
    email: "praxis-felsenau@hin.ch",
    description: isEn
      ? "Family doctor practice Praxis Felsenau in Wald ZH (Rosenthalstrasse 7A). Reliable primary care for Wald and Zürcher Oberland."
      : "Hausarztpraxis Felsenau an der Rosenthalstrasse 7A in Wald ZH. Vertrauensvolle hausärztliche Grundversorgung für Wald und Umgebung.",
    medicalSpecialty: "GeneralPractice",
    isAcceptingNewPatients: true,
    currenciesAccepted: "CHF",
    paymentAccepted: "KVG Grundversicherung, TWINT, Maestro, Mastercard, Visa, Bar",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rosenthalstrasse 7A",
      addressLocality: "Wald",
      postalCode: "8636",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.2776,
      longitude: 8.9134,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:30",
      },
    ],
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold mb-6">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{isEn ? "Praxis Felsenau · Wald ZH & Zürcher Oberland" : "Praxis Felsenau · Wald ZH & Zürcher Oberland"}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-text-primary dark:text-text-dark-primary mb-6">
              {isEn ? "Family Doctor Wald ZH" : "Hausarzt Wald ZH"} –{" "}
              <span className="gradient-text">{isEn ? "Praxis Felsenau" : "Praxis Felsenau"}</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
              {isEn
                ? "Your trusted primary healthcare clinic at Rosenthalstrasse 7A, 8636 Wald ZH. Experienced family doctors, acute consultations, preventive check-ups, and laboratory services. KVG covered."
                : "Ihre zuverlässige Hausarztpraxis an der Rosenthalstrasse 7A in Wald ZH. Wir bieten ganzheitliche Familienmedizin, Akutbehandlungen, Vorsorgeuntersuchungen und persönliche Betreuung für Wald und das Zürcher Oberland."}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:+41552461855"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-md shadow-primary-500/20 transition-all text-base"
              >
                <Phone className="w-5 h-5" />
                <span>055 246 18 55</span>
              </a>
              <Link
                href="/book-appointment"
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
                <p className="font-semibold text-text-primary dark:text-text-dark-primary">Rosenthalstrasse 7A, 8636 Wald ZH</p>
                <p className="text-text-secondary dark:text-text-dark-secondary text-xs mt-0.5">
                  {isEn ? "Central Wald location in Zürcher Oberland" : "Zentral gelegen in Wald ZH mit Parkplätzen vor Ort"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm">
              <Clock className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary dark:text-text-dark-primary">
                  {isEn ? "Mo, Wed, Thu, Fri: 09:00 – 17:30 (Tue closed)" : "Mo, Mi, Do, Fr: 09:00 – 17:30 (Di geschlossen)"}
                </p>
                <p className="text-text-secondary dark:text-text-dark-secondary text-xs mt-0.5">
                  {isEn ? "By appointment & emergency slots" : "Termine & Notfallkonsultationen"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-surface-dark border border-border dark:border-border-dark shadow-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary dark:text-text-dark-primary">
                  {isEn ? "100% Covered by Swiss KVG" : "100% KVG Grundversicherung"}
                </p>
                <p className="text-text-secondary dark:text-text-dark-secondary text-xs mt-0.5">
                  {isEn ? "New patients warmly welcome" : "Neue Patientinnen und Patienten willkommen"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services in Wald */}
      <section className="py-16 lg:py-20">
        <div className="container-wide">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              {isEn ? "Medical Services at Praxis Felsenau" : "Leistungen der Praxis Felsenau in Wald ZH"}
            </h2>
            <p className="text-text-secondary dark:text-text-dark-secondary">
              {isEn
                ? "Comprehensive medical care from childhood to advanced age."
                : "Umfassende Betreuung bei akuten und chronischen Erkrankungen für die ganze Familie."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Stethoscope,
                title: isEn ? "Family Medicine & Primary Care" : "Hausärztliche Grundversorgung",
                desc: isEn
                  ? "Long-term personal physician care for adults and seniors in Wald ZH."
                  : "Persönliche hausärztliche Betreuung, Behandlung akuter und chronischer Erkrankungen.",
              },
              {
                icon: Heart,
                title: isEn ? "Preventive Health & Check-ups" : "Vorsorge & Check-ups",
                desc: isEn
                  ? "Cardiovascular health screenings, cancer prevention, and annual health checks."
                  : "Ganzheitliche Gesundheits-Check-ups, Blutdruckkontrollen und Krebsvorsorge.",
              },
              {
                icon: Activity,
                title: isEn ? "Practice Laboratory" : "Praxislabor & Blutanalysen",
                desc: isEn
                  ? "Fast in-house analysis of blood inflammation markers, cholesterol, and diabetes."
                  : "Schnellanalysen vor Ort für Blutwerte, Entzündungsparameter und Blutzuckermessungen.",
              },
              {
                icon: ShieldCheck,
                title: isEn ? "Vaccinations & Travel Medicine" : "Impfungen & Reisemedizin",
                desc: isEn
                  ? "Vaccination reviews according to Swiss schedule, booster shots, and travel advice."
                  : "Überprüfung des Impfstatus, Auffrischimpfungen (z.B. Tetanus, Zecken/FSME) und Beratung.",
              },
              {
                icon: Sparkles,
                title: isEn ? "Driving Fitness Assessments" : "Fahreignungsabklärung (StVA)",
                desc: isEn
                  ? "Official medical driving fitness checks for senior drivers and Swiss authorities."
                  : "Fahrtauglichkeitsuntersuchungen für Senioren und das Strassenverkehrsamt Zürich.",
              },
              {
                icon: CheckCircle2,
                title: isEn ? "Wound Care & Minor Surgery" : "Wundversorgung & Akutbehandlung",
                desc: isEn
                  ? "Prompt treatment of cuts, minor burns, sprains, and acute infections."
                  : "Fachgerechte Wundversorgung, Verbandswechsel, Nähte und Behandlung kleinerer Verletzungen.",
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

      {/* FAQs */}
      <section className="py-16 lg:py-24 bg-surface-light dark:bg-surface-dark/40">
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

