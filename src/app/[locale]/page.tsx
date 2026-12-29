import Hero from "@/components/sections/hero";
import { JsonLd, organizationSchema, faqPageSchema } from "@/components/seo/JsonLd";
import dynamic from "next/dynamic";

// Dynamically import below-the-fold sections to reduce the initial DOM size and JS bundle.
// We keep SSR enabled (default) for SEO, but Next.js will code-split their JS chunks.
const AboutPreview = dynamic(() => import("@/components/sections/about-preview"));
const NetworkGrid = dynamic(() => import("@/components/sections/network-grid"));
const ServicesPreview = dynamic(() => import("@/components/sections/services-preview"));
const TeamPreview = dynamic(() => import("@/components/sections/team-preview"));
const InsurancePartner = dynamic(() => import("@/components/sections/insurance-partner"));
const FAQSection = dynamic(() => import("@/components/sections/faq-section"));
const ContactSection = dynamic(() => import("@/components/sections/contact-section"));

const homeFaqsDe = [
  {
    question: "Wie erhalte ich bei akuten Beschwerden einen Termin?",
    answer: "Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Buchen Sie online oder rufen Sie die Praxis direkt an."
  },
  {
    question: "Bieten Sie Eiseninfusionen bei Eisenmangel an (Eisenzentrum)?",
    answer: "Ja, im Eisenzentrum von Praxen Jerumed in Zürich Altstetten, Dübendorf und Seefeld führen wir nach Ferritin-Sofortanalyse ärztlich überwachte intravenöse Eiseninfusionen (Ferinject) zur raschen Steigerung von Energie und Vitalität durch."
  },
  {
    question: "Führen Sie professionelle Ohrenreinigungen (Ear Wax Removal) durch?",
    answer: "Ja, in unseren Praxen in Dübendorf und Altstetten bieten wir schonende Ohrenspülungen und Cerumen-Entfernungen bei verstopftem Gehörgang an – schmerzfrei, schnell und sicher für Kinder und Erwachsene."
  },
  {
    question: "Welche Krankenkassen werden in den Praxen Jerumed akzeptiert?",
    answer: "Wir behandeln Patientinnen und Patienten aller Schweizer Krankenkassen und Versicherungsmodelle. Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
  },
  {
    question: "Welche Sprachen sprechen die Ärzte (z.B. Arabisch, Spanisch, Englisch)?",
    answer: "Unser mehrsprachiges Team spricht je nach Arzt oder Ärztin Deutsch, Englisch, Arabisch (طبيب عربي في سويسرا – Dipl. Arzt Awad Abuawad, Dr. med. Amin Zahran, Dr. med. Jamil Alsaaydeh, PD Dr. med. Mohammad Kassar), Spanisch, Französisch und Rumänisch (Dr. med. (RO) Saskia Rodriguez), Russisch (Dr. med. Jamil Alsaaydeh) und Griechisch (Dr. med. (CY) Christos Sergios Bachtsetzis)."
  },
  {
    question: "Bieten Sie Urologie an?",
    answer: "Ja, Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) bietet in den Praxen Altstetten und Winterthur Prostatadiagnostik, Nierensteinbehandlung, Abklärung von Blasenbeschwerden und Männergesundheit an."
  }
];

const homeFaqsEn = [
  {
    question: "How do I get an appointment for acute symptoms?",
    answer: "Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Book online or call the practice directly."
  },
  {
    question: "Do you offer iron infusions for iron deficiency in Zurich?",
    answer: "Yes, our specialized Iron Centre in Zurich Altstetten, Dübendorf, and Seefeld provides same-day ferritin blood tests and intravenous iron infusions (Ferinject) under medical supervision."
  },
  {
    question: "Do you provide professional ear wax removal & ear cleaning in Zurich?",
    answer: "Yes, our clinics in Dübendorf and Altstetten perform gentle ear irrigation and professional ear cleaning for blocked ears and earwax removal safely and painlessly."
  },
  {
    question: "What health insurance is accepted?",
    answer: "We treat patients of all Swiss health insurers and insurance models. Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
  },
  {
    question: "Do your physicians speak English and other languages?",
    answer: "Depending on the doctor, our multilingual team speaks German, English, Arabic (طبيب عربي في سويسرا – Dipl. Arzt Awad Abuawad, Dr. med. Amin Zahran, Dr. med. Jamil Alsaaydeh, PD Dr. med. Mohammad Kassar), Spanish, French and Romanian (Dr. med. (RO) Saskia Rodriguez), Russian (Dr. med. Jamil Alsaaydeh) and Greek (Dr. med. (CY) Christos Sergios Bachtsetzis)."
  },
  {
    question: "Do you offer urology?",
    answer: "Yes, Dr. med. Jamil Alsaaydeh (specialist in urology FMH) offers prostate diagnostics, kidney stone treatment, assessment of bladder complaints and men's health at the Altstetten and Winterthur practices."
  }
];

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://praxen-jerumed.ch/#website",
  name: "Praxen Jerumed",
  url: "https://praxen-jerumed.ch",
  inLanguage: ["de-CH", "en-US"],
  publisher: { "@id": "https://praxen-jerumed.ch/#organization" },
};

export default async function Home({ params }: { readonly params?: Promise<{ locale: string }> }) {
  const resolvedParams = params ? await params : undefined;
  const locale = resolvedParams?.locale ?? "de";
  const faqs = locale === "en" ? homeFaqsEn : homeFaqsDe;

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={webSiteSchema} />
      <JsonLd data={faqPageSchema(faqs)} />
      <Hero />
      <AboutPreview />
      <NetworkGrid />
      <ServicesPreview />
      <TeamPreview />
      <InsurancePartner />
      <FAQSection />
      <ContactSection />
    </>
  );
}
