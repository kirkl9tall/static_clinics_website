"use client";

// Client component on purpose: links rendered by a server component here caused React hydration error #418
// when the page data arrived in pieces (busy server). The text is still in the server HTML.
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { AUMI_URL } from "@/data/network";
import { practices } from "@/data/practices";
import { MEDESTHEC_CONTACT_URL } from "@/lib/booking";
import s from "./site.module.css";

const TOPICS = [
  "hausarzt-zuerich-altstetten", "hausarzt-zuerich-seefeld", "akuttermin-duebendorf", "akuttermin-winterthur",
  "hausarzt-wald-zh", "eisenzentrum-zuerich", "ohrenreinigung-zuerich", "urologie-duebendorf-zug",
  "prp-haare-zuerich", "gesichtsreinigung-zuerich", "gesichtsverjuengung-anti-aging-zuerich",
] as const;

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Footer() {
  const t = useTranslations("footer");
  const place = useTranslations("home.placesLong");
  const locale = useLocale();

  return (
    <footer className={s.footer}>
      <div className="container-wide">
        <div className={s.footerGrid}>
          <div>
            <Image className={s.footerLogo} src="/praxen-jerumed.webp" alt="Praxen Jerumed" width={732} height={341} />
            <p>{t("description")}</p>
          </div>
          <div>
            <h2>{t("practices")}</h2>
            <ul>
              {practices.map((p) => (
                <li key={p.id}><Link href={`/clinics/${p.slug}`}>{place(p.id)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t("more")}</h2>
            <ul>
              <li><Link href="/about">{t("about")}</Link></li>
              <li><Link href="/services">{t("services")}</Link></li>
              <li><Link href="/team">{t("team")}</Link></li>
              <li><Link href="/gallery">{t("gallery")}</Link></li>
              <li><Link href="/contact">{t("contact")}</Link></li>
              <li><a href={MEDESTHEC_CONTACT_URL} {...external}>MedEsthec</a></li>
              <li><a href={AUMI_URL[locale] ?? AUMI_URL.de} {...external}>{t("aumi")}</a></li>
            </ul>
          </div>
          <div>
            <h2>{t("legal")}</h2>
            <ul>
              <li><Link href="/imprint">{t("imprint")}</Link></li>
              <li><Link href="/privacy">{t("privacy")}</Link></li>
            </ul>
          </div>
        </div>
        <div className={s.topics}>
          <h2>{t("topics")}</h2>
          <ul>
            {TOPICS.map((slug) => (
              <li key={slug}><Link href={`/${slug}`}>{t(`links.${slug}`)}</Link></li>
            ))}
            <li><a href="https://jerumed-nexus.ch" {...external}>{t("itSupport")}</a></li>
            <li><a href="https://jerumed.com" {...external}>{t("shop")}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
