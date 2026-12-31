import { Clinic, OpeningHours } from "@/types";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"] as const;
const CLOSED = { open: "", close: "", isClosed: true } as const;

function schedule(hours: Partial<Record<typeof DAYS[number], Omit<OpeningHours, "day">>>): OpeningHours[] {
  return DAYS.map((day) => ({ day, ...(hours[day] ?? CLOSED) }));
}

const h = (open: string, close: string) => ({ open, close });
/** Several blocks on one day, e.g. a lunch break. */
const hb = (...blocks: [open: string, close: string][]) => ({
  open: blocks[0][0],
  close: blocks[blocks.length - 1][1],
  blocks: blocks.map(([open, close]) => ({ open, close })),
});
const HB_0830 = hb(["08:30", "13:00"], ["14:00", "18:00"]);
const HB_0900 = hb(["09:00", "13:00"], ["14:00", "18:00"]);

function weekdays(open: string, close: string): OpeningHours[] {
  const hh = h(open, close);
  return schedule({ Monday: hh, Tuesday: hh, Wednesday: hh, Thursday: hh, Friday: hh });
}

function allDay(): OpeningHours[] {
  const hh = h("00:00", "23:59");
  return schedule({ Monday: hh, Tuesday: hh, Wednesday: hh, Thursday: hh, Friday: hh, Saturday: hh, Sunday: hh });
}

function defineClinic(data: Omit<Clinic, "country" | "isComingSoon"> & { isComingSoon?: boolean }): Clinic {
  return { country: "Switzerland", isComingSoon: false, ...data };
}

const LOC_BADENERSTR = {
  address: "Badenerstrasse 621",
  city: "Zürich",
  zip: "8048",
  coordinates: { lat: 47.3886, lng: 8.4882 },
};

const LOC_BAARERSTR = {
  address: "Baarerstrasse 82",
  city: "Zug",
  zip: "6300",
  phone: "044 244 09 90",
  coordinates: { lat: 47.166, lng: 8.5159 },
};

export const clinics: Clinic[] = [
  defineClinic({
    id: "seefeld",
    slug: "hausarztpraxis-seefeld",
    name: "Hausarztpraxis Seefeld",
    shortName: "Praxis Seefeld",
    description: "Ihre vertraute Hausarztpraxis im Herzen von Zürich Seefeld (8008 Zürich, Seefeldstrasse 187) – Grundversorgung, Eisenzentrum & Frauengesundheit.",
    longDescription: "Die Hausarztpraxis Seefeld an der Seefeldstrasse 187 ist für die Bevölkerung im Seefeld und ganz Zürich da. Unser Team bietet umfassende Grundversorgung, Eisenzentrum, Check-ups und Akutversorgung in moderner, einladender Umgebung.",
    category: "general-practice",
    address: "Seefeldstrasse 187",
    city: "Zürich",
    zip: "8008",
    phone: "044 422 24 13",
    email: "praxis-seefeld@hin.ch",
    website: "https://www.praxis-seefeld.ch/",
    image: "/images/clinic-seefeld.webp",
    logo: "/jeru5.webp",
    services: ["Allgemeinmedizin", "Eisenzentrum", "Vorsorgeuntersuchungen", "Frauengesundheit", "Labor & Blutwerte", "EKG & Spirometrie", "Ohrenreinigung & Spülung", "Longevity-Medizin", "Hauseigene Apotheke", "Kleinchirurgie", "Ästhetische Medizin", "PRP Haare & Gesicht", "Gesichtsreinigung", "Gesichtsverjüngung & Anti-Aging"],
    openingHours: schedule({
      Monday: HB_0830, Tuesday: HB_0830, Thursday: HB_0830, Friday: HB_0830,
    }),
    coordinates: { lat: 47.3565, lng: 8.5568 },
    accentColor: "#0ea5e9",
  }),
  defineClinic({
    id: "duebendorf",
    slug: "hausarztpraxis-duebendorf",
    name: "Hausarztpraxis Dübendorf",
    shortName: "Praxis Dübendorf",
    description: "Hausarztpraxis Dübendorf – Medizinische Grundversorgung & Akuttermine an der Leepüntstrasse 5 mit Allgemeinmedizin, Eisenzentrum und Ohrenspülung.",
    longDescription: "Ihre zentrale Hausarztpraxis in Dübendorf an der Leepüntstrasse 5 (Zentrum Dübendorf): Hausarztmedizin, Akutsprechstunde mit Termin, Eisenzentrum und professionelle Ohrenreinigung. Neue Patientinnen und Patienten sind herzlich willkommen.",
    category: "general-practice",
    address: "Leepüntstrasse 5",
    city: "Dübendorf",
    zip: "8600",
    phone: "044 820 10 20",
    email: "praxis-duebendorf@hin.ch",
    website: "https://hausarztpraxis-duebendorf.ch/",
    image: "/images/clinic-duebendorf.webp",
    logo: "/jeru2.webp",
    services: ["Allgemeinmedizin", "Akutsprechstunde", "Eisenzentrum", "Ohrenreinigung & Spülung", "Präventivmedizin", "Labor", "EKG & Spirometrie", "Longevity-Medizin", "Hauseigene Apotheke", "Ästhetische Medizin", "PRP Haarbehandlung", "Professionelle Gesichtsreinigung", "Gesichtsverjüngung & Anti-Aging"],
    openingHours: schedule({
      Monday: HB_0900, Tuesday: HB_0900, Thursday: HB_0900, Saturday: HB_0900,
    }),
    coordinates: { lat: 47.3972, lng: 8.6186 },
    accentColor: "#10b981",
  }),
  defineClinic({
    id: "altstetten",
    slug: "hausarztpraxis-altstetten",
    name: "Hausarztpraxis Altstetten",
    shortName: "Praxis Altstetten",
    description: "Hausarztpraxis Altstetten an der Badenerstrasse 621 – Grundversorgung, Akutsprechstunde mit Termin, hauseigene Apotheke, Kardiologie, Urologie & Praxislabor.",
    longDescription: "Im Quartier Zürich Altstetten an der Badenerstrasse 621 bieten wir umfassende medizinische Grundversorgung mit weiteren Fachgebieten: Akutsprechstunde mit Termin, Allgemeine Innere Medizin (Dr. med. Amin Zahran), Kardiologie (PD Dr. med. Mohammad Kassar), Urologie (Dr. med. Jamil Alsaaydeh), Eisenzentrum, Praxislabor und hauseigene Apotheke.",
    category: "general-practice",
    ...LOC_BADENERSTR,
    phone: "044 244 09 99",
    email: "praxis-altstetten@hin.ch",
    website: "https://praxis-altstetten.ch/",
    image: "/images/clinic-altstetten.webp",
    logo: "/jeru1.webp",
    services: ["Allgemeinmedizin", "Akutsprechstunde", "Kardiologie", "Urologie", "Funktionsdiagnostik & EKG", "Hauseigene Apotheke", "Eisenzentrum", "Ohrenreinigung & Spülung", "Spirometrie", "Longevity-Medizin", "Labor", "Impfungen & Reisemedizin", "Ästhetische Medizin", "PRP Haarbehandlung", "Professionelle Gesichtsreinigung", "Gesichtsverjüngung & Anti-Aging"],
    openingHours: schedule({
      Monday: HB_0830, Tuesday: HB_0830, Wednesday: HB_0830, Thursday: HB_0830, Friday: HB_0830,
      Saturday: { open: "", close: "", byArrangement: true },
    }),
    accentColor: "#0ea5e9",
  }),
  defineClinic({
    id: "winterthur",
    slug: "hausarztpraxis-winterthur",
    name: "Hausarztpraxis Winterthur",
    shortName: "Praxis Winterthur",
    description: "Hausarztpraxis Winterthur (Eichgutpraxis, Eichgutstrasse 1) – Hausarztmedizin, Kardiologie & Urologie im Herzen von Winterthur, Akutsprechstunde mit Termin.",
    longDescription: "Unsere Praxis im Zentrum von Winterthur an der Eichgutstrasse 1 bietet Familien- und Hausarztmedizin (Dipl. Arzt Awad Abuawad), Kardiologie (PD Dr. med. Mohammad Kassar) und Urologie (Dr. med. Jamil Alsaaydeh). Neue Patientinnen und Patienten sind willkommen. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag.",
    category: "general-practice",
    address: "Eichgutstrasse 1",
    city: "Winterthur",
    zip: "8400",
    phone: "052 212 35 36",
    urologyPhone: "052 551 00 49",
    email: "praxis-winterthur@hin.ch",
    website: "https://www.hausarztpraxis-winterthur.ch/",
    image: "/images/clinic-winterthur.webp",
    logo: "/jeru2.webp",
    services: ["Allgemeinmedizin", "Akutsprechstunde", "Kardiologie", "Urologie", "Vorsorgeuntersuchungen", "Chronische Erkrankungen", "Labor", "EKG & Spirometrie", "Eisenzentrum", "Ohrenreinigung & Spülung", "Longevity-Medizin"],
    openingHours: schedule({
      Monday: HB_0900, Tuesday: HB_0900, Thursday: HB_0900,
    }),
    coordinates: { lat: 47.4997, lng: 8.7278 },
    accentColor: "#10b981",
  }),
  defineClinic({
    id: "wald",
    slug: "hausarztpraxis-wald",
    name: "Praxis Felsenau",
    shortName: "Praxis Felsenau",
    description: "Praxis Felsenau in Wald ZH (Rosenthalstrasse 7A) – Ihre moderne Hausarztpraxis mit Akutsprechstunde, Praxislabor & KVG.",
    longDescription: "Die Praxis Felsenau an der Rosenthalstrasse 7A in Wald ZH gewährleistet die zuverlässige medizinische Grundversorgung für Wald ZH und das gesamte Zürcher Oberland. Mit Dipl. Arzt Awad Abuawad und Dr. med. (RO) Saskia Rodriguez bieten wir Akutsprechstunden mit Termin, Praxislabor, EKG, Eisenzentrum und verkehrsmedizinische Untersuchungen.",
    category: "general-practice",
    address: "Rosenthalstrasse 7a",
    city: "Wald ZH",
    zip: "8636",
    phone: "055 246 18 55",
    email: "praxis-felsenau@hin.ch",
    website: "https://praxis-felsenau.ch",
    image: "/images/clinic-wald.webp",
    logo: "/images/felsenau-logo.webp",
    services: ["Allgemeinmedizin", "Akutsprechstunde", "Funktionsdiagnostik & EKG", "In-House Labor", "EKG & Spirometrie", "Eisenzentrum", "Ohrenreinigung & Spülung", "Longevity-Medizin", "Fahreignungsabklärung", "Hauseigene Apotheke"],
    openingHours: schedule({
      Monday: h("09:00", "17:30"),
      Wednesday: h("09:00", "17:30"),
      Thursday: h("09:00", "17:30"),
      Friday: h("09:00", "17:30"),
    }),
    coordinates: { lat: 47.2776, lng: 8.9134 },
    accentColor: "#FFC023",
  }),
  defineClinic({
    id: "medesthec",
    slug: "medesthec",
    name: "MedEsthec",
    shortName: "MedEsthec",
    description: "Premium ästhetische Medizin in Zürich – Wissenschaft und Kunstfertigkeit für natürliche, elegante Ergebnisse.",
    longDescription: "MedEsthec ist unser Premium-Zentrum für ästhetische Medizin mit modernsten Behandlungen zur Schönheit und Verjüngung. Unser Spezialistenteam verbindet medizinische Expertise mit künstlerischem Blick für natürliche, stilvolle Resultate.",
    category: "beauty-aesthetic",
    address: "Seefeldstrasse 187",
    city: "Zürich",
    zip: "8008",
    phone: "044 244 09 90",
    email: "info@med-esthec.ch",
    website: "https://med-esthec.ch/",
    image: "/images/clinic-medesthec.webp",
    logo: "/jeru4.webp",
    services: ["Faltenbehandlung", "Filler", "Hautverjüngung", "Lasertherapie", "Körperformung", "PRP-Therapie"],
    openingHours: schedule({
      Wednesday: h("14:00", "18:00"),
      Friday: h("14:00", "18:00"),
      Saturday: hb(["10:00", "13:00"], ["14:00", "18:00"]),
    }),
    coordinates: { lat: 47.3565, lng: 8.5568 },
    accentColor: "#d946ef",
  }),
  defineClinic({
    id: "beauty-altstetten",
    slug: "schoenheitspraxis-altstetten",
    name: "Schönheitspraxis Altstetten",
    shortName: "Beauty Altstetten",
    description: "Ästhetik- und Schönheitszentrum in Zürich Altstetten – breites Angebot an kosmetischen und Verjüngungsbehandlungen.",
    longDescription: "Unsere Schönheitspraxis in Altstetten bietet ein umfangreiches Portfolio ästhetischer Behandlungen in luxuriöser, entspannter Atmosphäre – von nicht-invasiven Hautbehandlungen bis zu fortgeschrittenen kosmetischen Verfahren.",
    category: "beauty-aesthetic",
    ...LOC_BADENERSTR,
    phone: "044 244 09 90",
    email: "beauty-altstetten@jerumed.com",
    website: "#",
    image: "/images/clinic-beauty.webp",
    logo: "",
    services: ["Gesichtsbehandlungen", "Hautpflege", "Anti-Aging", "Wellnessmassage", "Schönheitsberatung"],
    openingHours: schedule({
      Monday: h("09:00", "18:00"),
      Tuesday: h("09:00", "18:00"),
      Wednesday: h("09:00", "18:00"),
      Thursday: h("09:00", "19:00"),
      Friday: h("09:00", "17:00"),
    }),
    isComingSoon: true,
    accentColor: "#ec4899",
  }),
  defineClinic({
    id: "naturheilmedizin",
    slug: "naturheilmedizin-altstetten",
    name: "Naturheilmedizin Altstetten",
    shortName: "Natural Medicine",
    description: "Ganzheitliches Naturheilzentrum mit komplementären Therapien und integrativem Gesundheitsansatz.",
    longDescription: "Unser Naturheilzentrum verbindet traditionelle Heilmethoden mit modernem medizinischem Wissen. Wir bieten ein umfassendes Angebot komplementärer Therapien zur Unterstützung der natürlichen Selbstheilungskräfte und ganzheitlichen Gesundheitsförderung.",
    category: "natural-medicine",
    ...LOC_BADENERSTR,
    phone: "044 244 09 90",
    email: "naturheil@jerumed.com",
    website: "#",
    image: "/images/clinic-natural.webp",
    logo: "",
    services: ["Akupunktur", "Phytotherapie", "Naturheilkunde", "Homöopathie", "Ernährungsberatung"],
    openingHours: weekdays("09:00", "17:00"),
    isComingSoon: true,
    accentColor: "#22c55e",
  }),
  defineClinic({
    id: "urohealth",
    slug: "urohealth",
    name: "UroHealth Center",
    shortName: "UroHealth",
    description: "Standort für Urologie.",
    longDescription: "UroHealth ist unser Standort für Urologie. Moderne Technologie unterstützt Diagnose und Behandlung.",
    category: "urology",
    ...LOC_BAARERSTR,
    email: "urohealth@jerumed.com",
    website: "https://swissurohealth.ch/",
    image: "/images/clinic-uro.webp",
    logo: "/swisurohealth.webp",
    services: ["Urologische Beratung", "Prostatabehandlung", "Nierensteinbehandlung", "Blasengesundheit", "Männergesundheit"],
    openingHours: [], // not confirmed: no hours on the page or in JSON-LD
    accentColor: "#6366f1",
  }),
  defineClinic({
    id: "jerumed-shop",
    slug: "jerumed-shop",
    name: "Jerumed Medical Shop",
    shortName: "Jerumed Shop",
    description: "Online-Medizinshop mit Pharmaprodukten, Gesundheitsbedarf und Wellnessartikeln für die ganze Schweiz.",
    longDescription: "Der Jerumed Shop ist Ihre vertrauenswürdige Online-Adresse für Pharmaprodukte, Medizinbedarf und Wellnessartikel. Wir bieten eine kuratierte Auswahl hochwertiger Gesundheitsprodukte mit bequemer Lieferung in der ganzen Schweiz.",
    category: "medical-shop",
    ...LOC_BAARERSTR,
    email: "shop@jerumed.com",
    website: "https://jerumed.com",
    image: "/images/clinic-shop.webp",
    logo: "/jerumed_shop.webp",
    services: ["Pharmazeutika", "Medizinbedarf", "Wellnessprodukte", "Nahrungsergänzung", "Körperpflege"],
    openingHours: allDay(),
    accentColor: "#f59e0b",
  }),
];

export function getClinicBySlug(slug: string): Clinic | undefined {
  return clinics.find((c) => c.slug === slug);
}

export function getClinicsByCategory(category: string): Clinic[] {
  return clinics.filter((c) => c.category === category);
}

export function getClinicsByCity(city: string): Clinic[] {
  return clinics.filter((c) => c.city === city);
}

export const clinicCategories = [
  { value: "general-practice", label: "Hausarztpraxis" },
  { value: "beauty-aesthetic", label: "Ästhetik & Schönheit" },
  { value: "laboratory", label: "Labor" },
  { value: "pharmacy", label: "Apotheke" },
  { value: "telemedicine", label: "Telemedizin" },
  { value: "urology", label: "Urologie" },
  { value: "wellness", label: "Wellness" },
  { value: "medical-shop", label: "Medizinshop" },
  { value: "specialized", label: "Fachklinik" },
  { value: "natural-medicine", label: "Naturheilmedizin" },
];

export const cities = [...new Set(clinics.map((c) => c.city))];
