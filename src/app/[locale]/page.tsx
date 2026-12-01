import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import Services from "@/components/Services";
import Phytoprotection from "@/components/Phytoprotection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkGallery from "@/components/WorkGallery";
import Process from "@/components/Process";
import FaqSection from "@/components/FaqSection";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollFallingLeaves from "@/components/ScrollFallingLeaves";
import JsonLd from "@/components/JsonLd";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  buildFaqSchema,
  buildWebPageSchema,
  jsonLdGraph,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: PageProps) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = getDictionary(locale);

  const pageSchema = jsonLdGraph([
    buildWebPageSchema({
      dict,
      locale,
      path: "",
      name: dict.site.title,
      description: dict.site.description,
    }),
    buildFaqSchema(dict.faq.items),
  ]);

  return (
    <>
      <JsonLd data={pageSchema} />
      <ScrollFallingLeaves />
      <main id="main">
        <Hero locale={locale} />
        <ExperienceSection locale={locale} />
        <Services locale={locale} />
        <Phytoprotection locale={locale} />
        <WhyChooseUs locale={locale} />
        <WorkGallery locale={locale} />
        <Process locale={locale} />
        <FaqSection locale={locale} />
        <CTA locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
