import { getTranslations } from "next-intl/server";
import { JsonLd, faqPageSchema, organizationSchema, practiceSchema } from "@/components/seo/JsonLd";
import Contact from "@/components/home/contact";
import Faq, { type FaqItem } from "@/components/home/faq";
import Hero from "@/components/home/hero";
import Iron from "@/components/home/iron";
import Practices from "@/components/home/practices";
import Services from "@/components/home/services";
import Team from "@/components/home/team";
import s from "@/components/home/home.module.css";
import { AERZTEFON, EMERGENCY_PHONE } from "@/data/network";
import { practices } from "@/data/practices";

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://praxen-jerumed.ch/#website",
  name: "Praxen Jerumed",
  url: "https://praxen-jerumed.ch",
  inLanguage: ["de-CH", "en-US"],
  publisher: { "@id": "https://praxen-jerumed.ch/#organization" },
};

export default async function Home({ params }: { readonly params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.faq" });
  // One list for the page and for the structured data, so both always say the same.
  const faqs = (t.raw("items") as FaqItem[]).map((_, i) => ({
    question: t(`items.${i}.question`),
    answer: t(`items.${i}.answer`, { aerztefon: AERZTEFON, emergency: EMERGENCY_PHONE }),
  }));

  return (
    <div className={s.home}>
      <JsonLd data={organizationSchema(locale)} />
      <JsonLd data={webSiteSchema} />
      {practices.map((p) => <JsonLd key={p.id} data={practiceSchema(p, locale)} />)}
      <JsonLd data={faqPageSchema(faqs)} />
      <Hero />
      <Practices />
      <Services />
      <Team />
      <Iron />
      <Faq items={faqs} />
      <Contact />
    </div>
  );
}
