"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { PRACTICE_IDS, serviceTable } from "@/data/practices";
import { MEDESTHEC_CONTACT_URL } from "@/lib/booking";
import s from "./home.module.css";

export default function Services() {
  const t = useTranslations("home.services");
  const place = useTranslations("home.places");
  return (
    <section className={s.services} id="leistungen">
      <div className="container-wide">
        <div className={s.servicesHead}>
          <h2>{t("title")}</h2>
          <p>{t("text")}</p>
        </div>
        <table className={s.matrix} role="table">
          <caption className="sr-only">{t("caption")}</caption>
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">{t("service")}</th>
              {PRACTICE_IDS.map((id) => <th key={id} scope="col" role="columnheader">{place(id)}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {serviceTable.map(({ key, href, at }) => (
              <tr key={key} role="row">
                <th scope="row" role="rowheader"><Link href={href}>{t(`rows.${key}`)}</Link></th>
                {PRACTICE_IDS.map((id) => {
                  const has = at.includes(id);
                  return (
                    <td key={id} role="cell" data-place={place(id)} className={has ? s.has : undefined}>
                      <span className={has ? s.open : s.closed} />
                      <span className="sr-only">{t(has ? "yes" : "no")}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.medesthec}>
          {t.rich("medesthec", {
            link: (chunks) => <a href={MEDESTHEC_CONTACT_URL} target="_blank" rel="noopener noreferrer">{chunks}</a>,
          })}
        </p>
      </div>
    </section>
  );
}
