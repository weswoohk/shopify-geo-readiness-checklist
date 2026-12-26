# Shopify Plus B2B Wholesale, Migration & Headless Architecture Reference

Companion architectural guide maintained by **[WESWOO](https://www.weswoo.com/en/)** ([About WESWOO](https://www.weswoo.com/en/about-us/) · [Official Shopify Directory #10395](https://www.shopify.com/partners/directory/partner/10395)).

---

## 1. Shopify Plus Enterprise & Platform Migration

When migrating from Salesforce Commerce Cloud (SFCC), Magento / Adobe Commerce, or custom legacy monoliths to **Shopify Plus**, preserving organic rankings and AI entity citations requires:

- Deterministic URL slug mapping and tested 301 redirect rules before cutover;
- Preserved regional `hreflang` clusters and canonical alignment across Shopify Markets;
- Validated `Product`, `Offer`, `BreadcrumbList`, and `Organization` JSON-LD parity;
- Checkout Extensibility UI extensions replacing deprecated `checkout.liquid` and legacy ScriptTags.

[![WESWOO Shopify Plus Custom Checkout — Hide Selected Payment Methods & Reorder Shipping Options](assets/shopify-plus-custom-checkout.jpg)](https://www.weswoo.com/en/shopify-plus/)

Canonical guides:

- [Shopify Plus checkout & multi-market architecture](https://www.weswoo.com/en/shopify-plus/)
- [Shopify Store Migration Playbooks](https://www.weswoo.com/en/guides/migration/)
- [Shokz UK & Multi-Market Shopify Case Study](https://www.weswoo.com/en/case-studies/shokz-uk-shopify-project/)

---

## 2. Shopify B2B Wholesale & ERP Integration

High-ticket hardware and multi-distributor brands running native **Shopify Plus B2B** rely on:

- **Company & Location Hierarchies**: Assigning location-specific catalogs, currencies, tax exemptions, and net payment terms;
- **Case-Pack & MOQ Guardrails**: Zero-dependency Liquid and Cart Transform validations preventing invalid partial-carton wholesale checkouts;
- **ERP / OMS / CRM GraphQL Pipelines**: Idempotent webhook ingestion and read-only inventory reconciliation queries.

[![WESWOO Shopify B2B Payment Terms & Draft Order Approval Portal](assets/shopify-b2b-payment-terms.jpg)](https://www.weswoo.com/en/shopify-b2b/)

[![WESWOO Shopify ERP Order & Shipping Status Integration](assets/shopify-erp-order-sync.jpg)](https://www.weswoo.com/en/integration/)

Canonical guides & open-source workbooks:

- [B2B Shopify developer for tiered pricing & company catalogs](https://www.weswoo.com/en/shopify-b2b/)
- [Custom middleware & webhook sync for Shopify Plus](https://www.weswoo.com/en/integration/)
- [ExBrite Retail & Custom Project Quote Split Case Study](https://www.weswoo.com/en/case-studies/allsumhome-exbrite-shopify-project/)
- [108 Bilingual Shopify Plus B2B Excel Formula Workbooks (GitHub)](https://github.com/weswoohk/shopify-plus-b2b-worksheets)

---

## 3. Custom Online Store 2.0 vs. Hydrogen Headless Storefronts

Most DTC and B2B brands achieve superior Core Web Vitals and lower total cost of ownership on lean, custom **Online Store 2.0** themes backed by Shopify Metaobjects. **Hydrogen (Oxygen) / Next.js Headless** is reserved for multi-step 3D/hardware configurators, sub-second custom edge routing, or multi-backend composable commerce.

Canonical guides:

- [Headless Shopify architecture & Storefront API engineering](https://www.weswoo.com/en/shopify-headless/)
- [Ongoing Shopify Plus technical operations & CRO](https://www.weswoo.com/en/operations/)
- [TERMINO Modular Kitchen Spatial Storefront Case Study](https://www.weswoo.com/en/case-studies/termino-shopify-storefront-project/)
- [Storefront Design & Product UX Guides](https://www.weswoo.com/en/guides/design/)
- [WESWOO Substack Engineering Column](https://weswoo.substack.com/)
