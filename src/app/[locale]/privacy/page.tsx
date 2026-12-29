import type { Metadata } from "next";
import { Hero, Prose } from "@/components/page/parts";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import { CENTRAL_EMAIL, CENTRAL_PHONE } from "@/data/network";
import { HEAD_OFFICE } from "@/data/practices";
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
    ? "Privacy Policy – Data Protection"
    : "Datenschutzerklärung nDSG";
  const description = isEn
    ? "Privacy policy and patient confidentiality at Praxen Jerumed according to the Swiss Federal Data Protection Act (nDSG) and EU GDPR standards."
    : "Datenschutzerklärung Praxen Jerumed: Bearbeitung von Patientendaten, ärztliche Schweigepflicht und Datenschutzrechte nach revidiertem nDSG & DSGVO.";

  return {
    title,
    description,
    openGraph: {
      title: `${title} | Jerumed`,
      description,
      images: [{ url: "/praxen-jerumed.png", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://praxen-jerumed.ch/${locale}/privacy`,
      languages: {
        de: "https://praxen-jerumed.ch/de/privacy",
        "de-CH": "https://praxen-jerumed.ch/de/privacy",
        en: "https://praxen-jerumed.ch/en/privacy",
        "x-default": "https://praxen-jerumed.ch/de/privacy",
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const breadcrumbs = [
    { name: isEn ? "Home" : "Startseite", path: "" },
    { name: isEn ? "Privacy" : "Datenschutz", path: "/privacy" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, breadcrumbs)} />
      <Hero
        eyebrow={isEn ? "Data Protection & Privacy" : "Datenschutz & Patientensicherheit"}
        title={isEn ? "Privacy Policy (Swiss nDSG & GDPR)" : "Datenschutzerklärung nach Schweizer Recht (nDSG)"}
        lead={isEn && "This privacy policy is currently available in German only."}
      />
      <Prose>
        <section>
        <h2>
          1. {isEn ? "Responsible Body / Controller" : "Verantwortliche Stelle"}
        </h2>
        <p>
          Verantwortlich für die Datenbearbeitungen auf dieser Website und im Rahmen unserer medizinischen Praxistätigkeit ist:
        </p>
        <p>
          <strong>Praxen Jerumed / Jerumed AG</strong><br />
          {fullAddress(HEAD_OFFICE)}, Schweiz<br />
          E-Mail Datenschutz: <a href={`mailto:${CENTRAL_EMAIL}`}>{CENTRAL_EMAIL}</a><br />
          Telefon: {intlPhone(CENTRAL_PHONE)}
        </p>
      </section>
        <section>
        <h2>
          2. {isEn ? "Medical Secrecy & Health Data" : "Ärztliche Schweigepflicht & Behandlungsdaten"}
        </h2>
        <p>
          Als Schweizer Ärztenetzwerk unterstehen alle unsere Ärztinnen, Ärzte sowie das gesamte Praxis- und Pflegepersonal dem 
          <strong> Berufsgeheimnis gemäss Art. 321 des Schweizerischen Strafgesetzbuches (StGB)</strong> sowie den strengen Bestimmungen des Schweizerischen Datenschutzgesetzes (nDSG).
        </p>
        <p>
          Gesundheitsdaten und Krankengeschichten werden ausschliesslich in zertifizierten, gesicherten Praxisinformationssystemen mit Standort Schweiz gespeichert und verarbeitet. Die Kommunikation mit Spitälern, Laboren und Krankenkassen erfolgt über das geschützte Schweizer HIN-Netzwerk (Health Info Net).
        </p>
      </section>
        <section>
        <h2>
          3. {isEn ? "Collection & Processing of Personal Data" : "Erhebung und Bearbeitung von Personendaten"}
        </h2>
        <p>Wir bearbeiten Personendaten in folgenden Fällen:</p>
        <ul>
          <li>
            <strong>Website-Nutzung & Server-Logs:</strong> Beim Aufruf unserer Website erfassen die Server temporär technische Verbindungsdaten (IP-Adresse, Datum, Uhrzeit, Browsertyp, aufgerufene URL).
          </li>
          <li>
            <strong>Online-Terminvereinbarung & Kontakt:</strong> Wenn Sie über verlinkte Buchungssysteme (z.B. arzt-direkt / HIN), telefonisch oder per E-Mail einen Termin anfragen, werden Name, Kontaktdaten, Geburtsdatum, Versicherungsangaben und der Behandlungsgrund zur Terminvergabe verarbeitet.
          </li>
          <li>
            <strong>Patientenaufnahme & Abrechnung:</strong> Im Rahmen der medizinischen Grundversorgung (KVG) und Zusatzversicherungen (VVG) bearbeiten wir die für die Abrechnung notwendigen Daten nach TARDOC.
          </li>
        </ul>
      </section>
        <section>
        <h2>
          4. {isEn ? "Web Analytics & Cookies" : "Webanalyse & Cookies"}
        </h2>
        <p>
          Zur statistischen Auswertung und kontinuierlichen Verbesserung unseres Internetauftritts setzen wir Google Analytics ein. Die Datenverarbeitung erfolgt unter strikter Aktivierung der IP-Anonymisierung. Es werden keine schützenswerten medizinischen Patientendaten an Webanalyse-Dienste übertragen.
        </p>
      </section>
        <section>
        <h2>
          5. {isEn ? "Your Rights as a Data Subject" : "Ihre Rechte als betroffene Person"}
        </h2>
        <p>
          Nach dem Schweizer Datenschutzgesetz haben Sie das Recht auf unentgeltliche Auskunft über die zu Ihrer Person bearbeiteten Daten, auf Berichtigung unrichtiger Daten, auf Einschränkung der Bearbeitung sowie auf Löschung, soweit dem keine gesetzlichen Aufbewahrungspflichten (z.B. 10 bis 20 Jahre für Krankengeschichten nach kantonalem Gesundheitsrecht) entgegenstehen.
        </p>
        <p>
          Für Datenschutzanfragen wenden Sie sich bitte direkt an: <a href={`mailto:${CENTRAL_EMAIL}`}>{CENTRAL_EMAIL}</a>.
        </p>
      </section>
      </Prose>
    </>
  );
}
