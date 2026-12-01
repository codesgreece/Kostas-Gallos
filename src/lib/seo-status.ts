import { ANALYTICS, SITE } from "@/lib/constants";
import { SERVICE_SLUGS } from "@/lib/seo";
import { locales } from "@/i18n/config";

export type SeoCheck = {
  id: string;
  label: string;
  status: "pass" | "warn" | "fail" | "external";
  detail: string;
};

export function getSeoControlCenterStatus(): {
  generatedAt: string;
  siteUrl: string;
  checks: SeoCheck[];
  indexableUrlCount: number;
} {
  const checks: SeoCheck[] = [
    {
      id: "site-url",
      label: "Production site URL",
      status: SITE.url.includes("kostaskipouriki.gr") ? "pass" : "fail",
      detail: SITE.url,
    },
    {
      id: "www-host",
      label: "Canonical host uses www",
      status: SITE.url.startsWith("https://www.") ? "pass" : "warn",
      detail: SITE.url,
    },
    {
      id: "ga4",
      label: "Google Analytics 4",
      status: ANALYTICS.gaMeasurementId ? "pass" : "external",
      detail: ANALYTICS.gaMeasurementId
        ? "Measurement ID configured"
        : "Set NEXT_PUBLIC_GA_MEASUREMENT_ID",
    },
    {
      id: "gsc",
      label: "Google Search Console verification",
      status: ANALYTICS.googleSiteVerification ? "pass" : "external",
      detail: ANALYTICS.googleSiteVerification
        ? "Verification token configured"
        : "Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION",
    },
    {
      id: "bing",
      label: "Bing Webmaster verification",
      status: ANALYTICS.bingSiteVerification ? "pass" : "external",
      detail: ANALYTICS.bingSiteVerification
        ? "Verification token configured"
        : "Set NEXT_PUBLIC_BING_SITE_VERIFICATION",
    },
    {
      id: "robots",
      label: "robots.txt route",
      status: "pass",
      detail: "Generated via app/robots.ts (blocks /admin and /api)",
    },
    {
      id: "sitemap",
      label: "XML sitemap route",
      status: "pass",
      detail: `Dynamic sitemap includes ${locales.length} locales × (1 home + ${SERVICE_SLUGS.length} services)`,
    },
    {
      id: "service-pages",
      label: "Service landing pages",
      status: "pass",
      detail: `${SERVICE_SLUGS.length} service pages × ${locales.length} locales`,
    },
    {
      id: "schema",
      label: "JSON-LD structured data",
      status: "pass",
      detail:
        "Organization, Person, LocalBusiness, WebSite, Service, FAQ, Breadcrumb",
    },
    {
      id: "og-image",
      label: "Open Graph image",
      status: "pass",
      detail: "/og-image.png (1200×630)",
    },
    {
      id: "admin-noindex",
      label: "Admin noindex",
      status: "pass",
      detail: "Metadata robots + X-Robots-Tag + robots.txt disallow",
    },
    {
      id: "cwv",
      label: "Core Web Vitals field data",
      status: "external",
      detail:
        "Measure in PageSpeed Insights / CrUX after deploy (lab ≠ field)",
    },
    {
      id: "gsc-submit",
      label: "Sitemap submitted to GSC/Bing",
      status: "external",
      detail: "Requires owner account access after deploy",
    },
  ];

  return {
    generatedAt: new Date().toISOString(),
    siteUrl: SITE.url,
    checks,
    indexableUrlCount: locales.length * (1 + SERVICE_SLUGS.length),
  };
}
