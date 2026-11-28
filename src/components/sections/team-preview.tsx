import { Link } from "@/navigation";
import Image from "next/image";
import ScrollReveal from "@/components/shared/scroll-reveal";
import SectionHeader from "@/components/shared/section-header";
import { doctors } from "@/data/doctors";
import { Globe, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTerm } from "@/i18n/glossary";

export default function TeamPreview() {
  const t = useTranslations("home.team");
  const tc = useTranslations("common");
  const td = useTranslations("doctors");
  const term = useTerm();
  const featured = doctors.slice(0, 6);
  const titleMap: Record<string, string> = {
    abuawad: td("abuawad.title"),
    rodriguez: td("rodriguez.title"),
    kassar: td("kassar.title"),
    zahran: td("zahran.title"),
    alsaaydeh: td("alsaaydeh.title"),
    bachtsetzis: td("bachtsetzis.title"),
  };

  return (
    <section className="py-24 lg:py-32 bg-surface-dim dark:bg-surface-dark-dim">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            badge={t("badge")}
            title={t("title")}
            highlight={t("titleHighlight")}
            subtitle={t("subtitle")}
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {featured.map((doc, i) => (
            <ScrollReveal key={doc.id} delay={i * 0.1}>
              <div
                className="group bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative h-60 sm:h-64 bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 overflow-hidden">
                  {doc.image ? (
                    <Image
                      src={doc.image}
                      alt={tc("profilePhoto", { name: `${doc.name}, ${term(doc.specialty)}` })}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-primary-600 dark:text-primary-400">
                      {doc.name.charAt(0)}{doc.name.split(" ").pop()?.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-semibold text-sm text-text-primary dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-tight">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mt-1 mb-2.5 whitespace-pre-line line-clamp-2">
                    {titleMap[doc.id] ?? doc.title}
                  </p>

                  <div className="space-y-1.5 text-xs text-text-muted dark:text-text-dark-muted mb-3 mt-auto">
                    <div className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5" />
                      <span>{doc.languages.map(term).join(", ")}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/team/${doc.slug}`}
                      className="w-full text-center px-4 py-2.5 text-xs font-semibold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-500/10 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-colors flex items-center justify-center"
                    >
                      <span>{tc("profile")}</span>
                      <span className="sr-only"> von {doc.name}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-12">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-primary-700 dark:text-primary-300 hover:text-primary-800 dark:hover:text-primary-200 transition-colors min-h-[44px]"
            >
              {t("cta")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
