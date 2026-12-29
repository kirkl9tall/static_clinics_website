"use client";

import { practiceOf, practices, type PracticeId } from "@/data/practices";
import { fullAddress } from "@/lib/address";
import { Actions, Checks, Facts, Items, Section } from "./parts";

/** Order and names of the locations as they are used for this examination. */
const locations: { id: PracticeId; place: string; short: string; title: string; url: string }[] = [
  { id: "altstetten", place: "Zürich Altstetten", short: "Verkehrsmedizin Stufe 3 Altstetten", title: "Verkehrsmedizin Stufe 3 Altstetten (Hausarztpraxis Altstetten)", url: "https://praxis-altstetten.ch/verkehrsmedizin" },
  { id: "seefeld", place: "Zürich Seefeld", short: "Verkehrsmedizin Stufe 3 Seefeld", title: "Verkehrsmedizin Stufe 3 Seefeld (Praxis Seefeld)", url: "https://www.praxis-seefeld.ch/verkehrsmedizin" },
  { id: "duebendorf", place: "Dübendorf", short: "Strassenverkehrsuntersuchung Dübendorf", title: "Strassenverkehrsuntersuchung Dübendorf (Hausarztpraxis Dübendorf)", url: "https://hausarztpraxis-duebendorf.ch/verkehrsmedizin" },
  { id: "winterthur", place: "Winterthur", short: "Strassenverkehrsuntersuchung winterthur", title: "Strassenverkehrsuntersuchung winterthur (Hausarztpraxis Winterthur)", url: "https://www.hausarztpraxis-winterthur.ch/verkehrsmedizin" },
  { id: "wald", place: "Felsenau & Wald ZH", short: "Verkehrsmedizin Stufe 3 felsenau", title: "Verkehrsmedizin Stufe 3 felsenau (Praxis Felsenau Wald ZH)", url: "https://praxis-felsenau.ch/verkehrsmedizin" },
];

/** Extra sections of the service page "Fahreignung" (German text in both languages). */
export default function DrivingFitness() {
  return (
    <>
      <Section
        tint
        eyebrow="Offizielle StVA Untersuchungsstelle"
        title="Strassenverkehrsuntersuchung Zürich & Verkehrsmedizinische Untersuchung (Stufen 1–3)"
        text="Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und amtliche Strassenverkehrsuntersuchungen der Stufen 1, 2 und 3 an fünf Standorten im Kanton Zürich an:"
        after={
          <>
            <p>Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter <strong>Dipl. Arzt Awad Abuawad</strong> und <strong>Dr. med. (RO) Saskia Rodriguez</strong>.</p>
            <p>Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren.</p>
            <Actions items={[{ label: "Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen", book: true }]} />
          </>
        }
      >
        <Checks items={practices.map((p) => `${locations.find((l) => l.id === p.id)!.short} – ${fullAddress(p)}`)} />
      </Section>

      <Section level={3} title="Die einzelnen Untersuchungsstufen im Überblick">
        <Items
          level={4}
          items={[
            {
              eyebrow: "Stufe 1",
              title: "Senioren ab 75 Jahren",
              text: "Gesetzliche Kontrolluntersuchung alle 2 Jahre für private Führerausweisinhaber (Kategorien A, A1, B, B1, F, G, M).",
              points: ["Überprüfung Sehschärfe & Gesichtsfeld", "Hörtest & Beweglichkeit", "Kognitive & psychomotorische Tests"],
            },
            {
              eyebrow: "Stufe 2",
              title: "Strassenverkehrsuntersuchung Stufe 2 Zürich (Berufschauffeure)",
              text: "Periodische Abklärung der 2. medizinischen Gruppe für Lastwagen (C, C1), Busse (D, D1), Taxis (BPT) und Ambulanz im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.",
              points: ["Strenge Sehanforderungen & Urin-Check", "Herz-Kreislauf-Risikoanalyse", "5- bzw. 3-Jahres-Intervalle"],
            },
            {
              eyebrow: "Stufe 3",
              title: "Strassenverkehrsuntersuchung Stufe 3 Zürich (Spezifische Auflagen)",
              text: "Untersuchungen bei Vorerkrankungen (Diabetes, Herzinfarkt, Schlaganfall) oder behördlichen Auflagen nach Entzug im Rahmen der Strassenverkehrsuntersuchung Stufe 3 Zürich.",
              points: ["Fachärztliche Begutachtung", "Beurteilung der Hypoglykämie-Gefahr", "Behördliche Wiederzulassung"],
            },
          ]}
        />
      </Section>

      <Section tint level={3} title="Erforderliche Unterlagen – Checkliste für Ihren Termin">
        <Facts
          items={[
            { term: "Offizielles Aufgebotsformular", text: "Vom kantonalen Strassenverkehrsamt (StVA) im Original mitgebracht." },
            { term: "Amtlicher Lichtbildausweis", text: "Gültige Schweizer Identitätskarte (ID) oder Reisepass." },
            { term: "Aktueller Führerausweis", text: "Führerausweis im Original zur Verifizierung vorlegen." },
            { term: "Sehhilfen & Brillenpass", text: "Ihre Brille oder Kontaktlinsen inklusive aktuellem Brillenpass/Sehtest." },
            { term: "Aktuelle Medikamentenliste", text: "Aufstellung aller regelmässig eingenommenen Präparate mit Dosierung." },
            { term: "Medizinische Vorbefunde", text: "Berichte bei chronischen Erkrankungen (z. B. Herz, Diabetes, Neurologie)." },
          ]}
        />
      </Section>

      <Section level={3} title="Untersuchungsablauf – Schritt für Schritt">
        <Items
          cols={4}
          level={4}
          items={[
            { number: "01", title: "Anamnese", text: "Überprüfung Ihrer Unterlagen, Abklärung der Krankengeschichte und Erfassung eingenommener Medikamente." },
            { number: "02", title: "Seh- & Hörtest", text: "Standardisierte Prüfung von Sehschärfe, Gesichtsfeld, Dämmerungssehen und Hörvermögen gemäss StVA-Richtlinien." },
            { number: "03", title: "Körperlicher Check", text: "Messung von Blutdruck & Puls, neurologische Reflexprüfung, Mobilitätstest und kognitive Kurztestung." },
            { number: "04", title: "StVA-Zeugnis", text: "Abschliessende Befundbesprechung, Ausstellung des amtlichen Attests und direkte Freigabe für das Amt." },
          ]}
        />
      </Section>

      <Section
        tint
        level={3}
        title="Standorte für Ihre verkehrsmedizinische Untersuchung"
        text="Sie suchen eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich? Wählen Sie Ihren gewünschten Standort im Kanton Zürich – alle Praxen verfügen über amtlich anerkannte Verkehrsmediziner (Dipl. Arzt Awad Abuawad & Dr. med. (RO) Saskia Rodriguez):"
      >
        <Items
          level={4}
          items={locations.map((l) => {
            const p = practiceOf(l.id);
            return {
              eyebrow: l.place,
              title: l.title,
              text: fullAddress(p),
              actions: [
                { label: p.phone, tel: p.phone },
                { label: "Standort-Details", about: l.place, href: l.url },
                { label: "Buchen", about: l.place, book: true },
              ],
            };
          })}
        />
      </Section>
    </>
  );
}
