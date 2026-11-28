"use client";

import { useState, useEffect } from "react";
import { usePathname, Link } from "@/navigation";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import ThemeToggle from "./theme-toggle";

const navRoutes = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  {
    key: "clinics", href: "/clinics",
    children: [
      { href: "/clinics", labelKey: "nav:allClinics", desc: "Zürich · Dübendorf · Winterthur · Wald" },
      { href: "/clinics/hausarztpraxis-seefeld", labelKey: "Hausarztpraxis Seefeld", desc: "Seefeldstrasse 187, Zürich" },
      { href: "/clinics/hausarztpraxis-duebendorf", labelKey: "Hausarztpraxis Dübendorf", desc: "Leepüntstrasse 5, Dübendorf" },
      { href: "/clinics/hausarztpraxis-altstetten", labelKey: "Hausarztpraxis Altstetten", desc: "Badenerstrasse 621, Zürich" },
      { href: "/clinics/hausarztpraxis-winterthur", labelKey: "Hausarztpraxis Winterthur", desc: "Eichgutstrasse 1, Winterthur" },
      { href: "/clinics/hausarztpraxis-wald", labelKey: "Praxis Felsenau", desc: "Rosenthalstrasse 7A, Wald ZH" },
    ],
  },
  {
    key: "services", href: "/services",
    children: [
      { href: "/services", labelKey: "nav:allServices", desc: "" },
      { href: "/services/herzuntersuchung", labelKey: "svc:cardiology", desc: "" },
      { href: "/services/labor", labelKey: "svc:laboratory", desc: "" },
      { href: "/services/aesthetische-medizin", labelKey: "svc:beautyTreatments", desc: "" },
      { href: "/prp-haare-zuerich", labelKey: "nav:prpHair", desc: "" },
      { href: "/gesichtsreinigung-zuerich", labelKey: "nav:facialCleansing", desc: "" },
      { href: "/gesichtsverjuengung-anti-aging-zuerich", labelKey: "nav:facialRejuvenation", desc: "" },
      { href: "/eisenzentrum-zuerich", labelKey: "nav:ironCentre", desc: "" },
      { href: "/ohrenreinigung-zuerich", labelKey: "nav:earCleaning", desc: "" },
    ],
  },
  { key: "team", href: "/team" },
  { key: "contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const ts = useTranslations("services.items");
  // labelKey: "nav:<key>" → nav message, "svc:<key>" → service name, otherwise a proper name.
  const childLabel = (labelKey: string) => {
    if (labelKey.startsWith("nav:")) return t(labelKey.slice(4) as Parameters<typeof t>[0]);
    if (labelKey.startsWith("svc:")) return ts(`${labelKey.slice(4)}.name` as Parameters<typeof ts>[0]);
    return labelKey;
  };
  const navMap: Record<string, string> = {
    home: t("home"), about: t("about"), clinics: t("clinics"),
    services: t("services"), team: t("team"), contact: t("contact"),
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary-700 text-white text-sm">
        <div className="container-wide flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <a href="tel:+41442440990" className="flex items-center gap-2 hover:text-primary-200 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              044 244 09 90
            </a>
            <a href="mailto:jerumed@hin.ch" className="flex items-center gap-2 hover:text-primary-200 transition-colors">
              <Mail className="w-3.5 h-3.5" />
              jerumed@hin.ch
            </a>
          </div>
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center border border-primary-500 rounded-lg overflow-hidden">
              <Link
                href={pathname}
                locale="de"
                hrefLang="de"
                className={cn("min-w-[36px] py-1.5 px-3 text-xs font-semibold transition-colors", locale === "de" ? "bg-white text-primary-700" : "text-blue-100 hover:text-white")}
                aria-label="Deutsch"
                aria-current={locale === "de" ? "true" : undefined}
              >
                DE
              </Link>
              <Link
                href={pathname}
                locale="en"
                hrefLang="en"
                className={cn("min-w-[36px] py-1.5 px-3 text-xs font-semibold transition-colors", locale === "en" ? "bg-white text-primary-700" : "text-blue-100 hover:text-white")}
                aria-label="English"
                aria-current={locale === "en" ? "true" : undefined}
              >
                EN
              </Link>
            </div>
            <ThemeToggle onDark />
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled ? "glass-strong shadow-lg" : "bg-white/95 dark:bg-surface-dark/95 lg:backdrop-blur-sm"
        )}
      >
        <nav className="container-wide flex items-center justify-between h-16 lg:h-20" aria-label="Hauptnavigation">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/praxen-jerumed.webp"
              alt={tc("brandAlt")}
              width={200}
              height={60}
              sizes="(max-width: 1024px) 150px, 200px"
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navRoutes.map((item) => (
              <div
                key={item.href}
                className="relative"
                role="none"
                onMouseEnter={() => item.children && setActiveDropdown(item.key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href as "/"}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-1",
                    pathname === item.href
                      ? "text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10"
                      : "text-text-primary dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-white/5"
                  )}
                >
                  {navMap[item.key] ?? item.key}
                  {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>

                {item.children && (
                  <div
                    className={cn(
                      "absolute top-full left-0 mt-1 w-72 bg-white dark:bg-surface-dark-dim rounded-2xl shadow-elevated border border-border-light dark:border-border-dark p-2 z-50 transition-all duration-200 origin-top-left",
                      activeDropdown === item.key
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                    )}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href as "/"}
                        className="block px-4 py-3 rounded-xl text-sm hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-colors group"
                      >
                        <span className="font-medium text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400">
                          {childLabel(child.labelKey)}
                        </span>
                        {child.desc && (
                          <span className="block text-xs text-text-muted dark:text-text-dark-muted mt-0.5">{child.desc}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Mobile language toggle */}
            <div className="lg:hidden flex items-center border border-border-light dark:border-border-dark rounded-xl overflow-hidden">
              <Link
                href={pathname}
                locale="de"
                hrefLang="de"
                className={cn("min-w-[42px] h-10 px-2.5 text-xs font-semibold flex items-center justify-center transition-colors", locale === "de" ? "bg-primary-600 text-white" : "text-text-secondary dark:text-text-dark-secondary hover:text-primary-600")}
                aria-label="Deutsch"
                aria-current={locale === "de" ? "true" : undefined}
              >
                DE
              </Link>
              <Link
                href={pathname}
                locale="en"
                hrefLang="en"
                className={cn("min-w-[42px] h-10 px-2.5 text-xs font-semibold flex items-center justify-center transition-colors", locale === "en" ? "bg-primary-600 text-white" : "text-text-secondary dark:text-text-dark-secondary hover:text-primary-600")}
                aria-label="English"
                aria-current={locale === "en" ? "true" : undefined}
              >
                EN
              </Link>
            </div>
            <div className="lg:hidden">
              <ThemeToggle />
            </div>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-[64px] z-40 bg-white dark:bg-surface-dark border-b border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 ease-in-out",
          mobileOpen ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0 border-transparent pointer-events-none"
        )}
      >
        <div className="container-wide py-6 space-y-2 overflow-y-auto max-h-[70vh]">
          {navRoutes.map((item, i) => (
            <div
              key={item.href}
              style={{ transitionDelay: mobileOpen ? `${i * 40}ms` : '0ms' }}
              className={cn(
                "transition-all duration-300 transform",
                mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              )}
            >
              <Link
                href={item.href as "/"}
                className={cn(
                  "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                  pathname === item.href
                    ? "text-primary-600 bg-primary-50 dark:text-primary-400 dark:bg-primary-500/10"
                    : "text-text-primary dark:text-text-dark-primary hover:bg-gray-50 dark:hover:bg-white/5"
                )}
              >
                {navMap[item.key] ?? item.key}
              </Link>
              {item.children && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href as "/"} className="block px-4 py-2 text-sm text-text-primary dark:text-text-dark-secondary hover:text-primary-600 rounded-lg">
                      {childLabel(child.labelKey)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
