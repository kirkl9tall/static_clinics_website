import { createLayoutMetadata } from "@/lib/metadata";

export const generateMetadata = createLayoutMetadata("/clinics", {
  de: {
    title: "Hausarztpraxen & Ärztezentren in Zürich, Dübendorf, Winterthur, Wald & Zug",
    description: "Entdecken Sie die Jerumed-Praxisstandorte: Hausarztpraxis Altstetten (Badenerstrasse 621), Seefeld (Seefeldstrasse 187), Dübendorf (Walk-in Notfall ohne Termin), Winterthur (Eichgutpraxis), Praxis Felsenau Wald und UroHealth Zug. Neue Patienten willkommen!",
  },
  en: {
    title: "Medical Clinics & Family Doctor Practices in Zurich, Dübendorf, Winterthur & Zug",
    description: "Explore Praxen Jerumed clinics: General practice in Zurich Altstetten & Seefeld, Dübendorf walk-in clinic without appointment, Winterthur, Wald, and UroHealth Center Zug. English-speaking staff.",
  },
});

export default function ClinicsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
