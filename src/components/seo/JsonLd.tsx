import { telHref } from "@/lib/phone";
import type { Clinic, OpeningHours } from "@/types";

// Renders a <script type="application/ld+json"> tag for structured data.
// Pass any valid schema.org object as `data`.
export function JsonLd({ data }: { readonly data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ── Pre-built schemas ────────────────────────────────────────────────────────

const BASE_URL = "https://praxen-jerumed.ch";

/** Site-wide Organization schema — include in the root layout or home page. */
export const organizationSchema = (locale: string) => ({
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "@id": `${BASE_URL}/#organization`,
  mainEntityOfPage: BASE_URL,
  name: "Praxen Jerumed",
  alternateName: ["Jerumed Praxen", "Jerumed AG", "Praxengruppe Jerumed"],
  url: BASE_URL,
  logo: `${BASE_URL}/praxen-jerumed.webp`,
  description: locale === "en"
    ? "Praxen Jerumed is a Swiss network of doctors with family practices in Zurich, Dübendorf, Winterthur and Wald ZH. Acute consultations by appointment, Iron Centre, cardiology, urology & aesthetics."
    : "Praxen Jerumed ist ein Schweizer Ärztenetzwerk mit Hausarztpraxen in Zürich, Dübendorf, Winterthur und Wald ZH. Akutsprechstunde mit Termin, Eisenzentrum, Kardiologie, Urologie & Ästhetik.",
  medicalSpecialty: [
    "GeneralPractice",
    "Urology",
    "Cardiovascular",
    "CommunityHealth",
  ],
  areaServed: [
    { "@type": "Country", name: "Switzerland" },
    { "@type": "AdministrativeArea", name: "Kanton Zürich" },
    { "@type": "AdministrativeArea", name: "Kanton Zug" },
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "CH",
    addressRegion: "Zürich",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+41-44-244-09-90",
    contactType: "customer service",
    availableLanguage: ["German", "English", "French", "Spanish", "Romanian", "Arabic", "Russian", "Greek"],
  },
  sameAs: [
    "https://praxen-jerumed.ch",
    "https://praxis-altstetten.ch/",
    "https://praxis-seefeld.ch/",
    "https://hausarztpraxis-duebendorf.ch/",
    "https://hausarztpraxis-winterthur.ch/",
    "https://www.med-esthec.ch/",
    "https://jerumed.com",
    "https://jerumed-nexus.ch/",
    "https://praxis-felsenau.ch/",
    "https://swissurohealth.ch/",
  ],
});

/**
 * One entry per block of opening time, so a lunch break gives two entries.
 * Closed days and "nach Vereinbarung" days are left out.
 */
export function openingHoursSpecification(openingHours: OpeningHours[]) {
  const byBlock = new Map<string, { opens: string; closes: string; dayOfWeek: string[] }>();
  for (const h of openingHours) {
    if (h.isClosed || h.byArrangement) continue;
    for (const b of h.blocks ?? [{ open: h.open, close: h.close }]) {
      const key = `${b.open}-${b.close}`;
      const entry = byBlock.get(key) ?? { opens: b.open, closes: b.close, dayOfWeek: [] };
      entry.dayOfWeek.push(h.day);
      byBlock.set(key, entry);
    }
  }
  return [...byBlock.values()].map(({ dayOfWeek, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek,
    opens,
    closes,
  }));
}

/** LocalBusiness / MedicalClinic schema for a single clinic. */
export function clinicSchema(
  clinic: {
    name: string;
    slug: string;
    description: string;
    address: string;
    city: string;
    zip: string;
    phone: string;
    email: string;
    coordinates: { lat: number; lng: number };
    openingHours: OpeningHours[];
  },
  locale: string = "de",
  /** Whether treatment is billed through basic insurance (KVG). */
  hasKvg = true
) {
  const hours = openingHoursSpecification(clinic.openingHours);

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BASE_URL}/${locale}/clinics/${clinic.slug}#clinic`,
    name: clinic.name,
    url: `${BASE_URL}/${locale}/clinics/${clinic.slug}`,
    description: clinic.description,
    telephone: clinic.phone,
    email: clinic.email,
    image: `${BASE_URL}/praxen-jerumed.webp`,
    isAcceptingNewPatients: true,
    currenciesAccepted: "CHF",
    paymentAccepted: `${hasKvg ? "KVG Grundversicherung, Zusatzversicherung, " : ""}TWINT, Kreditkarte, Bar`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address,
      addressLocality: clinic.city,
      postalCode: clinic.zip,
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.coordinates.lat,
      longitude: clinic.coordinates.lng,
    },
    ...(hours.length > 0 ? { openingHoursSpecification: hours } : {}),
    parentOrganization: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };
}

/** Short MedicalClinic schema for the home page: contact data and hours, no claims. Same @id as clinicSchema. */
export function practiceSchema(clinic: Clinic, locale: string = "de") {
  const url = `${BASE_URL}/${locale}/clinics/${clinic.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${url}#clinic`,
    name: clinic.name,
    url,
    sameAs: clinic.website,
    telephone: telHref(clinic.phone).replace("tel:", ""),
    email: clinic.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address,
      postalCode: clinic.zip,
      addressLocality: clinic.city,
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    openingHoursSpecification: openingHoursSpecification(clinic.openingHours),
    parentOrganization: { "@id": `${BASE_URL}/#organization` },
  };
}

/** MedicalProcedure schema for a single service. */
export function serviceSchema(
  service: {
    name: string;
    slug: string;
    longDescription: string;
    features: string[];
  },
  locale: string = "de"
) {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${BASE_URL}/${locale}/services/${service.slug}#procedure`,
    name: service.name,
    url: `${BASE_URL}/${locale}/services/${service.slug}`,
    description: service.longDescription,
    howPerformed: service.features.join(", "),
    provider: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
    ...(service.slug === "fahreignung"
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: isEn ? "Traffic Medicine Examinations & Driving Fitness (Levels 1 to 3)" : "Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1 bis 3)",
            itemListElement: [
              {
                "@type": "Offer",
                name: isEn ? "Traffic medicine examination level 1" : "Verkehrsmedizinische Untersuchung Stufe 1",
                description: isEn
                  ? "Medical check required by law every 2 years for drivers aged 75 and over (cat. A, A1, B, B1, F, G, M) under the Road Traffic Act (SVG)."
                  : "Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.",
                category: isEn ? "Traffic medicine" : "Verkehrsmedizin",
                url: `${BASE_URL}/${locale}/services/${service.slug}`,
                priceCurrency: "CHF",
              },
              {
                "@type": "Offer",
                name: isEn ? "Traffic medicine examination level 2" : "Verkehrsmedizinische Untersuchung Stufe 2",
                description: isEn
                  ? "Periodic medical fitness examination of the 2nd medical group for professional drivers (lorry cat. C/C1, bus cat. D/D1, taxi BPT, ambulance) under the Road Traffic Act (SVG): every 5 years, from age 50 every 3 years, from age 75 every 2 years."
                  : "Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG: alle 5 Jahre, ab 50 Jahren alle 3 Jahre, ab 75 Jahren alle 2 Jahre.",
                category: isEn ? "Traffic medicine" : "Verkehrsmedizin",
                url: `${BASE_URL}/${locale}/services/${service.slug}`,
                priceCurrency: "CHF",
              },
              {
                "@type": "Offer",
                name: isEn ? "Traffic medicine examination level 3" : "Verkehrsmedizinische Untersuchung Stufe 3",
                description: isEn
                  ? "Medical examination for pre-existing conditions (heart, diabetes, stroke, epilepsy) and requirements set by the authorities after a licence withdrawal. Depending on the authority's order, a level 4 examination is necessary."
                  : "Ärztliche Untersuchung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördlichen Auflagen nach Führerausweisentzug. Je nach Verfügung ist eine Untersuchung der Stufe 4 nötig.",
                category: isEn ? "Traffic medicine" : "Verkehrsmedizin",
                url: `${BASE_URL}/${locale}/services/${service.slug}`,
                priceCurrency: "CHF",
              },
              {
                "@type": "Offer",
                name: isEn ? "Driving fitness examination" : "Fahreignungsuntersuchung",
                description: isEn
                  ? "Recognised assessment of driving fitness according to the guidelines of the road traffic office (StVA) and the Swiss Society of Legal Medicine (SGRM)."
                  : "Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).",
                category: isEn ? "Traffic medicine" : "Verkehrsmedizin",
                url: `${BASE_URL}/${locale}/services/${service.slug}`,
                priceCurrency: "CHF",
              },
              {
                "@type": "Offer",
                name: isEn ? "Road traffic examination" : "Strassenverkehrsuntersuchung",
                description: isEn
                  ? "Examination for the road traffic office (StVA Zurich & Switzerland) with eye test, hearing test, cognitive test and certificate."
                  : "Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.",
                category: isEn ? "Traffic medicine" : "Verkehrsmedizin",
                url: `${BASE_URL}/${locale}/services/${service.slug}`,
                priceCurrency: "CHF",
              },
              {
                "@type": "Offer",
                name: isEn ? "Medical examination for the driving licence" : "Ärztliche Untersuchung für den Führerausweis",
                description: isEn
                  ? "Medical fitness examination for the driving licence by recognised doctors, including Dipl. Arzt Awad Abuawad and Dr. med. (RO) Saskia Rodriguez. The authority decides on the driving licence."
                  : "Ärztliche Eignungsuntersuchung für den Führerausweis durch anerkannte Ärztinnen und Ärzte, darunter Dipl. Arzt Awad Abuawad und Dr. med. (RO) Saskia Rodriguez. Über den Führerausweis entscheidet die Behörde.",
                category: isEn ? "Traffic medicine" : "Verkehrsmedizin",
                url: `${BASE_URL}/${locale}/services/${service.slug}`,
                priceCurrency: "CHF",
              },
            ],
          },
        }
      : {}),
  };
}

/** Person schema for a doctor profile. */
export function doctorSchema(
  doctor: {
    name: string;
    slug: string;
    title: string;
    specialty: string;
    bio: string;
    image: string;
    email: string;
    phone: string;
    languages?: string[];
  },
  locale: string = "de",
  overrides?: {
    title?: string;
    specialty?: string;
    bio?: string;
    languages?: string[];
  }
) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${BASE_URL}/${locale}/team/${doctor.slug}#physician`,
    name: doctor.name,
    url: `${BASE_URL}/${locale}/team/${doctor.slug}`,
    jobTitle: overrides?.title || doctor.title,
    medicalSpecialty: overrides?.specialty || doctor.specialty,
    description: overrides?.bio || doctor.bio,
    image: doctor.image,
    email: doctor.email,
    telephone: doctor.phone,
    knowsLanguage: overrides?.languages ?? doctor.languages ?? ["German"],
    isAcceptingNewPatients: true,
    worksFor: {
      "@type": "MedicalOrganization",
      "@id": `${BASE_URL}/#organization`,
      name: "Praxen Jerumed",
    },
  };
}

/** BreadcrumbList schema for inner pages. */
export function breadcrumbSchema(
  locale: string,
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${BASE_URL}/${locale}${crumbs[crumbs.length - 1]?.path || ""}#breadcrumb`,
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${BASE_URL}/${locale}${crumb.path}`,
    })),
  };
}

/** FAQPage schema for rich snippet accordions in Google SERP. */
export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
