import type { PracticeId } from "@/data/practices";

/**
 * Extra closed days of a practice, for example company holidays.
 * On these days the website shows "Heute geschlossen, wieder ...". `from` and `to` are both included.
 * An entry also wins over a public holiday: use it once you know that a practice is closed on that day.
 *
 * Example: { practice: "seefeld", from: "2027-07-19", to: "2027-07-30" },
 */
export const closures: { practice: PracticeId; from: string; to: string }[] = [
  { practice: "altstetten", from: "2026-12-31", to: "2026-12-31" },
  { practice: "seefeld", from: "2026-12-31", to: "2026-12-31" },
  { practice: "duebendorf", from: "2026-12-31", to: "2026-12-31" },
  { practice: "winterthur", from: "2026-12-31", to: "2026-12-31" },
  { practice: "wald", from: "2026-12-31", to: "2026-12-31" },
];
