import { Doctor } from "@/types";

export const doctors: Doctor[] = [
  {
    id: "abuawad",
    slug: "dr-a-abuawad",
    name: "Dipl. Arzt Awad Abuawad",
    title: "Praktischer Arzt",
    specialty: "Hausarztmedizin",
    languages: ["Deutsch", "Arabisch"],
    bio: "Dipl. Arzt Awad Abuawad ist Praktischer Arzt und in allen fünf Praxen tätig: Zürich Altstetten, Zürich Seefeld, Dübendorf, Winterthur und Praxis Felsenau in Wald ZH. Er spricht Deutsch und Arabisch (طبيب عام عربي).",
    image: "/doc2.webp",
    clinicIds: ["altstetten", "seefeld", "duebendorf", "winterthur", "wald"],
    availability: "available",
    phone: "044 244 09 99",
    email: "a.abuawad@jerumed.com",
  },
  {
    id: "rodriguez",
    slug: "dr-saskia-rodriguez",
    name: "Dr. med. (RO) Saskia Rodriguez",
    title: "Praktische Ärztin",
    specialty: "Hausarztmedizin",
    languages: ["Deutsch", "Spanisch", "Englisch", "Französisch", "Rumänisch"],
    bio: "Dr. med. (RO) Saskia Rodriguez ist Praktische Ärztin in Zürich Altstetten, Dübendorf und in der Praxis Felsenau in Wald ZH. Zu ihren Themen gehören Frauengesundheit und Vorsorge. Sie spricht Deutsch, Spanisch, Englisch, Französisch und Rumänisch.",
    image: "/doc1.webp",
    clinicIds: ["altstetten", "duebendorf", "wald"],
    availability: "available",
    phone: "044 244 09 99",
    email: "s.rodriguez@jerumed.com",
  },
  {
    id: "kassar",
    slug: "dr-kassar",
    name: "PD Dr. med. Mohammad Kassar",
    title: "Facharzt für Kardiologie, Privatdozent",
    specialty: "Kardiologie",
    languages: ["Deutsch", "Arabisch", "Englisch"],
    bio: "PD Dr. med. Mohammad Kassar ist Facharzt für Kardiologie und Privatdozent. In den Praxen Altstetten und Winterthur betreut er Patientinnen und Patienten mit Herz-Kreislauf-Erkrankungen, Bluthochdruck und Herzinsuffizienz (Deutsch, Arabisch, Englisch).",
    image: "/doc3.webp",
    clinicIds: ["altstetten", "winterthur"],
    availability: "available",
    phone: "044 244 09 99",
    email: "kontakt@jerumed.com",
  },
  {
    id: "zahran",
    slug: "dr-amin-zahran",
    name: "Dr. med. Amin Zahran",
    title: "Facharzt für Allgemeine Innere Medizin",
    specialty: "Hausarztmedizin",
    languages: ["Deutsch", "Arabisch"],
    bio: "Dr. med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin. Er betreut Patientinnen und Patienten in den Praxen Altstetten und Seefeld (Deutsch, Arabisch).",
    image: "/doc-zahran.webp",
    clinicIds: ["altstetten", "seefeld"],
    availability: "limited",
    phone: "044 244 09 99",
    email: "a.zahran@jerumed.com",
  },
  {
    id: "alsaaydeh",
    slug: "dr-jamil-alsaaydeh",
    name: "Dr. med. Jamil Alsaaydeh",
    title: "Facharzt für Urologie FMH",
    specialty: "Urologie",
    languages: ["Deutsch", "Englisch", "Russisch", "Arabisch"],
    bio: "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie FMH. In den Praxen Altstetten und Winterthur behandelt er Männer und Frauen bei Prostata-, Blasen- und Nierenleiden.",
    image: "/doc4.webp",
    clinicIds: ["altstetten", "winterthur"],
    availability: "available",
    phone: "044 244 09 90",
    email: "j.alsaaydeh@jerumed.com",
  },
  {
    id: "bachtsetzis",
    slug: "dr-chris-bachtsetzis",
    name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
    title: "Arzt, Prävention & Longevity-Medizin",
    specialty: "Prävention & Longevity-Medizin",
    languages: ["Deutsch", "Englisch", "Griechisch"],
    bio: "Dr. med. (CY) Christos Sergios Bachtsetzis ist Arzt mit Schwerpunkt Prävention und Longevity-Medizin in den Praxen Altstetten und Seefeld. Zu seinen Themen gehören IV-Infusionen, Vitalstoffanalysen und metabolische Check-ups (Deutsch, Englisch, Griechisch).",
    image: "/chris.webp",
    clinicIds: ["altstetten", "seefeld"],
    availability: "available",
    phone: "044 244 09 99",
    email: "c.bachtsetzis@jerumed.com",
  },
];

export function getDoctorBySlug(slug: string) {
  return doctors.find((d) => d.slug === slug);
}
export function getDoctorsByClinic(clinicId: string) {
  return doctors.filter((d) => d.clinicIds.includes(clinicId));
}
export function getDoctorsBySpecialty(specialty: string) {
  return doctors.filter((d) => d.specialty === specialty);
}
export const specialties = [...new Set(doctors.map((d) => d.specialty))];
