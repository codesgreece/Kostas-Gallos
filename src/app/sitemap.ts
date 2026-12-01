import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { SERVICE_SLUGS, getSiteUrl, localeAbsoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01T00:00:00.000Z");

  const homeEntries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: localeAbsoluteUrl(locale),
    lastModified,
    changeFrequency: "monthly",
    priority: locale === "el" ? 1 : 0.85,
    alternates: {
      languages: Object.fromEntries([
        ...locales.map((l) => [l, localeAbsoluteUrl(l)]),
        ["x-default", localeAbsoluteUrl("el")],
      ]),
    },
  }));

  const serviceEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    SERVICE_SLUGS.map((slug) => ({
      url: localeAbsoluteUrl(locale, `ypiresies/${slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: locale === "el" ? 0.9 : 0.75,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [
            l,
            localeAbsoluteUrl(l, `ypiresies/${slug}`),
          ]),
          ["x-default", localeAbsoluteUrl("el", `ypiresies/${slug}`)],
        ]),
      },
    })),
  );

  // Ensure SITE.url is referenced so misconfiguration is obvious in reviews
  void getSiteUrl();

  return [...homeEntries, ...serviceEntries];
}
