import { useLocale } from "next-intl";

/**
 * English translations for short German terms stored in `src/data/*`
 * (clinic service tags, doctor specialties, languages, certifications, education).
 *
 * The data files are written in German (the default locale). Longer texts
 * (descriptions, bios, service items) live in `messages/*.json`; these short,
 * reusable labels are translated here so the data files stay the single source
 * of truth. A term missing here falls back to the German original.
 */
const EN: Record<string, string> = {
  // Clinic service tags
  Allgemeinmedizin: "General Medicine",
  Vorsorgeuntersuchungen: "Check-ups",
  Impfungen: "Vaccinations",
  Labor: "Laboratory",
  Kleinchirurgie: "Minor Surgery",
  Röntgen: "X-Ray",
  Notfallversorgung: "Emergency Care",
  Präventivmedizin: "Preventive Medicine",
  EKG: "ECG",
  Spirometrie: "Spirometry",
  Apotheke: "Pharmacy",
  Reisemedizin: "Travel Medicine",
  "Chronische Erkrankungen": "Chronic Conditions",
  Prävention: "Prevention",
  Gesundheitsberatung: "Health Counselling",
  Botox: "Botox",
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
  Urologie: "Urology",

  // Languages
  Deutsch: "German",
  Arabisch: "Arabic",
  Spanisch: "Spanish",
  Englisch: "English",
  Französisch: "French",
  Rumänisch: "Romanian",
  Russisch: "Russian",
  Griechisch: "Greek",

  // Certifications & education
  "Diplom Allgemeinmedizin": "Diploma in General Medicine",
  Praxisleitung: "Practice Management",
  Frauengesundheit: "Women's Health",
  "Facharzt Allgemeinmedizin": "Specialist in General Medicine",
  Lehrarzt: "Teaching Physician",
  "Facharzt Urologie": "Specialist in Urology",
  Kinderurologie: "Paediatric Urology",
  Biohacking: "Biohacking",
  "Metabolische Gesundheit": "Metabolic Health",
  "Medizinstudium – Allgemeinmedizin": "Medical Degree – General Medicine",
  Praxismanagement: "Practice Management",
  "Medizinische Universität – Doktor der Medizin": "Medical University – Doctor of Medicine",
  "Zertifikat Frauengesundheit": "Certificate in Women's Health",
  Medizinstudium: "Medical Degree",
  "Internationale Zusatzausbildungen in Prävention und Biohacking":
    "International further training in prevention and biohacking",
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
