import Hero from "@/components/sections/hero";
import { JsonLd, organizationSchema, faqPageSchema } from "@/components/seo/JsonLd";
import dynamic from "next/dynamic";

// Dynamically import below-the-fold sections to reduce the initial DOM size and JS bundle.
// We keep SSR enabled (default) for SEO, but Next.js will code-split their JS chunks.
const StatsSection = dynamic(() => import("@/components/sections/stats-section"));
const AboutPreview = dynamic(() => import("@/components/sections/about-preview"));
const NetworkGrid = dynamic(() => import("@/components/sections/network-grid"));
const ServicesPreview = dynamic(() => import("@/components/sections/services-preview"));
const TeamPreview = dynamic(() => import("@/components/sections/team-preview"));
const Testimonials = dynamic(() => import("@/components/sections/testimonials"));
const InsurancePartner = dynamic(() => import("@/components/sections/insurance-partner"));
const FAQSection = dynamic(() => import("@/components/sections/faq-section"));
const ContactSection = dynamic(() => import("@/components/sections/contact-section"));

const homeFaqsDe = [
  {
    question: "Bieten Sie kurzfristige Notfalltermine am selben Tag an?",
    answer: "Ja! Unsere Praxen in Dübendorf (Leepüntstrasse 5), Zürich Altstetten (Badenerstrasse 621) und Winterthur (Eichgutstrasse 1) bieten eine Walk-in Notfallversorgung nach Voranmeldung für akute Beschwerden, Wundversorgung und Infektionen."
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
    answer: "Wir akzeptieren alle Schweizer Krankenkassen (Grundversicherung KVG nach TARMED/TARDOC sowie Zusatzversicherungen VVAG) und behandeln Patienten aller Versicherungsmodelle."
  },
  {
    question: "Welche Sprachen sprechen die Ärzte (z.B. Arabisch, Spanisch, Englisch)?",
    answer: "Unser mehrsprachiges Team spricht Deutsch, Englisch, Arabisch (طبيب عربي في سويسرا – Dipl. Arzt Awad Abuawad, Dr. Amin Zahran, Dr. Jamil Alsaaydeh, PD Dr. Mohammad Kassar), Spanisch (Dr. Saskia Rodriguez), Französisch und Rumänisch."
  },
  {
    question: "Bieten Sie spezialisierte Urologie an?",
    answer: "Ja, unter der Leitung unseres Facharztes für Urologie Dr. med. Jamil Alsaaydeh bieten wir am UroHealth Center in Zug sowie in Dübendorf umfassende Urologie, Prostatadiagnostik, Nierensteinbehandlung und Männergesundheit an."
  }
];

const homeFaqsEn = [
  {
    question: "Can I see a doctor without an appointment (walk-in clinic)?",
    answer: "Yes! Our medical practices in Dübendorf, Zurich Altstetten, and Winterthur provide walk-in urgent care without prior appointment for acute illnesses, minor injuries, and infections."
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
    answer: "We accept all Swiss mandatory health insurance providers (KVG / basic insurance) as well as supplementary insurances and self-pay patients."
  },
  {
    question: "Do your physicians speak English and other languages?",
    answer: "Yes, our international team fluently speaks English, German, Arabic (Dr. Abuawad, Dr. Zahran, Dr. Alsaaydeh, Dr. Kassar), Spanish (Dr. Rodriguez), French, and Romanian."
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
      <StatsSection />
      <AboutPreview />
      <NetworkGrid />
      <ServicesPreview />
      <TeamPreview />
      <Testimonials />
      <InsurancePartner />
      <FAQSection />
      <ContactSection />
    </>
  );
}
