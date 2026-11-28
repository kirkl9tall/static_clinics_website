import { MetadataRoute } from "next";
import { clinics } from "@/data/clinics";
import { services } from "@/data/services";
import { doctors } from "@/data/doctors";

const BASE_URL = "https://praxen-jerumed.ch";
const LOCALES = ["de", "en"] as const;

function urls(
  path: string,
  priority: number,
  changeFreq: MetadataRoute.Sitemap[number]["changeFrequency"]
) {
  return LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}${path}`,
    lastModified: new Date(),
    changeFrequency: changeFreq,
    priority,
    alternates: {
      languages: {
        de: `${BASE_URL}/de${path}`,
        "de-CH": `${BASE_URL}/de${path}`,
        en: `${BASE_URL}/en${path}`,
        "x-default": `${BASE_URL}/de${path}`,
      },
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    ...urls("", 1.0, "weekly"),
    ...urls("/about", 0.8, "monthly"),
    ...urls("/services", 0.9, "weekly"),
    ...urls("/clinics", 0.9, "weekly"),
    ...urls("/team", 0.8, "monthly"),
    ...urls("/contact", 0.7, "monthly"),
    ...urls("/gallery", 0.6, "monthly"),
    ...urls("/book-appointment", 0.8, "monthly"),
    ...urls("/imprint", 0.4, "monthly"),
    ...urls("/privacy", 0.4, "monthly"),
  ];

  // High-Intent Specialty + Location Landing Pages
  const specializedLandingPages = [
    ...urls("/hausarzt-zuerich-altstetten", 0.95, "weekly"),
    ...urls("/arzt-ohne-termin-duebendorf", 0.95, "weekly"),
    ...urls("/arzt-ohne-termin-winterthur", 0.95, "weekly"),
    ...urls("/hausarzt-wald-zh", 0.95, "weekly"),
    ...urls("/eisenzentrum-zuerich", 0.95, "weekly"),
    ...urls("/ohrenreinigung-zuerich", 0.95, "weekly"),
    ...urls("/urologie-duebendorf-zug", 0.95, "weekly"),
    ...urls("/hausarzt-zuerich-seefeld", 0.95, "weekly"),
    ...urls("/prp-haare-zuerich", 0.95, "weekly"),
    ...urls("/gesichtsreinigung-zuerich", 0.95, "weekly"),
    ...urls("/gesichtsverjuengung-anti-aging-zuerich", 0.95, "weekly"),
  ];

  const clinicPages = clinics
    .filter((c) => !c.isComingSoon)
    .flatMap((c) => urls(`/clinics/${c.slug}`, 0.85, "monthly"));

  const servicePages = services
    .filter((s) => s.slug !== "ohrenspuelung")
    .flatMap((s) => urls(`/services/${s.slug}`, 0.8, "monthly"));

  const doctorPages = doctors.flatMap((d) =>
    urls(`/team/${d.slug}`, 0.7, "monthly")
  );

  return [
    ...staticPages,
    ...specializedLandingPages,
    ...clinicPages,
    ...servicePages,
    ...doctorPages,
  ];
}
