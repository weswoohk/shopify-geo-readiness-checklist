#!/usr/bin/env node
/**
 * @weswoo/shopify-geo-check v1.1.0
 * Zero-dependency GEO & Technical SEO readiness inspector for Shopify storefronts.
 * Reference Playbook: https://www.weswoo.com/en/guides/seo-geo/
 */

import { AI_SEARCH_BOTS, AI_TRAINING_BOTS, auditStorefront } from "../lib/auditor.mjs";

const args = process.argv.slice(2);
const jsonMode = args.includes("--json");
const versionMode = args.includes("-v") || args.includes("--version");
const helpMode = args.includes("-h") || args.includes("--help");
const targetArg = args.find((a) => !a.startsWith("-"));

if (versionMode) {
  console.log("1.1.0");
  process.exit(0);
}

if (!targetArg || helpMode) {
  console.log("Usage: npx @weswoo/shopify-geo-check <https://your-store.com> [--json]");
  console.log("Flags: --json (machine-readable output), --version, --help");
  console.log("Docs : https://www.weswoo.com/en/shopify-geo/");
  process.exit(helpMode ? 0 : 1);
}

const report = await auditStorefront(targetArg);

if (jsonMode) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`\n=== Shopify GEO & Technical SEO Readiness Audit (v${report.toolVersion}) ===`);
  console.log(`Target URL          : ${report.target} -> HTTP ${report.httpStatus}${report.isShopifyDetected ? " [Shopify Detected]" : ""}`);
  console.log(`Canonical Tag       : ${report.canonical || "MISSING"}`);
  console.log(`Indexability        : ${report.hasNoindex ? "BLOCKED (noindex)" : "Indexable"}${report.hasNoai ? " [noai/noimageai present]" : ""}`);
  console.log(`Hreflang Locales    : ${report.hreflangCount} (${report.hreflangs.join(", ") || "none"})`);
  console.log(`JSON-LD Blocks      : ${report.validJsonLdBlocks}/${report.jsonLdBlocks} valid [${report.detectedSchemaTypes.join(", ") || "none"}]`);
  if (report.productSignals.hasProductSchema) {
    const ps = report.productSignals;
    console.log(`Product Offer Graph : price=${ps.hasOfferPrice} currency=${ps.hasPriceCurrency} availability=${ps.hasAvailability} id(sku/gtin)=${ps.hasIdentifier}`);
  }
  console.log(`Crawlable Specs     : <table>=${report.semanticSpecTables.tableTags}, <dl>=${report.semanticSpecTables.definitionLists}`);
  const searchSummary = AI_SEARCH_BOTS.map((b) => `${b}:${report.crawlerAccess[b]?.startsWith("blocked") ? "BLOCKED" : "OK"}`).join(", ");
  const trainSummary = AI_TRAINING_BOTS.map((b) => `${b}:${report.crawlerAccess[b]?.startsWith("blocked") ? "DISALLOW" : "ALLOW"}`).join(", ");
  console.log(`robots.txt (Search) : HTTP ${report.robotsTxtStatus} [${searchSummary}]`);
  console.log(`robots.txt (Train)  : [${trainSummary}]${report.hasCloudflareContentSignal ? " (CF Content-Signal detected)" : ""}`);
  console.log(`sitemap.xml         : HTTP ${report.sitemapStatus} (${report.sitemap.kind}, entries=${report.sitemap.entryCount}${report.sitemap.uniformLastmodWarning ? ", WARN: uniform lastmod" : ""})`);
  console.log(`llms.txt            : ${report.hasLlmsTxt ? "PRESENT (HTTP 200)" : `NOT FOUND (HTTP ${report.llmsTxtStatus})`}`);
  if (report.findings.length > 0) {
    console.log(`Findings            :`);
    for (const f of report.findings) {
      console.log(`  - [${f.level.toUpperCase()}] ${f.code}: ${f.message}`);
    }
  }
  console.log(`Full GEO Playbook   : ${report.referenceGuide}\n`);
}
