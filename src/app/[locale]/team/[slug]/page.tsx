import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Actions, Block, Box, BoxLinks, Checks, Hero, Items, Photo, Questions, Section, Split } from "@/components/page/parts";
import People from "@/components/page/people";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import { clinics } from "@/data/clinics";
import { doctorProfiles } from "@/data/doctorProfiles";
import { JsonLd, doctorSchema, breadcrumbSchema, faqPageSchema } from "@/components/seo/JsonLd";
import { getTranslations } from "next-intl/server";
import { translateTerm } from "@/i18n/glossary";
import { fullAddress } from "@/lib/address";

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
      title: "Dipl. Arzt Awad Abuawad – Praktischer Arzt",
      description:
        "Dipl. Arzt Awad Abuawad, Praktischer Arzt in Zürich Altstetten, Seefeld, Dübendorf, Winterthur & Praxis Felsenau Wald ZH. Deutsch & Arabisch. Nur mit Termin.",
      keywords: [
        "Awad Abuawad",
        "Abuawad Awad",
        "Dipl. Arzt Awad Abuawad",
        "Hausarzt Altstetten",
        "Hausarzt Seefeld",
        "Hausarzt Dübendorf",
        "Hausarzt Winterthur",
        "Hausarzt Wald ZH",
        "Praxis Felsenau Wald",
        "Arzt Arabisch Zürich",
        "طبيب عربي في سويسرا",
      ],
    },
    en: {
      title: "Dipl. Arzt Awad Abuawad – General Practitioner",
      description:
        "Dipl. Arzt Awad Abuawad, general practitioner in Zurich Altstetten, Seefeld, Dübendorf, Winterthur & Praxis Felsenau Wald ZH. German & Arabic. By appointment only.",
      keywords: [
        "Awad Abuawad",
        "Dipl. Arzt Awad Abuawad",
        "Family doctor Zurich",
        "GP Dübendorf",
        "GP Winterthur",
        "Doctor Wald ZH",
        "Praxis Felsenau",
        "Arabic doctor Switzerland",
      ],
    },
  },
  rodriguez: {
    de: {
      title: "Dr. med. (RO) Saskia Rodriguez – Praktische Ärztin",
      description:
        "Dr. med. (RO) Saskia Rodriguez, Praktische Ärztin in Zürich Altstetten, Dübendorf & Praxis Felsenau Wald ZH. Frauengesundheit & Vorsorge. Nur mit Termin.",
      keywords: [
        "Saskia Rodriguez",
        "Dr. med. (RO) Saskia Rodriguez",
        "Doctora Rodriguez",
        "Saskia Rodriguez Dübendorf",
        "Hausärztin Altstetten",
        "Hausärztin Dübendorf",
        "Hausärztin Wald ZH",
        "Praxis Felsenau",
        "Doctora en Zurich",
      ],
    },
    en: {
      title: "Dr. med. (RO) Saskia Rodriguez – General Practitioner",
      description:
        "Dr. med. (RO) Saskia Rodriguez, English & Spanish speaking GP in Zurich Altstetten, Dübendorf & Praxis Felsenau Wald ZH. Women's health. By appointment only.",
      keywords: [
        "Saskia Rodriguez",
        "Dr. med. (RO) Saskia Rodriguez",
        "English speaking doctor Zurich",
        "Female doctor Zurich",
        "Family doctor Altstetten",
        "GP Dübendorf",
        "Doctor Wald ZH",
        "Praxis Felsenau",
        "Doctora en Zurich",
      ],
    },
  },
  zahran: {
    de: {
      title: "Dr. med. Amin Zahran – Innere Medizin Zürich",
      description:
        "Dr. med. Amin Zahran, Facharzt für Allgemeine Innere Medizin in den Praxen Zürich Altstetten und Seefeld. Deutsch & Arabisch. Sprechstunde nur mit Termin.",
      keywords: [
        "Amin Zahran",
        "Zahran Amin",
        "Dr. med. Amin Zahran",
        "Facharzt Allgemeine Innere Medizin Zürich",
        "Hausarzt Altstetten",
        "Hausarzt Seefeld",
      ],
    },
    en: {
      title: "Dr. med. Amin Zahran – Internal Medicine Zurich",
      description:
        "Dr. med. Amin Zahran, specialist in general internal medicine at the Zurich Altstetten and Seefeld practices. German & Arabic. By appointment only.",
      keywords: [
        "Amin Zahran",
        "Zahran Amin",
        "Dr. med. Amin Zahran",
        "General internal medicine Zurich",
        "Family doctor Altstetten",
        "Family doctor Seefeld",
      ],
    },
  },
  alsaaydeh: {
    de: {
      title: "Dr. med. Jamil Alsaaydeh – Facharzt für Urologie",
      description:
        "Dr. med. Jamil Alsaaydeh, Facharzt für Urologie FMH in Zürich Altstetten und Winterthur. Vorsorge, Nierensteine, Blasenbeschwerden & Vasektomie. Nur mit Termin.",
      keywords: [
        "Jamil Alsaaydeh",
        "Dr. med. Jamil Alsaaydeh",
        "Urologe Zürich Altstetten",
        "Urologe Winterthur",
        "Praxis für Urologie",
      ],
    },
    en: {
      title: "Dr. med. Jamil Alsaaydeh – Specialist in Urology",
      description:
        "Dr. med. Jamil Alsaaydeh, specialist in urology FMH in Zurich Altstetten and Winterthur. Check-ups, kidney stones, bladder complaints & vasectomy. By appointment only.",
      keywords: [
        "Jamil Alsaaydeh",
        "Dr. med. Jamil Alsaaydeh",
        "Urologist Zurich Altstetten",
        "Urologist Winterthur",
        "English speaking urologist Switzerland",
      ],
    },
  },
  kassar: {
    de: {
      title: "PD Dr. med. Mohammad Kassar – Kardiologe",
      description:
        "PD Dr. med. Mohammad Kassar, Facharzt für Kardiologie und Privatdozent in Zürich Altstetten und Winterthur. Herzabklärungen & EKG. Sprechstunde nur mit Termin.",
      keywords: [
        "Mohammad Kassar",
        "PD Dr. med. Mohammad Kassar",
        "Mohammed Kassar",
        "Kardiologe Altstetten",
        "Kardiologe Winterthur",
        "Facharzt Kardiologie Zürich",
        "Herzuntersuchung Altstetten",
      ],
    },
    en: {
      title: "PD Dr. med. Mohammad Kassar – Cardiologist",
      description:
        "PD Dr. med. Mohammad Kassar, specialist in cardiology and Privatdozent in Zurich Altstetten and Winterthur. Heart assessments & ECG. By appointment only.",
      keywords: [
        "Mohammad Kassar",
        "PD Dr. med. Mohammad Kassar",
        "Cardiologist Altstetten",
        "Cardiologist Winterthur",
        "Cardiologist Zurich",
        "English speaking cardiologist Zurich",
      ],
    },
  },
  bachtsetzis: {
    de: {
      title: "Dr. med. (CY) Christos Sergios Bachtsetzis – Longevity",
      description:
        "Dr. med. (CY) Christos Sergios Bachtsetzis, Arzt für Prävention & Longevity-Medizin in Zürich Altstetten und Seefeld. IV-Infusionen & Check-ups. Nur mit Termin.",
      keywords: [
        "Christos Bachtsetzis",
        "Chris Bachtsetzis",
        "Longevity Medizin Zürich",
        "Biohacking Schweiz",
        "Präventivmedizin Altstetten",
        "Präventivmedizin Seefeld",
      ],
    },
    en: {
      title: "Dr. med. (CY) Christos Sergios Bachtsetzis – Longevity",
      description:
        "Dr. med. (CY) Christos Sergios Bachtsetzis, physician for prevention & longevity medicine in Zurich Altstetten and Seefeld. IV infusions & check-ups. By appointment only.",
      keywords: [
        "Christos Bachtsetzis",
        "Chris Bachtsetzis",
        "Longevity medicine Zurich",
        "Biohacking Switzerland",
        "Preventive medicine Altstetten",
        "Preventive medicine Seefeld",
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
  const tc = await getTranslations("common");
  const term = (s: string) => translateTerm(s, locale);


  const availLabel = t(doctor.availability as "available" | "limited" | "unavailable");

  const doctorName = profile?.name ?? doctor.name;
  const doctorTitle = profile ? `${profile.shortTitle}` : td(`${doctor.id}.title` as Parameters<typeof td>[0]);
  const doctorBio = profile?.bio ?? td(`${doctor.id}.bio` as Parameters<typeof td>[0]);
  const doctorSpecialty = profile?.specialty ?? td(`${doctor.id}.specialty` as Parameters<typeof td>[0]);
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
        faqTitle: "Frequently Asked Questions",
        bookTitle: "Book an Appointment",
        bookSubtitle: "Schedule a consultation with this specialist online or by phone.",
        bookButton: "Book Online Now",
      }
    : {
        philosophyTitle: "Medizinisches Leitbild & Behandlungsphilosophie",
        aboutTitle: "Werdegang & Ärztliche Tätigkeit",
        competenciesTitle: "Schwerpunkte & Behandlungsspektrum",
        qualificationsTitle: "Qualifikationen & Klinischer Werdegang",
        educationTitle: "Ausbildung & Weiterbildung",
        faqTitle: "Häufige Fragen von Patientinnen & Patienten",
        bookTitle: "Termin buchen",
        bookSubtitle: "Vereinbaren Sie eine persönliche Sprechstunde online oder telefonisch.",
        bookButton: "Jetzt online buchen",
      };

  const booking = { label: ui.bookButton, href: "/book-appointment" };

  return (
    <>
      <JsonLd
        data={doctorSchema(doctor, locale, {
          title: doctorTitle,
          specialty: doctorSpecialty,
          bio: doctorBio,
          languages: doctorLanguages,
        })}
      />
      {profile?.faqs && profile.faqs.length > 0 && <JsonLd data={faqPageSchema(profile.faqs)} />}
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: "Home", path: "" },
          { name: "Team", path: "/team" },
          { name: doctorName, path: `/team/${doctor.slug}` },
        ])}
      />

      <Hero
        eyebrow={doctorTitle}
        title={doctorName}
        lead={doctorSpecialty}
        badges={doctorLanguages.map(term)}
        actions={[booking, { label: doctor.phone, tel: doctor.phone }]}
        info={availLabel}
      />

      <Split
        sideFirst
        side={
          <>
            <Photo id={doctor.id} alt={tc("profilePhoto", { name: `${doctorName}, ${doctorSpecialty}` })} />
            {practicesClinics.length > 0 && (
              <Box level={2} title={t("practicesAt")}>
                <BoxLinks items={practicesClinics.map((c) => ({ label: `${c.shortName}, ${fullAddress(c)}`, href: `/clinics/${c.slug}` }))} />
              </Box>
            )}
            <Box level={2} title={isEn ? "Direct Contact" : "Direkter Kontakt"}>
              <BoxLinks items={[{ label: doctor.phone, tel: doctor.phone }, { label: doctor.email, href: `mailto:${doctor.email}` }]} />
            </Box>
            <Box title={ui.bookTitle}>
              <p>{ui.bookSubtitle}</p>
              <Actions items={[booking]} />
              <p>{isEn ? "KVG accepted · By appointment only" : "KVG anerkannt · Nur mit Termin"}</p>
            </Box>
          </>
        }
      >
        {profile?.philosophy && <Block title={ui.philosophyTitle} text={profile.philosophy} />}
        <Block title={ui.aboutTitle} text={doctorBio} />
        {profile?.competencies && profile.competencies.length > 0 && (
          <Block title={ui.competenciesTitle}><Checks items={profile.competencies} /></Block>
        )}
        {/* Education: only shown when there is verified information */}
        {profile?.education && profile.education.length > 0 && (
          <Block title={ui.qualificationsTitle}>
            <Items cols={2} items={[{ title: ui.educationTitle, points: profile.education }]} />
          </Block>
        )}
        {profile?.faqs && profile.faqs.length > 0 && (
          <Block title={ui.faqTitle}><Questions items={profile.faqs} /></Block>
        )}
      </Split>

      <Section tint title={t("otherSpecialists")}><People doctors={relatedDoctors} /></Section>
    </>
  );
}
