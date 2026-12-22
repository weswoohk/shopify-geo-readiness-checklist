import test from "node:test";
import assert from "node:assert/strict";
import {
  auditStorefront,
  inspectHtmlSignals,
  inspectSitemapXml,
  parseRobotsPolicy
} from "../lib/auditor.mjs";

test("parseRobotsPolicy distinguishes AI search crawlers allowed vs training crawlers blocked (RFC 9309)", () => {
  const sampleRobots = `
# Cloudflare Managed Content-Signal
Content-Signal: search=yes, ai-train=no

User-agent: *
Disallow: /cart
Disallow: /checkout

User-agent: GPTBot
User-agent: ClaudeBot
Disallow: /

User-agent: OAI-SearchBot
Allow: /
`;
  const res = parseRobotsPolicy(sampleRobots, "/products/ergonomic-desk");
  assert.equal(res.hasCloudflareContentSignal, true);
  assert.equal(res.botPolicies["OAI-SearchBot"], "allowed_explicit");
  assert.equal(res.botPolicies["Googlebot"], "allowed_wildcard");
  assert.equal(res.botPolicies["GPTBot"], "blocked_explicit");
  assert.equal(res.botPolicies["ClaudeBot"], "blocked_explicit");

  const cartCheck = parseRobotsPolicy(sampleRobots, "/cart");
  assert.equal(cartCheck.botPolicies["Googlebot"], "blocked_wildcard");
});

test("inspectHtmlSignals validates Product/Offer JSON-LD, hreflang, and distinguishes noai from noindex", () => {
  const html = `
<!doctype html>
<html>
<head>
  <link rel="canonical" href="https://store.example.com/products/pro-kettle" />
  <link rel="alternate" hreflang="en" href="https://store.example.com/products/pro-kettle" />
  <link rel="alternate" hreflang="de" href="https://store.example.com/de/products/pro-kettle" />
  <link rel="alternate" hreflang="x-default" href="https://store.example.com/products/pro-kettle" />
  <meta name="robots" content="index, follow, noai" />
  <script>Shopify.shop = "example.myshopify.com";</script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": "Pro Gooseneck Kettle",
        "sku": "KTL-01",
        "offers": {
          "@type": "Offer",
          "price": "165.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        }
      }
    ]
  }
  </script>
</head>
<body>
  <table><tr><th>Voltage</th><td>120V / 60Hz</td></tr></table>
</body>
</html>`;
  const sig = inspectHtmlSignals(html);
  assert.equal(sig.hasNoindex, false, "noai must NOT be misclassified as search noindex");
  assert.equal(sig.hasNoai, true);
  assert.equal(sig.isShopifyDetected, true);
  assert.equal(sig.hreflangCount, 3);
  assert.equal(sig.hasXDefaultHreflang, true);
  assert.equal(sig.validJsonLdBlocks, 1);
  assert.equal(sig.productSignals.hasProductSchema, true);
  assert.equal(sig.productSignals.hasOfferPrice, true);
  assert.equal(sig.productSignals.hasPriceCurrency, true);
  assert.equal(sig.productSignals.hasAvailability, true);
  assert.equal(sig.productSignals.hasIdentifier, true);
  assert.equal(sig.semanticSpecTables.tableTags, 1);
});

test("inspectSitemapXml flags uniform CI build-timestamp lastmod anti-pattern", () => {
  const urls = Array.from({ length: 12 }, (_, i) =>
    `<url><loc>https://store.example.com/p/${i}</loc><lastmod>2026-12-22T00:00:00Z</lastmod></url>`
  ).join("");
  const s = inspectSitemapXml(`<?xml version="1.0"?><urlset>${urls}</urlset>`);
  assert.equal(s.kind, "urlset");
  assert.equal(s.entryCount, 12);
  assert.equal(s.uniformLastmodWarning, true);
});

test("auditStorefront produces structured findings with injected mock fetcher", async () => {
  const mockFetcher = async (url) => {
    if (url.endsWith("/robots.txt")) {
      return { ok: true, status: 200, finalUrl: url, xRobotsTag: "", text: "User-agent: OAI-SearchBot\nDisallow: /\n" };
    }
    if (url.endsWith("/llms.txt")) {
      return { ok: false, status: 404, finalUrl: url, xRobotsTag: "", text: "Not found" };
    }
    if (url.endsWith("/sitemap.xml")) {
      return { ok: true, status: 200, finalUrl: url, xRobotsTag: "", text: "<sitemapindex><sitemap><loc>https://a.com/s1.xml</loc></sitemap></sitemapindex>" };
    }
    return {
      ok: true,
      status: 200,
      finalUrl: url,
      xRobotsTag: "",
      text: `<html><head><link rel="canonical" href="${url}"/></head><body></body></html>`
    };
  };

  const report = await auditStorefront("https://a.com/products/x", { fetcher: mockFetcher });
  assert.equal(report.httpStatus, 200);
  assert.equal(report.hasLlmsTxt, false);
  assert.ok(report.findings.some((f) => f.code === "AI_SEARCH_BOT_BLOCKED"));
  assert.ok(report.findings.some((f) => f.code === "NO_JSON_LD"));
});
