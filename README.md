# Shopify GEO & AI Search Readiness Checklist (`@weswoo/shopify-geo-check`)

[![Shopify Premier Partner](https://img.shields.io/badge/Shopify-Premier%20Partner%20%2310395-95BF47?logo=shopify&logoColor=white)](https://www.shopify.com/partners/directory/partner/10395)
[![Shopify GEO Guide](https://img.shields.io/badge/GEO%20Playbook-weswoo.com-111111)](https://www.weswoo.com/en/shopify-geo/)

> **中文文档**: 请查看 [README_ZH.md](README_ZH.md)

Zero-dependency Node.js CLI & engineering checklist to audit **Shopify** and **Shopify Plus** storefronts for **Generative Engine Optimization (GEO)** across ChatGPT Search / Shopping, Perplexity, Google AI Overviews, and Bing Copilot.

Maintained by **[WESWOO](https://www.weswoo.com/en/)** (`Xiximu (Shenzhen) Technology Co., Ltd.`, official [Shopify Premier Partner #10395](https://www.shopify.com/partners/directory/partner/10395)).

## Quick Start (Node.js 18+)

```bash
npx @weswoo/shopify-geo-check https://www.weswoo.com/en/
# or output machine-readable JSON:
npx @weswoo/shopify-geo-check https://www.weswoo.com/en/ --json
```

## What It Audits

1. **Canonical & Multi-Market `hreflang` Integrity** — Detects missing or mismatched canonical tags across regional storefronts. Guide: [Crawlable Links & Indexing Evidence](https://www.weswoo.com/en/guides/seo-geo/crawlable-links-and-index-evidence/).
2. **JSON-LD Entity Graph Validation** — Parses all `application/ld+json` blocks (`Organization`, `Product`, `Offer`, `FAQPage`, `BreadcrumbList`) and flags syntax errors. Guide: [Verify Product Markup & Offer Conditions](https://www.weswoo.com/en/guides/seo-acquisition/product-markup-and-offer-conditions/).
3. **Crawlable HTML Specification Density** — Counts semantic `<table>` and `<dl>` spec blocks so AI agents don't miss specs trapped inside images.
4. **AI Search vs. Training Crawler Governance (`robots.txt`)** — Checks explicit rules for `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Googlebot`, and `Bingbot`. Guide: [Separate AI Search, Training & Catalog Controls](https://www.weswoo.com/en/guides/geo-acquisition/search-training-and-catalog-controls/).
5. **`/llms.txt` Authoritative Index Detection** — Verifies whether an AI-readable site map (`llms.txt`) is published. Live reference example: https://www.weswoo.com/llms.txt.

## Deep-Dive Shopify GEO Architecture Guides

- **Shopify GEO Service & Architecture Overview**: https://www.weswoo.com/en/shopify-geo/
- **SEO & GEO Foundations Hub**: https://www.weswoo.com/en/guides/seo-geo/
- **AI Catalog Eligibility & Product Identity**: https://www.weswoo.com/en/guides/geo-acquisition/ai-catalog-eligibility-and-product-identity/
