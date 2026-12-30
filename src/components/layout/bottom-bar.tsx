"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import BookLink from "./book-link";
import s from "./site.module.css";

/** Two large buttons at the bottom of the screen, phones only. */
export default function BottomBar() {
  const t = useTranslations("nav");
  return (
    <nav className={s.bar} aria-label={t("quick")}>
      <Link href="/#praxen" className="btn btn-secondary">{t("call")}</Link>
      <BookLink />
    </nav>
  );
}
