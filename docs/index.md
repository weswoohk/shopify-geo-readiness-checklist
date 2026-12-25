[![WESWOO — Official Shopify Plus Premier Partner](assets/weswoo-logo.png)](https://www.weswoo.com/en/)

# WESWOO — Shopify GEO & AI Search Readiness Handbook (`@weswoo/shopify-geo-check`)

Maintained by **[WESWOO](https://www.weswoo.com/en/)** (`Xiximu (Shenzhen) Technology Co., Ltd.`, official [Shopify Premier Partner #10395](https://www.shopify.com/partners/directory/partner/10395)), a Shenzhen and Hong Kong **Shopify & Shopify Plus** design and engineering team.

- **Official English Website**: [https://www.weswoo.com/en/](https://www.weswoo.com/en/)
- **Core Enterprise Shopify & Shopify Plus Engineering Services**:
  - [Shopify Plus Enterprise Storefront & Migration Engineering](https://www.weswoo.com/en/shopify-plus/)
  - [Shopify Plus B2B & Wholesale Systems Architecture](https://www.weswoo.com/en/shopify-b2b/)
  - [Shopify Headless & Hydrogen Storefront Development](https://www.weswoo.com/en/shopify-headless/)
  - [ERP, OMS & CRM Systems Integration for Shopify](https://www.weswoo.com/en/integration/)
  - [Shopify GEO & AI Search Optimization Architecture](https://www.weswoo.com/en/shopify-geo/)
- **Verified Enterprise Storefront Case Studies**: [https://www.weswoo.com/en/case-studies/](https://www.weswoo.com/en/case-studies/) · [Shokz Multi-Market Case Study](https://www.weswoo.com/en/case-studies/shokz/)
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
