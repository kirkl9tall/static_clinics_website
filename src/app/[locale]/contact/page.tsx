"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Building2, Info } from "lucide-react";
import { clinics } from "@/data/clinics";
import { Link } from "@/navigation";
import { useTranslations } from "next-intl";
import EmergencyBanner from "@/components/shared/emergency-banner";

const activeClinics = clinics.filter((c) => !c.isComingSoon);

export default function ContactPage() {
  const t = useTranslations("contact");

  const contactCards = [
    { icon: Phone, titleKey: "info.phone",      value: "044 244 09 90",         href: "tel:+41442440990",       color: "bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400" },
    { icon: Mail,  titleKey: "info.email",       value: "jerumed@hin.ch",        href: "mailto:jerumed@hin.ch",  color: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { icon: MapPin, titleKey: "info.headOffice", value: "Baarerstrasse 82, 6300 Zug", href: undefined,        color: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  ];

  return (
    <div className="min-h-screen">
      <EmergencyBanner />

      {/* Hero */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-text-dark-primary mb-4">
              {t("hero.title")} <span className="gradient-text">{t("hero.titleHighlight")}</span>
            </h1>
            <p className="text-xl text-text-secondary dark:text-text-dark-secondary leading-relaxed">
              {t("hero.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-white dark:bg-surface-dark">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.titleKey}
                href={card.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-start gap-4 p-6 rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark-dim shadow-card ${card.href ? "hover:shadow-card-hover transition-all hover:-translate-y-1" : ""}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${card.color}`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted mb-1">{t(card.titleKey)}</p>
                  <p className="font-semibold text-text-primary dark:text-text-dark-primary">{card.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm font-medium text-text-secondary dark:text-text-dark-secondary">
            <Info className="w-4 h-4 mt-0.5 text-primary-500 flex-shrink-0" />
            {t("emailNote")}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-surface-dim dark:bg-surface-dark-dim">
        <div className="container-wide">
          <div className="space-y-6">
            {/* Hours */}
            <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-text-primary dark:text-text-dark-primary">{t("hours.title")}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-text-secondary dark:text-text-dark-secondary">{t("hours.note")}</p>
                <Link href="/clinics" className="inline-block font-medium text-primary-600 dark:text-primary-400 hover:underline">{t("hours.link")}</Link>
              </div>
            </div>

            {/* Clinic locations */}
            <div className="p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-semibold text-text-primary dark:text-text-dark-primary">{t("locations")}</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
                {activeClinics.map((clinic) => (
                  <div key={clinic.id} className="flex items-start gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: clinic.accentColor }} />
                    <div>
                      <p className="font-medium text-text-primary dark:text-text-dark-primary">{clinic.shortName}</p>
                      <p className="text-text-muted dark:text-text-dark-muted">{clinic.address}, {clinic.city}</p>
                      <a href={`tel:${clinic.phone}`} className="text-primary-600 dark:text-primary-400 hover:underline">{clinic.phone}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
