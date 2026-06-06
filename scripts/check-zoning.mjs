#!/usr/bin/env node
/**
 * Zoning compliance check — scans public-facing content for forbidden lodging language.
 * Run: npm run check:zoning
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "src");

const FORBIDDEN = [
  /\blodging\b/i,
  /\baccommodation\b/i,
  /\bovernight\b/i,
  /\bhotel\b/i,
  /\bB&B\b/i,
  /\bglamping\b/i,
  /\blodge\b/i,
  /\bcabin\b/i,
  /\bretreat center\b/i,
  // "stay" and "room" only as whole words in user-facing strings — allow idioms in code comments
  /\bstay\b/i,
  /\broom\b/i,
];

const ALLOWLIST = [
  /stay current/i,
  /stays informed/i,
  /check-zoning/i,
  /FORBIDDEN/i,
  /do not.*(?:stay|overnight|lodging|accommodation|room|hotel|lodge|cabin)/i,
  /never.*(?:stay|overnight|lodging|accommodation|room|hotel|lodge|cabin)/i,
  /not publicly advertise/i,
  /forbidden/i,
  /zoning/i,
];

const EXTENSIONS = new Set([".astro", ".md", ".mdx", ".ts", ".js"]);

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules" || entry === "dist") continue;
      walk(full, files);
    } else if (EXTENSIONS.has(entry.slice(entry.lastIndexOf(".")))) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];

for (const file of walk(SRC)) {
  const content = readFileSync(file, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, index) => {
    if (ALLOWLIST.some((re) => re.test(line))) return;
    for (const pattern of FORBIDDEN) {
      if (pattern.test(line)) {
        violations.push({
          file: relative(ROOT, file),
          line: index + 1,
          text: line.trim().slice(0, 120),
          pattern: pattern.source,
        });
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`\nZoning compliance check FAILED — ${violations.length} violation(s):\n`);
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line} [/${v.pattern}/]`);
    console.error(`    ${v.text}\n`);
  }
  process.exit(1);
}

console.log("Zoning compliance check passed.");
