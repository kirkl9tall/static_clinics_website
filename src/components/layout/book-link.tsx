"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "@/navigation";
import { BOOKING_URL, MEDESTHEC_CONTACT_URL } from "@/lib/booking";

/** Pages about MedEsthec: it takes appointments itself, never through arzt-direkt. */
const MEDESTHEC_PAGES = ["/clinics/medesthec", "/services/aesthetische-medizin"];

export default function BookLink({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const isMedEsthec = MEDESTHEC_PAGES.includes(usePathname());
  return (
    <a
      className={`btn btn-primary ${className}`}
      href={isMedEsthec ? MEDESTHEC_CONTACT_URL : BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t(isMedEsthec ? "bookMedesthec" : "book")}
    </a>
  );
}
