import { notFound } from "next/navigation";
import { MEDESTHEC_CONTACT_URL } from "@/lib/booking";
import Link from "next/link";
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Bus,
  Car,
  Accessibility,
  HelpCircle,
  ChevronDown,
  Stethoscope,
  Sparkles,
  FileText,
  Calendar,
} from "lucide-react";
import { clinics, getClinicBySlug } from "@/data/clinics";
import { getDoctorsByClinic } from "@/data/doctors";
import { clinicProfiles } from "@/data/clinicProfiles";
import {
  JsonLd,
  clinicSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";
import { translateTerm } from "@/i18n/glossary";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return clinics.map((c) => ({ slug: c.slug }));
}

const clinicMetaOverrides: Record<
  string,
  {
    de: { title: string; description: string; keywords: string[] };
    en: { title: string; description: string; keywords: string[] };
  }
> = {
  duebendorf: {
    de: {
      title: "Hausarzt Dübendorf – Praxis Leepüntstrasse",
      description:
        "Hausarztpraxis Dübendorf (Leepüntstrasse 5): Hausarztmedizin, Akutsprechstunde, Eisenzentrum & Ohrenspülung. Sprechstunde nur mit Termin.",
      keywords: [
        "Hausarzt Dübendorf",
        "Arzt Dübendorf",
        "Ärzte Dübendorf",
        "Eisenzentrum Dübendorf",
        "Leepüntstrasse 5 Dübendorf",
      ],
    },
    en: {
      title: "Family Doctor Dübendorf – Medical Practice",
      description:
        "Medical Practice Dübendorf (Leepüntstrasse 5): Family medicine, acute consultations, Iron Centre & ear irrigation. By appointment only.",
      keywords: [
        "GP Dübendorf",
        "Family doctor Dübendorf",
        "Doctor Dübendorf",
        "Iron Centre Dübendorf",
        "Leepüntstrasse 5 Dübendorf",
      ],
    },
  },
  altstetten: {
    de: {
      title: "Hausarzt Altstetten – Praxis Badenerstrasse",
      description:
        "Hausarztpraxis Zürich Altstetten (Badenerstrasse 621): Allgemeine Innere Medizin, Kardiologie, Urologie, EKG & Apotheke. Nur mit Termin.",
      keywords: [
        "Hausarzt Altstetten",
        "Arzt Altstetten",
        "Badenerstrasse 621",
        "Hausarztpraxis Zürich Altstetten",
        "Praxis Altstetten",
      ],
    },
    en: {
      title: "Family Doctor Altstetten – Medical Practice",
      description:
        "Family Practice Zurich Altstetten (Badenerstrasse 621): General internal medicine, cardiology, urology, ECG & pharmacy. By appointment only.",
      keywords: [
        "Family doctor Altstetten",
        "GP Zurich Altstetten",
        "Doctor Badenerstrasse Zurich",
      ],
    },
  },
  seefeld: {
    de: {
      title: "Hausarzt Zürich Seefeld – Praxis Kreis 8",
      description:
        "Hausarztpraxis Seefeld an der Seefeldstrasse 187 (8008 Zürich): Grundversorgung, Eisenzentrum & Vorsorge. Sprechstunde nur mit Termin.",
      keywords: [
        "Hausarzt Seefeld",
        "Hausarzt Seefeld Zürich",
        "Praxis Seefeld",
        "Hausarzt 8008 Zürich",
        "Seefeldstrasse 187",
        "Ärzte Seefeld",
      ],
    },
    en: {
      title: "Family Doctor Zurich Seefeld – Practice",
      description:
        "Family practice in Zurich Seefeld at Seefeldstrasse 187: Primary care, Iron Centre & check-ups. Consultations by appointment only.",
      keywords: [
        "Family doctor Seefeld",
        "GP Zurich Seefeld",
        "Doctor 8008 Zurich",
        "Medical clinic Seefeldstrasse",
      ],
    },
  },
  winterthur: {
    de: {
      title: "Hausarzt Winterthur – Eichgutpraxis",
      description:
        "Hausarztpraxis Winterthur (Eichgutstrasse 1): Hausarztmedizin, Kardiologie, Urologie & Praxislabor im Zentrum. Nur mit Termin.",
      keywords: [
        "Hausarzt Winterthur",
        "Arzt Winterthur",
        "Eichgutpraxis Winterthur",
        "Eichgutstrasse 1",
        "Urologe Winterthur",
        "Kardiologe Winterthur",
        "Gemeinschaftspraxis Winterthur",
      ],
    },
    en: {
      title: "Family Doctor Winterthur – Eichgut Clinic",
      description:
        "Family practice in central Winterthur (Eichgutstrasse 1): Family medicine, cardiology, urology & laboratory. By appointment only.",
      keywords: [
        "Family doctor Winterthur",
        "GP Winterthur",
        "Urologist Winterthur",
        "Cardiologist Winterthur",
      ],
    },
  },
  wald: {
    de: {
      title: "Hausarzt Wald ZH – Praxis Felsenau",
      description:
        "Praxis Felsenau an der Rosenthalstrasse 7A in Wald ZH: Moderne Hausarztpraxis, Akutsprechstunde, Praxislabor & EKG. Nur mit Termin.",
      keywords: [
        "Praxis Felsenau",
        "Praxis Felsenau Wald",
        "Hausarzt Wald ZH",
        "Arzt Wald",
        "Ärzte Wald ZH",
        "Felsenau Wald",
        "Rosenthalstrasse 7A Wald",
      ],
    },
    en: {
      title: "Family Doctor Wald ZH – Practice Felsenau",
      description:
        "Medical practice Praxis Felsenau in Wald ZH (Rosenthalstrasse 7A): Family medicine, acute consultations, laboratory & ECG. By appointment only.",
      keywords: [
        "Doctor Wald ZH",
        "Family doctor Wald",
        "GP Wald Zurich",
        "Practice Felsenau",
        "Praxis Felsenau",
      ],
    },
  },
  urohealth: {
    de: {
      title: "Urologie Zug – UroHealth Center",
      description:
        "UroHealth Center an der Baarerstrasse 82 in Zug: Prostatavorsorge, Nierensteine, Blasenbeschwerden & Männergesundheit. Termin online oder telefonisch.",
      keywords: [
        "Urologe Zug",
        "Urologie Zug",
        "UroHealth Center",
        "Männergesundheit Zug",
      ],
    },
    en: {
      title: "Urology Zug – UroHealth Center",
      description:
        "UroHealth Center at Baarerstrasse 82 in Zug: Prostate check-ups, kidney stones, bladder complaints & men's health. Appointments online or by phone.",
      keywords: [
        "Urologist Zug",
        "Urology Switzerland",
        "Swiss UroHealth",
        "Prostate check Zug",
      ],
    },
  },
  medesthec: {
    de: {
      title: "MedEsthec Zürich – Ästhetische Medizin Seefeld",
      description:
        "MedEsthec an der Seefeldstrasse 187 in Zürich Seefeld: Ärztliche Ästhetische Medizin, Faltenbehandlung, Hyaluron-Filler & Longevity-Infusionen.",
      keywords: [
        "Ästhetische Medizin Zürich",
        "Faltenbehandlung Seefeld",
        "MedEsthec",
        "Hyaluron Filler Zürich",
        "Longevity Infusionen",
      ],
    },
    en: {
      title: "MedEsthec Zurich – Aesthetic Medicine Seefeld",
      description:
        "MedEsthec at Seefeldstrasse 187 in Zurich Seefeld: Physician-supervised wrinkle treatment, dermal fillers, RF microneedling & longevity drips.",
      keywords: [
        "Aesthetic medicine Zurich",
        "Wrinkle treatment Zurich Seefeld",
        "Dermal fillers Zurich",
        "MedEsthec",
      ],
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const clinic = getClinicBySlug(slug);
  if (!clinic) return { title: "Clinic" };
  const loc = locale === "en" ? "en" : "de";
  const override = clinicMetaOverrides[clinic.id]?.[loc];
  const t = await getTranslations({ locale, namespace: "clinics" });
  const title = override?.title ?? clinic.name;
  const description =
    override?.description ?? t(`descriptions.${clinic.id}` as Parameters<typeof t>[0]);
  const keywords =
    override?.keywords ?? [clinic.name, clinic.city, "Hausarzt", "Praxis Schweiz"];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | Jerumed`,
      description,
      images: [{ url: clinic.logo || "/praxen-jerumed.png", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/clinics/${slug}`,
      languages: {
        de: `https://praxen-jerumed.ch/de/clinics/${slug}`,
        "de-CH": `https://praxen-jerumed.ch/de/clinics/${slug}`,
        en: `https://praxen-jerumed.ch/en/clinics/${slug}`,
        "x-default": `https://praxen-jerumed.ch/de/clinics/${slug}`,
      },
    },
  };
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter((w) => /[A-Za-z]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default async function ClinicPage({
  params,
}: {
  readonly params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, locale } = await params;
  const clinic = getClinicBySlug(slug);
  if (!clinic) notFound();

  const isEn = locale === "en";
  const locKey = isEn ? "en" : "de";
  const profile = clinicProfiles[clinic.id]?.[locKey];

  const t = await getTranslations("clinics");
  const tc = await getTranslations("common");
  const term = (s: string) => translateTerm(s, locale);

  const description =
    profile?.tagline ?? t(`descriptions.${clinic.id}` as Parameters<typeof t>[0]);
  const overview =
    profile?.overview ?? t(`longDescriptions.${clinic.id}` as Parameters<typeof t>[0]);

  const isMedEsthec = clinic.id === "medesthec";
  const isPractice = clinic.category === "general-practice" && !clinic.isComingSoon;

  const clinicDoctors = getDoctorsByClinic(clinic.id);
  const otherClinics = clinics.filter((c) => c.id !== clinic.id).slice(0, 3);

  const ui = isEn
    ? {
        aboutTitle: "About the Medical Practice",
        facilitiesTitle: "Medical Facilities & In-House Diagnostics",
        spectrumTitle: "Medical Spectrum & Specialized Care",
        journeyTitle: "Patient Journey & Consultation Flow",
        insuranceTitle: "Swiss Health Insurance (KVG) & Billing",
        transitTitle: "Location, Transit & Accessibility",
        publicTransit: "Public Transit",
        drivingParking: "Car & Parking",
        accessibility: "Accessibility",
        faqTitle: "Frequently Asked Questions",
        bookTitle: "Book Consultation",
        bookSubtitle:
          "Schedule your consultation online or by phone. Consultations by appointment only.",
        bookButton: "Book Online Now",
        medesthecSubtitle:
          "Please arrange your appointment directly with MedEsthec. Consultations by appointment only.",
        medesthecButton: "Contact MedEsthec",
        appointmentNotice: "By appointment only · KVG accepted",
        appointmentOnly: "Consultations by appointment only",
        byArrangement: "By arrangement",
        urology: "Urology",
      }
    : {
        aboutTitle: "Über die Praxis",
        facilitiesTitle: "Medizinische Ausstattung & Praxislabor",
        spectrumTitle: "Leistungsspektrum & Spezialdisziplinen",
        journeyTitle: "Ablauf & Patientenaufnahme",
        insuranceTitle: "Krankenkassen (KVG) & Abrechnung",
        transitTitle: "Anreise, Parkplätze & Barrierefreiheit",
        publicTransit: "Öffentlicher Verkehr",
        drivingParking: "Anfahrt & Parkmöglichkeiten",
        accessibility: "Barrierefreiheit",
        faqTitle: "Häufige Fragen zu diesem Standort",
        bookTitle: "Termin buchen",
        bookSubtitle:
          "Buchen Sie Ihren Termin online oder telefonisch. Sprechstunde nur mit Termin.",
        bookButton: "Jetzt online buchen",
        medesthecSubtitle:
          "Ihren Termin vereinbaren Sie direkt bei MedEsthec. Sprechstunde nur mit Termin.",
        medesthecButton: "Kontakt MedEsthec",
        appointmentNotice: "Sprechstunde nur mit Termin · KVG Grundversicherung",
        appointmentOnly: "Sprechstunde nur mit Termin",
        byArrangement: "Nach Vereinbarung",
        urology: "Urologie",
      };

  return (
    <div className="min-h-screen">
      <JsonLd data={clinicSchema(clinic, locale)} />
      {profile?.faqs && profile.faqs.length > 0 && (
        <JsonLd data={faqPageSchema(profile.faqs)} />
      )}
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: "Home", path: "" },
          { name: t("hero.badge"), path: "/clinics" },
          { name: clinic.name, path: `/clinics/${clinic.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 text-sm font-semibold rounded-full bg-white dark:bg-surface-dark-dim text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-500/30">
              {clinic.city}
            </span>
            {clinic.isComingSoon && (
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400">
                {t("detail.comingSoon")}
              </span>
            )}
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              {isMedEsthec ? ui.appointmentOnly : ui.appointmentNotice}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-4">
            {profile?.name ?? clinic.name}
          </h1>
          <p className="text-xl text-text-secondary dark:text-text-dark-secondary max-w-3xl mb-6 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-5 text-sm text-text-muted dark:text-text-dark-muted">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary-500" />
              {clinic.address}, {clinic.zip} {clinic.city}
            </span>
            <a
              href={`tel:${clinic.phone}`}
              className="flex items-center gap-1.5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary-500" />
              {clinic.phone}
            </a>
            {clinic.urologyPhone && (
            <a
              href={`tel:${clinic.urologyPhone}`}
              className="flex items-center gap-1.5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary-500" />
              {clinic.urologyPhone} ({ui.urology})
            </a>
            )}
            <a
              href={`mailto:${clinic.email}`}
              className="flex items-center gap-1.5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <Mail className="w-4 h-4 text-primary-500" />
              {clinic.email}
            </a>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left 2 cols: Rich medical content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Overview / About */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2.5">
                  <ShieldCheck className="w-6 h-6 text-primary-500" />
                  {ui.aboutTitle}
                </h2>
                <p className="text-base text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {overview}
                </p>
              </div>

              {/* Medical Facilities & Equipment */}
              {profile?.facilitiesAndEquipment && profile.facilitiesAndEquipment.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6 flex items-center gap-2.5">
                    <Sparkles className="w-6 h-6 text-primary-500" />
                    {ui.facilitiesTitle}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {profile.facilitiesAndEquipment.map((facility) => (
                      <div
                        key={facility}
                        className="flex items-start gap-3 p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark"
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm font-medium text-text-secondary dark:text-text-dark-secondary">
                          {facility}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Medical Spectrum & Treatments */}
              {profile?.medicalSpectrum && profile.medicalSpectrum.length > 0 ? (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6 flex items-center gap-2.5">
                    <Stethoscope className="w-6 h-6 text-primary-500" />
                    {ui.spectrumTitle}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {profile.medicalSpectrum.map((spec) => (
                      <div
                        key={spec.title}
                        className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark"
                      >
                        <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-2 text-base">
                          {spec.title}
                        </h3>
                        <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                          {spec.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Fallback services pill list */
                <div>
                  <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-4">
                    {t("detail.services")}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {clinic.services.map((service) => (
                      <span
                        key={service}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full bg-primary-50 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/30 text-primary-700 dark:text-primary-300"
                        style={{ borderColor: clinic.accentColor + "40" }}
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        {term(service)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Patient Journey & Insurance Cards */}
              <div className="grid sm:grid-cols-2 gap-6">
                {profile?.patientJourney && (
                  <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-3 flex items-center gap-2 text-base">
                      <FileText className="w-5 h-5 text-primary-500" />
                      {ui.journeyTitle}
                    </h3>
                    <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                      {profile.patientJourney}
                    </p>
                  </div>
                )}
                {profile?.insuranceAndBilling && (
                  <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-3 flex items-center gap-2 text-base">
                      <ShieldCheck className="w-5 h-5 text-emerald-500" />
                      {ui.insuranceTitle}
                    </h3>
                    <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                      {profile.insuranceAndBilling}
                    </p>
                  </div>
                )}
              </div>

              {/* Transit & Parking */}
              {profile?.transitAndArrival && (
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-500" />
                    {ui.transitTitle}
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                      <Bus className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-text-primary dark:text-text-dark-primary block">
                          {ui.publicTransit}:
                        </strong>
                        {profile.transitAndArrival.publicTransit}
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                      <Car className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-text-primary dark:text-text-dark-primary block">
                          {ui.drivingParking}:
                        </strong>
                        {profile.transitAndArrival.drivingAndParking}
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                      <Accessibility className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-text-primary dark:text-text-dark-primary block">
                          {ui.accessibility}:
                        </strong>
                        {profile.transitAndArrival.accessibility}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FAQs Accordion */}
              {profile?.faqs && profile.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6 flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary-500" />
                    {ui.faqTitle}
                  </h2>
                  <div className="space-y-3">
                    {profile.faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-2xl border border-border-light dark:border-border-dark bg-surface-dim dark:bg-surface-dark-dim overflow-hidden transition-all duration-200"
                      >
                        <summary className="flex items-center justify-between p-5 font-semibold text-text-primary dark:text-text-dark-primary cursor-pointer list-none select-none hover:text-primary-600 dark:hover:text-primary-400">
                          <span className="text-base">{faq.question}</span>
                          <ChevronDown className="w-5 h-5 text-text-muted transition-transform duration-200 group-open:rotate-180 flex-shrink-0 ml-4" />
                        </summary>
                        <div className="px-5 pb-5 text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed border-t border-border-light/60 dark:border-border-dark/60 pt-4">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* Opening hours */}
              {clinic.openingHours.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-500" />
                  {t("detail.openingHours")}
                </h2>
                <div className="rounded-2xl border border-border-light dark:border-border-dark overflow-hidden">
                  {clinic.openingHours.map((hours) => (
                    <div
                      key={hours.day}
                      className="flex justify-between items-center px-5 py-3 border-b border-border-light dark:border-border-dark last:border-0 odd:bg-surface-dim dark:odd:bg-surface-dark-dim"
                    >
                      <span className="text-sm font-medium text-text-secondary dark:text-text-dark-secondary w-28">
                        {tc(`days.${hours.day}` as Parameters<typeof tc>[0])}
                      </span>
                      {hours.isClosed ? (
                        <span className="text-sm text-rose-500 font-medium">
                          {t("detail.closed")}
                        </span>
                      ) : (
                        <span className="text-sm font-medium text-text-primary dark:text-text-dark-primary">
                          {hours.byArrangement
                            ? ui.byArrangement
                            : (hours.blocks ?? [hours]).map((b) => `${b.open} – ${b.close}`).join(" / ")}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm font-medium text-text-secondary dark:text-text-dark-secondary">
                  {ui.appointmentOnly}
                </p>
              </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Appointment Booking Box: only where an appointment can really be booked */}
              {(isMedEsthec || isPractice) && (
              <div className="p-6 rounded-3xl bg-gradient-to-br from-primary-600 to-teal-700 text-white shadow-elevated">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{ui.bookTitle}</h3>
                <p className="text-sm text-white/80 mb-6">{isMedEsthec ? ui.medesthecSubtitle : ui.bookSubtitle}</p>
                {isMedEsthec ? (
                  <a
                    href={MEDESTHEC_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 px-4 rounded-xl bg-white text-primary-700 font-semibold text-center text-sm shadow hover:bg-primary-50 transition-colors"
                  >
                    {ui.medesthecButton}
                  </a>
                ) : (
                  <Link
                    href={`/${locale}/book-appointment`}
                    className="block w-full py-3 px-4 rounded-xl bg-white text-primary-700 font-semibold text-center text-sm shadow hover:bg-primary-50 transition-colors"
                  >
                    {ui.bookButton}
                  </Link>
                )}
                <div className="mt-4 pt-4 border-t border-white/20 text-xs text-white/70 flex items-center justify-between">
                  {!isMedEsthec && <span>{isEn ? "KVG accepted" : "KVG anerkannt"}</span>}
                  <span>{isEn ? "By appointment only" : "Nur mit Termin"}</span>
                </div>
              </div>
              )}

              {/* Contact info */}
              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card">
                <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4">
                  {t("detail.contactInfo")}
                </h3>
                <div className="space-y-3 text-sm">
                  <a
                    href={`tel:${clinic.phone}`}
                    className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {clinic.phone}
                  </a>
                  {clinic.urologyPhone && (
                  <a
                    href={`tel:${clinic.urologyPhone}`}
                    className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {clinic.urologyPhone} ({ui.urology})
                  </a>
                  )}
                  <a
                    href={`mailto:${clinic.email}`}
                    className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {clinic.email}
                  </a>
                  {clinic.website !== "#" && (
                    <a
                      href={clinic.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      <Globe className="w-4 h-4 text-primary-500 flex-shrink-0" />
                      {t("detail.visitWebsite")}
                    </a>
                  )}
                  <div className="flex items-start gap-3 text-text-secondary dark:text-text-dark-secondary">
                    <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span>
                      {clinic.address}
                      <br />
                      {clinic.zip} {clinic.city}, {clinic.country}
                    </span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full ${
                      clinic.isComingSoon
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        clinic.isComingSoon ? "bg-amber-500" : "bg-emerald-500"
                      }`}
                    />
                    {clinic.isComingSoon
                      ? t("detail.openingSoon")
                      : t("detail.currentlyActive")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors at this clinic */}
      {clinicDoctors.length > 0 && (
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim">
          <div className="container-wide">
            <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-8">
              {t("detail.doctorsHere")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {clinicDoctors.map((doctor) => (
                <Link
                  key={doctor.id}
                  href={`/team/${doctor.slug}`}
                  className="block p-5 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-emerald-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                    {getInitials(doctor.name)}
                  </div>
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm leading-tight">
                    {doctor.name}
                  </p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">
                    {term(doctor.specialty)}
                  </p>
                  {(() => {
                    const avail = doctor.availability;
                    let cls = "bg-gray-100 text-gray-500";
                    if (avail === "available")
                      cls =
                        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400";
                    else if (avail === "limited") cls = "bg-amber-100 text-amber-700";
                    return (
                      <span
                        className={`inline-block mt-2 px-2 py-0.5 text-[10px] font-semibold rounded-full ${cls}`}
                      >
                        {tc(avail)}
                      </span>
                    );
                  })()}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other clinics */}
      <section className="py-16 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6">
            {t("detail.otherLocations")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherClinics.map((other) => (
              <Link
                key={other.id}
                href={`/clinics/${other.slug}`}
                className="group flex items-center gap-4 p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-dim dark:bg-surface-dark-dim hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-card transition-all"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0"
                  style={{ backgroundColor: other.accentColor }}
                >
                  {other.shortName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm">
                    {other.shortName}
                  </p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted">
                    {other.city}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-text-muted dark:text-text-dark-muted group-hover:text-primary-500 transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
