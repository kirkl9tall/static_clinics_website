import { clinics } from "@/data/clinics";
import type { Clinic } from "@/types";

/** The five practices in the order of the home page. All facts come from clinics.ts. */
export const PRACTICE_IDS = ["altstetten", "seefeld", "duebendorf", "winterthur", "wald"] as const;
export type PracticeId = (typeof PRACTICE_IDS)[number];
export type Practice = Clinic & { id: PracticeId };

export const practices = PRACTICE_IDS.map((id) => clinics.find((c) => c.id === id)) as Practice[];

/** Rows of the services table: which practice offers what, and the page that explains it. */
export const serviceTable: { key: string; href: string; at: readonly PracticeId[] }[] = [
  { key: "family", href: "/services/praevention", at: PRACTICE_IDS },
  { key: "lab", href: "/services/labor", at: PRACTICE_IDS },
  { key: "ecg", href: "/services/herzuntersuchung", at: PRACTICE_IDS },
  { key: "traffic", href: "/services/fahreignung", at: PRACTICE_IDS },
  { key: "iron", href: "/eisenzentrum-zuerich", at: ["altstetten", "seefeld", "duebendorf", "wald"] },
  { key: "lung", href: "/services/lungenuntersuchung", at: ["altstetten", "duebendorf", "winterthur", "wald"] },
  { key: "ear", href: "/ohrenreinigung-zuerich", at: ["altstetten", "duebendorf", "wald"] },
  { key: "pharmacy", href: "/services/apotheke", at: ["altstetten", "seefeld", "duebendorf", "wald"] },
  { key: "cardiology", href: "/team/dr-kassar", at: ["altstetten", "winterthur"] },
  { key: "urology", href: "/services/urologie", at: ["altstetten", "winterthur"] },
  { key: "longevity", href: "/services/longevity-naturheilmedizin", at: ["altstetten", "seefeld"] },
];

/** Practices that offer a service of the table. */
export const practicesWith = (key: string): PracticeId[] => [...serviceTable.find((row) => row.key === key)!.at];

/** Directions to Altstetten: the only wording that is confirmed. The home page has the same text in messages/*.json. */
export const ALTSTETTEN_TRAVEL = {
  de: "Tram 2 und Bahnhof Altstetten in Gehdistanz",
  en: "Tram 2 and Altstetten station within walking distance",
};

export const practiceOf = (id: PracticeId) => practices.find((p) => p.id === id)!;

/** Seat of the company: the address of the UroHealth Center in Zug. */
export const HEAD_OFFICE = clinics.find((c) => c.id === "urohealth")!;
