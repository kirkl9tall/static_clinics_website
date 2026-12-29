import { useTranslations } from "next-intl";
import { AERZTEFON, EMERGENCY_PHONE } from "@/data/network";
import { telHref } from "@/lib/phone";
import s from "./site.module.css";

export default function EmergencyBar() {
  const t = useTranslations("nav");
  return (
    <div className={s.sos}>
      <div className={`container-wide ${s.sosRow}`}>
        <div className={s.sosNumbers}>
          <a href={telHref(EMERGENCY_PHONE)}>{t("danger")}: <b>{EMERGENCY_PHONE}</b></a>
          <a href={telHref(AERZTEFON)}>AERZTEFON: <b>{AERZTEFON}</b></a>
        </div>
        <span className={s.sosNote}>{t("appointmentOnly")}</span>
      </div>
    </div>
  );
}
