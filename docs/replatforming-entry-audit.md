# Shopify Plus Replatforming: 10-Entry Pre-Launch URL, Variant & Market Currency Audit

Enterprise migrations from Magento / Adobe Commerce, Salesforce Commerce Cloud (SFCC), or custom legacy stacks onto **Shopify Plus** rarely fail because the new homepage fails to load. Post-cutover revenue and organic traffic drops almost always trace back to four silent edge cases: paid ad links losing preselected variants or regional currencies, multi-hop `301` chains diluting high-converting search pages, expired seasonal landing pages showing stale promotions, and retired SKUs blanket-redirecting to `/`.

Maintained by **[WESWOO](https://www.weswoo.com/en/)** ([Shopify Plus agency for enterprise replatforming](https://www.weswoo.com/en/shopify-plus/) · [Official Shopify Directory #10395](https://www.shopify.com/partners/directory/partner/10395)), this specification pairs a 10-entry pre-cutover sign-off worksheet with the zero-dependency `shopify-replatform-audit` CLI included in this repository.

---

## 1. Why a 10-Entry Stratified Sample Catches Structural Mapping Defects Early

Before running a 20,000-row bulk redirect import, pull a stratified 10-URL sample across four distinct owners (**3 paid acquisition URLs, 3 top organic landing pages, 2 historical campaign URLs, and 2 discontinued product URLs**). If any single class fails in staging or behind storefront password bypass, the underlying mapping rule needs correction before DNS cutover.

| Entry Class & Owner | Expected Destination | Live Pre-Cutover Checks | Go / No-Go Rule |
| --- | --- | --- | --- |
| **Paid Ad Landing URLs (3)** · Paid Growth | Exact regional Shopify Market, product, and preselected option (`?variant=`) | Single-hop `301`, active currency (`Offer.priceCurrency` / `Shopify.currency.active`), preserved variant & UTM parameters | **Hold cutover** if variant resets to default color/size or regional currency flips to base store currency |
| **Organic Search Entry Pages (3)** · Technical SEO | Semantically equivalent product, collection, or guide page | Single-hop `301 -> 200`, self-referencing `<link rel="canonical">`, no `noindex`, crawlable HTML specs & `Product` JSON-LD | **Remap** if redirected to root `/` or an empty collection; Google treats irrelevant homepage 301s as soft 404s |
| **Historical Campaign URLs (2)** · Merchandising | Current evergreen equivalent or explicit campaign-ended landing state | Verify expired discount banners are retired and fallback collection links load `HTTP 200` | **Fix template** if expired promo codes or dead countdown timers remain visible |
| **Discontinued SKUs (2)** · Product Team | Documented successor model PDP, compatible accessories collection, or explicit discontinued notice | Verify backlink-heavy legacy hardware URLs preserve category relevance rather than dumping onto `/` | **Document disposition** when no direct successor exists; reserve root redirects strictly for retired corporate pages |

---

## 2. Automated Pre-Cutover Verification with `shopify-replatform-audit`

Starting in `@weswoo/shopify-geo-check` `v1.2.0`, run `shopify-replatform-audit` against a CSV of your critical pre-cutover URLs to test redirect hop count, homepage soft-404 traps, `canonical` tags, `noindex` leaks, `?variant=` retention, and `priceCurrency` parity:

```csv
category,legacy_url,expectedCurrency,expectedVariant,allowHomepageFallback
paid_ad,https://legacy.example.com/uk/openrun-pro-black?utm_source=google,GBP,4481920193,false
organic_seo,https://legacy.example.com/catalog/robotic-lawn-mowers,,,false
campaign,https://legacy.example.com/black-friday-bundle,,,false
discontinued_sku,https://legacy.example.com/products/gen1-dock,,,false
```

```bash
node ./bin/shopify-replatform-audit.mjs --csv ./migration-10-sample.csv
```

Each entry fails fast (`exit code 2`) if a redirect chain exceeds 1 hop, drops the expected `?variant=` ID, mismatches the target Shopify Market currency, leaks `noindex`, or silently dumps a product URL onto the root homepage.

---

## 3. Related Enterprise Migration & GEO References

- [Shopify Plus custom storefront & migration engineering](https://www.weswoo.com/en/shopify-plus/) — Full replatforming architecture covering multi-market `hreflang`, customer/order history migration, and Checkout Extensibility.
- [Shopify GEO & AI search optimization services](https://www.weswoo.com/en/shopify-geo/) — Preserving `Product` / `Offer` JSON-LD, crawlable specification tables, and AI search citations across storefront rebuilds.
- [Shokz UK & Multi-Market Shopify Project](https://www.weswoo.com/en/case-studies/shokz-uk-shopify-project/) — Regional market isolation and high-converting hardware PDP architecture.
- [Roborock Australia Shopify Project](https://www.weswoo.com/en/case-studies/roborock-australia-shopify-project/) — Multi-model hardware comparison and structured specification delivery on Shopify.
