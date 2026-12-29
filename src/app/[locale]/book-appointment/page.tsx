import { Calendar, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import EmergencyBanner from "@/components/shared/emergency-banner";
import { clinics } from "@/data/clinics";
import { BOOKING_URL, MEDESTHEC_CONTACT_URL } from "@/lib/booking";

const practices = clinics.filter((c) => c.category === "general-practice" && !c.isComingSoon);

const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

// Old links with ?clinic=, ?service= or ?doctor= still open this page; the parameters are ignored.
export default function BookAppointmentPage() {
  const t = useTranslations("booking");
  const td = useTranslations("common.days");
  const tClinic = useTranslations("clinics.detail");

  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dark">
      <EmergencyBanner />

      {/* Header */}
      <div className="gradient-hero pt-20 pb-10 lg:pt-28">
        <div className="container-wide">
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium rounded-full bg-primary-50 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
            {t("badge")}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-2 text-text-secondary dark:text-text-dark-secondary">{t("subtitle")}</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 px-8 py-4 rounded-2xl gradient-primary text-white font-semibold text-lg hover:opacity-90 transition-opacity shadow-card-hover"
          >
            <Calendar className="w-5 h-5" />
            {t("button")}
          </a>
          <p className="mt-4 font-semibold text-text-primary dark:text-text-dark-primary">{t("appointmentOnly")}</p>
        </div>
      </div>

      <div className="container-wide py-10">
        <h2 className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-6">{t("practicesTitle")}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practices.map((clinic) => (
            <div
              key={clinic.id}
              className="p-6 rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card"
            >
              <h3 className="font-bold text-lg text-text-primary dark:text-text-dark-primary mb-3">{clinic.name}</h3>
              <div className="space-y-2 text-sm text-text-secondary dark:text-text-dark-secondary">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  {clinic.address}, {clinic.zip} {clinic.city}
                </p>
                <a href={telHref(clinic.phone)} className="flex items-center gap-2 py-1 font-semibold text-primary-600 dark:text-primary-400 hover:underline">
                  <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  {clinic.phone}
                </a>
                {clinic.urologyPhone && (
                  <a href={telHref(clinic.urologyPhone)} className="flex items-center gap-2 py-1 font-semibold text-primary-600 dark:text-primary-400 hover:underline">
                    <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {clinic.urologyPhone} ({t("urology")})
                  </a>
                )}
              </div>
              <h4 className="mt-4 pt-4 border-t border-border-light dark:border-border-dark flex items-center gap-2 text-sm font-semibold text-text-primary dark:text-text-dark-primary">
                <Clock className="w-4 h-4 text-primary-500" />
                {tClinic("openingHours")}
              </h4>
              <dl className="mt-2 space-y-1 text-sm">
                {clinic.openingHours.map((hours) => (
                  <div key={hours.day} className="flex justify-between gap-4">
                    <dt className="text-text-secondary dark:text-text-dark-secondary">{td(hours.day)}</dt>
                    <dd className={`text-right ${hours.isClosed ? "text-text-muted dark:text-text-dark-muted" : "font-medium text-text-primary dark:text-text-dark-primary"}`}>
                      {hours.isClosed
                        ? tClinic("closed")
                        : hours.byArrangement
                          ? t("byArrangement")
                          : (hours.blocks ?? [hours]).map((b) => `${b.open}–${b.close}`).join(" / ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-text-secondary dark:text-text-dark-secondary">
          {t("medesthec")}{" "}
          <a
            href={MEDESTHEC_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary-600 dark:text-primary-400 hover:underline"
          >
            {t("medesthecLink")} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </p>
      </div>
    </div>
  );
}
