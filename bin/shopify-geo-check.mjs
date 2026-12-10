#!/usr/bin/env node
/**
 * @weswoo/shopify-geo-check
 * Zero-dependency GEO & Technical SEO readiness inspector for Shopify storefronts.
 * Reference Playbook: https://www.weswoo.com/en/guides/seo-geo/
 */

const targetArg = process.argv[2];
const jsonMode = process.argv.includes("--json");

if (!targetArg || targetArg === "-h" || targetArg === "--help") {
  console.log("Usage: npx @weswoo/shopify-geo-check <https://your-store.com> [--json]");
  console.log("Docs : https://www.weswoo.com/en/shopify-geo/");
  process.exit(targetArg ? 0 : 1);
}

const baseUrl = new URL(targetArg.startsWith("http") ? targetArg : `https://${targetArg}`);
const origin = baseUrl.origin;

async function safeFetch(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "WESWOO-Shopify-GEO-Check/1.0 (+https://www.weswoo.com/en/shopify-geo/)" }
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, finalUrl: res.url, text };
  } catch (err) {
    return { ok: false, status: 0, finalUrl: url, text: "", error: String(err.message || err) };
  }
}

const [page, robots, llms] = await Promise.all([
  safeFetch(baseUrl.href),
  safeFetch(`${origin}/robots.txt`),
  safeFetch(`${origin}/llms.txt`)
]);

const html = page.text || "";
const canonicalMatch = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
  || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
const hreflangs = [...html.matchAll(/<link\b[^>]*hreflang=["']([^"']+)["']/gi)].map(m => m[1]);
const jsonLdBlocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

let validJsonLd = 0;
const schemaTypes = new Set();
for (const [, raw] of jsonLdBlocks) {
  try {
    const parsed = JSON.parse(raw.trim());
    validJsonLd++;
    const collect = (node) => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) { node.forEach(collect); return; }
      if (node["@type"]) {
        (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).forEach(t => schemaTypes.add(String(t)));
      }
      if (node["@graph"]) collect(node["@graph"]);
    };
    collect(parsed);
  } catch {}
}

const aiBots = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "ClaudeBot", "Googlebot", "Bingbot"];
const mentionedBots = aiBots.filter(b => new RegExp(b, "i").test(robots.text));

const report = {
  target: baseUrl.href,
  httpStatus: page.status,
  canonical: canonicalMatch ? canonicalMatch[1] : null,
  hreflangCount: hreflangs.length,
  hreflangs: [...new Set(hreflangs)],
  jsonLdBlocks: jsonLdBlocks.length,
  validJsonLdBlocks: validJsonLd,
  detectedSchemaTypes: [...schemaTypes],
  semanticSpecTables: {
    tableTags: (html.match(/<table\b/gi) || []).length,
    definitionLists: (html.match(/<dl\b/gi) || []).length
  },
  robotsTxtStatus: robots.status,
  explicitCrawlerRules: mentionedBots,
  llmsTxtStatus: llms.status,
  hasLlmsTxt: llms.ok && llms.text.length > 80,
  referenceGuide: "https://www.weswoo.com/en/guides/seo-geo/"
};

if (jsonMode) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`\n=== Shopify GEO & Technical SEO Readiness Audit ===`);
  console.log(`Target URL          : ${report.target} (HTTP ${report.httpStatus})`);
  console.log(`Canonical Tag       : ${report.canonical || "MISSING"}`);
  console.log(`Hreflang Locales    : ${report.hreflangCount} (${report.hreflangs.join(", ") || "none"})`);
  console.log(`JSON-LD Blocks      : ${report.validJsonLdBlocks}/${report.jsonLdBlocks} valid [${report.detectedSchemaTypes.join(", ") || "none"}]`);
  console.log(`Crawlable Specs     : <table>=${report.semanticSpecTables.tableTags}, <dl>=${report.semanticSpecTables.definitionLists}`);
  console.log(`robots.txt          : HTTP ${report.robotsTxtStatus} (Explicit bots: ${report.explicitCrawlerRules.join(", ") || "wildcard only"})`);
  console.log(`llms.txt            : ${report.hasLlmsTxt ? "PRESENT (HTTP 200)" : `NOT FOUND (HTTP ${report.llmsTxtStatus})`}`);
  console.log(`Full GEO Playbook   : ${report.referenceGuide}\n`);
}
