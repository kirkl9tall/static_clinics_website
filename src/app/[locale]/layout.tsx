import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Script from "next/script";

const BASE_URL = "https://praxen-jerumed.ch";
const OG_IMAGE = `${BASE_URL}/praxen-jerumed.png`;

const siteMeta = {
  de: {
    title: "Praxen Jerumed – Hausarzt-Netzwerk, Walk-in Praxen, Eisenzentrum & Urologie | Zürich, Dübendorf, Winterthur, Wald & Zug",
    description: "Ihr Schweizer Ärztenetzwerk: Praxen Jerumed in Zürich (Altstetten & Seefeld), Dübendorf, Winterthur, Wald ZH & Zug. Hausarztpraxen, Walk-in ohne Termin, Eisenzentrum, Kardiologie, Urologie & Ästhetik. Alle Krankenkassen (KVG) willkommen – jetzt Termin buchen!",
    keywords: [
      "Praxen Jerumed", "Jerumed", "Jerumed AG",
      "Hausarzt Zürich", "Hausarzt Dübendorf", "Hausarzt Altstetten", "Hausarzt Seefeld", "Hausarzt Winterthur", "Hausarzt Wald ZH", "Hausarzt Schweiz",
      "Arzt ohne Termin Dübendorf", "Walk-in Praxis Zürich", "Notfallpraxis Dübendorf", "Notfallarzt Zürich", "Permanence Dübendorf",
      "Eisenzentrum Zürich", "Eiseninfusion Zürich", "Eisenzentrum Schweiz", "Eisenklinik", "Eisenmangel Spezialist", "Ferinject Infusion",
      "Ear cleaning Zurich", "Ear wax removal Zurich", "Professionelle Ohrenreinigung Zürich", "Ohrenspülung Dübendorf",
      "Urologe Dübendorf", "Urologe Zug", "Urologie Seefeld", "UroHealth Center", "Dr med Jamil Alsaaydeh",
      "Ärztezentrum Altstetten", "Praxis Altstetten", "Badenerstrasse 621", "Hausarztpraxis Seefeld", "Seefeldstrasse 187", "Praxis Felsenau Wald", "Eichgutpraxis Winterthur", "Leepuntstrasse Dübendorf",
      "Dipl Arzt Awad Abuawad", "Dr Saskia Rodriguez", "Dr Amin Zahran", "PD Dr Mohammad Kassar", "Dr Christos Bachtsetzis", "الدكتور عواد",
      "Ästhetische Medizin Zürich", "MedEsthec", "Botox Seefeld", "Longevity Medizin", "Peptide therapy Switzerland",
      "Fahreignungsabklärung Zürich", "Arzt Arabisch Zürich", "Zweisprachige Ärzte Zürich", "Allgemeinmedizin FMH"
    ],
    ogLocale: "de_CH",
  },
  en: {
    title: "Praxen Jerumed – Swiss Family Doctor Network, Walk-in Clinics, Iron Centre & Urology | Zurich, Dübendorf, Winterthur & Zug",
    description: "Top Swiss physician network Praxen Jerumed: English-speaking family doctors, walk-in clinics without appointment in Zurich (Altstetten & Seefeld), Dübendorf, Winterthur, Wald & Zug. General medicine, iron infusions, ear wax removal & urology. New patients welcome!",
    keywords: [
      "Praxen Jerumed", "Family doctor Zurich", "Doctor Switzerland", "GP Dübendorf", "Doctor Winterthur", "Doctor Wald",
      "Doctor without appointment Zurich", "Doctor without appointment Winterthur", "Walk in clinic Zurich", "Emergency room alternative Zurich",
      "Iron infusion Zurich", "Iron deficiency clinic Switzerland", "Ear wax removal Zurich", "Ear cleaning Zurich", "Blocked ear treatment Zurich",
      "Urologist Zurich", "Urology Zug", "UroHealth Switzerland",
      "English speaking doctor Zurich", "General practitioner Zurich", "Medical center Altstetten", "Family clinic Seefeld",
      "Dr Awad Abuawad", "Dr Saskia Rodriguez", "Dr Amin Zahran", "Dr Mohammad Kassar", "Dr Jamil Alsaaydeh", "Dr Christos Bachtsetzis"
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
    // The suffix is applied here only — the root layout deliberately defines no
    // template, otherwise every sub-page title got the site name twice.
    title: {
      default: m.title,
      template: "%s | Praxen Jerumed",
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
