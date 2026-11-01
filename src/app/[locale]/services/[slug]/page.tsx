import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle, MapPin, Phone, ArrowRight, Stethoscope, Heart, FlaskConical, Wind, ScanLine, Sparkles, Pill, Shield, Siren, Droplets, Leaf, Zap, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { clinics } from "@/data/clinics";
import { JsonLd, serviceSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";

export const dynamic = 'force-dynamic';

const iconMap: Record<string, LucideIcon> = { Stethoscope, Heart, FlaskConical, Wind, ScanLine, Sparkles, Pill, Shield, Siren, Droplets, Leaf, Zap };

function toKey(id: string) {
  return id.replace(/-([a-z])/g, (_: string, c: string) => c.toUpperCase());
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const serviceMetaOverrides: Record<string, {
  de: { title: string; description: string; keywords: string[] };
  en: { title: string; description: string; keywords: string[] };
}> = {
  "eisenmangel": {
    de: {
      title: "Eisenzentrum Zürich & Dübendorf – Eiseninfusionen & Eisenmangeltherapie",
      description: "Spezialisiertes Eisenzentrum in Zürich Altstetten, Dübendorf & Seefeld: Rasche Ferritin-Blutanalyse und ärztlich überwachte Eiseninfusionen (Ferinject) gegen chronische Erschöpfung. KVG-anerkannt.",
      keywords: ["Eiseninfusion Zürich", "Eisenzentrum", "Eisenzentrum Zürich", "Eisenklinik Schweiz", "Eisenmangel Spezialist", "Ferinject Infusion", "Eisenzentrum in der Nähe", "Eisenzentrum Schweiz"]
    },
    en: {
      title: "Iron Deficiency Clinic Zurich – Iron Infusions & Therapy | Praxen Jerumed",
      description: "Specialized Iron Centre in Zurich (Altstetten & Seefeld) and Dübendorf: Same-day ferritin blood tests and intravenous iron infusions for fatigue & exhaustion.",
      keywords: ["Iron infusion Zurich", "Iron deficiency clinic Switzerland", "Iron clinic Zurich", "Ferinject Switzerland"]
    }
  },
  "ohrenspuelung": {
    de: {
      title: "Professionelle Ohrenreinigung & Ohrenspülung (Ear Wax Removal Zurich)",
      description: "Sanfte Ohrenspülung & professionelle Cerumen-Entfernung in Zürich, Dübendorf & Altstetten: Schnelle, schmerzfreie Behandlung bei verstopftem Ohr. Für Erwachsene & Kinder.",
      keywords: ["Ear wax removal Zurich", "Ear cleaning Zurich", "Professionelle Ohrenreinigung", "Ohrenspülung Zürich", "Ear syringing Zurich", "Blocked ear treatment Zurich", "Ohrenschmalz entfernen"]
    },
    en: {
      title: "Professional Ear Wax Removal & Ear Cleaning Zurich | Praxen Jerumed",
      description: "Gentle ear irrigation and professional ear wax removal clinic in Zurich and Dübendorf. Fast, painless relief for blocked ears by experienced medical practitioners.",
      keywords: ["Ear wax removal Zurich", "Ear cleaning Zurich", "Ear irrigation Zurich", "Ear syringing Zurich", "Blocked ear treatment Zurich"]
    }
  },
  "notfall": {
    de: {
      title: "Walk-in Praxis & Arzt ohne Termin Dübendorf, Altstetten & Winterthur",
      description: "Arzt ohne Voranmeldung: Walk-in Notfallpraxen in Dübendorf (Leepuntstrasse 5), Zürich Altstetten & Winterthur. Schnelle Akutbehandlung, Wundversorgung & Schnelllabor ohne lange Wartezeiten.",
      keywords: ["Arzt ohne Termin Dübendorf", "Walk in Praxis Zürich", "Notfallpraxis Dübendorf", "Doctor without appointment", "Notfallarzt Dübendorf", "Permanence Dübendorf"]
    },
    en: {
      title: "Walk-In Clinic & Doctor Without Appointment Zurich & Dübendorf",
      description: "Need to see a doctor without appointment? Walk-in emergency medical clinics in Dübendorf, Zurich Altstetten & Winterthur. Fast urgent care & English-speaking physicians.",
      keywords: ["Doctor without appointment Zurich", "Doctor without appointment Winterthur", "Walk in clinic Zurich", "Emergency room alternative Zurich", "Urgent care Zurich"]
    }
  },
  "urologie": {
    de: {
      title: "Urologische Leistungen & Behandlungen – Diagnostik, Prostata & Vorsorge",
      description: "Urologische Leistungen bei Praxen Jerumed: Umfassende Diagnostik & Therapie bei Prostataerkrankungen, Nierensteinen, Blasenleiden, Männergesundheit & Kinderurologie.",
      keywords: ["Urologie Leistungen", "Urologische Behandlungen", "Prostatavorsorge", "Nierensteine Therapie", "Blasenbeschwerden", "Kinderurologie Schweiz"]
    },
    en: {
      title: "Urological Services & Treatments – Diagnostics, Prostate Care & Screenings",
      description: "Comprehensive urological medical services at Praxen Jerumed: Prostate diagnostics, kidney stone therapy, bladder health, men's vitality, and pediatric urology.",
      keywords: ["Urology services", "Urological treatments", "Prostate screening", "Kidney stone care", "Urologist Switzerland"]
    }
  },
  "longevity-naturheilmedizin": {
    de: {
      title: "Natural Medicine & Longevity – Peptidtherapie, NAD+ & Glutathion Infusionen",
      description: "Longevity- und Naturheilprogramm in Zürich Altstetten: Vitalitätstherapien, Peptidtherapie, NAD+- & Glutathion-Infusionen, Ozon-Therapie, PRP und Hormonoptimierung.",
      keywords: ["Peptide therapy Switzerland", "Glutathione drip Zurich", "NAD+ Infusion Zürich", "Biorevitalisation Schweiz", "Longevity Medizin", "Naturheilmedizin Zürich"]
    },
    en: {
      title: "Longevity & Natural Medicine Zurich – Peptide Therapy, NAD+ & IV Drips",
      description: "Longevity and natural medicine program in Zurich: Vitality therapies, peptide therapy, NAD+ & glutathione IV drips, ozone therapy, and hormone optimization.",
      keywords: ["Peptide therapy Switzerland", "Glutathione drip Zurich", "NAD+ infusion Zurich", "Longevity medicine Switzerland"]
    }
  },
  "fahreignung": {
    de: {
      title: "Fahreignungsabklärung StVA Zürich – Fahrtauglichkeitsprüfung | Praxen Jerumed",
      description: "Medizinische Fahreignungsabklärung für das Strassenverkehrsamt (StVA) in Dübendorf & Altstetten: Zuverlässige Untersuchung für alle Stufen (1, 2 und Senioren).",
      keywords: ["Fahreignungsabklärung", "Fahrtauglichkeitsprüfung Zürich", "StVA Fahreignung", "Strassenverkehrsamt Arzt Untersuchung"]
    },
    en: {
      title: "Driving Fitness Assessment Zurich – Official Medical Evaluation (StVA)",
      description: "Official medical assessment of fitness to drive for the Swiss Road Traffic Office (StVA) in Dübendorf & Zurich. Fast, compliant examinations for all levels.",
      keywords: ["Driving fitness assessment Zurich", "Medical fitness to drive Switzerland", "StVA examination"]
    }
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  const loc = locale === "en" ? "en" : "de";
  const override = serviceMetaOverrides[slug]?.[loc];
  const t = await getTranslations({ locale, namespace: "services" });
  const key = toKey(service.id);
  const name = override?.title ?? t(`items.${key}.name`);
  const description = override?.description ?? t(`items.${key}.shortDescription`);
  const keywords = override?.keywords ?? [name, "Praxen Jerumed", "Medizinische Leistungen Schweiz"];

  return {
    title: name,
    description,
    keywords,
    openGraph: {
      title: `${name} | Praxen Jerumed`,
      description,
      images: [{ url: "/praxen-jerumed.png", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/services/${slug}`,
      languages: {
        "de-CH": `https://praxen-jerumed.ch/de/services/${slug}`,
        en: `https://praxen-jerumed.ch/en/services/${slug}`,
        "x-default": `https://praxen-jerumed.ch/de/services/${slug}`,
      },
    },
  };
}

export default async function ServicePage({ params }: { readonly params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const t = await getTranslations({ locale, namespace: "services" });
  const key = toKey(service.id);

  const name = t(`items.${key}.name`);
  const shortDescription = t(`items.${key}.shortDescription`);
  const longDescription = t(`items.${key}.longDescription`);
  const features = t.raw(`items.${key}.features`) as string[];

  const Icon = iconMap[service.icon] ?? Stethoscope;
  const availableClinics = clinics.filter((c) => service.clinicIds.includes(c.id));
  const related = services.filter((s) => s.id !== service.id && s.category === service.category).slice(0, 3);
  const fallbackRelated = services.filter((s) => s.id !== service.id).slice(0, 3);
  const relatedServices = related.length > 0 ? related : fallbackRelated;

  return (
    <div className="min-h-screen">
      <JsonLd data={serviceSchema({ name, slug: service.slug, longDescription, features })} />
      <JsonLd data={breadcrumbSchema(locale, [
        { name: "Home", path: "" },
        { name: t("hero.titleHighlight"), path: "/services" },
        { name: name, path: `/services/${service.slug}` },
      ])} />
      {/* Hero */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white shadow-lg flex-shrink-0">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 text-sm font-medium rounded-full bg-white dark:bg-surface-dark-dim text-text-secondary dark:text-text-dark-secondary border border-border-light dark:border-border-dark capitalize">
                  {t(`categories.${service.category}`)}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary mb-3">
                {name}
              </h1>
              <p className="text-xl text-text-secondary dark:text-text-dark-secondary max-w-2xl">{shortDescription}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-4">{t("detail.about")}</h2>
                <p className="text-text-secondary dark:text-text-dark-secondary leading-relaxed text-lg">{longDescription}</p>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-6">{t("detail.included")}</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-4 rounded-xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-sm font-medium text-text-primary dark:text-text-dark-primary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Internal link from service page to location landing page for urology */}
              {service.slug === "urologie" && (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/20 border border-indigo-200 dark:border-indigo-800/60 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-semibold text-sm mb-1">
                        <Building2 className="w-4 h-4" />
                        <span>{locale === "en" ? "Practice Locations" : "Praxis-Standorte"}</span>
                      </div>
                      <h3 className="text-xl font-bold text-text-primary dark:text-text-dark-primary">
                        {locale === "en" ? "Urology Clinics Dübendorf & Zug (UroHealth Center)" : "Urologie-Praxis Dübendorf & Zug (UroHealth Center)"}
                      </h3>
                      <p className="text-sm text-text-secondary dark:text-text-dark-secondary mt-1 max-w-xl">
                        {locale === "en"
                          ? "Looking for our specialized urology practice locations in Dübendorf and Zug? Visit our dedicated centers led by FMH specialist Dr. med. Jamil Alsaaydeh."
                          : "Suchen Sie unsere spezialisierten Urologie-Praxisstandorte in Dübendorf und Zug? Besuchen Sie unsere Zentren unter der Leitung von Dr. med. Jamil Alsaaydeh."}
                      </p>
                    </div>
                    <Link
                      href={`/${locale}/urologie-duebendorf-zug`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors whitespace-nowrap shadow-sm"
                    >
                      <span>{locale === "en" ? "View Practice Locations" : "Zu den Praxis-Standorten"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card">
                <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-2">
                  {availableClinics.length} {availableClinics.length === 1 ? t("detail.clinic") : t("detail.clinics")}
                </h3>
                <p className="text-sm text-text-muted dark:text-text-dark-muted mb-4">{t("detail.offeredAt")}</p>
                <div className="space-y-2">
                  {availableClinics.map((clinic) => (
                    <div key={clinic.id} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: clinic.accentColor }} />
                      <span className="text-text-primary dark:text-text-dark-primary font-medium">{clinic.shortName}</span>
                      <span className="text-text-muted dark:text-text-dark-muted">·</span>
                      <span className="text-text-muted dark:text-text-dark-muted">{clinic.city}</span>
                    </div>
                  ))}
                </div>
              </div>

              {service.slug === "urologie" && (
                <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/50 shadow-card">
                  <h3 className="font-bold text-text-primary dark:text-text-dark-primary mb-2 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    {locale === "en" ? "Urology Centers" : "UroHealth Standorte"}
                  </h3>
                  <p className="text-xs text-text-secondary dark:text-text-dark-secondary mb-3 leading-relaxed">
                    {locale === "en"
                      ? "Specialized urological clinics in Dübendorf and Zug with Dr. med. Jamil Alsaaydeh."
                      : "Spezialisierte urologische Praxen in Dübendorf und Zug mit Dr. med. Jamil Alsaaydeh."}
                  </p>
                  <Link
                    href={`/${locale}/urologie-duebendorf-zug`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    <span>{locale === "en" ? "View Dübendorf & Zug Centers" : "Standorte Dübendorf & Zug ansehen"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Available Clinics */}
      <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim">
        <div className="container-wide">
          <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-8">{t("detail.whereToFind")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableClinics.map((clinic) => (
              <Link key={clinic.id} href={`/clinics/${clinic.slug}`} className="group block p-5 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0" style={{ backgroundColor: clinic.accentColor }}>
                    {clinic.shortName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{clinic.shortName}</p>
                    <p className="text-xs text-text-muted dark:text-text-dark-muted">{clinic.city}</p>
                  </div>
                </div>
                <div className="space-y-1 text-xs text-text-muted dark:text-text-dark-muted">
                  <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{clinic.address}</div>
                  <div className="flex items-center gap-1.5"><Phone className="w-3 h-3" />{clinic.phone}</div>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400 mt-3 group-hover:gap-2 transition-all">
                  {t("detail.viewClinic")} <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-white dark:bg-surface-dark">
          <div className="container-wide">
            <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6">{t("detail.related")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => {
                const RelIcon = iconMap[rel.icon] ?? Stethoscope;
                const relKey = toKey(rel.id);
                return (
                  <Link key={rel.id} href={`/services/${rel.slug}`} className="group flex items-center gap-4 p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-dim dark:bg-surface-dark-dim hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-card transition-all">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                      <RelIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm">{t(`items.${relKey}.name`)}</p>
                      <p className="text-xs text-text-muted dark:text-text-dark-muted line-clamp-1 mt-0.5">{t(`items.${relKey}.shortDescription`)}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary-500 transition-colors flex-shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
