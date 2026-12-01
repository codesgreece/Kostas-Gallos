import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/constants";
import {
  defaultLocale,
  isLocale,
  locales,
  ogLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getServiceContent, getAllServiceContent } from "@/lib/services-content";
import {
  SERVICE_SLUGS,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
  buildWebPageSchema,
  isServiceSlug,
  jsonLdGraph,
  languageAlternates,
  localePath,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    SERVICE_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : defaultLocale;
  if (!isServiceSlug(slug)) return {};
  const content = getServiceContent(locale, slug);
  const path = localePath(locale, `ypiresies/${slug}`);

  return {
    title: {
      absolute: content.metaTitle,
    },
    description: content.metaDescription,
    alternates: {
      canonical: path,
      languages: languageAlternates(`ypiresies/${slug}`),
    },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      url: `${SITE.url}${path}`,
      title: content.metaTitle,
      description: content.metaDescription,
      siteName: getDictionary(locale).site.name,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: content.metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metaTitle,
      description: content.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !isServiceSlug(slug)) notFound();
  const locale = raw;
  const dict = getDictionary(locale);
  const content = getServiceContent(locale, slug);
  const related = getAllServiceContent(locale).filter((s) => s.slug !== slug);

  const schema = jsonLdGraph([
    buildWebPageSchema({
      dict,
      locale,
      path: `ypiresies/${slug}`,
      name: content.metaTitle,
      description: content.metaDescription,
    }),
    buildServiceSchema({
      dict,
      locale,
      slug,
      name: content.title,
      description: content.metaDescription,
    }),
    buildBreadcrumbSchema(
      [
        { name: dict.servicePage.breadcrumbHome, path: "" },
        { name: content.title, path: `ypiresies/${slug}` },
      ],
      locale,
    ),
    buildFaqSchema(content.faqs),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <main id="main" className="bg-off-white">
        <section className="border-b border-green-deep/10 bg-cream pt-28 pb-12 sm:pt-32">
          <div className="container-narrow px-5">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 text-sm text-muted"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href={`/${locale}`}
                    className="focus-ring rounded-sm hover:text-green-deep"
                  >
                    {dict.servicePage.breadcrumbHome}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={`/${locale}#ypiresies`}
                    className="focus-ring rounded-sm hover:text-green-deep"
                  >
                    {dict.servicePage.breadcrumbServices}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="font-medium text-green-deep">{content.title}</li>
              </ol>
            </nav>

            <h1 className="font-display max-w-3xl text-4xl font-semibold text-green-deep sm:text-5xl">
              {content.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {content.intro}
            </p>
            <a
              href={SITE.phoneHref}
              className="focus-ring mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-green-deep px-6 text-base font-semibold text-white transition hover:bg-green-mid"
            >
              <Phone className="size-5" aria-hidden />
              {dict.servicePage.callCta}
            </a>
          </div>
        </section>

        <section className="section-pad">
          <div className="container-narrow px-5">
            <div className="mx-auto max-w-3xl space-y-10">
              {content.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display text-2xl font-semibold text-green-deep sm:text-3xl">
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                    {section.body}
                  </p>
                </div>
              ))}

              <div>
                <h2 className="font-display text-2xl font-semibold text-green-deep sm:text-3xl">
                  FAQ
                </h2>
                <div className="mt-4 divide-y divide-green-deep/10 border-y border-green-deep/10">
                  {content.faqs.map((faq) => (
                    <details key={faq.question} className="group py-4">
                      <summary className="cursor-pointer list-none font-semibold text-green-deep marker:content-none [&::-webkit-details-marker]:hidden">
                        {faq.question}
                      </summary>
                      <p className="mt-2 text-base leading-relaxed text-muted">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.35rem] border border-green-deep/10 bg-cream p-6 sm:p-8">
                <p className="text-lg leading-relaxed text-ink">{content.cta}</p>
                <a
                  href={SITE.phoneHref}
                  className="focus-ring mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-green-deep px-6 font-semibold text-white hover:bg-green-mid"
                >
                  <Phone className="size-5" aria-hidden />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mx-auto mt-16 max-w-3xl">
              <h2 className="font-display text-2xl font-semibold text-green-deep">
                {dict.servicePage.relatedTitle}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {related.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/${locale}/ypiresies/${service.slug}`}
                      className="focus-ring block rounded-xl border border-green-deep/10 bg-white px-4 py-3 font-medium text-green-deep transition hover:border-green-natural/30"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}#ypiresies`}
                className="focus-ring mt-6 inline-flex text-sm font-semibold text-green-deep underline-offset-4 hover:underline"
              >
                {dict.servicePage.backToServices}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
