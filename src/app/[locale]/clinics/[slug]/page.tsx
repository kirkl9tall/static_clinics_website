import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Actions, Block, Box, BoxLinks, Checks, Facts, Hero, HoursList, Items, PracticeStatus, Questions, Section, Split } from "@/components/page/parts";
import People from "@/components/page/people";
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
import { fullAddress } from "@/lib/address";
import { MEDESTHEC_CONTACT_URL } from "@/lib/booking";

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
  const term = (s: string) => translateTerm(s, locale);

  const description =
    profile?.tagline ?? t(`descriptions.${clinic.id}` as Parameters<typeof t>[0]);
  const overview =
    profile?.overview ?? t(`longDescriptions.${clinic.id}` as Parameters<typeof t>[0]);

  const isMedEsthec = clinic.id === "medesthec";
  const hasParking = Boolean(profile?.transitAndArrival.drivingAndParking);
  const isPractice = clinic.category === "general-practice" && !clinic.isComingSoon;
  // Only the five practices bill through basic insurance (KVG).
  const hasKvg = isPractice;

  const clinicDoctors = getDoctorsByClinic(clinic.id);
  const otherClinics = clinics.filter((c) => c.id !== clinic.id).slice(0, 3);

  const ui = isEn
    ? {
        aboutTitle: "About the Medical Practice",
        facilitiesTitle: "Medical Facilities & In-House Diagnostics",
        spectrumTitle: "Medical Spectrum & Specialized Care",
        journeyTitle: "Patient Journey & Consultation Flow",
        insuranceTitle: hasKvg || isMedEsthec ? "Swiss Health Insurance (KVG) & Billing" : "Billing",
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
        urology: "Urology",
      }
    : {
        aboutTitle: "Über die Praxis",
        facilitiesTitle: "Medizinische Ausstattung & Praxislabor",
        spectrumTitle: "Leistungsspektrum & Spezialdisziplinen",
        journeyTitle: "Ablauf & Patientenaufnahme",
        insuranceTitle: hasKvg || isMedEsthec ? "Krankenkassen (KVG) & Abrechnung" : "Abrechnung",
        transitTitle: hasParking ? "Anreise, Parkplätze & Barrierefreiheit" : "Anreise & Barrierefreiheit",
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
        urology: "Urologie",
      };

  const booking = isMedEsthec
    ? { label: ui.medesthecButton, href: MEDESTHEC_CONTACT_URL }
    : { label: ui.bookButton, href: "/book-appointment" };

  return (
    <>
      <JsonLd data={clinicSchema(isEn ? { ...clinic, description: t(`descriptions.${clinic.id}` as Parameters<typeof t>[0]) } : clinic, locale, hasKvg)} />
      {profile?.faqs && profile.faqs.length > 0 && <JsonLd data={faqPageSchema(profile.faqs)} />}
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: "Home", path: "" },
          { name: t("hero.badge"), path: "/clinics" },
          { name: clinic.name, path: `/clinics/${clinic.slug}` },
        ])}
      />

      <Hero
        eyebrow={clinic.isComingSoon ? `${clinic.city} · ${t("detail.comingSoon")}` : clinic.city}
        title={profile?.name ?? clinic.name}
        lead={description}
        badges={[hasKvg ? ui.appointmentNotice : ui.appointmentOnly]}
        actions={[...(isMedEsthec || isPractice ? [booking] : []), { label: clinic.phone, tel: clinic.phone }]}
      />

      <Split
        sideFirst
        side={
          <>
            {clinic.openingHours.length > 0 && (
              <Box level={2} title={t("detail.openingHours")}>
                {isPractice && <PracticeStatus clinic={clinic} />}
                <HoursList hours={clinic.openingHours} />
                <p>{ui.appointmentOnly}</p>
              </Box>
            )}
            <Box level={2} title={t("detail.contactInfo")}>
              <address>{clinic.address}<br />{clinic.zip} {clinic.city}, {isEn ? clinic.country : "Schweiz"}</address>
              <BoxLinks
                items={[
                  { label: clinic.phone, tel: clinic.phone },
                  ...(clinic.urologyPhone ? [{ label: `${clinic.urologyPhone} (${ui.urology})`, tel: clinic.urologyPhone }] : []),
                  { label: clinic.email, href: `mailto:${clinic.email}` },
                  ...(clinic.website !== "#" ? [{ label: t("detail.visitWebsite"), href: clinic.website }] : []),
                ]}
              />
              {clinic.isComingSoon && <p>{t("detail.openingSoon")}</p>}
            </Box>
            {(isMedEsthec || isPractice) && (
              <Box title={ui.bookTitle}>
                <p>{isMedEsthec ? ui.medesthecSubtitle : ui.bookSubtitle}</p>
                <Actions items={[booking]} />
                <p>{isMedEsthec ? "" : isEn ? "KVG accepted · " : "KVG anerkannt · "}{isEn ? "By appointment only" : "Nur mit Termin"}</p>
              </Box>
            )}
          </>
        }
      >
        <Block title={ui.aboutTitle} text={overview} />
        {profile?.facilitiesAndEquipment && profile.facilitiesAndEquipment.length > 0 && (
          <Block title={ui.facilitiesTitle}><Checks items={profile.facilitiesAndEquipment} /></Block>
        )}
        {profile?.medicalSpectrum && profile.medicalSpectrum.length > 0 ? (
          <Block title={ui.spectrumTitle}>
            <Items cols={2} items={profile.medicalSpectrum.map((spec) => ({ title: spec.title, text: spec.description }))} />
          </Block>
        ) : (
          <Block title={t("detail.services")}><Checks items={clinic.services.map(term)} /></Block>
        )}
        {isPractice && (
          <Block
            level={3}
            title={isEn ? "Medical Examination for the Driving Licence" : "Untersuchung für den Führerausweis"}
            text={isEn ? "Driving fitness examinations levels 1 to 3 for the road traffic office. By appointment only." : "Fahreignungsuntersuchungen der Stufen 1 bis 3 für das Strassenverkehrsamt. Nur mit Termin."}
          >
            <BoxLinks items={[{ label: isEn ? "Levels, documents and procedure" : "Stufen, Unterlagen und Ablauf", href: "/services/fahreignung" }]} />
          </Block>
        )}
        {profile?.patientJourney && <Block level={3} title={ui.journeyTitle} text={profile.patientJourney} />}
        {profile?.insuranceAndBilling && <Block level={3} title={ui.insuranceTitle} text={profile.insuranceAndBilling} />}
        {profile?.transitAndArrival && (
          <Block title={ui.transitTitle}>
            <Facts
              items={[
                { term: `${ui.publicTransit}:`, text: profile.transitAndArrival.publicTransit },
                ...(profile.transitAndArrival.drivingAndParking ? [{ term: `${ui.drivingParking}:`, text: profile.transitAndArrival.drivingAndParking }] : []),
                { term: `${ui.accessibility}:`, text: profile.transitAndArrival.accessibility },
              ]}
            />
          </Block>
        )}
        {profile?.faqs && profile.faqs.length > 0 && (
          <Block title={ui.faqTitle}><Questions items={profile.faqs} /></Block>
        )}
      </Split>

      {clinicDoctors.length > 0 && (
        <Section tint title={t("detail.doctorsHere")}><People doctors={clinicDoctors} /></Section>
      )}

      <Section title={t("detail.otherLocations")}>
        <Items items={otherClinics.map((c) => ({ title: c.shortName, href: `/clinics/${c.slug}`, text: fullAddress(c) }))} />
      </Section>
    </>
  );
}
