import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DrivingFitness from "@/components/page/driving-fitness";
import { drivingFitnessFaqs, drivingFitnessShort } from "@/data/drivingFitness";
import { Actions, Block, Box, BoxLinks, Checks, Facts, Faq, Hero, Items, Section, Split } from "@/components/page/parts";
import { services, getServiceBySlug } from "@/data/services";
import { clinics } from "@/data/clinics";
import { JsonLd, serviceSchema, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";
import { fullAddress } from "@/lib/address";
import { messageKey } from "@/lib/message-key";

export const dynamic = 'force-dynamic';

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
      description: "Eisenzentrum Zürich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH: Ferritin-Schnelltest und Eiseninfusionen bei Eisenmangel. Nur mit Termin. KVG.",
      keywords: ["Eiseninfusion Zürich", "Eisenzentrum", "Eisenzentrum Zürich", "Eisenklinik Schweiz", "Eisenmangel Spezialist", "Eisenzentrum in der Nähe", "Eisenzentrum Schweiz"]
    },
    en: {
      title: "Iron Centre & Iron Infusions",
      description: "Iron Centre in Zurich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH: Same-day ferritin blood tests & iron infusions. By appointment.",
      keywords: ["Iron infusion Zurich", "Iron deficiency clinic Switzerland", "Iron clinic Zurich", "Iron infusion Switzerland"]
    }
  },
  "ohrenspuelung": {
    de: {
      title: "Ohrenreinigung & Ohrenspülung",
      description: "Sanfte Ohrenspülung & professionelle Cerumen-Entfernung in Zürich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH bei verstopftem Ohr. Nur mit Termin.",
      keywords: ["Ear wax removal Zurich", "Ear cleaning Zurich", "Professionelle Ohrenreinigung", "Ohrenspülung Zürich", "Ear syringing Zurich", "Blocked ear treatment Zurich", "Ohrenschmalz entfernen"]
    },
    en: {
      title: "Ear Wax Removal & Ear Cleaning",
      description: "Gentle ear irrigation and professional ear wax removal in Zurich Altstetten, Seefeld, Dübendorf, Winterthur & Wald ZH for blocked ears. By appointment only.",
      keywords: ["Ear wax removal Zurich", "Ear cleaning Zurich", "Ear irrigation Zurich", "Ear syringing Zurich", "Blocked ear treatment Zurich"]
    }
  },
  "notfall": {
    de: {
      title: "Akutsprechstunde mit Termin",
      description: "Akutsprechstunde nur mit Termin in Dübendorf, Zürich Altstetten & Winterthur. Wenn möglich Termin am selben Tag. Behandlung & Wundversorgung.",
      keywords: ["Akutsprechstunde Dübendorf", "Akuttermin Zürich", "Akuttermin Dübendorf", "Akuttermin Winterthur", "Wundversorgung Zürich"]
    },
    en: {
      title: "Acute Consultations by Appointment",
      description: "Acute consultations by appointment only in Dübendorf, Zurich Altstetten & Winterthur. If possible on the same day. Treatment & wound care.",
      keywords: ["Acute appointment Zurich", "Acute appointment Dübendorf", "Acute appointment Winterthur", "Urgent care Zurich"]
    }
  },
  "urologie": {
    de: {
      title: "Urologie & Männergesundheit",
      description: "Urologische Abklärungen & Vorsorge bei Praxen Jerumed: Diagnostik von Prostata, Blase, Nieren & Männergesundheit. Termin vereinbaren.",
      keywords: ["Urologie Leistungen", "Urologische Behandlungen", "Prostatavorsorge", "Nierensteine Therapie", "Blasenbeschwerden"]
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
      description: "Longevity- und Naturheilprogramm in allen fünf Praxen Jerumed: Vitalitätstherapien, Peptidtherapie, NAD+- & Glutathion-Infusionen. Jetzt buchen!",
      keywords: ["Peptide therapy Switzerland", "Glutathione drip Zurich", "NAD+ Infusion Zürich", "Biorevitalisation Schweiz", "Longevity Medizin", "Naturheilmedizin Zürich"]
    },
    en: {
      title: "Longevity & Natural Medicine",
      description: "Longevity program at all five Jerumed practices: Vitality therapies, peptide therapy, NAD+ & glutathione IV drips for proactive health optimization.",
      keywords: ["Peptide therapy Switzerland", "Glutathione drip Zurich", "NAD+ infusion Zurich", "Longevity medicine Switzerland"]
    }
  },
  "fahreignung": {
    de: {
      title: "Strassenverkehrsuntersuchung Zürich & Verkehrsmedizin Stufen 1 bis 3 | Jerumed",
      description: "Amtlich anerkannte Strassenverkehrsuntersuchung Zürich, Stufen 1 bis 3 in Altstetten, Seefeld, Dübendorf, Winterthur & Felsenau. Fahreignungsuntersuchung online buchen!",
      keywords: [
        "Strassenverkehrsuntersuchung Zürich",
        "Strassenverkehrsuntersuchung Stufe 2 Zürich",
        "Strassenverkehrsuntersuchung Stufe 3 Zürich",
        "Verkehrsmedizinische Untersuchung Zürich",
        "Fahreignungsuntersuchung Zürich",
        "Verkehrsmedizin Stufe 3 Altstetten",
        "Verkehrsmedizin Stufe 3 Seefeld",
        "Verkehrsmedizin Stufe 3 Felsenau",
        "Strassenverkehrsuntersuchung Dübendorf",
        "Strassenverkehrsuntersuchung Winterthur",
        "Verkehrsmedizinische Untersuchung in meiner Nähe"
      ]
    },
    en: {
      title: "Traffic Medicine Assessments – Levels 1 to 3",
      description: "Traffic medicine driving fitness assessments levels 1 to 3 in Zurich-Altstetten, Seefeld, Winterthur, Felsenau & Dübendorf. Recognised doctors.",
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
  const key = messageKey(service.id);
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
  const key = messageKey(service.id);

  const name = t(`items.${key}.name`);
  const shortDescription = t(`items.${key}.shortDescription`);
  const longDescription = t(`items.${key}.longDescription`);
  const features = t.raw(`items.${key}.features`) as string[];
  const availableClinics = clinics.filter((c) => service.clinicIds.includes(c.id));
  const related = services.filter((s) => s.id !== service.id && s.category === service.category).slice(0, 3);
  const fallbackRelated = services.filter((s) => s.id !== service.id).slice(0, 3);
  const relatedServices = related.length > 0 ? related : fallbackRelated;

  const isEn = locale === "en";
  const isUrology = service.slug === "urologie";
  const isDriving = service.slug === "fahreignung";
  const short = drivingFitnessShort[isEn ? "en" : "de"];
  const drivingFaqs = drivingFitnessFaqs[isEn ? "en" : "de"];
  const locationNote = service.slug !== "longevity-naturheilmedizin" ? undefined : isEn
    ? "Not every therapy is available at every practice. Please ask when you make an appointment."
    : "Nicht jede Therapie ist in jeder Praxis verfügbar. Bitte fragen Sie bei der Terminvereinbarung nach.";

  return (
    <>
      <JsonLd data={serviceSchema({ name, slug: service.slug, longDescription, features }, locale)} />
      <JsonLd data={breadcrumbSchema(locale, [
        { name: "Home", path: "" },
        { name: t("hero.titleHighlight"), path: "/services" },
        { name: name, path: `/services/${service.slug}` },
      ])} />

      {isDriving && <JsonLd data={faqPageSchema(drivingFaqs)} />}

      <Hero eyebrow={t(`categories.${service.category}`)} title={name} lead={shortDescription} />

      <Split
        side={
          <>
            <Box title={`${availableClinics.length} ${t(availableClinics.length === 1 ? "detail.clinic" : "detail.clinics")}`}>
              <p>{t("detail.offeredAt")}</p>
              <BoxLinks items={availableClinics.map((c) => ({ label: `${c.shortName} · ${c.city}`, href: `/clinics/${c.slug}` }))} />
            </Box>
            {isUrology && (
              <Box title={isEn ? "Urology Locations" : "Standorte Urologie"}>
                <p>
                  {isEn
                    ? "Urology in Zurich Altstetten and Winterthur with Dr. med. Jamil Alsaaydeh."
                    : "Urologie in Zürich Altstetten und Winterthur mit Dr. med. Jamil Alsaaydeh."}
                </p>
                <BoxLinks items={[{ label: isEn ? "View Altstetten & Winterthur" : "Altstetten & Winterthur ansehen", href: "/urologie-duebendorf-zug" }]} />
              </Box>
            )}
          </>
        }
      >
        {isDriving && (
          <Block title={short.title}>
            <Facts items={short.facts} />
            <Actions items={[{ label: short.book, book: true }]} />
          </Block>
        )}
        <Block title={t("detail.about")} text={longDescription} />
        <Block title={t("detail.included")}><Checks items={features} /></Block>
        {isUrology && (
          <Block
            level={3}
            eyebrow={isEn ? "Practice Locations" : "Praxis-Standorte"}
            title={isEn ? "Urology in Zurich Altstetten & Winterthur" : "Urologie in Zürich Altstetten & Winterthur"}
            text={isEn
              ? "Dr. med. Jamil Alsaaydeh, specialist in urology FMH, sees patients at the Altstetten and Winterthur practices. By appointment only."
              : "Dr. med. Jamil Alsaaydeh, Facharzt für Urologie FMH, empfängt Sie in den Praxen Altstetten und Winterthur. Sprechstunde nur mit Termin."}
          >
            <BoxLinks items={[{ label: isEn ? "View Practice Locations" : "Zu den Praxis-Standorten", href: "/urologie-duebendorf-zug" }]} />
          </Block>
        )}
      </Split>

      {isDriving && (
        <>
          <DrivingFitness locale={isEn ? "en" : "de"} />
          <Faq title={isEn ? "Frequently Asked Questions" : "Häufige Fragen"} items={drivingFaqs} />
        </>
      )}

      <Section tint title={t("detail.whereToFind")} text={locationNote}>
        <Items
          items={availableClinics.map((c) => ({
            title: c.shortName,
            href: `/clinics/${c.slug}`,
            text: fullAddress(c),
            actions: [
              { label: c.phone, tel: c.phone },
              { label: t("detail.viewClinic"), about: c.shortName, href: `/clinics/${c.slug}` },
            ],
          }))}
        />
      </Section>

      <Section title={t("detail.related")}>
        <Items
          items={relatedServices.map((rel) => ({
            title: t(`items.${messageKey(rel.id)}.name`),
            href: `/services/${rel.slug}`,
            text: t(`items.${messageKey(rel.id)}.shortDescription`),
          }))}
        />
      </Section>
    </>
  );
}
