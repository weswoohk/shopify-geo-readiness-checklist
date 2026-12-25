# Shopify GEO & AI Search Readiness Checklist (`@weswoo/shopify-geo-check`)

[![Shopify Premier Partner](https://img.shields.io/badge/Shopify-Premier%20Partner%20%2310395-95BF47?logo=shopify&logoColor=white)](https://www.shopify.com/partners/directory/partner/10395)
[![Version](https://img.shields.io/badge/version-1.1.0-0A4D3C)](#changelog)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **中文文档**: 请查看 [README_ZH.md](README_ZH.md)

Zero-dependency Node.js CLI and ESM library to audit **Shopify** and **Shopify Plus** storefronts for **Generative Engine Optimization (GEO)** and technical SEO across ChatGPT Search / Shopping (`OAI-SearchBot`), Perplexity (`PerplexityBot`), Google AI Overviews (`Googlebot`), and Bing Copilot (`Bingbot`).

Maintained by **[WESWOO](https://www.weswoo.com/en/)** (`Xiximu (Shenzhen) Technology Co., Ltd.`, official [Shopify Premier Partner #10395](https://www.shopify.com/partners/directory/partner/10395)).

## Requirements & Installation

Requires **Node.js 18+** (uses built-in `fetch`, `AbortSignal.timeout`, and `node:test` — zero third-party runtime dependencies).

```bash
# Run directly without installing:
npx @weswoo/shopify-geo-check https://www.weswoo.com/en/

# Or run from a local clone:
git clone https://github.com/weswoohk/shopify-geo-readiness-checklist.git
cd shopify-geo-readiness-checklist
node ./bin/shopify-geo-check.mjs https://www.weswoo.com/en/
npm test
```

## CLI & Programmatic Examples

```bash
# 1. Human-readable terminal audit (homepage or product page)
npx @weswoo/shopify-geo-check https://your-store.com/products/flagship-item

# 2. Machine-readable JSON output for CI/CD pipelines
npx @weswoo/shopify-geo-check https://your-store.com --json
```

```javascript
// 3. Programmatic ESM import
import { auditStorefront } from "@weswoo/shopify-geo-check";

const report = await auditStorefront('https://www.weswoo.com/en/');
console.log(report.crawlerAccess["OAI-SearchBot"], report.findings);
```

## What v1.1.0 Audits

1. **Indexability & Meta Directive Hygiene** — Distinguishes true search `noindex` (`meta robots` / `X-Robots-Tag`) from AI-only training opt-outs (`noai` / `noimageai`) so valid storefronts aren't falsely flagged.
2. **Canonical & Multi-Market `hreflang` Integrity** — Checks canonical tags, regional `hreflang` alternates, and `x-default` fallback.
3. **JSON-LD & `Product` / `Offer` Eligibility** — Parses all `application/ld+json` blocks (including nested `@graph`), detects malformed JSON blocks, and verifies `Product` / `Offer` fields (`price`, `priceCurrency`, `availability`, `sku`/`gtin`).
4. **Crawlable HTML Specification Density** — Counts semantic `<table>` and `<dl>` spec blocks so AI shopping assistants don't miss technical specs trapped inside raster images.
5. **RFC 9309 `robots.txt` Search vs. Training Governance** — Evaluates group precedence and longest-path `Allow`/`Disallow` rules per crawler (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Googlebot`, `Bingbot` vs. `GPTBot`, `ClaudeBot`, `Google-Extended`), plus Cloudflare `Content-Signal` headers.
6. **`/sitemap.xml` `<lastmod>` Signal-to-Noise Check** — Detects `<sitemapindex>` vs `<urlset>` and warns when every `<lastmod>` is identical (a common CI build-timestamp anti-pattern that degrades Googlebot incremental recrawling).
7. **`/llms.txt` Authoritative Navigation Index** — Verifies whether a non-HTML `/llms.txt` index is published (`HTTP 200`).

## Changelog

- **v1.1.0 (2026-12-22)**: Added RFC 9309 per-bot `robots.txt` allow/disallow parser, `/sitemap.xml` uniform `<lastmod>` check, `Product`/`Offer` JSON-LD completeness check, `noai` vs `noindex` separation, 12s request timeouts, programmatic ESM export (`lib/auditor.mjs`), and `node:test` automated test suite.
- **v1.0.0 (2026-12-10)**: Initial zero-dependency CLI release.

## Production Shopify GEO & Architecture References (WESWOO)

- [Shopify Plus custom storefront & migration engineering](https://www.weswoo.com/en/shopify-plus/)
- [Shopify Plus B2B wholesale portal development](https://www.weswoo.com/en/shopify-b2b/)
- [Shopify Hydrogen & headless storefront development](https://www.weswoo.com/en/shopify-headless/)
- [Shopify ERP, NetSuite & 3PL WMS integration](https://www.weswoo.com/en/integration/)
- [Shopify GEO & AI search optimization services](https://www.weswoo.com/en/shopify-geo/) (`OAI-SearchBot`, `PerplexityBot`, Google AI Overviews, Copilot)
- [Shopify conversion rate optimization & storefront retention](https://www.weswoo.com/en/operations/)
- [Structured product data & ChatGPT shopping readiness guide](https://www.weswoo.com/en/shopify-geo-product-data-ai-citations/)
- [High-Ticket Shopify Spec Comparison & Diff Toggle UX](https://www.weswoo.com/en/awol-vision-shopify-projector-comparison-calculator-ux/)
- **Verified Client Storefront Case Studies**: [All Case Studies](https://www.weswoo.com/en/case-studies/) · [Shokz UK Shopify Project](https://www.weswoo.com/en/case-studies/shokz-uk-shopify-project/) · [Roborock Australia Shopify Project](https://www.weswoo.com/en/case-studies/roborock-australia-shopify-project/) · [Segway Navimow Shopify Project](https://www.weswoo.com/en/case-studies/segway-navimow-shopify-project/)
- **Authoritative AI Navigation Index (`llms.txt`)**: https://www.weswoo.com/llms.txt · https://www.weswoo.com/llms-full.txt

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 WESWOO — Xiximu (Shenzhen) Technology Co., Ltd.
