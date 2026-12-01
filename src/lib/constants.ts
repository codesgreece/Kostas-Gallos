export const SITE = {
  phone: "6943070267",
  phoneDisplay: "694 307 0267",
  phoneHref: "tel:6943070267",
  /** Prefer production www host; override via NEXT_PUBLIC_SITE_URL in env. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kostaskipouriki.gr"
  ).replace(/\/$/, ""),
} as const;

export const NAV_HREFS = [
  { href: "#ypiresies", key: "services" },
  { href: "#empeiria", key: "experience" },
  { href: "#giati-emas", key: "whyUs" },
  { href: "#diadikasia", key: "process" },
  { href: "#epikoinonia", key: "contact" },
] as const;

/** Public analytics / verification — set in env, never hardcode secrets. */
export const ANALYTICS = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "",
  bingSiteVerification:
    process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || "",
} as const;
