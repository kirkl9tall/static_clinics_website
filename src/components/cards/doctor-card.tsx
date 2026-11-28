import Link from "next/link";
import Image from "next/image";
import { Doctor } from "@/types";
import { useTranslations } from "next-intl";
import { useTerm } from "@/i18n/glossary";


function getInitials(name: string) {
  return name
    .split(" ")
    .filter((w) => /[A-Za-z]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

interface DoctorCardProps {
  readonly doctor: Doctor;
  readonly index?: number;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const td = useTranslations("doctors");
  const tc = useTranslations("common");
  const term = useTerm();
  const titleMap: Record<string, string> = {
    abuawad: td("abuawad.title"),
    rodriguez: td("rodriguez.title"),
    kassar: td("kassar.title"),
    zahran: td("zahran.title"),
    alsaaydeh: td("alsaaydeh.title"),
    bachtsetzis: td("bachtsetzis.title"),
  };
  const title = titleMap[doctor.id] ?? doctor.title;

  return (
    <div className="group rounded-2xl bg-white dark:bg-surface-dark-dim border border-border-light dark:border-border-dark shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col">
      {/* Photo */}
      <div className="relative h-60 sm:h-64 bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 overflow-hidden">
        {doctor.image ? (
          <Image
            src={doctor.image}
            alt={tc("profilePhoto", { name: `${doctor.name}, ${term(doctor.specialty)}` })}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-primary-600 dark:text-primary-400">
            {getInitials(doctor.name)}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-sm text-text-primary dark:text-text-dark-primary mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-tight">
          {doctor.name}
        </h3>
        <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-2.5 whitespace-pre-line line-clamp-2">
          {title}
        </p>

        <div className="flex flex-wrap gap-1 mb-3 mt-auto">
          {doctor.languages.slice(0, 3).map((lang) => (
            <span key={lang} className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-gray-100 dark:bg-white/10 text-text-muted dark:text-text-dark-muted">
              {term(lang)}
            </span>
          ))}
        </div>

        <Link
          href={`/team/${doctor.slug}`}
          className="w-full py-2.5 text-xs font-semibold rounded-xl border border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-colors text-center flex items-center justify-center"
        >
          <span>{tc("profile")}</span>
          <span className="sr-only"> von {doctor.name}</span>
        </Link>
      </div>
    </div>
  );
}
