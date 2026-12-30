import { useTranslations } from "next-intl";
import { CENTRAL_EMAIL, CENTRAL_PHONE } from "@/data/network";
import { telHref } from "@/lib/phone";
import s from "./home.module.css";

export default function Contact() {
  const t = useTranslations("home.contact");
  return (
    <section className={s.contact} id="kontakt">
      <div className={`container-wide ${s.contactGrid}`}>
        <h2>{t("title")}</h2>
        <div>
          <p>{t("phone")}</p>
          <a className={s.big} href={telHref(CENTRAL_PHONE)}>{CENTRAL_PHONE}</a>
        </div>
        <div>
          <p>{t("email")}</p>
          <a className={s.big} href={`mailto:${CENTRAL_EMAIL}`}>{CENTRAL_EMAIL}</a>
        </div>
      </div>
    </section>
  );
}
