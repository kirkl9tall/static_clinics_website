import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/services", {
  de: {
    title: "Medizinische Leistungen: Notfall ohne Termin, Eisenzentrum, Urologie & Allgemeinmedizin",
    description: "Umfassende medizinische Leistungen bei Praxen Jerumed: Walk-in Notfallpraxis ohne Voranmeldung, Eisenzentrum Zürich & Dübendorf, professionelle Ohrenreinigung (Ear Wax Removal), Urologie, Digitales Röntgen, hauseigene Apotheke und Ästhetische Medizin.",
  },
  en: {
    title: "Medical Services: Walk-In Urgent Care, Iron Centre, Ear Wax Removal & Urology",
    description: "Medical services at Praxen Jerumed: Walk-in clinics without appointment, Iron Centre Zurich, professional ear wax removal & cleaning, urology, digital X-ray, in-house pharmacy, and aesthetic medicine in Zurich & Switzerland.",
  },
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
