import { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Our Network",
    href: "/clinics",
    children: [
      { label: "All Clinics", href: "/clinics", description: "Browse our complete network" },
      { label: "Hausarztpraxis Seefeld", href: "/clinics/hausarztpraxis-seefeld", description: "Zürich Seefeld" },
      { label: "Hausarztpraxis Dübendorf", href: "/clinics/hausarztpraxis-duebendorf", description: "Dübendorf" },
      { label: "Hausarztpraxis Altstetten", href: "/clinics/hausarztpraxis-altstetten", description: "Zürich Altstetten" },
      { label: "Hausarztpraxis Winterthur", href: "/clinics/hausarztpraxis-winterthur", description: "Winterthur Zentrum" },
      { label: "Praxis Felsenau", href: "/clinics/hausarztpraxis-wald", description: "Wald ZH" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services", description: "Complete service overview" },
      { label: "Herzuntersuchung (EKG)", href: "/services/herzuntersuchung" },
      { label: "Labor & Diagnostik", href: "/services/labor" },
      { label: "Ästhetische Medizin", href: "/services/aesthetische-medizin" },
      { label: "Eisenzentrum", href: "/eisenzentrum-zuerich" },
      { label: "Ohrenreinigung", href: "/ohrenreinigung-zuerich" },
      { label: "Urologie", href: "/services/urologie" },
    ],
  },
  { label: "Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
