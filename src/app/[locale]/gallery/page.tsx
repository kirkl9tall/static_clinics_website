"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Filter, Hero, Items, Section } from "@/components/page/parts";

type Text = { de: string; en: string };

// There are no photos of the rooms yet, so this is a list without pictures.
// Equipment must match the services table in src/data/practices.ts.
const rooms: { category: string; clinic: string; label: Text }[] = [
  { category: "clinics", clinic: "Praxis Seefeld", label: { de: "Empfang & Rezeption", en: "Reception" } },
  { category: "treatment", clinic: "Praxis Seefeld", label: { de: "Behandlungszimmer", en: "Treatment room" } },
  { category: "laboratories", clinic: "Praxis Dübendorf", label: { de: "Praxiseigenes Labor", en: "In-house laboratory" } },
  { category: "waiting", clinic: "Praxis Altstetten", label: { de: "Wartebereich für Patienten", en: "Waiting area for patients" } },
  { category: "equipment", clinic: "Praxis Dübendorf", label: { de: "EKG & Ergometrie", en: "ECG & exercise ECG" } },
  { category: "clinics", clinic: "Praxis Winterthur", label: { de: "Eingang Eichgutpraxis", en: "Entrance of the Eichgutpraxis" } },
  { category: "treatment", clinic: "MedEsthec", label: { de: "Ästhetik Behandlungsraum", en: "Aesthetic treatment room" } },
  { category: "laboratories", clinic: "Praxis Altstetten", label: { de: "Blutanalyse Station", en: "Blood analysis station" } },
  { category: "equipment", clinic: "Praxis Altstetten", label: { de: "Funktionsdiagnostik & EKG", en: "Function diagnostics & ECG" } },
  { category: "waiting", clinic: "MedEsthec", label: { de: "Lounge Seefeld", en: "Lounge in Seefeld" } },
  { category: "clinics", clinic: "Praxis Wald", label: { de: "Praxis Felsenau Wald", en: "Praxis Felsenau in Wald" } },
  { category: "treatment", clinic: "Praxis Winterthur", label: { de: "Notfall- & Wundversorgungsraum", en: "Acute & wound care room" } },
  { category: "equipment", clinic: "Praxis Seefeld", label: { de: "Lungenfunktionsmessung", en: "Lung function test" } },
  { category: "laboratories", clinic: "Praxis Winterthur", label: { de: "Diagnostiklabor", en: "Diagnostic laboratory" } },
  { category: "waiting", clinic: "Praxis Dübendorf", label: { de: "Familien Wartezone", en: "Family waiting area" } },
  { category: "clinics", clinic: "MedEsthec", label: { de: "Seefeldstrasse 187", en: "Seefeldstrasse 187" } },
  { category: "treatment", clinic: "Praxis Wald", label: { de: "Sprechzimmer Allgemeine Medizin", en: "Consulting room for general medicine" } },
  { category: "equipment", clinic: "MedEsthec", label: { de: "Medizinisches Lasersystem", en: "Medical laser system" } },
  { category: "waiting", clinic: "Praxis Altstetten", label: { de: "Empfangsbereich Badenerstrasse", en: "Reception area Badenerstrasse" } },
  { category: "clinics", clinic: "Praxis Dübendorf", label: { de: "Praxisräume Dübendorf", en: "Practice rooms in Dübendorf" } },
];

const filters: { value: string; label: Text }[] = [
  { value: "all", label: { de: "Alle Räume", en: "All rooms" } },
  { value: "clinics", label: { de: "Standorte", en: "Locations" } },
  { value: "laboratories", label: { de: "Praxislabore", en: "Laboratories" } },
  { value: "treatment", label: { de: "Behandlungszimmer", en: "Treatment rooms" } },
  { value: "waiting", label: { de: "Wartebereiche", en: "Waiting areas" } },
  { value: "equipment", label: { de: "Medizintechnik", en: "Medical equipment" } },
];

export default function GalleryPage() {
  const isEn = useLocale() === "en";
  const l = isEn ? "en" : "de";
  const [category, setCategory] = useState("all");
  return (
    <>
      <Hero
        eyebrow={isEn ? "Our Rooms" : "Unsere Räumlichkeiten"}
        title={isEn ? "Practice Gallery &" : "Praxis-Galerie &"}
        accent={isEn ? "Equipment" : "Ausstattung"}
        lead={isEn
          ? "Modern, welcoming practice rooms in Zurich, Dübendorf, Winterthur and Wald ZH – designed for your well-being and first-class medical care."
          : "Moderne, einladende Praxisräume in Zürich, Dübendorf, Winterthur und Wald ZH – gestaltet für Ihr Wohlbefinden und erstklassige medizinische Betreuung."}
      />
      <Section>
        <Filter label={filters[0].label[l]} options={filters.map((f) => ({ value: f.value, label: f.label[l] }))} value={category} onChange={setCategory} />
        <Items
          cols={4}
          level={2}
          items={rooms.filter((r) => category === "all" || r.category === category).map((r) => ({
            eyebrow: filters.find((f) => f.value === r.category)?.label[l],
            title: r.label[l],
            text: r.clinic,
          }))}
        />
      </Section>
    </>
  );
}
