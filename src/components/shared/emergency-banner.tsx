import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";

/** Red bar with the two real emergency numbers. Never put a practice number here. */
export default function EmergencyBanner() {
  const t = useTranslations("common.emergency");
  return (
    <div className="bg-rose-600 text-white py-3">
      <div className="container-wide flex items-center justify-center gap-3 text-sm font-medium">
        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
        <p className="flex flex-col sm:flex-row sm:gap-x-6">
          <span>{t("danger")} <a href="tel:144" className="font-bold underline">144</a></span>
          <span>{t("urgent")} <a href="tel:0800336655" className="font-bold underline whitespace-nowrap">AERZTEFON 0800 33 66 55</a></span>
        </p>
      </div>
    </div>
  );
}
