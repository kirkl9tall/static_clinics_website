import { useLocale, useTranslations } from "next-intl";
import { AUMI_URL } from "@/data/network";
import s from "./home.module.css";

export interface FaqItem { question: string; answer: string }

export default function Faq({ items }: { items: FaqItem[] }) {
  const t = useTranslations("home.faq");
  const ti = useTranslations("home.insurance");
  const locale = useLocale();
  return (
    <section id="fragen">
      <div className={`container-wide ${s.faq}`}>
        <div>
          <h2>{t("title")}</h2>
          <div className={s.insurance}>
            <h3>{ti("title")}</h3>
            <p>{ti("text")}</p>
            <a href={AUMI_URL[locale] ?? AUMI_URL.de} target="_blank" rel="noopener noreferrer">{ti("link")}</a>
          </div>
        </div>
        <div>
          {items.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
