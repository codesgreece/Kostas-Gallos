import { SITE } from "@/lib/constants";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Canonical production origin (www). Override with NEXT_PUBLIC_SITE_URL. */
export function getSiteUrl(): string {
  return SITE.url.replace(/\/$/, "");
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\//, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export function localeAbsoluteUrl(locale: Locale, path = ""): string {
  return absoluteUrl(localePath(locale, path));
}

export function languageAlternates(path = ""): Record<string, string> {
  const entries = Object.fromEntries(
    locales.map((locale) => [locale, localePath(locale, path)]),
  ) as Record<string, string>;
  return {
    ...entries,
    "x-default": localePath(defaultLocale, path),
  };
}

export const SERVICE_SLUGS = [
  "syntirisi",
  "kopi-horton",
  "katharismos",
  "chlootapitas",
  "frondida",
  "fytoprostasia",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export function buildOrganizationSchema(dict: Dictionary) {
  return {
    "@type": "Organization",
    "@id": `${getSiteUrl()}/#organization`,
    name: dict.site.name,
    url: getSiteUrl(),
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/logo.png"),
    telephone: `+30${SITE.phone}`,
    description: dict.site.description,
  };
}

export function buildPersonSchema(dict: Dictionary) {
  return {
    "@type": "Person",
    "@id": `${getSiteUrl()}/#person`,
    name: dict.site.name,
    url: getSiteUrl(),
    jobTitle: dict.site.tagline,
    worksFor: { "@id": `${getSiteUrl()}/#organization` },
    telephone: `+30${SITE.phone}`,
    knowsAbout: dict.services.items.map((item) => item.title),
  };
}

export function buildLocalBusinessSchema(dict: Dictionary) {
  return {
    "@type": "LocalBusiness",
    "@id": `${getSiteUrl()}/#localbusiness`,
    name: dict.site.name,
    description: dict.site.description,
    url: getSiteUrl(),
    telephone: `+30${SITE.phone}`,
    image: absoluteUrl("/logo.png"),
    logo: absoluteUrl("/logo.png"),
    areaServed: {
      "@type": "Country",
      name: "Greece",
    },
    knowsAbout: dict.services.items.map((item) => item.title),
    founder: { "@id": `${getSiteUrl()}/#person` },
  };
}

export function buildWebSiteSchema(dict: Dictionary, locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": `${getSiteUrl()}/#website`,
    name: dict.site.name,
    url: getSiteUrl(),
    description: dict.site.description,
    inLanguage: locale,
    publisher: { "@id": `${getSiteUrl()}/#organization` },
  };
}

export function buildWebPageSchema({
  dict,
  locale,
  path,
  name,
  description,
}: {
  dict: Dictionary;
  locale: Locale;
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${localeAbsoluteUrl(locale, path)}#webpage`,
    url: localeAbsoluteUrl(locale, path),
    name,
    description,
    inLanguage: locale,
    isPartOf: { "@id": `${getSiteUrl()}/#website` },
    about: { "@id": `${getSiteUrl()}/#localbusiness` },
    primaryImageOfPage: absoluteUrl("/og-image.png"),
  };
}

export function buildServiceSchema({
  dict,
  locale,
  slug,
  name,
  description,
}: {
  dict: Dictionary;
  locale: Locale;
  slug: ServiceSlug;
  name: string;
  description: string;
}) {
  return {
    "@type": "Service",
    "@id": `${localeAbsoluteUrl(locale, `ypiresies/${slug}`)}#service`,
    name,
    description,
    url: localeAbsoluteUrl(locale, `ypiresies/${slug}`),
    provider: { "@id": `${getSiteUrl()}/#localbusiness` },
    areaServed: {
      "@type": "Country",
      name: "Greece",
    },
    serviceType: name,
    inLanguage: locale,
    brand: dict.site.name,
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
  locale: Locale,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localeAbsoluteUrl(locale, item.path),
    })),
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[],
) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
