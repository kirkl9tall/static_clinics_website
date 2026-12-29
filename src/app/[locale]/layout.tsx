import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Script from "next/script";
import InsuranceTeaser from "@/components/layout/insurance-teaser";

const BASE_URL = "https://praxen-jerumed.ch";
const OG_IMAGE = `${BASE_URL}/praxen-jerumed.png`;

const siteMeta = {
  de: {
    title: "Praxen Jerumed – Hausarzt-Netzwerk Zürich",
    description: "Schweizer Ärztenetzwerk Praxen Jerumed in Zürich, Dübendorf, Winterthur & Wald ZH. Hausarztmedizin, Kardiologie & Urologie. Sprechstunde nur mit Termin.",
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
    title: "Praxen Jerumed – Family Doctor Network Zurich",
    description: "Swiss physician network Praxen Jerumed in Zurich, Dübendorf, Winterthur & Wald ZH. Family medicine, cardiology & urology. Consultations by appointment only.",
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

import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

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

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <InsuranceTeaser />
          <main role="main" className="min-h-screen">{children}</main>
          <Footer />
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
