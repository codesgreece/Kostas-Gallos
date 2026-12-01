# SEO Audit Report — kostaskipouriki.gr

**Audit date:** 2026-12-01  
**Site:** https://www.kostaskipouriki.gr/  
**Stack:** Next.js 16 App Router, TypeScript, Vercel  
**Scope:** Codebase + live HTTP inspection (pre-fix)

## Architecture summary

- Single marketing site with locale prefixes: `/el`, `/en`, `/de`
- Locale detection via `src/proxy.ts` (Next.js proxy/middleware)
- Content in `src/i18n/dictionaries.ts`
- Admin gallery at `/admin` (password protected)
- Previously only homepage URLs were indexable

## Critical issues

| Issue | Evidence | Fix status |
| --- | --- | --- |
| Canonical / OG / schema / sitemap pointed at `https://kostaskipoi.vercel.app` | Live `<link rel="canonical">`, robots Host, sitemap `<loc>` | **Fixed in code** — default `NEXT_PUBLIC_SITE_URL` → `https://www.kostaskipouriki.gr`. **Requires Vercel env update + redeploy** |
| Broken / encoding-corrupt OG SVG text | `public/og-image.svg` Greek glyphs corrupted | **Fixed** — added `public/og-image.png` |
| Locale root redirect used temporary 307 | `www` `/` → `/el` was 307 | **Fixed** — proxy now uses 308 |
| Thin URL footprint (1 page × 3 locales) | Only homepage competed for all intents | **Fixed** — 6 service landing pages × 3 locales |

## High-priority issues

| Issue | Status |
| --- | --- |
| No GA4 / GTM wired | **Partial** — env-gated `Analytics` component; needs IDs |
| No GSC / Bing verification meta | **Partial** — env-gated verification fields |
| robots.txt did not disallow `/admin` or `/api` | **Fixed** |
| LocalBusiness schema incomplete (no `@graph`, weak entity) | **Improved** — Organization + Person + LocalBusiness + WebSite (no fake address/reviews) |
| H1 was brand-weak vs title | **Improved** — brand name above H1; titles include Ελλάδα/Greece |
| No FAQ / Service schema for rich results eligibility | **Fixed** — FAQ + Service JSON-LD where content qualifies |
| Sitemap lacked hreflang alternates & service URLs | **Fixed** |

## Medium-priority issues

| Issue | Status |
| --- | --- |
| No internal links to dedicated service URLs | **Fixed** — cards + footer |
| SVG OG poorly supported by some social crawlers | **Fixed** — PNG |
| Contact form not actually submitting (disclosed in UI) | Documented — phone is primary CTA |
| No `llms.txt` / AI crawler hints | **Added** (experimental) |
| WWW preferred host (non-www → www 308) | Already correct at edge |
| HTTP → HTTPS | Already correct |

## Low-priority issues

| Issue | Status |
| --- | --- |
| Access logs unavailable on Vercel serverless | Documented limitation |
| No blog / topic cluster live content | Strategy docs only — **no auto-publish** |
| Programmatic/SaaS SEO pages | Not applicable to this business model |
| Core Web Vitals field data | Requires PSI/CrUX after deploy — not claimed |

## HTTPS / host consistency (live, pre-fix)

- `http://` → `https://` 308
- `https://kostaskipouriki.gr` → `https://www.kostaskipouriki.gr` 308
- `https://www…/` → `/el` (was 307, now 308 in code)

## Indexability matrix (after deploy)

| URL pattern | Index | Notes |
| --- | --- | --- |
| `/{locale}` | yes | Homepage |
| `/{locale}/ypiresies/{slug}` | yes | Service pages |
| `/admin`, `/admin/seo` | no | robots + meta + header |
| `/api/*` | no | robots + header |

## Recommended owner actions (external)

1. Set `NEXT_PUBLIC_SITE_URL=https://www.kostaskipouriki.gr` in Vercel Production
2. Redeploy
3. Verify GSC property on **www** and **non-www** (domain property preferred)
4. Submit `https://www.kostaskipouriki.gr/sitemap.xml`
5. Add GA4 + conversion events (tel clicks)
6. Confirm business city/service area before Local SEO expansion (do not invent)
