import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle, MapPin, Phone, ArrowRight, Stethoscope, Heart, FlaskConical, Wind, ScanLine, Sparkles, Pill, Shield, Siren, Droplets, Leaf, Zap, Building2, Calendar, FileText, Check, Award, Clock } from "lucide-react";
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
      title: "Eisenzentrum & Eiseninfusionen",
      description: "Eisenzentrum Zürich Altstetten, Dübendorf & Seefeld: Ferritin-Schnelltest und Ferinject-Eiseninfusionen bei chronischer Erschöpfung. KVG.",
      keywords: ["Eiseninfusion Zürich", "Eisenzentrum", "Eisenzentrum Zürich", "Eisenklinik Schweiz", "Eisenmangel Spezialist", "Ferinject Infusion", "Eisenzentrum in der Nähe", "Eisenzentrum Schweiz"]
    },
    en: {
      title: "Iron Centre & Iron Infusions",
      description: "Specialized Iron Centre in Zurich & Dübendorf: Same-day ferritin blood tests & Ferinject iron infusions for chronic fatigue. KVG covered.",
      keywords: ["Iron infusion Zurich", "Iron deficiency clinic Switzerland", "Iron clinic Zurich", "Ferinject Switzerland"]
    }
  },
  "ohrenspuelung": {
    de: {
      title: "Ohrenreinigung & Ohrenspülung",
      description: "Sanfte Ohrenspülung & professionelle Cerumen-Entfernung in Zürich, Dübendorf & Altstetten: Schmerzfrei & rasch bei verstopftem Ohr.",
      keywords: ["Ear wax removal Zurich", "Ear cleaning Zurich", "Professionelle Ohrenreinigung", "Ohrenspülung Zürich", "Ear syringing Zurich", "Blocked ear treatment Zurich", "Ohrenschmalz entfernen"]
    },
    en: {
      title: "Ear Wax Removal & Ear Cleaning",
      description: "Gentle ear irrigation and professional ear wax removal clinic in Zurich and Dübendorf. Fast, painless relief for blocked ears.",
      keywords: ["Ear wax removal Zurich", "Ear cleaning Zurich", "Ear irrigation Zurich", "Ear syringing Zurich", "Blocked ear treatment Zurich"]
    }
  },
  "notfall": {
    de: {
      title: "Walk-in Notfall & Arzt ohne Termin",
      description: "Walk-in Notfallpraxis ohne Voranmeldung in Dübendorf, Zürich Altstetten & Winterthur. Rasche Akutbehandlung & Wundversorgung. KVG.",
      keywords: ["Arzt ohne Termin Dübendorf", "Walk in Praxis Zürich", "Notfallpraxis Dübendorf", "Doctor without appointment", "Notfallarzt Dübendorf", "Permanence Dübendorf"]
    },
    en: {
      title: "Walk-In Clinic & Urgent Care",
      description: "Walk-in medical clinics in Dübendorf, Zurich Altstetten & Winterthur without appointment. Fast urgent care & English-speaking doctors.",
      keywords: ["Doctor without appointment Zurich", "Doctor without appointment Winterthur", "Walk in clinic Zurich", "Emergency room alternative Zurich", "Urgent care Zurich"]
    }
  },
  "urologie": {
    de: {
      title: "Urologie & Männergesundheit",
      description: "Urologische Abklärungen & Vorsorge bei Praxen Jerumed: Diagnostik von Prostata, Blase, Nieren & Männergesundheit. Termin vereinbaren.",
      keywords: ["Urologie Leistungen", "Urologische Behandlungen", "Prostatavorsorge", "Nierensteine Therapie", "Blasenbeschwerden", "Kinderurologie Schweiz"]
    },
    en: {
      title: "Urology & Men's Health Care",
      description: "Comprehensive urological services at Praxen Jerumed: Prostate diagnostics, kidney stones, bladder health & men's health consultations.",
      keywords: ["Urology services", "Urological treatments", "Prostate screening", "Kidney stone care", "Urologist Switzerland"]
    }
  },
  "longevity-naturheilmedizin": {
    de: {
      title: "Longevity & Vitalitätstherapien",
      description: "Longevity- und Naturheilprogramm in Zürich Altstetten: Vitalitätstherapien, Peptidtherapie, NAD+- & Glutathion-Infusionen. Jetzt buchen!",
      keywords: ["Peptide therapy Switzerland", "Glutathione drip Zurich", "NAD+ Infusion Zürich", "Biorevitalisation Schweiz", "Longevity Medizin", "Naturheilmedizin Zürich"]
    },
    en: {
      title: "Longevity & Natural Medicine",
      description: "Longevity program in Zurich: Vitality therapies, peptide therapy, NAD+ & glutathione IV drips for proactive health optimization.",
      keywords: ["Peptide therapy Switzerland", "Glutathione drip Zurich", "NAD+ infusion Zurich", "Longevity medicine Switzerland"]
    }
  },
  "fahreignung": {
    de: {
      title: "Strassenverkehrsuntersuchung Zürich & Verkehrsmedizin Stufen 1–3 | Jerumed",
      description: "Amtlich anerkannte Strassenverkehrsuntersuchung Zürich, Stufe 2 & Stufe 3 in Altstetten, Seefeld, Dübendorf, Winterthur & Felsenau. Fahreignungsuntersuchung online buchen!",
      keywords: [
        "Strassenverkehrsuntersuchung Zürich",
        "Strassenverkehrsuntersuchung Stufe 2 Zürich",
        "Strassenverkehrsuntersuchung Stufe 3 Zürich",
        "Verkehrsmedizinische Untersuchung Zürich",
        "Fahreignungsuntersuchung Zürich",
        "Verkehrsmedizin Stufe 3 Altstetten",
        "Verkehrsmedizin Stufe 3 Seefeld",
        "Verkehrsmedizin Stufe 3 felsenau",
        "Strassenverkehrsuntersuchung Dübendorf",
        "Strassenverkehrsuntersuchung winterthur",
        "Verkehrsmedizinische Untersuchung in meiner Nähe"
      ]
    },
    en: {
      title: "Traffic Medicine Assessments – Levels 1, 2 and 3",
      description: "Traffic medicine driving fitness assessments Levels 1, 2 & 3 in Zurich-Altstetten, Seefeld, Winterthur, Felsenau & Duebendorf. Recognized doctors.",
      keywords: ["Traffic medicine assessments", "Driving fitness assessment Zurich", "Medical fitness to drive Switzerland", "StVA examination"]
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
      title: `${name} | Jerumed`,
      description,
      images: [{ url: "/praxen-jerumed.png", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/services/${slug}`,
      languages: {
        de: `https://praxen-jerumed.ch/de/services/${slug}`,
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
      <JsonLd data={serviceSchema({ name, slug: service.slug, longDescription, features }, locale)} />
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

              {/* Specialized Verkehrsmedizin Stufen 1-3 Section */}
              {service.slug === "fahreignung" && (
                <div className="space-y-10 pt-2">
                  {/* Vorgeschlagener Webseitentext Banner */}
                  <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 via-teal-50/40 to-sky-50 dark:from-blue-950/40 dark:via-teal-950/20 dark:to-sky-950/30 border border-blue-200/80 dark:border-blue-800/60 shadow-lg">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
                      <Shield className="w-3.5 h-3.5" />
                      <span>Offizielle StVA Untersuchungsstelle</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary dark:text-text-dark-primary tracking-tight mb-4">
                      Strassenverkehrsuntersuchung Zürich &amp; Verkehrsmedizinische Untersuchung (Stufen 1–3)
                    </h2>
                    <p className="text-base sm:text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                      Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und amtliche Strassenverkehrsuntersuchungen der Stufen 1, 2 und 3 an fünf Standorten im Kanton Zürich an:
                    </p>
                    <ul className="text-sm sm:text-base space-y-1.5 text-text-secondary dark:text-text-dark-secondary mb-4 list-disc pl-5">
                      <li><strong>Verkehrsmedizin Stufe 3 Altstetten</strong> – Badenerstrasse 621, 8048 Zürich</li>
                      <li><strong>Verkehrsmedizin Stufe 3 Seefeld</strong> – Seefeldstrasse 187, 8008 Zürich</li>
                      <li><strong>Verkehrsmedizin Stufe 3 felsenau</strong> – Rosenthalstrasse 7a, 8636 Wald ZH</li>
                      <li><strong>Strassenverkehrsuntersuchung Dübendorf</strong> – Leepüntstrasse 5, 8600 Dübendorf</li>
                      <li><strong>Strassenverkehrsuntersuchung winterthur</strong> – Eichgutstrasse 1, 8400 Winterthur</li>
                    </ul>
                    <p className="text-base sm:text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-4">
                      Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter <strong>Dipl. Arzt Awad Abuawad</strong> und <strong>Frau Dr. med. (RO) Saskia Rodriguez</strong>.
                    </p>
                    <p className="text-base sm:text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                      Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren.
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
                      >
                        <Calendar className="w-5 h-5" />
                        <span>Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen</span>
                      </a>
                    </div>
                  </div>

                  {/* 1. Die Untersuchungsstufen 1, 2 und 3 */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">1</div>
                      <h3 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary">
                        Die einzelnen Untersuchungsstufen im Überblick
                      </h3>
                    </div>
                    <div className="grid md:grid-cols-3 gap-5 pt-2">
                      <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase mb-3">
                          Stufe 1
                        </div>
                        <h4 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                          Senioren ab 75 Jahren
                        </h4>
                        <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-3 leading-relaxed">
                          Gesetzliche Kontrolluntersuchung alle 2 Jahre für private Führerausweisinhaber (Kategorien A, A1, B, B1, F, G, M).
                        </p>
                        <ul className="text-xs space-y-1.5 text-text-muted dark:text-text-dark-muted">
                          <li className="flex items-center gap-1.5">✓ Überprüfung Sehschärfe & Gesichtsfeld</li>
                          <li className="flex items-center gap-1.5">✓ Hörtest & Beweglichkeit</li>
                          <li className="flex items-center gap-1.5">✓ Kognitive & psychomotorische Tests</li>
                        </ul>
                      </div>

                      <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="inline-block px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase mb-3">
                          Stufe 2
                        </div>
                        <h4 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                          Strassenverkehrsuntersuchung Stufe 2 Zürich (Berufschauffeure)
                        </h4>
                        <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-3 leading-relaxed">
                          Periodische Abklärung der 2. medizinischen Gruppe für Lastwagen (C, C1), Busse (D, D1), Taxis (BPT) und Ambulanz im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.
                        </p>
                        <ul className="text-xs space-y-1.5 text-text-muted dark:text-text-dark-muted">
                          <li className="flex items-center gap-1.5">✓ Strenge Sehanforderungen & Urin-Check</li>
                          <li className="flex items-center gap-1.5">✓ Herz-Kreislauf-Risikoanalyse</li>
                          <li className="flex items-center gap-1.5">✓ 5- bzw. 3-Jahres-Intervalle</li>
                        </ul>
                      </div>

                      <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="inline-block px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase mb-3">
                          Stufe 3
                        </div>
                        <h4 className="text-lg font-bold text-text-primary dark:text-text-dark-primary mb-2">
                          Strassenverkehrsuntersuchung Stufe 3 Zürich (Spezifische Auflagen)
                        </h4>
                        <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-3 leading-relaxed">
                          Untersuchungen bei Vorerkrankungen (Diabetes, Herzinfarkt, Schlaganfall) oder behördlichen Auflagen nach Entzug im Rahmen der Strassenverkehrsuntersuchung Stufe 3 Zürich.
                        </p>
                        <ul className="text-xs space-y-1.5 text-text-muted dark:text-text-dark-muted">
                          <li className="flex items-center gap-1.5">✓ Fachärztliche Begutachtung</li>
                          <li className="flex items-center gap-1.5">✓ Beurteilung der Hypoglykämie-Gefahr</li>
                          <li className="flex items-center gap-1.5">✓ Behördliche Wiederzulassung</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* 2. Erforderliche Unterlagen */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">2</div>
                      <h3 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary">
                        Erforderliche Unterlagen – Checkliste für Ihren Termin
                      </h3>
                    </div>
                    <div className="p-6 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-text-primary dark:text-text-dark-primary block text-sm">Offizielles Aufgebotsformular</strong>
                            <span className="text-xs text-text-secondary dark:text-text-dark-secondary">Vom kantonalen Strassenverkehrsamt (StVA) im Original mitgebracht.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-text-primary dark:text-text-dark-primary block text-sm">Amtlicher Lichtbildausweis</strong>
                            <span className="text-xs text-text-secondary dark:text-text-dark-secondary">Gültige Schweizer Identitätskarte (ID) oder Reisepass.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-text-primary dark:text-text-dark-primary block text-sm">Aktueller Führerausweis</strong>
                            <span className="text-xs text-text-secondary dark:text-text-dark-secondary">Führerausweis im Original zur Verifizierung vorlegen.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-text-primary dark:text-text-dark-primary block text-sm">Sehhilfen & Brillenpass</strong>
                            <span className="text-xs text-text-secondary dark:text-text-dark-secondary">Ihre Brille oder Kontaktlinsen inklusive aktuellem Brillenpass/Sehtest.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-text-primary dark:text-text-dark-primary block text-sm">Aktuelle Medikamentenliste</strong>
                            <span className="text-xs text-text-secondary dark:text-text-dark-secondary">Aufstellung aller regelmässig eingenommenen Präparate mit Dosierung.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-text-primary dark:text-text-dark-primary block text-sm">Medizinische Vorbefunde</strong>
                            <span className="text-xs text-text-secondary dark:text-text-dark-secondary">Berichte bei chronischen Erkrankungen (z. B. Herz, Diabetes, Neurologie).</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. Untersuchungsablauf */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">3</div>
                      <h3 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary">
                        Untersuchungsablauf – Schritt für Schritt
                      </h3>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-sm mb-3">01</div>
                        <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mb-1.5">Anamnese</h4>
                        <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                          Überprüfung Ihrer Unterlagen, Abklärung der Krankengeschichte und Erfassung eingenommener Medikamente.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 font-bold flex items-center justify-center text-sm mb-3">02</div>
                        <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mb-1.5">Seh- & Hörtest</h4>
                        <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                          Standardisierte Prüfung von Sehschärfe, Gesichtsfeld, Dämmerungssehen und Hörvermögen gemäss StVA-Richtlinien.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center text-sm mb-3">03</div>
                        <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mb-1.5">Körperlicher Check</h4>
                        <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                          Messung von Blutdruck & Puls, neurologische Reflexprüfung, Mobilitätstest und kognitive Kurztestung.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-sm mb-3">04</div>
                        <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mb-1.5">StVA-Zeugnis</h4>
                        <p className="text-xs text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                          Abschliessende Befundbesprechung, Ausstellung des amtlichen Attests und direkte Freigabe für das Amt.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 4. Standort-Übersicht & direkte Buchung */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary">
                      Standorte für Ihre verkehrsmedizinische Untersuchung
                    </h3>
                    <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
                      Sie suchen eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich? Wählen Sie Ihren gewünschten Standort im Kanton Zürich – alle Praxen verfügen über amtlich anerkannte Verkehrsmediziner (Dipl. Arzt Awad Abuawad &amp; Frau Dr. Saskia Rodriguez):
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Zürich Altstetten</span>
                          <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mt-1">Verkehrsmedizin Stufe 3 Altstetten (Hausarztpraxis Altstetten)</h4>
                          <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">Badenerstrasse 621, 8048 Zürich</p>
                          <p className="text-xs text-text-secondary dark:text-text-dark-secondary mt-1">Tel: <a href="tel:+41442440999" className="hover:underline">044 244 09 99</a></p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                          <a href="https://praxis-altstetten.ch/verkehrsmedizin" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                            Standort-Details <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">
                            Buchen
                          </a>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Zürich Seefeld</span>
                          <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mt-1">Verkehrsmedizin Stufe 3 Seefeld (Praxis Seefeld)</h4>
                          <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">Seefeldstrasse 187, 8008 Zürich</p>
                          <p className="text-xs text-text-secondary dark:text-text-dark-secondary mt-1">Tel: <a href="tel:+41444222413" className="hover:underline">044 422 24 13</a></p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                          <a href="https://www.praxis-seefeld.ch/verkehrsmedizin" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                            Standort-Details <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">
                            Buchen
                          </a>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Dübendorf</span>
                          <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mt-1">Strassenverkehrsuntersuchung Dübendorf (Hausarztpraxis Dübendorf)</h4>
                          <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">Leepuntstrasse 5, 8600 Dübendorf</p>
                          <p className="text-xs text-text-secondary dark:text-text-dark-secondary mt-1">Tel: <a href="tel:+41448201020" className="hover:underline">044 820 10 20</a></p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                          <a href="https://hausarztpraxis-duebendorf.ch/verkehrsmedizin" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                            Standort-Details <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">
                            Buchen
                          </a>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Winterthur</span>
                          <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mt-1">Strassenverkehrsuntersuchung winterthur (Hausarztpraxis Winterthur)</h4>
                          <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">Eichgutstrasse 1, 8400 Winterthur</p>
                          <p className="text-xs text-text-secondary dark:text-text-dark-secondary mt-1">Tel: <a href="tel:+41522123536" className="hover:underline">052 212 35 36</a></p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                          <a href="https://www.hausarztpraxis-winterthur.ch/verkehrsmedizin" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                            Standort-Details <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">
                            Buchen
                          </a>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Felsenau &amp; Wald ZH</span>
                          <h4 className="font-bold text-text-primary dark:text-text-dark-primary text-base mt-1">Verkehrsmedizin Stufe 3 felsenau (Praxis Felsenau Wald ZH)</h4>
                          <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">Rosenthalstrasse 7A, 8636 Wald ZH</p>
                          <p className="text-xs text-text-secondary dark:text-text-dark-secondary mt-1">Tel: <a href="tel:+41552461855" className="hover:underline">055 246 18 55</a></p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                          <a href="https://praxis-felsenau.ch/verkehrsmedizin" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                            Standort-Details <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">
                            Buchen
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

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
