import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import EmergencyBar from "@/components/layout/emergency-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import BottomBar from "@/components/layout/bottom-bar";
import site from "@/components/layout/site.module.css";
import Script from "next/script";

const BASE_URL = "https://praxen-jerumed.ch";
const OG_IMAGE = `${BASE_URL}/praxen-jerumed.png`;

const siteMeta = {
  de: {
    title: "Hausarzt in Zürich, Dübendorf, Winterthur, Wald | Jerumed",
    description: "Fünf Hausarztpraxen im Kanton Zürich: Altstetten, Seefeld, Dübendorf, Winterthur und Wald ZH. Öffnungszeiten, Ärzte und Leistungen. Termin online buchen.",
    keywords: [
      "Praxen Jerumed", "Jerumed", "Jerumed AG",
      "Hausarzt Zürich", "Hausarzt Dübendorf", "Hausarzt Altstetten", "Hausarzt Seefeld", "Hausarzt Winterthur", "Hausarzt Wald ZH", "Hausarzt Schweiz",
            "Eisenzentrum Zürich", "Eiseninfusion Zürich", "Eisenzentrum Schweiz", "Eisenklinik", "Eisenmangel Spezialist", "Ferinject Infusion",
      "Ear cleaning Zurich", "Ear wax removal Zurich", "Professionelle Ohrenreinigung Zürich", "Ohrenspülung Dübendorf",
      "Urologe Zürich Altstetten", "Urologe Winterthur", "Dr. med. Jamil Alsaaydeh",
      "Praxis Altstetten", "Badenerstrasse 621", "Hausarztpraxis Seefeld", "Seefeldstrasse 187", "Praxis Felsenau Wald", "Eichgutpraxis Winterthur", "Leepüntstrasse Dübendorf",
      "Dipl. Arzt Awad Abuawad", "Dr. med. (RO) Saskia Rodriguez", "Dr. med. Amin Zahran", "PD Dr. med. Mohammad Kassar", "Dr. med. (CY) Christos Sergios Bachtsetzis",
      "Ästhetische Medizin Zürich", "MedEsthec", "Faltenbehandlung Zürich", "Longevity Medizin", "Peptide therapy Switzerland",
      "Fahreignungsabklärung Zürich", "Arzt Arabisch Zürich", "Zweisprachige Ärzte Zürich"
    ],
    ogLocale: "de_CH",
  },
  en: {
    title: "Family doctor in Zurich, Dübendorf, Winterthur, Wald | Jerumed",
    description: "Five family practices in the canton of Zurich: Altstetten, Seefeld, Dübendorf, Winterthur and Wald ZH. Opening hours, doctors and services. Book online.",
    keywords: [
      "Praxen Jerumed", "Family doctor Zurich", "Doctor Switzerland", "GP Dübendorf", "Doctor Winterthur", "Doctor Wald",
      "Iron infusion Zurich", "Iron deficiency clinic Switzerland", "Ear wax removal Zurich", "Ear cleaning Zurich", "Blocked ear treatment Zurich",
      "Urologist Zurich Altstetten", "Urologist Winterthur",
      "English speaking doctor Zurich", "General practitioner Zurich", "Family clinic Seefeld",
      "Dipl. Arzt Awad Abuawad", "Dr. med. (RO) Saskia Rodriguez", "Dr. med. Amin Zahran", "PD Dr. med. Mohammad Kassar", "Dr. med. Jamil Alsaaydeh", "Dr. med. (CY) Christos Sergios Bachtsetzis"
    ],
    ogLocale: "en_US",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = siteMeta[locale as keyof typeof siteMeta] ?? siteMeta.de;

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: m.title,
      template: "%s | Jerumed",
    },
    description: m.description,
    keywords: [...m.keywords],
    authors: [{ name: "Praxen Jerumed" }],
    openGraph: {
      type: "website",
      url: `${BASE_URL}/${locale}`,
      siteName: "Praxen Jerumed",
      title: m.title,
      description: m.description,
      locale: m.ogLocale,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Praxen Jerumed" }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [OG_IMAGE],
    },
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        de: `${BASE_URL}/de`,
        "de-CH": `${BASE_URL}/de`,
        en: `${BASE_URL}/en`,
        "x-default": `${BASE_URL}/de`,
      },
    },
  };
}

import { Hanken_Grotesk } from "next/font/google";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

export const viewport: Viewport = { themeColor: "#24346a", colorScheme: "light" };

export default async function LocaleLayout({
  children,
  params,
}: {
  readonly children: React.ReactNode;
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "de")) {
    notFound();
  }

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <html lang={locale} className={hanken.variable}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <a className={site.skip} href="#main">{t("skip")}</a>
          <EmergencyBar />
          <Header />
          <main id="main" tabIndex={-1} className="min-h-screen outline-none">{children}</main>
          <Footer />
          <BottomBar />
        </NextIntlClientProvider>
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-KPC0BHN8ZE"
        />
        <Script
          id="google-analytics-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-KPC0BHN8ZE', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </body>
    </html>
  );
}
