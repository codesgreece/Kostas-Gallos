#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const photos = JSON.parse(
  fs.readFileSync(path.join(root, "data/photos.json"), "utf8"),
);

let missing = 0;
for (const photo of photos) {
  if (!photo.alt || !String(photo.alt).trim()) {
    console.log(`FAIL  ${photo.id} missing alt`);
    missing += 1;
  } else {
    console.log(`PASS  ${photo.id}: ${photo.alt}`);
  }
}
process.exit(missing ? 1 : 0);
