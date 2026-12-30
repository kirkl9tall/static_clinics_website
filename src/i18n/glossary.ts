import { useLocale } from "next-intl";

/**
 * English translations for short German terms stored in `src/data/*`
 * (clinic service tags, doctor specialties, languages).
 *
 * The data files are written in German (the default locale). Longer texts
 * (descriptions, bios, service items) live in `messages/*.json`; these short,
 * reusable labels are translated here so the data files stay the single source
 * of truth. A term missing here falls back to the German original.
 */
const EN: Record<string, string> = {
  // Clinic service tags
  Allgemeinmedizin: "General Medicine",
  Akutsprechstunde: "Acute Consultations",
  Eisenzentrum: "Iron Centre",
  Frauengesundheit: "Women's Health",
  Vorsorgeuntersuchungen: "Check-ups",
  Impfungen: "Vaccinations",
  Labor: "Laboratory",
  Kleinchirurgie: "Minor Surgery",
  Präventivmedizin: "Preventive Medicine",
  EKG: "ECG",
  "Funktionsdiagnostik & EKG": "Function Diagnostics & ECG",
  Spirometrie: "Spirometry",
  Apotheke: "Pharmacy",
  Reisemedizin: "Travel Medicine",
  "Chronische Erkrankungen": "Chronic Conditions",
  Prävention: "Prevention",
  Gesundheitsberatung: "Health Counselling",
  Faltenbehandlung: "Wrinkle Treatment",
  Filler: "Fillers",
  Hautverjüngung: "Skin Rejuvenation",
  Lasertherapie: "Laser Therapy",
  Körperformung: "Body Contouring",
  "PRP-Therapie": "PRP Therapy",
  Gesichtsbehandlungen: "Facial Treatments",
  Hautpflege: "Skin Care",
  "Anti-Aging": "Anti-Aging",
  Wellnessmassage: "Wellness Massage",
  Schönheitsberatung: "Beauty Consultation",
  Akupunktur: "Acupuncture",
  Phytotherapie: "Herbal Medicine",
  Naturheilkunde: "Naturopathy",
  Homöopathie: "Homeopathy",
  Ernährungsberatung: "Nutritional Counselling",
  "Urologische Beratung": "Urological Consultation",
  Prostatabehandlung: "Prostate Treatment",
  Nierensteinbehandlung: "Kidney Stone Treatment",
  Blasengesundheit: "Bladder Health",
  Männergesundheit: "Men's Health",
  Pharmazeutika: "Pharmaceuticals",
  Medizinbedarf: "Medical Supplies",
  Wellnessprodukte: "Wellness Products",
  Nahrungsergänzung: "Dietary Supplements",
  Körperpflege: "Personal Care",

  // Specialties
  Hausarztmedizin: "Family Medicine",
  Kardiologie: "Cardiology",
  Urologie: "Urology",
  "Prävention & Longevity-Medizin": "Prevention & Longevity Medicine",

  // Languages
  Deutsch: "German",
  Arabisch: "Arabic",
  Spanisch: "Spanish",
  Englisch: "English",
  Französisch: "French",
  Rumänisch: "Romanian",
  Russisch: "Russian",
  Griechisch: "Greek",
};

/** Translate a German data term into the given locale (falls back to the original). */
export function translateTerm(term: string, locale: string): string {
  return locale === "en" ? (EN[term] ?? term) : term;
}

/** Hook version for client and (non-async) server components. */
export function useTerm() {
  const locale = useLocale();
  return (term: string) => translateTerm(term, locale);
}
