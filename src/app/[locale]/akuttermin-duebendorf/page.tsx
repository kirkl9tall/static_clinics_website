import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  AlertCircle,
  Stethoscope,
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
const SLUG = "akuttermin-duebendorf";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Acute Appointment Dübendorf – Family Practice"
    : "Akuttermin Dübendorf – Hausarztpraxis";

  const description = isEn
    ? "Acute symptoms in Dübendorf? Consultations by appointment only at Leepüntstrasse 5 – we look for an appointment as soon as possible, if possible on the same day."
    : "Akute Beschwerden in Dübendorf? Sprechstunde nur mit Termin an der Leepüntstrasse 5 – wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag.";

  const keywords = [
    "Akuttermin Dübendorf",
    "Akutsprechstunde Dübendorf",
    "Acute appointment Dübendorf",
    "Hausarzt Dübendorf",
    "Leepüntstrasse 5 Dübendorf",
    "Arzt Stettbach",
    "Ohrenspülung Dübendorf",
    "Eisenzentrum Dübendorf",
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
      images: [{ url: `${BASE_URL}/praxen-jerumed.png`, width: 1200, height: 630, alt: "Hausarztpraxis Dübendorf" }],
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

export default async function AkutterminDuebendorfPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const faqs = isEn
    ? [
        {
          question: "How do I get an acute appointment in Dübendorf?",
          answer:
            "Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Call 044 820 10 20 or book online. Outside opening hours, call AERZTEFON on 0800 33 66 55 in the canton of Zurich, or 144 if life is in danger.",
        },
        {
          question: "Which acute symptoms are treated?",
          answer:
            "We treat acute respiratory infections, high fever, gastrointestinal symptoms, bladder infections, back and joint pain, minor burns, sprains, cut wounds needing stitches or surgical glue, allergic reactions, and blocked ears (ear wax removal).",
        },
        {
          question: "How are the costs billed?",
          answer:
            "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
        },
        {
          question: "Can I also choose this clinic as my permanent family doctor (Hausarzt)?",
          answer:
            "Yes. In addition to acute appointments, Hausarztpraxis Dübendorf offers continuous family medicine. New patients are welcome, also with the family doctor insurance model.",
        },
        {
          question: "How do I get to Leepüntstrasse 5 in Dübendorf?",
          answer:
            "Our clinic is located in central Dübendorf at Leepüntstrasse 5. We are within 5 minutes walking distance from Dübendorf train station and conveniently connected to Bahnhof Stettbach via bus lines 759 and 760. Dedicated visitor parking spaces are available right at the building.",
        },
      ]
    : [
        {
          question: "Wie erhalte ich in Dübendorf einen Akuttermin?",
          answer:
            "Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Rufen Sie 044 820 10 20 an oder buchen Sie online. Ausserhalb der Öffnungszeiten erreichen Sie im Kanton Zürich das AERZTEFON unter 0800 33 66 55, bei Lebensgefahr wählen Sie 144.",
        },
        {
          question: "Welche akuten Beschwerden werden behandelt?",
          answer:
            "Wir behandeln akute Infekte (Grippe, Angina, Bronchitis), Magen-Darm-Erkrankungen, Blasenentzündungen, akute Rückenschmerzen, Sportverletzungen, Prellungen, Schnitt- und Platzwunden (Wundnaht, Gewebekleber) sowie allergische Reaktionen und akute Hörminderungen (verstopftes Ohr).",
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer:
            "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
        },
        {
          question: "Kann ich die Praxis auch als feste Hausarztpraxis wählen?",
          answer:
            "Ja. Neben Akutterminen bietet die Hausarztpraxis Dübendorf kontinuierliche Hausarztmedizin. Neue Patientinnen und Patienten sind willkommen, auch im Hausarztmodell.",
        },
        {
          question: "Wie erreiche ich die Praxis an der Leepüntstrasse 5 in Dübendorf?",
          answer:
            "Die Praxis liegt im Herzen von Dübendorf an der Leepüntstrasse 5. Vom Bahnhof Dübendorf erreichen Sie uns in ca. 5 Gehminuten. Vom Bahnhof Stettbach verkehren die Buslinien 759 und 760 direkt nach Dübendorf. Parkplätze für Besucher stehen unmittelbar vor der Praxis zur Verfügung.",
        },
      ];

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/de/${SLUG}#clinic`,
    name: "Hausarztpraxis Dübendorf – Praxen Jerumed",
    alternateName: "Hausarztpraxis Dübendorf Leepüntstrasse 5",
    url: `${BASE_URL}/${locale}/${SLUG}`,
    telephone: "+41 44 820 10 20",
    email: "praxis-duebendorf@hin.ch",
    image: `${BASE_URL}/praxen-jerumed.png`,
    description:
      "Hausarztpraxis in Dübendorf an der Leepüntstrasse 5. Sprechstunde nur mit Termin, Akuttermine so rasch wie möglich. Labor, Wundversorgung und Eisenzentrum.",
    isAcceptingNewPatients: true,
    medicalSpecialty: "GeneralPractice",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Leepüntstrasse 5",
      addressLocality: "Dübendorf",
      postalCode: "8600",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.3972,
      longitude: 8.6186,
    },
    openingHoursSpecification: openingHoursSpecification(getClinicBySlug("hausarztpraxis-duebendorf")!.openingHours),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Clinics" : "Standorte", path: "/clinics" },
    { name: isEn ? "Acute Appointment Dübendorf" : "Akuttermin Dübendorf", path: `/${SLUG}` },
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-500/10 rounded-full mb-6">
                <AlertCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  Dübendorf · Leepüntstrasse 5 (Zentrum Dübendorf)
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-6 leading-tight">
                {isEn ? (
                  <>
                    Acute Appointment <span className="gradient-text">Dübendorf</span>
                  </>
                ) : (
                  <>
                    Akuttermin <span className="gradient-text">Dübendorf</span>
                  </>
                )}
              </h1>

              <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-8">
                {isEn
                  ? "Acute symptoms? At our practice at Leepüntstrasse 5 in Dübendorf we look for an appointment as soon as possible, if possible on the same day. We treat acute illnesses, pain, wounds and infections. Laboratory, wound care, Iron Centre and ear irrigation are available on site. Consultations by appointment only."
                  : "Akute Beschwerden? In unserer Praxis an der Leepüntstrasse 5 in Dübendorf suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Wir behandeln akute Erkrankungen, Schmerzen, Wunden und Infekte. Labor, Wundversorgung, Eisenzentrum und Ohrenspülung sind vor Ort. Sprechstunde nur mit Termin."}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  {isEn ? "By appointment only" : "Nur mit Termin"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-primary-600" />
                  {isEn ? "Billed via basic insurance (KVG)" : "Abrechnung über die Grundversicherung (KVG)"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium border border-border-light dark:border-border-dark shadow-sm">
                  <Activity className="w-4 h-4 text-purple-600" />
                  {isEn ? "Rapid On-Site Diagnostics" : "Sofortlabor & EKG vor Ort"}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+41448201020"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>044 820 10 20</span>
                </a>
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-surface-dark text-text-primary dark:text-text-dark-primary font-semibold border border-border-light dark:border-border-dark hover:border-emerald-500 transition-all shadow-sm"
                >
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  <span>{isEn ? "Book appointment online" : "Termin online buchen"}</span>
                </a>
                <span className="text-sm text-text-muted">
                  Leepüntstrasse 5, 8600 Dübendorf · {isEn ? "Mon, Tue, Thu, Sat: 09:00–13:00 and 14:00–18:00" : "Mo, Di, Do, Sa: 09:00–13:00 und 14:00–18:00 Uhr"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Medical Capabilities in Dübendorf */}
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Acute & Primary Care in Dübendorf" : "Akut- & Hausarztleistungen Dübendorf"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn
                  ? "Fast Relief for Acute Complaints & Long-Term Healthcare"
                  : "Schnelle Akuthilfe & ganzheitliche Medizin in Ihrer Nähe"}
              </h2>
              <p className="text-text-secondary dark:text-text-dark-secondary mt-4 leading-relaxed">
                {isEn
                  ? "Whether you need urgent wound stitches, rapid infection analysis, or a family doctor for your routine care: our Dübendorf practice is here for you – by appointment."
                  : "Ob plötzliche Schnittverletzung, akuter Infekt mit hohem Fieber oder verlässliche Hausarztbetreuung: An der Leepüntstrasse 5 sind wir für Sie da – mit Termin."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-emerald-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 flex items-center justify-center mb-6">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Acute Care by Appointment" : "Akutbehandlung mit Termin"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Consultation for flu-like infections, acute bronchitis, severe sore throats, gastrointestinal distress, urinary infections, and acute pain syndromes."
                    : "Behandlung akuter fieberhafter Infekte, Bronchitis, Mandelentzündungen, Magen-Darm-Erkrankungen, Blasenentzündungen und plötzlicher Schmerzzustände."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Keine Überweisung nötig</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />{isEn ? "If possible on the same day" : "Wenn möglich am selben Tag"}</li>
                </ul>
              </div>

              {/* Feature 2 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-emerald-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center mb-6">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Wound Care & Minor Surgery" : "Wundversorgung & Kleinchirurgie"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Sterile treatment of cuts, lacerations, burns, and abrasions. We perform wound stitching, tissue gluing, sterile dressing changes, and tetanus prophylaxis."
                    : "Fachgerechte Wundversorgung bei Schnittverletzungen, Platzwunden und Verbrennungen. Wir führen Wundnähte, Klammern, Gewebeklebung und Tetanus-Auffrischungen durch."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Chirurgische Naht & Verbandwechsel</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Entfernung von Fremdkörpern</li>
                </ul>
              </div>

              {/* Feature 3 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-emerald-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-500/20 text-primary-600 flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Rapid On-Site Laboratory" : "Praxiseigenes Sofortlabor"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Point-of-care diagnostics with results available in 10-15 minutes: CRP (infection marker), full blood count, troponin (cardiac), D-dimer, urinalysis, and strep tests."
                    : "Sofortige Laborergebnisse innerhalb von 15 Minuten: CRP zur Unterscheidung von Viren und Bakterien, Blutbild, Troponin bei Herzbeschwerden, Urinstatus und Schnelltests."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Gezielte Antibiotika-Entscheidung</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Sichere Ausschlussdiagnostik</li>
                </ul>
              </div>

              {/* Feature 4 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-emerald-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-500/20 text-sky-600 flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Iron Centre (Eisenzentrum)" : "Eisenzentrum Dübendorf"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Ferritin blood level analysis and medically monitored intravenous iron infusions (Ferinject) for patients suffering from iron deficiency anemia, fatigue, and low vitality."
                    : "Schnelle Ferritin-Messung und ärztlich überwachte Eiseninfusionen (Ferinject) bei chronischer Müdigkeit, Antriebslosigkeit, Schwangerschaft und Eisenmangel."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Rasche Wirkung gegen Erschöpfung</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Krankenkassen-anerkannt (KVG)</li>
                </ul>
              </div>

              {/* Feature 5 */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark hover:border-emerald-500/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 flex items-center justify-center mb-6">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Professional Ear Wax Removal" : "Professionelle Ohrenreinigung"}
                </h3>
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                  {isEn
                    ? "Safe, gentle ear irrigation and cerumen extraction for blocked ears, sudden hearing loss, and ear pressure. Fast and painless procedure performed by experienced clinicians."
                    : "Sanfte Ohrenspülung und professionelle Cerumen-Entfernung bei verstopftem Gehörgang, Druckgefühl oder plötzlicher Hörminderung. Sicher und schmerzfrei."}
                </p>
                <ul className="text-xs space-y-1.5 text-text-muted">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Sofortige Befreiung des Gehörgangs</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Für Erwachsene und Kinder</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Directions & Accessibility */}
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-5xl">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                  {isEn ? "Clinic Location in Dübendorf" : "Lage & Erreichbarkeit Dübendorf"}
                </span>
                <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2 mb-4">
                  {isEn ? "Centrally Located at Leepüntstrasse 5" : "Zentral an der Leepüntstrasse 5 gelegen"}
                </h2>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                  {isEn
                    ? "Our Dübendorf practice is located near the city center and offers optimal connections to public transit and major roads connecting Stettbach, Wallisellen, Schwerzenbach, and Zurich."
                    : "Unsere Praxis liegt zentral an der Leepüntstrasse 5 im Herzen von Dübendorf, gut erreichbar vom Bahnhof Dübendorf und schnellen Busverbindungen ab Stettbach erreichen Sie uns aus dem gesamten Glattal in wenigen Minuten."}
                </p>

                <div className="space-y-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                  <div className="flex items-start gap-3">
                    <Bus className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>{isEn ? "Public Transport:" : "Öffentlicher Verkehr:"}</strong>
                      <p>S-Bahn: Bahnhof Dübendorf (S9, S14) – nur ca. 5 Gehminuten</p>
                      <p>Buslinien: 759, 760 (Haltestelle Leepünt / Stadthaus)</p>
                      <p>Glattalbahn / Tram 12: Anbindung über Stettbach und Ringstrasse</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>{isEn ? "Parking:" : "Parkplätze vor Ort:"}</strong>
                      <p>Besucherparkplätze befinden sich direkt beim Praxisgebäude an der Leepüntstrasse 5.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map embed / Box */}
              <div className="p-8 rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark text-center shadow-card">
                <MapPin className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  Hausarztpraxis Dübendorf
                </h3>
                <p className="text-text-secondary dark:text-text-dark-secondary mb-4">
                  Leepüntstrasse 5<br />
                  8600 Dübendorf (Zürich Glattal)
                </p>
                <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-sm mb-6">
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary">{isEn ? "Opening hours:" : "Öffnungszeiten:"}</p>
                  <p className="text-text-secondary dark:text-text-dark-secondary">{isEn ? "Mon, Tue, Thu, Sat: 09:00 – 13:00 and 14:00 – 18:00" : "Mo, Di, Do, Sa: 09:00 – 13:00 und 14:00 – 18:00 Uhr"}</p>
                  <p className="text-text-muted text-xs mt-1">{isEn ? "Wed, Fri, Sun closed · Consultations by appointment only" : "Mi, Fr, So geschlossen · Sprechstunde nur mit Termin"}</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Leepüntstrasse+5+8600+D%C3%BCbendorf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Google Maps Route öffnen</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
          <div className="container-wide max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                {isEn ? "Frequent questions" : "Häufige Fragen"}
              </span>
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-2">
                {isEn ? "Questions about Acute Appointments in Dübendorf" : "Fragen zum Akuttermin in Dübendorf"}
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
                      <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="transition group-open:rotate-180 text-emerald-600 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-text-secondary dark:text-text-dark-secondary leading-relaxed pl-8 border-l-2 border-emerald-500/30 text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-800 text-white">
          <div className="container-wide text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">
              {isEn ? "Acute symptoms? Call us." : "Akute Beschwerden? Rufen Sie uns an."}
            </h2>
            <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
              {isEn
                ? "We look for an appointment as soon as possible, if possible on the same day. Consultations by appointment only."
                : "Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag. Sprechstunde nur mit Termin."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+41448201020"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-900 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl"
              >
                <Phone className="w-5 h-5 text-emerald-600" />
                <span>044 820 10 20</span>
              </a>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-700/80 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg border border-white/20 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{isEn ? "Book appointment online" : "Termin online buchen"}</span>
              </a>
            </div>
            <p className="text-xs text-emerald-200 mt-6">
              Fachlich geprüft durch die Praxenleitung Jerumed · Schweizer Heilmittelgesetz-konform (HMG)
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
