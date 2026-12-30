import type { Metadata } from "next";
import { Hero, Pairs, Prose } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import { CENTRAL_EMAIL, CENTRAL_PHONE } from "@/data/network";
import { HEAD_OFFICE, practiceOf } from "@/data/practices";
import { fullAddress } from "@/lib/address";
import { intlPhone } from "@/lib/phone";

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
      <Hero
        eyebrow={isEn ? "Legal Information" : "Rechtliche Angaben"}
        title={isEn ? "Imprint & Regulatory Information" : "Impressum & Aufsichtsangaben"}
      />
      <Prose>
        <section>
        <h2>
          {isEn ? "Website Operator & Corporate Entity" : "Betreiberin der Website & Trägerschaft"}
        </h2>
        <p>
          <strong>Praxen Jerumed / Jerumed AG</strong><br />
          {HEAD_OFFICE.address}<br />
          {HEAD_OFFICE.zip} {HEAD_OFFICE.city}, {isEn ? "Switzerland" : "Schweiz"}<br />
          {isEn ? "Company identification number (UID)" : "Unternehmens-Identifikationsnummer (UID)"}: CHE-367.653.649
        </p>
      </section>
        <section>
        <h2>
          {isEn ? "Contact & Inquiries" : "Kontakt & Kommunikation"}
        </h2>
          <p>
            <strong>{isEn ? "Main phone number:" : "Telefon Zentrale:"}</strong> {intlPhone(CENTRAL_PHONE)}
          </p>
          <p>
            <strong>{isEn ? "Email (general):" : "E-Mail (Allgemein):"}</strong>{" "}
            <a href="mailto:kontakt@jerumed.com">
              kontakt@jerumed.com
            </a>
          </p>
          <p>
            <strong>{isEn ? "HIN-secured email (medical):" : "HIN-gesicherte E-Mail (Medizinisch):"}</strong>{" "}
            <a href={`mailto:${CENTRAL_EMAIL}`}>
              {CENTRAL_EMAIL}
            </a>
          </p>
      </section>
        <section>
        <h2>
          {isEn ? "Medical Direction & Executive Leadership" : "Medizinische Leitung & Vertretungsberechtigte"}
        </h2>
        <p>
          <strong>Dipl. Arzt Awad Abuawad</strong> – {isEn ? "General Practitioner (Praktischer Arzt)" : "Praktischer Arzt"}<br />
          <strong>Dr. med. (RO) Saskia Rodriguez</strong> – {isEn ? "General Practitioner (Praktische Ärztin)" : "Praktische Ärztin"}<br />
          <strong>Dr. med. Jamil Alsaaydeh</strong> – {isEn ? "Specialist in Urology FMH" : "Facharzt für Urologie FMH"}<br />
          <strong>PD Dr. med. Mohammad Kassar</strong> – {isEn ? "Specialist in Cardiology, Privatdozent" : "Facharzt für Kardiologie, Privatdozent"}
        </p>
      </section>
        <section>
        <h2>
          {isEn ? "Supervisory & Health Authorities" : "Zuständige Aufsichtsbehörden"}
        </h2>
        <ul>
          <li>
            <strong>{isEn ? "Canton of Zurich:" : "Kanton Zürich:"}</strong> Gesundheitsdirektion des Kantons Zürich (GD ZH), Stampfenbachstrasse 30, 8090 Zürich
          </li>
          <li>
            <strong>{isEn ? "Canton of Zug:" : "Kanton Zug:"}</strong> Direktion des Innern, Amt für Gesundheit Kanton Zug, Aabachstrasse 5, 6300 Zug
          </li>
          <li>
            <strong>{isEn ? "Professional association:" : "Berufsverband:"}</strong> FMH (Verbindung der Schweizer Ärztinnen und Ärzte) & AGZ (Ärztegesellschaft des Kantons Zürich)
          </li>
        </ul>
      </section>
        <section>
          <h2>{isEn ? "Practice Hubs & Physical Locations" : "Standorte unseres Praxisnetzwerks"}</h2>
          <Pairs>
            {(["altstetten", "duebendorf", "seefeld", "winterthur", "wald"] as const).map(practiceOf).map((p) => (
              <div key={p.id}>
                <p><strong>{p.id === "wald" ? "Praxis Felsenau Wald" : p.name}</strong></p>
                <p>{fullAddress(p)}</p>
                {p.urologyPhone
                  ? <p>{isEn ? "Family practice" : "Hausarzt"}: {p.phone} · {isEn ? "Urology" : "Urologie"}: {p.urologyPhone}</p>
                  : <p>{isEn ? "Phone" : "Tel"}: {p.phone}</p>}
              </div>
            ))}
            <div>
              <p><strong>UroHealth Center Zug</strong></p>
              <p>{fullAddress(HEAD_OFFICE)}</p>
              <p>{isEn ? "Phone" : "Tel"}: {HEAD_OFFICE.phone}</p>
            </div>
          </Pairs>
        </section>
        <section>
        <h2>
          {isEn ? "Medical Advertising & Disclaimer" : "Haftungsausschluss & Medizinischer Hinweis"}
        </h2>
        <p>
          {isEn
            ? "The information on this website serves general health education and does not replace professional medical consultation, diagnosis, or therapy by licensed physicians. No diagnostic or therapeutic guarantees are made. The content complies with Swiss legislation (HMG / MedBG)."
            : "Die auf dieser Website publizierten medizinischen Informationen dienen der allgemeinen Patientenaufklärung und ersetzen in keinem Fall die persönliche Untersuchung, Diagnosestellung oder Beratung durch eine qualifizierte Ärztin oder einen qualifizierten Arzt. Es werden keinerlei Heilversprechen abgegeben. Alle Inhalte entsprechen den geltenden Bestimmungen des Schweizerischen Heilmittelgesetzes (HMG) und des Medizinalberufegesetzes (MedBG)."}
        </p>
      </section>
      </Prose>
    </>
  );
}
