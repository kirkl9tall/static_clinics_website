"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/navigation";
import BookLink from "./book-link";
import s from "./site.module.css";

const NAV = [
  { key: "clinics", href: "/clinics" },
  { key: "services", href: "/services" },
  { key: "team", href: "/team" },
  { key: "faq", href: "/#fragen" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${s.header} ${open ? s.open : ""}`}>
      <div className={`container-wide ${s.headerRow}`}>
        <Link href="/" className={s.logo}>
          <Image src="/praxen-jerumed.webp" alt={`Praxen Jerumed, ${t("home")}`} width={732} height={341} priority />
        </Link>
        <button
          ref={button}
          type="button"
          className={s.menu}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {t(open ? "close" : "menu")}
        </button>
        <nav id="main-nav" className={s.nav} aria-label={t("label")}>
          {NAV.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <div className={s.lang} role="group" aria-label={t("language")}>
          {(["de", "en"] as const).map((l) => (
            <Link key={l} href={pathname} locale={l} hrefLang={l} lang={l} aria-label={l === "de" ? "DE, Deutsch" : "EN, English"} aria-current={locale === l ? "true" : undefined}>
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <BookLink className={s.headerBook} />
      </div>
    </header>
  );
}
