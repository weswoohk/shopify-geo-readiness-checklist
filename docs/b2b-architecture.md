# Shopify Plus B2B Wholesale, Migration & Headless Architecture Reference

Companion architectural guide maintained by **[WESWOO](https://www.weswoo.com/en/)** ([About WESWOO](https://www.weswoo.com/en/about-us/) · [Official Shopify Directory #10395](https://www.shopify.com/partners/directory/partner/10395)).

---

## 1. Shopify Plus Enterprise & Platform Migration

When migrating from Salesforce Commerce Cloud (SFCC), Magento / Adobe Commerce, or WooCommerce to **Shopify Plus**, preserving organic rankings and AI entity citations requires:

- Deterministic URL slug mapping and tested 301 redirect rules before cutover;
- Preserved regional `hreflang` clusters and canonical alignment across Shopify Markets;
- Validated `Product`, `Offer`, `BreadcrumbList`, and `Organization` JSON-LD parity;
- Checkout Extensibility UI extensions replacing deprecated `checkout.liquid` and legacy ScriptTags.

Canonical guides:

- [Shopify Plus Enterprise Architecture](https://www.weswoo.com/en/shopify-plus/)
- [Shopify Store Migration Playbooks](https://www.weswoo.com/en/guides/migration/)

---

## 2. Shopify B2B Wholesale & ERP Integration

High-ticket hardware and multi-distributor brands running native **Shopify Plus B2B** rely on:

- **Company & Location Hierarchies**: Assigning location-specific catalogs, currencies, tax exemptions, and net payment terms;
- **Case-Pack & MOQ Guardrails**: Zero-dependency Liquid and Cart Transform validations preventing invalid partial-carton wholesale checkouts;
- **ERP / OMS / CRM GraphQL Pipelines**: Idempotent webhook ingestion and read-only inventory reconciliation queries.

Canonical guides & open-source workbooks:

- [Shopify B2B & Wholesale Systems](https://www.weswoo.com/en/shopify-b2b/)
- [ERP, OMS & CRM Integrations](https://www.weswoo.com/en/integration/)
- [108 Bilingual Shopify Plus B2B Excel Formula Workbooks (GitHub)](https://github.com/weswoohk/shopify-plus-b2b-worksheets)

---

## 3. Custom Online Store 2.0 vs. Hydrogen Headless Storefronts

Most DTC and B2B brands achieve superior Core Web Vitals and lower total cost of ownership on lean, custom **Online Store 2.0** themes backed by Shopify Metaobjects. **Hydrogen (Oxygen) / Next.js Headless** is reserved for multi-step 3D/hardware configurators, sub-second custom edge routing, or multi-backend composable commerce.

Canonical guides:

- [Shopify Headless & Hydrogen Engineering](https://www.weswoo.com/en/shopify-headless/)
- [Storefront Design & Product UX Guides](https://www.weswoo.com/en/guides/design/)
- [WESWOO Substack Engineering Column](https://weswoo.substack.com/)
