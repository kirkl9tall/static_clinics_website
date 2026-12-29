import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  const title = isEn
    ? "Imprint & Legal Notice"
    : "Impressum & Rechtliche Hinweise";
  const description = isEn
    ? "Legal notice, corporate details and regulatory supervisory authorities of Praxen Jerumed AG in Switzerland."
    : "Impressum der Praxen Jerumed AG: Vertretungsberechtigte, Aufsichtsbehörden BAG / GD ZH & ZG und Angaben nach Art. 3 UWG.";

  return {
    title,
    description,
    openGraph: {
      title: `${title} | Jerumed`,
      description,
      images: [{ url: "/praxen-jerumed.png", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/imprint`,
      languages: {
        de: "https://praxen-jerumed.ch/de/imprint",
        "de-CH": "https://praxen-jerumed.ch/de/imprint",
        en: "https://praxen-jerumed.ch/en/imprint",
        "x-default": "https://praxen-jerumed.ch/de/imprint",
      },
    },
  };
}

export default async function ImprintPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Imprint" : "Impressum", path: "/imprint" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <div className="min-h-screen bg-surface-dim dark:bg-surface-dark-dim py-16 lg:py-24">
        <div className="container-wide max-w-4xl mx-auto px-4">
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-card border border-border-light dark:border-border-dark">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-500/10 rounded-full mb-6">
              <Building2 className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                {isEn ? "Legal Information" : "Rechtliche Angaben"}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-text-dark-primary mb-8">
              {isEn ? "Imprint & Regulatory Information" : "Impressum & Aufsichtsangaben"}
            </h1>

            <div className="prose dark:prose-invert max-w-none space-y-8 text-text-secondary dark:text-text-dark-secondary">
              <section>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Website Operator & Corporate Entity" : "Betreiberin der Website & Trägerschaft"}
                </h2>
                <p className="leading-relaxed">
                  <strong>Praxen Jerumed / Jerumed AG</strong><br />
                  Baarerstrasse 82<br />
                  6300 Zug, Schweiz<br />
                  Unternehmens-Identifikationsnummer (UID): CHE-367.653.649
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Contact & Inquiries" : "Kontakt & Kommunikation"}
                </h2>
                <div className="space-y-2">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    <strong>Telefon Zentrale:</strong> +41 44 244 09 90
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    <strong>E-Mail (Allgemein):</strong>{" "}
                    <a href="mailto:kontakt@jerumed.com" className="text-primary-600 dark:text-primary-400 underline">
                      kontakt@jerumed.com
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    <strong>HIN-gesicherte E-Mail (Medizinisch):</strong>{" "}
                    <a href="mailto:jerumed@hin.ch" className="text-primary-600 dark:text-primary-400 underline">
                      jerumed@hin.ch
                    </a>
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Medical Direction & Executive Leadership" : "Medizinische Leitung & Vertretungsberechtigte"}
                </h2>
                <p className="leading-relaxed">
                  <strong>Dipl. Arzt Awad Abuawad</strong> – {isEn ? "General Practitioner (Praktischer Arzt)" : "Praktischer Arzt"}<br />
                  <strong>Dr. med. (RO) Saskia Rodriguez</strong> – {isEn ? "General Practitioner (Praktische Ärztin)" : "Praktische Ärztin"}<br />
                  <strong>Dr. med. Jamil Alsaaydeh</strong> – {isEn ? "Specialist in Urology FMH" : "Facharzt für Urologie FMH"}<br />
                  <strong>PD Dr. med. Mohammad Kassar</strong> – {isEn ? "Specialist in Cardiology, Privatdozent" : "Facharzt für Kardiologie, Privatdozent"}
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Supervisory & Health Authorities" : "Zuständige Aufsichtsbehörden"}
                </h2>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    <strong>Kanton Zürich:</strong> Gesundheitsdirektion des Kantons Zürich (GD ZH), Stampfenbachstrasse 30, 8090 Zürich
                  </li>
                  <li>
                    <strong>Kanton Zug:</strong> Direktion des Innern, Amt für Gesundheit Kanton Zug, Aabachstrasse 5, 6300 Zug
                  </li>
                  <li>
                    <strong>Berufsverband:</strong> FMH (Verbindung der Schweizer Ärztinnen und Ärzte) & AGZ (Ärztegesellschaft des Kantons Zürich)
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Practice Hubs & Physical Locations" : "Standorte unseres Praxisnetzwerks"}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 not-prose text-sm mt-3">
                  <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary">Hausarztpraxis Altstetten</p>
                    <p>Badenerstrasse 621, 8048 Zürich</p>
                    <p>Tel: 044 244 09 99</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary">Hausarztpraxis Dübendorf</p>
                    <p>Leepüntstrasse 5, 8600 Dübendorf</p>
                    <p>Tel: 044 820 10 20</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary">Hausarztpraxis Seefeld</p>
                    <p>Seefeldstrasse 187, 8008 Zürich</p>
                    <p>Tel: 044 422 24 13</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary">Hausarztpraxis Winterthur</p>
                    <p>Eichgutstrasse 1, 8400 Winterthur</p>
                    <p>{isEn ? "Family practice" : "Hausarzt"}: 052 212 35 36 · {isEn ? "Urology" : "Urologie"}: 052 551 00 49</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary">Praxis Felsenau Wald</p>
                    <p>Rosenthalstrasse 7A, 8636 Wald ZH</p>
                    <p>Tel: 055 246 18 55</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-dim dark:bg-surface-dark-dim border border-border-light dark:border-border-dark">
                    <p className="font-semibold text-text-primary dark:text-text-dark-primary">UroHealth Center Zug</p>
                    <p>Baarerstrasse 82, 6300 Zug</p>
                    <p>Tel: 044 244 09 90</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-text-primary dark:text-text-dark-primary mb-3">
                  {isEn ? "Medical Advertising & Disclaimer" : "Haftungsausschluss & Medizinischer Hinweis"}
                </h2>
                <p className="text-sm leading-relaxed text-text-muted">
                  {isEn
                    ? "The information on this website serves general health education and does not replace professional medical consultation, diagnosis, or therapy by licensed physicians. No diagnostic or therapeutic guarantees are made. The content complies with Swiss legislation (HMG / MedBG)."
                    : "Die auf dieser Website publizierten medizinischen Informationen dienen der allgemeinen Patientenaufklärung und ersetzen in keinem Fall die persönliche Untersuchung, Diagnosestellung oder Beratung durch eine qualifizierte Ärztin oder einen qualifizierten Arzt. Es werden keinerlei Heilversprechen abgegeben. Alle Inhalte entsprechen den geltenden Bestimmungen des Schweizerischen Heilmittelgesetzes (HMG) und des Medizinalberufegesetzes (MedBG)."}
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
