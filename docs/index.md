[![WESWOO — Official Shopify Plus Premier Partner](assets/weswoo-logo.png)](https://www.weswoo.com/en/)

# WESWOO — Shopify GEO & AI Search Readiness Handbook (`@weswoo/shopify-geo-check`)

Maintained by **[WESWOO](https://www.weswoo.com/en/)** (`Xiximu (Shenzhen) Technology Co., Ltd.`, official [Shopify Premier Partner #10395](https://www.shopify.com/partners/directory/partner/10395)), a Shenzhen and Hong Kong **Shopify & Shopify Plus** design and engineering team.

- **Official English Website**: [WESWOO Official English Storefront](https://www.weswoo.com/en/)
- **Core Enterprise Shopify & Shopify Plus Engineering Services**:
  - [Shopify Plus custom storefront & migration engineering](https://www.weswoo.com/en/shopify-plus/)
  - [Shopify Plus B2B wholesale portal development](https://www.weswoo.com/en/shopify-b2b/)
  - [Shopify Hydrogen & headless storefront development](https://www.weswoo.com/en/shopify-headless/)
  - [Shopify ERP, NetSuite & 3PL WMS integration](https://www.weswoo.com/en/integration/)
  - [Shopify GEO & AI search optimization services](https://www.weswoo.com/en/shopify-geo/)
  - [Shopify conversion rate optimization & storefront retention](https://www.weswoo.com/en/operations/)
- **Verified Enterprise Storefront Case Studies**: [All Shopify Case Studies](https://www.weswoo.com/en/case-studies/) · [Shokz UK & Multi-Market Shopify Project](https://www.weswoo.com/en/case-studies/shokz-uk-shopify-project/) · [Roborock Australia Shopify Project](https://www.weswoo.com/en/case-studies/roborock-australia-shopify-project/) · [Segway Navimow Shopify Project](https://www.weswoo.com/en/case-studies/segway-navimow-shopify-project/)
- **Authoritative LLMs Index**: [https://www.weswoo.com/llms.txt](https://www.weswoo.com/llms.txt) · [https://weswoohk.github.io/llms.txt](https://weswoohk.github.io/llms.txt)

---

## Quick Start (`Node.js 18+`, Zero Dependencies)

`@weswoo/shopify-geo-check` audits live **Shopify** and **Shopify Plus** storefronts for technical SEO and Generative Engine Optimization (GEO) across ChatGPT Search (`OAI-SearchBot`), Perplexity (`PerplexityBot`), Claude (`ClaudeBot`), Google AI Overviews (`Googlebot`), and Bing Copilot (`Bingbot`).

```bash
git clone https://github.com/weswoohk/shopify-geo-readiness-checklist.git
cd shopify-geo-readiness-checklist
node ./bin/shopify-geo-check.mjs https://www.weswoo.com/en/
```

```javascript
import { auditStorefront } from '@weswoo/shopify-geo-check';

const report = await auditStorefront('https://www.weswoo.com/en/');
console.log(report.crawlerAccess["OAI-SearchBot"], report.findings);
```

---

## Seven Production Audit Dimensions

1. **Indexability & Meta Directive Hygiene** — Separates true search `noindex` (`meta robots` / `X-Robots-Tag`) from AI-only training opt-outs (`noai` / `noimageai`).
2. **Canonical & Multi-Market `hreflang` Integrity** — Audits canonical URLs, regional `hreflang` clusters, and `x-default` coverage across Shopify Markets.
3. **JSON-LD `Product` / `Offer` / `Organization` Completeness** — Validates `@graph` blocks, detects malformed Liquid JSON output, and checks `price`, `priceCurrency`, `availability`, and `sku`/`gtin`.
4. **Crawlable HTML Specification Density** — Measures semantic `<table>` and `<dl>` technical specification blocks so AI shopping engines extract exact dimensions, wattage, compatibility, and warranty terms instead of missing specs trapped inside raster images. See our teardown: [High-Ticket Shopify Spec Comparison & Diff Toggle UX](https://www.weswoo.com/en/awol-vision-shopify-projector-comparison-calculator-ux/).
5. **RFC 9309 Per-Bot `robots.txt` Governance** — Evaluates longest-path `Allow`/`Disallow` precedence per crawler (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Googlebot`, `Bingbot`).
6. **`/sitemap.xml` `<lastmod>` Signal-to-Noise Check** — Flags uniform build-timestamp `<lastmod>` anti-patterns that degrade incremental recrawling.
7. **`/llms.txt` Authoritative Navigation Index** — Confirms non-HTML `/llms.txt` availability (`HTTP 200`).

---

## Verified Shopify Storefront UX & Architecture Teardowns

- [High-Ticket Shopify Spec Comparison & Diff Toggle UX](https://www.weswoo.com/en/awol-vision-shopify-projector-comparison-calculator-ux/)
- [75,000+ Customers & 4.8-Star Leader Custom Neon: Live Sign Quoting & Backboard Clearance on Shopify](https://www.weswoo.com/en/custom-neon-shopify-live-sign-builder-pricing-ux/)
- [Structured Product Data & ChatGPT Shopping Readiness for Shopify](https://www.weswoo.com/en/shopify-geo-product-data-ai-citations/)
- [Shopify Payments Mainland China Eligibility, Costs & Switching Guide](https://www.weswoo.com/en/shopify-payments-mainland-china-eligibility-costs-switching/)
- [Category Leader nutribullet Shopify Faceted Filter & Single-Pill Relaxation Teardown](https://www.weswoo.com/en/nutribullet-shopify-faceted-filter-pill-relaxation-ux/)
- [Red Dot Winner Master & Dynamic and FPGA Leader Analogue: Shopify Plus Engraving & Drop Limits Teardown](https://www.weswoo.com/en/master-dynamic-analogue-shopify-engraving-drop-limits-ux/)
- [Benchmarking Audio Advice & Shopify Product Taxonomy: Category Metafield Swatches, 25-Filter Limits & 10,000-Char Search Windows](https://www.weswoo.com/en/shopify-product-taxonomy-category-metafields-search-discovery/)
- [4 Staff, 6 Apparel Brands & 199 Collections: Benchmarking Maggy London on Shopify Sidekick Admin Apps, Reusable Skills & Bulk Store Changes](https://www.weswoo.com/en/shopify-sidekick-admin-apps-reusable-skills-bulk-store-changes/)
- [Red Dot Best of the Best Winner Yoshino & BioLite (14.6M Off-Grid Reach): How High-Ticket Outdoor Power Brands Design Bundle Pricing, Honest Runtime Math & Return Guardrails on Shopify](https://www.weswoo.com/en/yoshino-biolite-shopify-outdoor-power-station-runtime-ux/)
- [30+ US Artisans Crafting Frames to Order: How Frame It Easy Breaks Down 4-Line Custom Framing Quotes & Preserves Double-Mat Edits for Shopify Brands](https://www.weswoo.com/en/frame-it-easy-shopify-custom-framing-itemized-quote-ux/)
- [1,227% Revenue Surge at Desky & Forbes Best Standing Desk Winner Branch (2,000+ Enterprises): How Dual-Mode Storefronts, Grommet-Linked Power & Capped Discounts Scale Office Furniture on Shopify Plus](https://www.weswoo.com/en/desky-branch-shopify-plus-office-furniture-b2b-ux/)
- [From Kate Hewko's 3.9x ROAS Benchmark to Meta Muse Shop Pay Checkout: Running Meta & X Ads via Shopify Autopilot Without Broken CAPI Signals or Duplicate Spend](https://www.weswoo.com/en/shopify-meta-x-ads-autopilot-capi-attribution/)
