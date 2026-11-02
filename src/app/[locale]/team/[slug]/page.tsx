import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Phone,
  Mail,
  GraduationCap,
  BadgeCheck,
  Building2,
  MapPin,
  ArrowRight,
  Globe,
  ShieldCheck,
  Award,
  HelpCircle,
  CheckCircle2,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import { clinics } from "@/data/clinics";
import { doctorProfiles } from "@/data/doctorProfiles";
import { JsonLd, doctorSchema, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

const doctorMetaOverrides: Record<
  string,
  {
    de: { title: string; description: string; keywords: string[] };
    en: { title: string; description: string; keywords: string[] };
  }
> = {
  abuawad: {
    de: {
      title: "Dipl. Arzt Awad Abuawad – Hausarzt Altstetten",
      description:
        "Dipl. Arzt Awad Abuawad: Praxenleitung & Hausarzt in Zürich Altstetten, Dübendorf & Winterthur. Notfall ohne Termin. KVG anerkannt.",
      keywords: [
        "Awad Abuawad",
        "Abuawad Awad",
        "Dr Abuawad",
        "الدكتور عواد",
        "Dr Awad",
        "Hausarzt Altstetten",
        "Hausarzt Dübendorf",
        "Arzt Arabisch Zürich",
        "طبيب عربي في سويسرا",
      ],
    },
    en: {
      title: "Dr. Awad Abuawad – Family Doctor Zurich",
      description:
        "Dr. Awad Abuawad: Medical Director & Family Doctor in Zurich Altstetten, Dübendorf & Winterthur. Walk-in urgent care. Basic insurance.",
      keywords: [
        "Awad Abuawad",
        "Dr Abuawad",
        "Family doctor Zurich",
        "GP Dübendorf",
        "Walk-in clinic Zurich",
        "Arabic doctor Switzerland",
        "English speaking GP Zurich",
      ],
    },
  },
  rodriguez: {
    de: {
      title: "Dr. med. Saskia Rodriguez – Hausärztin Seefeld",
      description:
        "Dr. med. (RO) Saskia Rodriguez: Hausärztin bei Praxen Jerumed in Zürich Seefeld & Altstetten. Frauengesundheit, Vorsorge & Prävention.",
      keywords: [
        "Saskia Rodriguez",
        "Dr Rodriguez",
        "Frau Dr Rodriguez",
        "Doctora Rodriguez",
        "Saskia Rodriguez Dübendorf",
        "Hausarzt Seefeld",
        "Doctora en Zurich",
        "Hausärztin Zürich",
      ],
    },
    en: {
      title: "Dr. Saskia Rodriguez – Family Doctor Zurich",
      description:
        "Dr. med. (RO) Saskia Rodriguez: English & Spanish speaking family doctor in Zurich Seefeld & Altstetten. Women's health & check-ups.",
      keywords: [
        "Saskia Rodriguez",
        "Dr Rodriguez",
        "English speaking doctor Zurich",
        "Female doctor Zurich",
        "Family doctor Seefeld",
        "Doctora en Zurich",
        "GP Zurich",
      ],
    },
  },
  zahran: {
    de: {
      title: "Dr. med. Amin Zahran – Hausarzt Winterthur",
      description:
        "Dr. med. Amin Zahran: Facharzt für Allgemeinmedizin & Lehrarzt in der Hausarztpraxis Winterthur sowie Praxis Felsenau in Wald ZH.",
      keywords: [
        "Amin Zahran",
        "Zahran Amin",
        "Dr Zahran",
        "Dr Amin Zahran",
        "Dr Zahran Winterthur",
        "Amin Zahran Winterthur",
        "Arzt Wald ZH",
        "Praxis Felsenau Wald",
      ],
    },
    en: {
      title: "Dr. Amin Zahran – General Practitioner",
      description:
        "Dr. med. Amin Zahran: Board-certified GP and academic teaching doctor at Hausarztpraxis Winterthur & Praxis Felsenau Wald ZH. KVG.",
      keywords: [
        "Amin Zahran",
        "Dr Zahran",
        "Family doctor Winterthur",
        "General practitioner Winterthur",
        "GP Wald ZH",
        "English speaking doctor Winterthur",
      ],
    },
  },
  alsaaydeh: {
    de: {
      title: "Dr. med. Jamil Alsaaydeh – Urologe Zug",
      description:
        "Dr. med. Jamil Alsaaydeh: Facharzt für Urologie & Belegarzt am UroHealth Center Zug sowie in Dübendorf. Vorsorge, Nierensteine & KVG.",
      keywords: [
        "Jamil Alsaaydeh",
        "Dr med Jamil Alsaaydeh",
        "Urologe Dübendorf",
        "Urologe Zug",
        "Praxis für Urologie",
        "Dr Jamil Winterthur",
        "UroHealth",
      ],
    },
    en: {
      title: "Dr. Jamil Alsaaydeh – Urologist Zug & Zurich",
      description:
        "Dr. med. Jamil Alsaaydeh: Specialist urologist at UroHealth Center Zug and in Dübendorf. Prostate health, kidney stones & vasectomy.",
      keywords: [
        "Jamil Alsaaydeh",
        "Dr Jamil Alsaaydeh",
        "Urologist Zug",
        "Urologist Dübendorf",
        "Urologist Zurich",
        "UroHealth Zug",
        "English speaking urologist Switzerland",
      ],
    },
  },
  kassar: {
    de: {
      title: "PD Dr. Mohammad Kassar – Kardiologe Altstetten",
      description:
        "PD Dr. med. Mohammad Kassar: Kardiologe FMH & Innere Medizin an der Badenerstrasse 621 in Zürich Altstetten. Herzabklärungen & EKG.",
      keywords: [
        "Mohammad Kassar",
        "Dr Kassar",
        "Mohammed Kassar",
        "Kardiologe Altstetten",
        "Facharzt Kardiologie Zürich",
        "Herzuntersuchung Altstetten",
      ],
    },
    en: {
      title: "PD Dr. Mohammad Kassar – Cardiologist Zurich",
      description:
        "PD Dr. med. Mohammad Kassar: Renowned FMH cardiologist & internal medicine physician in Zurich Altstetten. Cardiac care & ECG tests.",
      keywords: [
        "Mohammad Kassar",
        "Dr Kassar",
        "Cardiologist Zurich",
        "Heart specialist Altstetten",
        "Internal medicine Zurich",
        "English speaking cardiologist Zurich",
      ],
    },
  },
  bachtsetzis: {
    de: {
      title: "Dr. Christos Bachtsetzis – Longevity Medizin",
      description:
        "Dr. med. (CY) Christos Bachtsetzis: Spezialist für Allgemeinmedizin, Longevity-Medizin, IV-Infusionen und Biohacking in Zürich & Dübendorf.",
      keywords: [
        "Christos Bachtsetzis",
        "Chris Bachtsetzis",
        "Longevity Medizin Zürich",
        "Biohacking Schweiz",
        "Präventivmedizin Dübendorf",
      ],
    },
    en: {
      title: "Dr. Christos Bachtsetzis – Longevity Zurich",
      description:
        "Dr. med. (CY) Christos Bachtsetzis: Specialist in general medicine, longevity therapies, biohacking and IV nutrition in Zurich.",
      keywords: [
        "Christos Bachtsetzis",
        "Chris Bachtsetzis",
        "Longevity medicine Zurich",
        "Biohacking Switzerland",
        "Preventive medicine Zurich",
        "IV therapy Zurich",
      ],
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale?: string }>;
}): Promise<Metadata> {
  const { slug, locale = "de" } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return { title: "Doctor" };
  const loc = locale === "en" ? "en" : "de";
  const override = doctorMetaOverrides[doctor.id]?.[loc];
  const title = override?.title ?? doctor.name;
  const description = override?.description ?? doctor.bio;
  const keywords =
    override?.keywords ?? [doctor.name, doctor.specialty, "Hausarzt", "Praxen Jerumed"];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | Jerumed`,
      description,
      images: doctor.image
        ? [{ url: doctor.image, width: 800, height: 1000 }]
        : [{ url: "/praxen-jerumed.png" }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/team/${slug}`,
      languages: {
        de: `https://praxen-jerumed.ch/de/team/${slug}`,
        "de-CH": `https://praxen-jerumed.ch/de/team/${slug}`,
        en: `https://praxen-jerumed.ch/en/team/${slug}`,
        "x-default": `https://praxen-jerumed.ch/de/team/${slug}`,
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

const availabilityCls = {
  available: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
  limited: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
  unavailable: "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400",
};

export default async function DoctorPage({
  params,
}: {
  readonly params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const isEn = locale === "en";
  const locKey = isEn ? "en" : "de";
  const profile = doctorProfiles[doctor.id]?.[locKey];

  const t = await getTranslations("team.profile");
  const td = await getTranslations("doctors");

  const titleMap: Record<string, string> = {
    abuawad: td("abuawad.title"),
    rodriguez: td("rodriguez.title"),
    kassar: td("kassar.title"),
    zahran: td("zahran.title"),
    alsaaydeh: td("alsaaydeh.title"),
    bachtsetzis: td("bachtsetzis.title"),
  };
  const bioMap: Record<string, string> = {
    abuawad: td("abuawad.bio"),
    rodriguez: td("rodriguez.bio"),
    kassar: td("kassar.bio"),
    zahran: td("zahran.bio"),
    alsaaydeh: td("alsaaydeh.bio"),
    bachtsetzis: td("bachtsetzis.bio"),
  };
  const specialtyMap: Record<string, string> = {
    abuawad: td("abuawad.specialty"),
    rodriguez: td("rodriguez.specialty"),
    kassar: td("kassar.specialty"),
    zahran: td("zahran.specialty"),
    alsaaydeh: td("alsaaydeh.specialty"),
    bachtsetzis: td("bachtsetzis.specialty"),
  };

  const availLabel = t(doctor.availability as "available" | "limited" | "unavailable");
  const availCls = availabilityCls[doctor.availability] ?? availabilityCls.available;

  const doctorName = profile?.name ?? doctor.name;
  const doctorTitle = profile ? `${profile.shortTitle}` : (titleMap[doctor.id] ?? doctor.title);
  const doctorRole = profile?.role ?? "";
  const doctorBio = profile?.bio ?? (bioMap[doctor.id] ?? doctor.bio);
  const doctorSpecialty = profile?.specialty ?? (specialtyMap[doctor.id] ?? doctor.specialty);
  const doctorLanguages = profile?.languages ?? doctor.languages;

  const practicesClinics = doctor.clinicIds
    .map((id) => clinics.find((c) => c.id === id))
    .filter((c): c is (typeof clinics)[number] => c !== undefined);
  const otherDoctors = doctors
    .filter((d) => d.id !== doctor.id && d.specialty === doctor.specialty)
    .slice(0, 3);
  const fallbackDoctors = doctors.filter((d) => d.id !== doctor.id).slice(0, 3);
  const relatedDoctors = otherDoctors.length > 0 ? otherDoctors : fallbackDoctors;

  // Bilingual UI labels for rich sections
  const ui = isEn
    ? {
        philosophyTitle: "Medical Philosophy & Patient Approach",
        aboutTitle: "Biography & Medical Background",
        competenciesTitle: "Core Competencies & Treatment Spectrum",
        qualificationsTitle: "Qualifications & Clinical Background",
        educationTitle: "Medical Education & Training",
        certificationsTitle: "Certifications & Specialist Diplomas",
        membershipsTitle: "Professional Memberships & Societies",
        faqTitle: "Frequently Asked Questions",
        bookTitle: "Book an Appointment",
        bookSubtitle: "Schedule a consultation with this specialist online or by phone.",
        bookButton: "Book Online Now",
        phoneLabel: "Telephone",
        emailLabel: "Email",
      }
    : {
        philosophyTitle: "Medizinisches Leitbild & Behandlungsphilosophie",
        aboutTitle: "Werdegang & Ärztliche Tätigkeit",
        competenciesTitle: "Schwerpunkte & Behandlungsspektrum",
        qualificationsTitle: "Qualifikationen & Klinischer Werdegang",
        educationTitle: "Ausbildung & Weiterbildung",
        certificationsTitle: "Diplome & Fähigkeitsausweise",
        membershipsTitle: "Mitgliedschaften & Fachgesellschaften",
        faqTitle: "Häufige Fragen von Patientinnen & Patienten",
        bookTitle: "Termin buchen",
        bookSubtitle: "Vereinbaren Sie eine persönliche Sprechstunde online oder telefonisch.",
        bookButton: "Jetzt online buchen",
        phoneLabel: "Telefon",
        emailLabel: "E-Mail",
      };

  return (
    <div className="min-h-screen">
      <JsonLd
        data={doctorSchema(doctor, locale, {
          title: doctorRole ? `${doctorTitle} – ${doctorRole}` : doctorTitle,
          specialty: doctorSpecialty,
          bio: doctorBio,
          languages: doctorLanguages,
        })}
      />
      {profile?.faqs && profile.faqs.length > 0 && (
        <JsonLd data={faqPageSchema(profile.faqs)} />
      )}
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: "Home", path: "" },
          { name: "Team", path: "/team" },
          { name: doctorName, path: `/team/${doctor.slug}` },
        ])}
      />

      {/* Profile hero */}
      <section className="gradient-hero py-16 lg:py-24">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-10 items-start">
            {/* Photo */}
            <div className="md:col-span-1 flex flex-col items-center">
              <div className="relative w-48 md:w-full max-w-[280px] aspect-[4/5] rounded-3xl overflow-hidden shadow-elevated bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30">
                {doctor.image ? (
                  <Image
                    src={doctor.image}
                    alt={`Profilfoto – ${doctorName}, ${doctorTitle}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 192px, 280px"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl font-bold text-primary-600">
                    {getInitials(doctorName)}
                  </div>
                )}
                <span
                  className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 text-xs font-semibold rounded-full border border-white/50 whitespace-nowrap ${availCls}`}
                >
                  {availLabel}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-2 pt-4">
              <h1 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mb-1">
                {doctorName}
              </h1>
              <p className="text-lg font-medium text-primary-600 dark:text-primary-400 mb-1">
                {doctorTitle}
              </p>
              {doctorRole && (
                <p className="text-sm text-text-secondary dark:text-text-dark-secondary italic mb-4">
                  {doctorRole}
                </p>
              )}

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-500/10 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6">
                <ShieldCheck className="w-4 h-4 text-primary-500" />
                {doctorSpecialty}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-center">
                  <p className="text-2xl font-bold gradient-text">{doctorLanguages.length}</p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted">{t("languages")}</p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-center">
                  <p className="text-2xl font-bold gradient-text">{practicesClinics.length}</p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted">{t("clinics")}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {doctorLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-text-secondary dark:text-text-dark-secondary"
                  >
                    <Globe className="w-3 h-3 text-primary-500" />
                    {lang}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href={`tel:${doctor.phone}`}
                  className="flex items-center gap-2 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary-500" />
                  {doctor.phone}
                </a>
                <a
                  href={`mailto:${doctor.email}`}
                  className="flex items-center gap-2 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary-500" />
                  {doctor.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left 2 Cols: Rich Medical Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Philosophy Quote Box */}
              {profile?.philosophy && (
                <div className="relative p-8 rounded-3xl bg-gradient-to-br from-primary-50 via-emerald-50/50 to-teal-50 dark:from-primary-500/10 dark:via-emerald-500/5 dark:to-teal-500/10 border border-primary-100 dark:border-primary-500/20 shadow-sm">
                  <div className="text-5xl text-primary-300 dark:text-primary-700 font-serif leading-none mb-2">
                    &ldquo;
                  </div>
                  <h2 className="text-base font-semibold text-primary-900 dark:text-primary-200 mb-2">
                    {ui.philosophyTitle}
                  </h2>
                  <p className="text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed italic">
                    {profile.philosophy}
                  </p>
                </div>
              )}

              {/* Biography Section */}
              <div className="p-8 rounded-3xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2.5">
                  <ShieldCheck className="w-6 h-6 text-primary-500" />
                  {ui.aboutTitle}
                </h2>
                <p className="text-base text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                  {doctorBio}
                </p>
              </div>

              {/* Core Competencies */}
              {profile?.competencies && profile.competencies.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6 flex items-center gap-2.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    {ui.competenciesTitle}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {profile.competencies.map((comp) => (
                      <div
                        key={comp}
                        className="flex items-start gap-3 p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm font-medium text-text-secondary dark:text-text-dark-secondary">
                          {comp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education, Certifications & Memberships */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6 flex items-center gap-2.5">
                  <GraduationCap className="w-6 h-6 text-primary-500" />
                  {ui.qualificationsTitle}
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Education */}
                  <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-primary-500" />
                      {ui.educationTitle}
                    </h3>
                    <div className="space-y-3">
                      {(profile?.education ?? doctor.education).map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-text-secondary dark:text-text-dark-secondary"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                      <BadgeCheck className="w-5 h-5 text-emerald-500" />
                      {ui.certificationsTitle}
                    </h3>
                    <div className="space-y-3">
                      {(profile?.certifications ?? doctor.certifications).map((cert) => (
                        <div
                          key={cert}
                          className="flex items-start gap-2.5 text-sm text-text-secondary dark:text-text-dark-secondary"
                        >
                          <BadgeCheck className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Professional Memberships */}
                {profile?.memberships && profile.memberships.length > 0 && (
                  <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary-500" />
                      {ui.membershipsTitle}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {profile.memberships.map((mem) => (
                        <div
                          key={mem}
                          className="flex items-center gap-2.5 text-sm text-text-secondary dark:text-text-dark-secondary"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                          <span>{mem}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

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
            </div>

            {/* Right 1 Col: Sidebar */}
            <div className="space-y-6">
              {/* Appointment Booking Box */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-primary-600 to-teal-700 text-white shadow-elevated">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{ui.bookTitle}</h3>
                <p className="text-sm text-white/80 mb-6">{ui.bookSubtitle}</p>
                <Link
                  href="/book-appointment"
                  className="block w-full py-3 px-4 rounded-xl bg-white text-primary-700 font-semibold text-center text-sm shadow hover:bg-primary-50 transition-colors"
                >
                  {ui.bookButton}
                </Link>
                <div className="mt-4 pt-4 border-t border-white/20 text-xs text-white/70 flex items-center justify-between">
                  <span>KVG anerkannt</span>
                  <span>Walk-in ohne Termin</span>
                </div>
              </div>

              {/* Practicing Clinics */}
              {practicesClinics.length > 0 && (
                <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card">
                  <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary-500" />
                    {t("practicesAt")}
                  </h3>
                  <div className="space-y-3">
                    {practicesClinics.map((clinic) => (
                      <Link
                        key={clinic.id}
                        href={`/clinics/${clinic.slug}`}
                        className="group block p-3.5 rounded-xl bg-surface-dim dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-primary-300 dark:hover:border-primary-700 transition-all"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: clinic.accentColor }}
                          />
                          <p className="font-medium text-text-primary dark:text-text-dark-primary text-sm group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {clinic.shortName}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-text-muted dark:text-text-dark-muted">
                          <MapPin className="w-3 h-3 text-primary-500" />
                          {clinic.address}, {clinic.city}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct Contact Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card">
                <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Direct Contact" : "Direkter Kontakt"}
                </h3>
                <div className="space-y-3 text-sm">
                  <a
                    href={`tel:${doctor.phone}`}
                    className="flex items-center gap-2.5 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>{doctor.phone}</span>
                  </a>
                  <a
                    href={`mailto:${doctor.email}`}
                    className="flex items-center gap-2.5 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span className="truncate">{doctor.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other doctors */}
      {relatedDoctors.length > 0 && (
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim">
          <div className="container-wide">
            <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6">
              {t("otherSpecialists")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDoctors.map((d) => (
                <Link
                  key={d.id}
                  href={`/team/${d.slug}`}
                  className="group flex items-center gap-4 p-5 rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-card transition-all"
                >
                  <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 flex-shrink-0">
                    {d.image ? (
                      <Image
                        src={d.image}
                        alt={`Profilfoto – ${d.name}`}
                        fill
                        className="object-cover object-top"
                        sizes="48px"
                      />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center text-sm font-bold text-primary-600">
                        {getInitials(d.name)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm leading-tight">
                      {d.name}
                    </p>
                    <p className="text-xs text-text-muted dark:text-text-dark-muted mt-0.5">
                      {specialtyMap[d.id] ?? d.specialty}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary-500 transition-colors flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
