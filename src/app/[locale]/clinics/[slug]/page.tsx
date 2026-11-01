import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { clinics, getClinicBySlug } from "@/data/clinics";
import { getDoctorsByClinic } from "@/data/doctors";
import { JsonLd, clinicSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return clinics.map((c) => ({ slug: c.slug }));
}

const clinicMetaOverrides: Record<string, {
  de: { title: string; description: string; keywords: string[] };
  en: { title: string; description: string; keywords: string[] };
}> = {
  duebendorf: {
    de: {
      title: "Hausarzt Dübendorf & Notfall ohne Termin – Hausarztpraxis Dübendorf",
      description: "Hausarztpraxis Dübendorf an der Leepuntstrasse 5 (Nähe Bahnhof & Stettbach): Walk-in Praxis ohne Voranmeldung, Eisenzentrum, Ohrenspülung & Urologie. Neue Patienten willkommen!",
      keywords: ["Hausarzt Dübendorf", "Arzt ohne Termin Dübendorf", "Arzt Dübendorf", "Ärzte Dübendorf", "Notfallpraxis Dübendorf", "Eisenzentrum Dübendorf", "Leepuntstrasse 5 Dübendorf", "Permanence Dübendorf"]
    },
    en: {
      title: "Family Doctor Dübendorf & Walk-In Urgent Care – Clinic Dübendorf",
      description: "Medical Practice Dübendorf at Leepuntstrasse 5: Walk-in consultations without appointment, English-speaking GP, Iron Centre & urology. New patients welcome!",
      keywords: ["GP Dübendorf", "Doctor without appointment Dübendorf", "Walk in clinic Dübendorf", "Emergency doctor Dübendorf"]
    }
  },
  altstetten: {
    de: {
      title: "Hausarzt Altstetten – Ärztezentrum & Hausarztpraxis Badenerstrasse 621",
      description: "Hausarztpraxis Zürich Altstetten an der Badenerstrasse 621: Allgemeinmedizin, Kardiologie FMH, Walk-in Notfall, Eisenzentrum, Digitales Röntgen & eigene Apotheke vor Ort.",
      keywords: ["Hausarzt Altstetten", "Ärztezentrum Altstetten", "Arzt Altstetten", "Badenerstrasse 621", "Hausarztpraxis Zürich Altstetten", "Praxis Altstetten"]
    },
    en: {
      title: "Family Doctor Altstetten – Medical Center Badenerstrasse 621 Zurich",
      description: "Family Practice Zurich Altstetten at Badenerstrasse 621: English-speaking doctors, cardiology, walk-in urgent care, iron therapy, X-ray & in-house pharmacy.",
      keywords: ["Family doctor Altstetten", "Medical center Altstetten", "GP Zurich Altstetten", "Doctor Badenerstrasse Zurich"]
    }
  },
  seefeld: {
    de: {
      title: "Hausarzt Zürich Seefeld (8008) – Hausarztpraxis Seefeldstrasse 187",
      description: "Hausarztpraxis Seefeld an der Seefeldstrasse 187 im Kreis 8 (8008 Zürich): Umfassende Grundversorgung, Eisenzentrum, Frauengesundheit & Vorsorge. Jetzt online buchen!",
      keywords: ["Hausarzt Seefeld", "Hausarzt Seefeld Zürich", "Praxis Seefeld", "Hausarzt 8008 Zürich", "Seefeldstrasse 187", "Ärzte Seefeld"]
    },
    en: {
      title: "Family Doctor Zurich Seefeld (8008) – Practice Seefeldstrasse 187",
      description: "Family practice in Zurich Seefeld at Seefeldstrasse 187: English-speaking physicians, comprehensive healthcare, iron infusions & women's health.",
      keywords: ["Family doctor Seefeld", "GP Zurich Seefeld", "Doctor 8008 Zurich", "Medical clinic Seefeldstrasse"]
    }
  },
  winterthur: {
    de: {
      title: "Hausarzt Winterthur – Hausarztpraxis Eichgutstrasse 1 (Walk-in Notfall)",
      description: "Hausarztpraxis Winterthur (Eichgutpraxis, Eichgutstrasse 1): Familienmedizin im Zentrum von Winterthur, Walk-in ohne Voranmeldung, Vorsorge & Labor. Neue Patienten willkommen!",
      keywords: ["Hausarzt Winterthur", "Arzt Winterthur", "Eichgutpraxis Winterthur", "Eichgutstrasse 1", "Doctor without appointment Winterthur", "Gemeinschaftspraxis Winterthur"]
    },
    en: {
      title: "Family Doctor Winterthur – Practice Eichgutstrasse 1 (Walk-In)",
      description: "Family medical clinic in central Winterthur at Eichgutstrasse 1: Walk-in consultations without appointment, check-ups & lab tests. English-speaking doctor.",
      keywords: ["Family doctor Winterthur", "GP Winterthur", "Doctor without appointment Winterthur", "Walk in clinic Winterthur"]
    }
  },
  wald: {
    de: {
      title: "Hausarzt Wald ZH – Praxis Felsenau (Rosenthalstrasse 7A)",
      description: "Praxis Felsenau an der Rosenthalstrasse 7A in Wald ZH: Ihre vertraute Hausarztpraxis für Wald und Umgebung. Allgemeine Innere Medizin, Vorsorge & Akutbehandlung.",
      keywords: ["Praxis Felsenau Wald", "Hausarzt Wald ZH", "Arzt Wald", "Ärzte Wald ZH", "Felsenau Wald", "Rosenthalstrasse 7A Wald"]
    },
    en: {
      title: "Family Doctor Wald ZH – Practice Felsenau (Rosenthalstrasse 7A)",
      description: "Medical practice Felsenau in Wald ZH at Rosenthalstrasse 7A: Comprehensive general practice, preventive check-ups, and urgent care for Wald and surrounding areas.",
      keywords: ["Doctor Wald ZH", "Family doctor Wald", "GP Wald Zurich", "Practice Felsenau"]
    }
  },
  urohealth: {
    de: {
      title: "Urologie Zug & Dübendorf – UroHealth Center (Dr. med. Jamil Alsaaydeh)",
      description: "UroHealth Center an der Baarerstrasse 82 in Zug und in Dübendorf: Spezialisierte Urologie für Männer & Frauen, Prostatavorsorge, Nierensteintherapie & Kinderurologie.",
      keywords: ["Urologe Dübendorf", "Urologe Zug", "Urologie Zug", "UroHealth Center", "Dr med Jamil Alsaaydeh", "Männergesundheit Zug"]
    },
    en: {
      title: "Urology Center Zug & Dübendorf – Swiss UroHealth Center",
      description: "UroHealth Center at Baarerstrasse 82 in Zug and Dübendorf: Specialized urology for men and women, prostate care, kidney stones & pediatric urology.",
      keywords: ["Urologist Zug", "Urologist Dübendorf", "Urology Switzerland", "Swiss UroHealth", "Prostate check Zug"]
    }
  },
  medesthec: {
    de: {
      title: "MedEsthec Zürich – Ästhetische Medizin, Botox, Filler & Longevity Seefeld",
      description: "MedEsthec an der Seefeldstrasse 187 in Zürich: Ärztliche Ästhetische Medizin, Botox, Hyaluronsäure-Filler, RF-Microneedling & Longevity IV-Drips.",
      keywords: ["Ästhetische Medizin Zürich", "Botox Seefeld", "MedEsthec", "Hyaluron Filler Zürich", "Longevity Infusionen"]
    },
    en: {
      title: "MedEsthec Zurich – Aesthetic Medicine, Botox, Fillers & Longevity Seefeld",
      description: "MedEsthec at Seefeldstrasse 187 in Zurich: Physician-supervised aesthetic treatments, Botox, hyaluronic acid fillers, RF microneedling & longevity drips.",
      keywords: ["Aesthetic medicine Zurich", "Botox Zurich Seefeld", "Dermal fillers Zurich", "MedEsthec"]
    }
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const clinic = getClinicBySlug(slug);
  if (!clinic) return { title: "Clinic" };
  const loc = locale === "en" ? "en" : "de";
  const override = clinicMetaOverrides[clinic.id]?.[loc];
  const t = await getTranslations({ locale, namespace: "clinics" });
  const title = override?.title ?? clinic.name;
  const description = override?.description ?? t(`descriptions.${clinic.id}` as Parameters<typeof t>[0]);
  const keywords = override?.keywords ?? [clinic.name, clinic.city, "Hausarzt", "Praxis Schweiz"];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | Praxen Jerumed`,
      description,
      images: [{ url: clinic.logo || "/praxen-jerumed.png", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/clinics/${slug}`,
      languages: {
        "de-CH": `https://praxen-jerumed.ch/de/clinics/${slug}`,
        en: `https://praxen-jerumed.ch/en/clinics/${slug}`,
        "x-default": `https://praxen-jerumed.ch/de/clinics/${slug}`,
      },
    },
  };
}

function getInitials(name: string) {
  return name.split(" ").filter((w) => /[A-Za-z]/.test(w[0])).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

export default async function ClinicPage({ params }: { readonly params: Promise<{ locale: string; slug: string }> }) {
  const { slug, locale } = await params;
  const clinic = getClinicBySlug(slug);
  if (!clinic) notFound();

  const t = await getTranslations("clinics");
  const tc = await getTranslations("common");

  const description = t(`descriptions.${clinic.id}` as Parameters<typeof t>[0]);
  const longDescription = t(`longDescriptions.${clinic.id}` as Parameters<typeof t>[0]);

  const clinicDoctors = getDoctorsByClinic(clinic.id);
  const otherClinics = clinics.filter((c) => c.id !== clinic.id).slice(0, 3);

  return (
    <div className="min-h-screen">
      <JsonLd data={clinicSchema(clinic)} />
      <JsonLd data={breadcrumbSchema(locale, [
        { name: "Home", path: "" },
        { name: t("hero.badge"), path: "/clinics" },
        { name: clinic.name, path: `/clinics/${clinic.slug}` },
      ])} />
      {/* Hero */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-white dark:bg-surface-dark-dim text-text-secondary dark:text-text-dark-secondary border border-border-light dark:border-border-dark">
              {clinic.city}
            </span>
            {clinic.isComingSoon && (
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400">
                {t("detail.comingSoon")}
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-4">
            {clinic.name}
          </h1>
          <p className="text-xl text-text-secondary dark:text-text-dark-secondary max-w-2xl mb-6">{description}</p>
          <div className="flex flex-wrap gap-4 text-sm text-text-muted dark:text-text-dark-muted">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary-500" />{clinic.address}, {clinic.zip} {clinic.city}</span>
            <a href={`tel:${clinic.phone}`} className="flex items-center gap-1.5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              <Phone className="w-4 h-4 text-primary-500" />{clinic.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left: description + services */}
            <div className="lg:col-span-2 space-y-8">
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-4">{t("detail.about")}</h2>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed">{longDescription}</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-4">{t("detail.services")}</h2>
                <div className="flex flex-wrap gap-2">
                  {clinic.services.map((service) => (
                    <span
                      key={service}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full bg-primary-50 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/30 text-primary-700 dark:text-primary-300"
                      style={{ borderColor: clinic.accentColor + "40" }}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Opening hours */}
              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-500" />
                  {t("detail.openingHours")}
                </h2>
                <div className="rounded-2xl border border-border-light dark:border-border-dark overflow-hidden">
                  {clinic.openingHours.map((hours) => (
                    <div key={hours.day} className="flex justify-between items-center px-5 py-3 border-b border-border-light dark:border-border-dark last:border-0 odd:bg-surface-dim dark:odd:bg-surface-dark-dim">
                      <span className="text-sm font-medium text-text-secondary dark:text-text-dark-secondary w-28">{hours.day}</span>
                      {hours.isClosed ? (
                        <span className="text-sm text-rose-500 font-medium">{t("detail.closed")}</span>
                      ) : (
                        <span className="text-sm font-medium text-text-primary dark:text-text-dark-primary">{hours.close ? `${hours.open} – ${hours.close}` : hours.open}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card">
                <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-4">{t("detail.contactInfo")}</h3>
                <div className="space-y-3 text-sm">
                  <a href={`tel:${clinic.phone}`} className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {clinic.phone}
                  </a>
                  <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {clinic.email}
                  </a>
                  {clinic.website !== "#" && (
                    <a href={clinic.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-secondary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      <Globe className="w-4 h-4 text-primary-500 flex-shrink-0" />
                      {t("detail.visitWebsite")}
                    </a>
                  )}
                  <div className="flex items-start gap-3 text-text-secondary dark:text-text-dark-secondary">
                    <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span>{clinic.address}<br />{clinic.zip} {clinic.city}, {clinic.country}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full ${clinic.isComingSoon ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"}`}>
                    <span className={`w-2 h-2 rounded-full ${clinic.isComingSoon ? "bg-amber-500" : "bg-emerald-500"}`} />
                    {clinic.isComingSoon ? t("detail.openingSoon") : t("detail.currentlyActive")}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      {clinicDoctors.length > 0 && (
        <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim">
          <div className="container-wide">
            <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-8">{t("detail.doctorsHere")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {clinicDoctors.map((doctor) => (
                <Link key={doctor.id} href={`/team/${doctor.slug}`} className="block p-5 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-emerald-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                    {getInitials(doctor.name)}
                  </div>
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm leading-tight">{doctor.name}</p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">{doctor.specialty}</p>
                  {(() => {
                    const avail = doctor.availability;
                    let cls = "bg-gray-100 text-gray-500";
                    if (avail === "available") cls = "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400";
                    else if (avail === "limited") cls = "bg-amber-100 text-amber-700";
                    return <span className={`inline-block mt-2 px-2 py-0.5 text-[10px] font-semibold rounded-full ${cls}`}>{tc(avail)}</span>;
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
          <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6">{t("detail.otherLocations")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherClinics.map((other) => (
              <Link key={other.id} href={`/clinics/${other.slug}`} className="group flex items-center gap-4 p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-dim dark:bg-surface-dark-dim hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-card transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0" style={{ backgroundColor: other.accentColor }}>
                  {other.shortName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm">{other.shortName}</p>
                  <p className="text-xs text-text-muted dark:text-text-dark-muted">{other.city}</p>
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
