import { useTranslations } from "next-intl";
import { formatWeek } from "@/lib/hours";
import type { OpeningHours } from "@/types";

/** Opening hours as one line of text in the current language. */
export function useHoursText() {
  const t = useTranslations("home.week");
  const td = useTranslations("common.daysShort");
  return (hours: OpeningHours[]) => formatWeek(hours, { day: td, and: t("and"), byArrangement: t("arrangement") });
}
