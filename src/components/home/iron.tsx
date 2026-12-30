"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import s from "./home.module.css";

export default function Iron() {
  const t = useTranslations("home.iron");
  return (
    <section>
      <div className="container-wide">
        <div className={s.iron}>
          <div>
            <h2>{t("title")}</h2>
            <p>{t("text")}</p>
            <Link className="btn btn-secondary" href="/eisenzentrum-zuerich">{t("button")}</Link>
          </div>
          <Image src="/images/service-iron.webp" alt={t("imageAlt")} width={800} height={625} />
        </div>
      </div>
    </section>
  );
}
