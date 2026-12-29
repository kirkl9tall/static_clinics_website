"use client";

import { useState } from "react";
import { Filter, Hero, Items, Section } from "@/components/page/parts";

// There are no photos of the rooms yet, so this is a list without pictures.
const rooms = [
  { category: "clinics", clinic: "Praxis Seefeld", label: "Empfang & Rezeption" },
  { category: "treatment", clinic: "Praxis Seefeld", label: "Behandlungszimmer" },
  { category: "laboratories", clinic: "Praxis Dübendorf", label: "Praxiseigenes Labor" },
  { category: "waiting", clinic: "Praxis Altstetten", label: "Wartebereich für Patienten" },
  { category: "equipment", clinic: "Praxis Dübendorf", label: "EKG & Ergometrie" },
  { category: "clinics", clinic: "Praxis Winterthur", label: "Eingang Eichgutpraxis" },
  { category: "treatment", clinic: "MedEsthec", label: "Ästhetik Behandlungsraum" },
  { category: "laboratories", clinic: "Praxis Altstetten", label: "Blutanalyse Station" },
  { category: "equipment", clinic: "Praxis Altstetten", label: "Funktionsdiagnostik & EKG" },
  { category: "waiting", clinic: "MedEsthec", label: "Lounge Seefeld" },
  { category: "clinics", clinic: "Praxis Wald", label: "Praxis Felsenau Wald" },
  { category: "treatment", clinic: "Praxis Winterthur", label: "Notfall- & Wundversorgungsraum" },
  { category: "equipment", clinic: "Praxis Seefeld", label: "Lungenfunktionsmessung" },
  { category: "laboratories", clinic: "Praxis Winterthur", label: "Diagnostiklabor" },
  { category: "waiting", clinic: "Praxis Dübendorf", label: "Familien Wartezone" },
  { category: "clinics", clinic: "MedEsthec", label: "Seefeldstrasse 187" },
  { category: "treatment", clinic: "Praxis Wald", label: "Sprechzimmer Allgemeine Medizin" },
  { category: "equipment", clinic: "MedEsthec", label: "Medizinisches Lasersystem" },
  { category: "waiting", clinic: "Praxis Altstetten", label: "Empfangsbereich Badenerstrasse" },
  { category: "clinics", clinic: "Praxis Dübendorf", label: "Praxisräume Dübendorf" },
];

const filters = [
  { value: "all", label: "Alle Räume" },
  { value: "clinics", label: "Standorte" },
  { value: "laboratories", label: "Praxislabore" },
  { value: "treatment", label: "Behandlungszimmer" },
  { value: "waiting", label: "Wartebereiche" },
  { value: "equipment", label: "Medizintechnik" },
];

export default function GalleryPage() {
  const [category, setCategory] = useState("all");
  return (
    <>
      <Hero
        eyebrow="Unsere Räumlichkeiten"
        title="Praxis-Galerie &"
        accent="Ausstattung"
        lead="Moderne, einladende Praxisräume in Zürich, Dübendorf, Winterthur und Wald ZH – gestaltet für Ihr Wohlbefinden und erstklassige medizinische Betreuung."
      />
      <Section>
        <Filter label="Alle Räume" options={filters} value={category} onChange={setCategory} />
        <Items
          cols={4}
          level={2}
          items={rooms.filter((r) => category === "all" || r.category === category).map((r) => ({
            eyebrow: filters.find((f) => f.value === r.category)?.label,
            title: r.label,
            text: r.clinic,
          }))}
        />
      </Section>
    </>
  );
}
