#!/usr/bin/env node
/**
 * Duplicate title/description checker across locale dictionaries + service content.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

// Lightweight parse: extract title/description string literals near known keys
function extractPairs(source, key) {
  const re = new RegExp(`${key}:\\s*"((?:\\\\.|[^"\\\\])*)"`, "g");
  const out = [];
  let m;
  while ((m = re.exec(source))) out.push(m[1]);
  return out;
}

const dict = fs.readFileSync(path.join(root, "src/i18n/dictionaries.ts"), "utf8");
const services = fs.readFileSync(
  path.join(root, "src/lib/services-content.ts"),
  "utf8",
);

const titles = [
  ...extractPairs(dict, "title").filter((t) => t.includes("|") || t.length > 20),
  ...extractPairs(services, "metaTitle"),
];
const descriptions = [
  ...extractPairs(dict, "description").filter((d) => d.length > 40),
  ...extractPairs(services, "metaDescription"),
];

function findDupes(values, label) {
  const map = new Map();
  for (const v of values) map.set(v, (map.get(v) || 0) + 1);
  let dupes = 0;
  for (const [value, count] of map) {
    if (count > 1) {
      console.log(`FAIL  duplicate ${label} ×${count}: ${value.slice(0, 80)}…`);
      dupes += 1;
    }
  }
  if (!dupes) console.log(`PASS  no duplicate ${label}s (${values.length} checked)`);
  return dupes;
}

const d1 = findDupes(titles, "title");
const d2 = findDupes(descriptions, "description");
process.exit(d1 + d2 ? 1 : 0);
