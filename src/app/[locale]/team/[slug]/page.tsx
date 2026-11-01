import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Phone, Mail, GraduationCap, BadgeCheck, Building2, MapPin, ArrowRight, Globe } from "lucide-react";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import { clinics } from "@/data/clinics";
import { JsonLd, doctorSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

const doctorMetaOverrides: Record<string, {
  de: { title: string; description: string; keywords: string[] };
  en: { title: string; description: string; keywords: string[] };
}> = {
  abuawad: {
    de: {
      title: "Dipl. Arzt Awad Abuawad – Hausarzt & Praxenleitung Altstetten & Dübendorf | طبيب عام عربي",
      description: "Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH): Leitender Arzt bei Praxen Jerumed in Zürich Altstetten, Dübendorf und Winterthur. Hausärztliche Grundversorgung, Notfall ohne Termin & mehrsprachige Betreuung.",
      keywords: ["Awad Abuawad", "Abuawad Awad", "Dr Abuawad", "الدكتور عواد", "Dr Awad", "Hausarzt Altstetten", "Hausarzt Dübendorf", "Arzt Arabisch Zürich", "طبيب عربي في سويسرا"]
    },
    en: {
      title: "Dipl. Arzt Awad Abuawad – Family Doctor & Medical Director Altstetten & Dübendorf | طبيب عام عربي",
      description: "Dipl. Arzt Awad Abuawad (FMH General Medicine): Medical Director at Praxen Jerumed in Zurich Altstetten, Dübendorf & Winterthur. Primary care, walk-in urgent care & multilingual medical consultations.",
      keywords: ["Awad Abuawad", "Dr Abuawad", "Family doctor Zurich", "GP Dübendorf", "Walk-in clinic Zurich", "Arabic doctor Switzerland", "English speaking GP Zurich"]
    }
  },
  rodriguez: {
    de: {
      title: "Dr. med. (RO) Saskia Rodriguez – Hausärztin Seefeld & Altstetten | Doctora en Zúrich",
      description: "Dr. med. (RO) Saskia Rodriguez: Hausärztin bei Praxen Jerumed in Zürich Seefeld und Altstetten. Frauengesundheit, Präventivmedizin & mehrsprachige Sprechstunden (Spanisch, Deutsch, Englisch).",
      keywords: ["Saskia Rodriguez", "Dr Rodriguez", "Frau Dr Rodriguez", "Doctora Rodriguez", "Saskia Rodriguez Dübendorf", "Hausarzt Seefeld", "Doctora en Zurich", "Hausärztin Zürich"]
    },
    en: {
      title: "Dr. med. (RO) Saskia Rodriguez – Family Doctor Zurich Seefeld & Altstetten | Doctora en Zúrich",
      description: "Dr. med. (RO) Saskia Rodriguez: English and Spanish speaking family physician at Praxen Jerumed in Zurich Seefeld & Altstetten. Women's health, preventive check-ups & primary healthcare.",
      keywords: ["Saskia Rodriguez", "Dr Rodriguez", "English speaking doctor Zurich", "Female doctor Zurich", "Family doctor Seefeld", "Doctora en Zurich", "GP Zurich"]
    }
  },
  zahran: {
    de: {
      title: "Dr. med. Amin Zahran – Facharzt für Allgemeinmedizin & Lehrarzt Winterthur & Wald",
      description: "Dr. med. Amin Zahran (Facharzt Allgemeinmedizin & Lehrarzt): Ärztliche Betreuung in der Hausarztpraxis Winterthur (Eichgutpraxis) und Praxis Felsenau in Wald ZH.",
      keywords: ["Amin Zahran", "Zahran Amin", "Dr Zahran", "Dr Amin Zahran", "Dr Zahran Winterthur", "Amin Zahran Winterthur", "Arzt Wald ZH", "Praxis Felsenau Wald"]
    },
    en: {
      title: "Dr. med. Amin Zahran – General Practitioner & Academic Teaching Physician Winterthur & Wald",
      description: "Dr. med. Amin Zahran: Board-certified specialist in general medicine and academic teaching physician at Hausarztpraxis Winterthur and Praxis Felsenau in Wald ZH.",
      keywords: ["Amin Zahran", "Dr Zahran", "Family doctor Winterthur", "General practitioner Winterthur", "GP Wald ZH", "English speaking doctor Winterthur"]
    }
  },
  alsaaydeh: {
    de: {
      title: "Dr. med. Jamil Alsaaydeh – Facharzt für Urologie & Belegarzt Zug & Dübendorf",
      description: "Dr. med. Jamil Alsaaydeh (Facharzt für Urologie & Kinderurologie): Praxis für Urologie am UroHealth Center Zug und in Dübendorf. Vorsorge, Prostata, Nierensteine.",
      keywords: ["Jamil Alsaaydeh", "Dr med Jamil Alsaaydeh", "Urologe Dübendorf", "Urologe Zug", "Praxis für Urologie", "Dr Jamil Winterthur", "UroHealth"]
    },
    en: {
      title: "Dr. med. Jamil Alsaaydeh – Urology Specialist & Attending Physician Zug & Dübendorf",
      description: "Dr. med. Jamil Alsaaydeh (FMH Urologist & Pediatric Urology): Specialized urological care at UroHealth Center Zug and in Dübendorf. Prostate health, kidney stones, bladder health.",
      keywords: ["Jamil Alsaaydeh", "Dr Jamil Alsaaydeh", "Urologist Zug", "Urologist Dübendorf", "Urologist Zurich", "UroHealth Zug", "English speaking urologist Switzerland"]
    }
  },
  kassar: {
    de: {
      title: "PD Dr. med. Mohammad Kassar – Facharzt Kardiologie FMH & Innere Medizin Altstetten",
      description: "PD Dr. med. Mohammad Kassar: Kardiologe FMH & Facharzt für Allgemeine Innere Medizin in Zürich Altstetten (Badenerstrasse 621). Herzuntersuchungen, EKG, Hypertonie.",
      keywords: ["Mohammad Kassar", "Dr Kassar", "Mohammed Kassar", "Kardiologe Altstetten", "Facharzt Kardiologie Zürich", "Herzuntersuchung Altstetten"]
    },
    en: {
      title: "PD Dr. med. Mohammad Kassar – Cardiologist & Internal Medicine Specialist Zurich Altstetten",
      description: "PD Dr. med. Mohammad Kassar: Renowned FMH Cardiologist & General Internal Medicine specialist in Zurich Altstetten (Badenerstrasse 621). Cardiac evaluations, ECG & hypertension care.",
      keywords: ["Mohammad Kassar", "Dr Kassar", "Cardiologist Zurich", "Heart specialist Altstetten", "Internal medicine Zurich", "English speaking cardiologist Zurich"]
    }
  },
  bachtsetzis: {
    de: {
      title: "Dr. med. (CY) Christos Bachtsetzis – Longevity Medizin, Biohacking & Prävention",
      description: "Dr. med. (CY) Christos Sergios Bachtsetzis: Spezialist für Allgemeinmedizin, Longevity-Medizin, IV-Infusionen und Biohacking in Zürich Seefeld und Dübendorf.",
      keywords: ["Christos Bachtsetzis", "Chris Bachtsetzis", "Longevity Medizin Zürich", "Biohacking Schweiz", "Präventivmedizin Dübendorf"]
    },
    en: {
      title: "Dr. med. (CY) Christos Bachtsetzis – Longevity Medicine, Biohacking & Prevention Zurich",
      description: "Dr. med. (CY) Christos Sergios Bachtsetzis: Specialist in general medicine, longevity medicine, IV infusions, and biohacking in Zurich Seefeld and Dübendorf.",
      keywords: ["Christos Bachtsetzis", "Chris Bachtsetzis", "Longevity medicine Zurich", "Biohacking Switzerland", "Preventive medicine Zurich", "IV therapy Zurich"]
    }
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale?: string }> }): Promise<Metadata> {
  const { slug, locale = "de" } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return { title: "Doctor" };
  const loc = locale === "en" ? "en" : "de";
  const override = doctorMetaOverrides[doctor.id]?.[loc];
  const title = override?.title ?? doctor.name;
  const description = override?.description ?? doctor.bio;
  const keywords = override?.keywords ?? [doctor.name, doctor.specialty, "Hausarzt", "Praxen Jerumed"];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | Praxen Jerumed`,
      description,
      images: doctor.image ? [{ url: doctor.image, width: 800, height: 1000 }] : [{ url: "/praxen-jerumed.png" }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/team/${slug}`,
      languages: {
        "de-CH": `https://praxen-jerumed.ch/de/team/${slug}`,
        en: `https://praxen-jerumed.ch/en/team/${slug}`,
        "x-default": `https://praxen-jerumed.ch/de/team/${slug}`,
      },
    },
  };
}

function getInitials(name: string) {
  return name.split(" ").filter((w) => /[A-Za-z]/.test(w[0])).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

const availabilityCls = {
  available: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
  limited: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
  unavailable: "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400",
};

const knownDoctorIds = new Set(["abuawad","rodriguez","kassar","zahran","alsaaydeh","bachtsetzis"]);

export default async function DoctorPage({ params }: { readonly params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const t = await getTranslations("team.profile");
  const td = await getTranslations("doctors");

  const titleMap: Record<string, string> = {
    abuawad: td("abuawad.title"), rodriguez: td("rodriguez.title"), kassar: td("kassar.title"),
    zahran: td("zahran.title"), alsaaydeh: td("alsaaydeh.title"),
    bachtsetzis: td("bachtsetzis.title"),
  };
  const bioMap: Record<string, string> = {
    abuawad: td("abuawad.bio"), rodriguez: td("rodriguez.bio"), kassar: td("kassar.bio"),
    zahran: td("zahran.bio"), alsaaydeh: td("alsaaydeh.bio"),
    bachtsetzis: td("bachtsetzis.bio"),
  };
  const specialtyMap: Record<string, string> = {
    abuawad: td("abuawad.specialty"), rodriguez: td("rodriguez.specialty"), kassar: td("kassar.specialty"),
    zahran: td("zahran.specialty"), alsaaydeh: td("alsaaydeh.specialty"),
    bachtsetzis: td("bachtsetzis.specialty"),
  };

  const availLabel = t(doctor.availability as "available" | "limited" | "unavailable");
  const availCls = availabilityCls[doctor.availability] ?? availabilityCls.available;
  const doctorTitle = titleMap[doctor.id] ?? doctor.title;
  const doctorBio = bioMap[doctor.id] ?? doctor.bio;
  const doctorSpecialty = specialtyMap[doctor.id] ?? doctor.specialty;

  const practicesClinics = doctor.clinicIds
    .map((id) => clinics.find((c) => c.id === id))
    .filter((c): c is (typeof clinics)[number] => c !== undefined);
  const otherDoctors = doctors.filter((d) => d.id !== doctor.id && d.specialty === doctor.specialty).slice(0, 3);
  const fallbackDoctors = doctors.filter((d) => d.id !== doctor.id).slice(0, 3);
  const relatedDoctors = otherDoctors.length > 0 ? otherDoctors : fallbackDoctors;

  return (
    <div className="min-h-screen">
      <JsonLd data={doctorSchema(doctor)} />
      <JsonLd data={breadcrumbSchema(locale, [
        { name: "Home", path: "" },
        { name: "Team", path: "/team" },
        { name: doctor.name, path: `/team/${doctor.slug}` },
      ])} />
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
                    alt={`Profilfoto – ${doctor.name}, ${doctorTitle}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 192px, 280px"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl font-bold text-primary-600">
                    {getInitials(doctor.name)}
                  </div>
                )}
                <span className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 text-xs font-semibold rounded-full border border-white/50 whitespace-nowrap ${availCls}`}>
                  {availLabel}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-2 pt-4">
              <h1 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mb-1">{doctor.name}</h1>
              <p className="text-lg text-text-secondary dark:text-text-dark-secondary italic mb-4 whitespace-pre-line">{doctorTitle}</p>

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-500/10 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6">
                {doctorSpecialty}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-center">
                  <p className="text-2xl font-bold gradient-text">{doctor.languages.length}</p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted">{t("languages")}</p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-center">
                  <p className="text-2xl font-bold gradient-text">{practicesClinics.length}</p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted">{t("clinics")}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {doctor.languages.map((lang) => (
                  <span key={lang} className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark text-text-secondary dark:text-text-dark-secondary">
                    <Globe className="w-3 h-3" />{lang}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 text-sm">
                <a href={`tel:${doctor.phone}`} className="flex items-center gap-2 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Phone className="w-4 h-4 text-primary-500" />{doctor.phone}
                </a>
                <a href={`mailto:${doctor.email}`} className="flex items-center gap-2 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Mail className="w-4 h-4 text-primary-500" />{doctor.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="relative p-8 rounded-3xl bg-gradient-to-br from-primary-50 to-emerald-50 dark:from-primary-500/10 dark:to-emerald-500/10 border border-primary-100 dark:border-primary-500/20">
                <div className="text-6xl text-primary-200 dark:text-primary-800 font-serif leading-none mb-2">&ldquo;</div>
                <p className="text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed">{doctorBio}</p>
              </div>

              {/* Education & Certifications */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary-500" />
                    {t("education")}
                  </h3>
                  <div className="space-y-3">
                    {doctor.education.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-sm text-text-secondary dark:text-text-dark-secondary">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                  <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-emerald-500" />
                    {t("certifications")}
                  </h3>
                  <div className="space-y-3">
                    {doctor.certifications.map((cert) => (
                      <div key={cert} className="flex items-start gap-2 text-sm text-text-secondary dark:text-text-dark-secondary">
                        <BadgeCheck className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar: Clinics + Book */}
            <div className="space-y-6">
              {practicesClinics.length > 0 && (
                <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card">
                  <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary-500" />
                    {t("practicesAt")}
                  </h3>
                  <div className="space-y-3">
                    {practicesClinics.map((clinic) => (
                      <Link key={clinic.id} href={`/clinics/${clinic.slug}`} className="group block p-3 rounded-xl bg-surface-dim dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-primary-300 dark:hover:border-primary-700 transition-all">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: clinic.accentColor }} />
                          <p className="font-medium text-text-primary dark:text-text-dark-primary text-sm group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{clinic.shortName}</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-text-muted dark:text-text-dark-muted">
                          <MapPin className="w-3 h-3" />{clinic.address}, {clinic.city}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Other doctors */}
      {relatedDoctors.length > 0 && (
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6">{t("otherSpecialists")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDoctors.map((d) => (
                <Link key={d.id} href={`/team/${d.slug}`} className="group flex items-center gap-4 p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-dim dark:bg-surface-dark-dim hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-card transition-all">
                  <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 flex-shrink-0">
                    {d.image ? (
                      <Image src={d.image} alt={`Profilfoto – ${d.name}`} fill className="object-cover object-top" sizes="48px" />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center text-sm font-bold text-primary-600">{getInitials(d.name)}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm leading-tight">{d.name}</p>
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
