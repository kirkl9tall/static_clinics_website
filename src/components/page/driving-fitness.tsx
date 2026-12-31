"use client";

import { practiceOf, practices, type PracticeId } from "@/data/practices";
import { fullAddress } from "@/lib/address";
import { Actions, Checks, Facts, Items, Section } from "./parts";

/** Order and names of the locations as they are used for this examination. */
const locations: { id: PracticeId; place: string; short: string; title: string; en: string; url: string }[] = [
  { id: "altstetten", place: "Zürich Altstetten", short: "Verkehrsmedizin Stufe 3 Altstetten", title: "Verkehrsmedizin Stufe 3 Altstetten (Hausarztpraxis Altstetten)", en: "Zurich Altstetten (Hausarztpraxis Altstetten)", url: "https://praxis-altstetten.ch/verkehrsmedizin" },
  { id: "seefeld", place: "Zürich Seefeld", short: "Verkehrsmedizin Stufe 3 Seefeld", title: "Verkehrsmedizin Stufe 3 Seefeld (Praxis Seefeld)", en: "Zurich Seefeld (Praxis Seefeld)", url: "https://www.praxis-seefeld.ch/verkehrsmedizin" },
  { id: "duebendorf", place: "Dübendorf", short: "Strassenverkehrsuntersuchung Dübendorf", title: "Strassenverkehrsuntersuchung Dübendorf (Hausarztpraxis Dübendorf)", en: "Dübendorf (Hausarztpraxis Dübendorf)", url: "https://hausarztpraxis-duebendorf.ch/verkehrsmedizin" },
  { id: "winterthur", place: "Winterthur", short: "Strassenverkehrsuntersuchung Winterthur", title: "Strassenverkehrsuntersuchung Winterthur (Hausarztpraxis Winterthur)", en: "Winterthur (Hausarztpraxis Winterthur)", url: "https://www.hausarztpraxis-winterthur.ch/verkehrsmedizin" },
  { id: "wald", place: "Felsenau & Wald ZH", short: "Verkehrsmedizin Stufe 3 Felsenau", title: "Verkehrsmedizin Stufe 3 Felsenau (Praxis Felsenau Wald ZH)", en: "Wald ZH (Praxis Felsenau Wald ZH)", url: "https://praxis-felsenau.ch/verkehrsmedizin" },
];

/** Extra sections of the service page "Fahreignung". */
export default function DrivingFitness({ locale }: { locale: "de" | "en" }) {
  const isEn = locale === "en";
  return (
    <>
      <Section
        tint
        eyebrow={isEn ? "Traffic Medicine" : "Verkehrsmedizin"}
        title={isEn ? "Road Traffic Examinations Zurich & Traffic Medicine Assessments (Levels 1 to 3)" : "Strassen\u00ADverkehrs\u00ADuntersuchung Zürich & Verkehrsmedizinische Untersuchung (Stufen 1 bis 3)"}
        text={isEn ? "The Jerumed practices offer medical driving fitness assessments and road traffic examinations levels 1 to 3 at five locations in the canton of Zurich:" : "Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und amtliche Strassenverkehrsuntersuchungen der Stufen 1 bis 3 an fünf Standorten im Kanton Zürich an:"}
        after={
          <>
            <p>{isEn ? "The assessments are carried out by recognised doctors, including" : "Die Untersuchungen erfolgen durch anerkannte Ärztinnen und Ärzte, darunter"} <strong>Dipl. Arzt Awad Abuawad</strong> {isEn ? "and" : "und"} <strong>Dr. med. (RO) Saskia Rodriguez</strong>.</p>
            <p>{isEn ? "Patients can book their appointment at the location of their choice." : "Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren."}</p>
            <Actions items={[{ label: isEn ? "Book your traffic medicine assessment now" : "Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen", book: true }]} />
          </>
        }
      >
        <Checks items={practices.map((p) => {
          const l = locations.find((loc) => loc.id === p.id)!;
          return `${isEn ? l.en : l.short} – ${fullAddress(p)}`;
        })} />
      </Section>

      <Section level={3} title={isEn ? "The Examination Levels at a Glance" : "Die einzelnen Untersuchungsstufen im Überblick"}>
        <Items
          level={4}
          items={[
            {
              eyebrow: isEn ? "Level 1" : "Stufe 1",
              title: isEn ? "Seniors Aged 75 and Over" : "Senioren ab 75 Jahren",
              text: isEn ? "Examination required by law every 2 years for private licence holders (categories A, A1, B, B1, F, G, M)." : "Gesetzliche Kontrolluntersuchung alle 2 Jahre für private Führerausweisinhaber (Kategorien A, A1, B, B1, F, G, M).",
              points: isEn ? ["Check of visual acuity & field of vision", "Hearing test & mobility", "Cognitive & psychomotor tests"] : ["Überprüfung Sehschärfe & Gesichtsfeld", "Hörtest & Beweglichkeit", "Kognitive & psychomotorische Tests"],
            },
            {
              eyebrow: isEn ? "Level 2" : "Stufe 2",
              title: isEn ? "Road Traffic Examination Level 2 (Professional Drivers)" : "Strassenverkehrsuntersuchung Stufe 2 Zürich (Berufschauffeure)",
              text: isEn ? "Periodic assessment of the 2nd medical group for lorries (C, C1), buses (D, D1), taxis (BPT) and ambulances." : "Periodische Abklärung der 2. medizinischen Gruppe für Lastwagen (C, C1), Busse (D, D1), Taxis (BPT) und Ambulanz im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.",
              points: isEn ? ["Strict vision requirements & urine check", "Cardiovascular risk analysis", "Every 5 years, from age 50 every 3 years, from age 75 every 2 years"] : ["Strenge Sehanforderungen & Urin-Check", "Herz-Kreislauf-Risikoanalyse", "Alle 5 Jahre, ab 50 Jahren alle 3 Jahre, ab 75 Jahren alle 2 Jahre"],
            },
            {
              eyebrow: isEn ? "Level 3" : "Stufe 3",
              title: isEn ? "Road Traffic Examination Level 3 (Special Requirements)" : "Strassenverkehrsuntersuchung Stufe 3 Zürich (Spezifische Auflagen)",
              text: isEn ? "Examinations for pre-existing conditions (diabetes, heart attack, stroke) or requirements set by the authorities after a licence withdrawal. Depending on the authority's order, a level 4 examination is necessary. Please bring the letter from the authority with you. We do not offer level 4 examinations. These are carried out, for example, by the Institute of Forensic Medicine of the University of Zurich." : "Untersuchungen bei Vorerkrankungen (Diabetes, Herzinfarkt, Schlaganfall) oder behördlichen Auflagen nach Entzug im Rahmen der Strassenverkehrsuntersuchung Stufe 3 Zürich. Je nach Verfügung ist eine Untersuchung der Stufe 4 nötig. Bitte bringen Sie das Schreiben der Behörde mit. Untersuchungen der Stufe 4 bieten wir nicht an. Dafür ist zum Beispiel das Institut für Rechtsmedizin der Universität Zürich zuständig.",
              points: isEn ? ["Medical examination", "Assessment of the risk of hypoglycaemia", "The authority decides on the driving licence"] : ["Ärztliche Untersuchung", "Beurteilung der Hypoglykämie-Gefahr", "Über den Führerausweis entscheidet die Behörde"],
            },
          ]}
        />
      </Section>

      <Section tint level={3} title={isEn ? "Documents You Need – Checklist for Your Appointment" : "Erforderliche Unterlagen – Checkliste für Ihren Termin"}>
        <Facts
          items={[
            { term: isEn ? "Official request form" : "Offizielles Aufgebotsformular", text: isEn ? "The original from the cantonal road traffic office (StVA)." : "Vom kantonalen Strassenverkehrsamt (StVA) im Original mitgebracht." },
            { term: isEn ? "Official photo ID" : "Amtlicher Lichtbildausweis", text: isEn ? "Valid Swiss identity card (ID) or passport." : "Gültige Schweizer Identitätskarte (ID) oder Reisepass." },
            { term: isEn ? "Current driving licence" : "Aktueller Führerausweis", text: isEn ? "Please show the original for verification." : "Führerausweis im Original zur Verifizierung vorlegen." },
            { term: isEn ? "Glasses & prescription card" : "Sehhilfen & Brillenpass", text: isEn ? "Your glasses or contact lenses, including your current prescription card or eye test." : "Ihre Brille oder Kontaktlinsen inklusive aktuellem Brillenpass/Sehtest." },
            { term: isEn ? "Current list of medication" : "Aktuelle Medikamentenliste", text: isEn ? "All medication you take regularly, with the dosage." : "Aufstellung aller regelmässig eingenommenen Präparate mit Dosierung." },
            { term: isEn ? "Previous medical reports" : "Medizinische Vorbefunde", text: isEn ? "Reports on chronic conditions (e.g. heart, diabetes, neurology)." : "Berichte bei chronischen Erkrankungen (z. B. Herz, Diabetes, Neurologie)." },
          ]}
        />
      </Section>

      <Section level={3} title={isEn ? "The Examination – Step by Step" : "Untersuchungsablauf – Schritt für Schritt"}>
        <Items
          cols={4}
          level={4}
          items={[
            { number: "01", title: isEn ? "Medical History" : "Anamnese", text: isEn ? "Check of your documents, your medical history and the medication you take." : "Überprüfung Ihrer Unterlagen, Abklärung der Krankengeschichte und Erfassung eingenommener Medikamente." },
            { number: "02", title: isEn ? "Eye & Hearing Test" : "Seh- & Hörtest", text: isEn ? "Standardised tests of visual acuity, field of vision, twilight vision and hearing according to the StVA guidelines." : "Standardisierte Prüfung von Sehschärfe, Gesichtsfeld, Dämmerungssehen und Hörvermögen gemäss StVA-Richtlinien." },
            { number: "03", title: isEn ? "Physical Check" : "Körperlicher Check", text: isEn ? "Blood pressure & pulse, neurological reflexes, mobility test and short cognitive test." : "Messung von Blutdruck & Puls, neurologische Reflexprüfung, Mobilitätstest und kognitive Kurztestung." },
            { number: "04", title: isEn ? "StVA Certificate" : "StVA-Zeugnis", text: isEn ? "Discussion of the findings, issue of the certificate and transmission of the result to the road traffic office. The authority decides on the driving licence." : "Abschliessende Befundbesprechung, Ausstellung des amtlichen Attests und Übermittlung des Ergebnisses an das Strassenverkehrsamt. Über den Führerausweis entscheidet die Behörde." },
          ]}
        />
      </Section>

      <Section
        tint
        level={3}
        title={isEn ? "Locations for Your Traffic Medicine Assessment" : "Standorte für Ihre verkehrsmedizinische Untersuchung"}
        text={isEn ? "Choose your location in the canton of Zurich. The assessments are carried out by recognised doctors, including Dipl. Arzt Awad Abuawad and Dr. med. (RO) Saskia Rodriguez:" : "Sie suchen eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich? Wählen Sie Ihren gewünschten Standort im Kanton Zürich – die Untersuchungen erfolgen durch anerkannte Ärztinnen und Ärzte, darunter Dipl. Arzt Awad Abuawad und Dr. med. (RO) Saskia Rodriguez:"}
      >
        <Items
          level={4}
          items={locations.map((l) => {
            const p = practiceOf(l.id);
            return {
              eyebrow: isEn ? l.place.replace("Zürich", "Zurich") : l.place,
              title: isEn ? l.en : l.title,
              text: fullAddress(p),
              actions: [
                { label: p.phone, tel: p.phone },
                { label: isEn ? "Location details" : "Standort-Details", about: l.place, href: l.url },
                { label: isEn ? "Book" : "Buchen", about: l.place, book: true },
              ],
            };
          })}
        />
      </Section>
    </>
  );
}
