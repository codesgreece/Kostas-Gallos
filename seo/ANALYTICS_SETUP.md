# Search Console, Analytics & Bing setup

## 1. Vercel environment (required for correct SEO URLs)

```
NEXT_PUBLIC_SITE_URL=https://www.kostaskipouriki.gr
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXX
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=xxxxxxxx
NEXT_PUBLIC_BING_SITE_VERIFICATION=xxxxxxxx
```

Optional: `NEXT_PUBLIC_GTM_ID=GTM-XXXX` (prefer either GTM **or** direct GA4).

Redeploy after saving.

## 2. Google Search Console

1. Add **Domain** property `kostaskipouriki.gr` (covers www + non-www) **or** URL-prefix `https://www.kostaskipouriki.gr`
2. Verify (DNS or HTML tag via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`)
3. Submit sitemap: `https://www.kostaskipouriki.gr/sitemap.xml`
4. Inspect `/el` and one service URL; request indexing if needed
5. Monitor: queries, pages, CTR, coverage, Core Web Vitals

## 3. Google Analytics 4

1. Create GA4 property + web stream for `https://www.kostaskipouriki.gr`
2. Set measurement ID in env
3. Mark conversions:
   - `tel` link clicks (`tel:6943070267`)
   - (Later) form_submit when email backend is live
4. Compare organic landing pages weekly

## 4. Bing Webmaster Tools

1. Import from GSC or verify with `msvalidate.01`
2. Submit the same sitemap

## 5. Reporting cadence

| Cadence | Review |
| --- | --- |
| Weekly | GSC clicks/impressions/CTR, top queries, new errors |
| Monthly | Landing page engagement, service page entrances, referring domains, CWV |

**Do not fabricate metrics.**
