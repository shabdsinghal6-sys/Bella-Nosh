/**
 * Bella Nosh — Sitemap Generator
 *
 * Regenerates public/sitemap.xml from the page list below.
 *
 * Run with:
 *   node scripts/generate-sitemap.mjs
 *
 * When to re-run:
 *   - After adding a new SEO landing page to src/content/seo-pages.ts
 *   - After changing the canonical domain
 *   - Before deploying to production
 */

import { writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = resolve(__dirname, "../public/sitemap.xml");

// ── Configuration ─────────────────────────────────────────────────────────────

const BASE_URL = "https://www.bellanosh.in";
const TODAY = new Date().toISOString().split("T")[0];

/**
 * Page list — keep this in sync with:
 *   src/content/seo-pages.ts  (SEO_LANDING_PAGES[].slug)
 *   App.tsx                   (all routes)
 *
 * Fields:
 *   path        — URL path (no trailing slash except root)
 *   changefreq  — how often Google should re-crawl
 *   priority    — relative importance (0.0–1.0)
 */
const PAGES = [
  // ── Core pages ──────────────────────────────────────────────────────────────
  { path: "/",         changefreq: "daily",  priority: "1.0" },

  // ── Local SEO landing pages ──────────────────────────────────────────────────
  // Add new slugs from seo-pages.ts here, then re-run this script.
  { path: "/pages/best-cafe-murthal",                    changefreq: "weekly", priority: "0.8" },
  { path: "/pages/best-lounge-sonipat",                  changefreq: "weekly", priority: "0.8" },
  { path: "/pages/couple-cafe-murthal",                  changefreq: "weekly", priority: "0.8" },
  { path: "/pages/birthday-celebration-cafe-haryana",    changefreq: "weekly", priority: "0.8" },
  { path: "/pages/best-restaurant-parties-sonipat",      changefreq: "weekly", priority: "0.8" },
  { path: "/pages/instagrammable-cafe-haryana",          changefreq: "weekly", priority: "0.8" },
  { path: "/pages/private-dining-sonipat",               changefreq: "weekly", priority: "0.8" },
];

// ── Generator ─────────────────────────────────────────────────────────────────

function buildUrlEntry({ path, changefreq, priority }) {
  const loc = path === "/" ? `${BASE_URL}/` : `${BASE_URL}${path}`;
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <lastmod>${TODAY}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
  '        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9',
  '          http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">',
  "",
  PAGES.map(buildUrlEntry).join("\n\n"),
  "",
  "</urlset>",
].join("\n");

writeFileSync(OUTPUT, xml, "utf-8");

console.log(`✓ Sitemap written to public/sitemap.xml`);
console.log(`  ${PAGES.length} URLs · base: ${BASE_URL}`);
PAGES.forEach(({ path }) => console.log(`    ${BASE_URL}${path}`));
