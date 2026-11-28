"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Home, PiggyBank, FileCheck2, BadgeCheck } from "lucide-react";
import ScrollReveal from "@/components/shared/scroll-reveal";
import { INSURANCE_SECTION_ID } from "@/components/layout/insurance-teaser";

/**
 * Highlight for aumi.ch – a Swiss health-insurance comparison platform.
 * Ties in with the family doctor model (Hausarztmodell): patients who choose a
 * Jerumed practice as first point of contact can pay lower premiums.
 */
const AUMI_URL: Record<string, string> = {
  de: "https://aumi.ch/de/home",
  en: "https://aumi.ch/en/home",
};

export default function InsurancePartner() {
  const t = useTranslations("home.partner");
  const locale = useLocale();
  const href = AUMI_URL[locale] ?? AUMI_URL.de;

  const benefits = [
    { icon: Home, key: "familyDoctor" },
    { icon: PiggyBank, key: "compare" },
    { icon: FileCheck2, key: "switch" },
  ] as const;

  return (
    <section id={INSURANCE_SECTION_ID} className="scroll-mt-20 py-24 lg:py-32 bg-surface-dim dark:bg-surface-dark-dim">
      <div className="container-wide">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card">
            {/* soft accent glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative grid lg:grid-cols-5 gap-10 p-8 md:p-12 lg:p-14 items-center">
              {/* Copy */}
              <div className="lg:col-span-3">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-2xl font-extrabold tracking-tight text-text-primary dark:text-text-dark-primary">
                    aumi
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary dark:text-text-dark-primary">
                  {t("title")}{" "}
                  <span className="gradient-text">{t("titleHighlight")}</span>
                </h2>
                <p className="mt-4 text-lg text-text-secondary dark:text-text-dark-secondary leading-relaxed max-w-2xl">
                  {t("description")}
                </p>

                <ul className="mt-8 space-y-4">
                  {benefits.map(({ icon: Icon, key }) => (
                    <li key={key} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary dark:text-text-dark-primary">
                          {t(`benefits.${key}.title`)}
                        </p>
                        <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
                          {t(`benefits.${key}.text`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl gradient-primary text-white font-semibold shadow-card-hover hover:opacity-90 transition-opacity"
                  >
                    {t("cta")} <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <span className="text-xs text-text-muted dark:text-text-dark-muted max-w-xs">
                    {t("disclaimer")}
                  </span>
                </div>
              </div>

              {/* Visual: family-doctor model highlight */}
              <div className="lg:col-span-2">
                <div className="relative mx-auto max-w-sm">
                  <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-dim dark:bg-surface-dark-dim p-5 shadow-card rotate-[-2deg]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-muted dark:text-text-dark-muted mb-4">
                      {t("visual.label")}
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between rounded-xl bg-white dark:bg-surface-dark px-4 py-3 border border-border-light dark:border-border-dark">
                        <span className="text-sm text-text-secondary dark:text-text-dark-secondary">{t("visual.standard")}</span>
                        <span className="h-2 w-24 rounded-full bg-gray-300 dark:bg-gray-600" />
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 border-2 border-emerald-400">
                        <span className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                          <Home className="w-4 h-4" /> {t("visual.familyDoctor")}
                        </span>
                        <span className="h-2 w-14 rounded-full bg-emerald-500" />
                      </div>
                    </div>
                    <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                      <BadgeCheck className="w-4 h-4" /> {t("visual.note")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
