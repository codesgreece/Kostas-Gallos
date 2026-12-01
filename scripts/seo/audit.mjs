#!/usr/bin/env node
/**
 * Local SEO audit against source files + optional live URL checks.
 * Usage:
 *   node scripts/seo/audit.mjs
 *   node scripts/seo/audit.mjs --base https://www.kostaskipouriki.gr
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../..");

const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const baseUrl = baseIdx >= 0 ? args[baseIdx + 1]?.replace(/\/$/, "") : null;

const LOCALES = ["el", "en", "de"];
const SERVICES = [
  "syntirisi",
  "kopi-horton",
  "katharismos",
  "chlootapitas",
  "frondida",
  "fytoprostasia",
];

const issues = [];
function pass(msg) {
  console.log(`PASS  ${msg}`);
}
function fail(msg) {
  console.log(`FAIL  ${msg}`);
  issues.push(msg);
}
function warn(msg) {
  console.log(`WARN  ${msg}`);
  issues.push(`WARN: ${msg}`);
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

console.log("=== Kostas Gallos SEO audit ===\n");

// Site URL default
const constants = read("src/lib/constants.ts");
if (constants.includes("kostaskipouriki.gr")) pass("Default SITE.url targets kostaskipouriki.gr");
else fail("SITE.url default is not kostaskipouriki.gr");

// robots / sitemap modules
if (exists("src/app/robots.ts")) pass("robots.ts present");
else fail("robots.ts missing");
if (exists("src/app/sitemap.ts")) pass("sitemap.ts present");
else fail("sitemap.ts missing");

const robots = read("src/app/robots.ts");
if (robots.includes("/admin") && robots.includes("/api")) pass("robots.txt disallows admin/api");
else fail("robots.ts should disallow /admin and /api");

// OG image
if (exists("public/og-image.png")) pass("og-image.png present");
else fail("og-image.png missing");

// Service pages
if (exists("src/app/[locale]/ypiresies/[slug]/page.tsx")) pass("Service page route present");
else fail("Service page route missing");

// Dictionaries: titles/descriptions
const dict = read("src/i18n/dictionaries.ts");
for (const locale of LOCALES) {
  if (!dict.includes(`${locale}:` ) && locale !== "el") {
    // structure uses const el/en/de
  }
}
if (dict.includes("title:") && dict.includes("description:")) pass("Locale dictionaries include title/description");
else fail("Missing title/description in dictionaries");

// H1 in Hero
const hero = read("src/components/Hero.tsx");
if (hero.includes("<h1") && hero.includes("hero-heading")) pass("Home hero has single H1");
else fail("Home hero H1 missing");

// Alt text gallery
const gallery = read("src/components/WorkGallery.tsx");
if (gallery.includes("alt={alt}") || gallery.includes("alt=")) pass("Gallery images use alt attributes");
else fail("Gallery alt attributes missing");

// Analytics optional wiring
if (exists("src/components/Analytics.tsx")) pass("Analytics component present (env-gated)");
else warn("Analytics component missing");

// llms.txt
if (exists("public/llms.txt")) pass("llms.txt present (experimental)");
else warn("llms.txt missing");

// Proxy permanent redirects
const proxy = read("src/proxy.ts");
if (proxy.includes("308")) pass("Locale redirects use 308");
else warn("Locale redirects may still use temporary status");

// Admin noindex
const adminLayout = read("src/app/admin/layout.tsx");
if (adminLayout.includes("index: false")) pass("Admin layout is noindex");
else fail("Admin layout missing noindex");

console.log("\n--- Expected indexable paths ---");
for (const locale of LOCALES) {
  console.log(`/${locale}`);
  for (const slug of SERVICES) console.log(`/${locale}/ypiresies/${slug}`);
}

async function liveChecks() {
  if (!baseUrl) {
    console.log("\n(Skipping live checks — pass --base https://www.kostaskipouriki.gr)");
    return;
  }
  console.log(`\n=== Live checks: ${baseUrl} ===`);
  for (const pathName of ["/robots.txt", "/sitemap.xml", "/el", "/en", "/de"]) {
    try {
      const res = await fetch(`${baseUrl}${pathName}`, { redirect: "follow" });
      if (res.ok) pass(`${pathName} → ${res.status}`);
      else fail(`${pathName} → ${res.status}`);
      if (pathName === "/robots.txt") {
        const text = await res.text();
        if (text.includes("kostaskipoi.vercel.app")) fail("Live robots.txt still points to vercel.app");
        if (text.includes("Sitemap:")) pass("Live robots.txt includes Sitemap");
      }
      if (pathName === "/sitemap.xml") {
        const text = await res.text();
        if (text.includes("kostaskipoi.vercel.app")) fail("Live sitemap still points to vercel.app");
        if (text.includes("/el")) pass("Live sitemap includes /el");
      }
      if (pathName === "/el") {
        const html = await res.text();
        if (html.includes('rel="canonical"') && html.includes("kostaskipouriki.gr")) {
          pass("Live /el canonical uses production domain");
        } else if (html.includes("kostaskipoi.vercel.app")) {
          fail("Live /el canonical still uses vercel.app — set NEXT_PUBLIC_SITE_URL");
        } else {
          warn("Could not confirm production canonical on /el");
        }
      }
    } catch (err) {
      fail(`${pathName} fetch error: ${err.message}`);
    }
  }
}

await liveChecks();

const report = {
  generatedAt: new Date().toISOString(),
  baseUrl,
  issueCount: issues.length,
  issues,
};
fs.mkdirSync(path.join(root, "seo"), { recursive: true });
fs.writeFileSync(
  path.join(root, "seo/last-audit.json"),
  JSON.stringify(report, null, 2),
);

console.log(`\n=== Done: ${issues.length} issue(s) ===`);
process.exit(issues.some((i) => !i.startsWith("WARN:")) ? 1 : 0);
