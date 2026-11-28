"use client";

import { Link } from "@/navigation";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { clinics } from "@/data/clinics";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tc = useTranslations("common");

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="container-wide pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex mb-6">
              <Image
                src="/praxen-jerumed.webp"
                alt={tc("brandAlt")}
                width={180}
                height={54}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">{t("description")}</p>
            <div className="space-y-3 text-sm">
              <a href="tel:+41442440990" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
                <Phone className="w-4 h-4 text-primary-500" /> 044 244 09 90
              </a>
              <a href="mailto:jerumed@hin.ch" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
                <Mail className="w-4 h-4 text-primary-500" /> jerumed@hin.ch
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-500" /> Baarerstrasse 82, 6300 Zug
              </div>
            </div>
          </div>

          {/* Our Network */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">{t("clinics.title")}</h3>
            <ul className="space-y-3">
              {clinics.slice(0, 7).map((clinic) => (
                <li key={clinic.id}>
                  <Link href={`/clinics/${clinic.slug}` as "/clinics/[slug]"} className="text-sm text-gray-300 hover:text-primary-400 transition-colors inline-flex items-center gap-1 group py-1">
                    {clinic.shortName}
                    {clinic.isComingSoon && <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full">Soon</span>}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">{t("links.title")}</h3>
            <ul className="space-y-3">
              {([
                { key: "about", href: "/about" },
                { key: "services", href: "/services" },
                { key: "team", href: "/team" },
                { key: "contact", href: "/contact" },
              ] as const).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-300 hover:text-primary-400 transition-colors py-1 inline-block">
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours & Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">{t("contact.title")}</h3>
            <div className="space-y-2 text-sm mb-8">
              <div className="flex justify-between"><span>{t("hours.monThu")}</span><span className="text-white">08:00 – 18:00</span></div>
              <div className="flex justify-between"><span>{t("hours.friday")}</span><span className="text-white">08:00 – 17:00</span></div>
              <div className="flex justify-between"><span>{t("hours.saturday")}</span><span className="text-white">09:00 – 12:00</span></div>
              <div className="flex justify-between"><span>{t("hours.sunday")}</span><span className="text-red-400">{t("hours.closed")}</span></div>
            </div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t("newsletter.title")}</h3>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t("newsletter.placeholder")}
                aria-label={t("newsletter.placeholder")}
                className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button type="submit" className="px-4 py-2.5 gradient-primary text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all">
                {t("newsletter.subscribe")}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Regional Practice Hubs & Specialized Care Links */}
      <div className="border-t border-gray-900 bg-gray-950/80 py-6">
        <div className="container-wide">
          <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">
            Schwerpunkte & Standorte
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400">
            <Link href={"/hausarzt-zuerich-altstetten" as string} className="hover:text-primary-400 transition-colors">
              Hausarzt Zürich Altstetten
            </Link>
            <Link href={"/arzt-ohne-termin-duebendorf" as string} className="hover:text-primary-400 transition-colors">
              Akutsprechstunde Dübendorf
            </Link>
            <Link href={"/arzt-ohne-termin-winterthur" as string} className="hover:text-primary-400 transition-colors">
              Akutsprechstunde Winterthur
            </Link>
            <Link href={"/hausarzt-wald-zh" as string} className="hover:text-primary-400 transition-colors">
              Hausarzt Wald ZH (Praxis Felsenau)
            </Link>
            <Link href={"/eisenzentrum-zuerich" as string} className="hover:text-primary-400 transition-colors">
              Eisenzentrum Zürich & Dübendorf
            </Link>
            <Link href={"/ohrenreinigung-zuerich" as string} className="hover:text-primary-400 transition-colors">
              Ohrenreinigung & Ohrenspülung (Ear Wax Removal)
            </Link>
            <Link href={"/urologie-duebendorf-zug" as string} className="hover:text-primary-400 transition-colors">
              Urologie Dübendorf & Zug
            </Link>
            <Link href={"/hausarzt-zuerich-seefeld" as string} className="hover:text-primary-400 transition-colors">
              Hausarzt Zürich Seefeld
            </Link>
            <Link href={"/prp-haare-zuerich" as string} className="hover:text-primary-400 transition-colors">
              PRP Haarbehandlung Zürich
            </Link>
            <Link href={"/gesichtsreinigung-zuerich" as string} className="hover:text-primary-400 transition-colors">
              Professionelle Gesichtsreinigung Zürich
            </Link>
            <Link href={"/gesichtsverjuengung-anti-aging-zuerich" as string} className="hover:text-primary-400 transition-colors">
              Gesichtsverjüngung &amp; Anti-Aging Zürich
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
          <p className="flex items-center gap-3 flex-wrap">
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="Praxis-IT & IT-Support Schweiz">Praxis-IT: Jerumed Nexus</a>
            <span>·</span>
            <a href="https://spitex-jerumed.ch" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Spitex Jerumed</a>
            <span>·</span>
            <a href="https://jerumed.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Jerumed Shop</a>
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="py-2 hover:text-white transition-colors">{t("privacy")}</Link>
            <Link href="/imprint" className="py-2 hover:text-white transition-colors">{t("imprint")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
