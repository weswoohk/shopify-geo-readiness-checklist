import test from 'node:test';
import assert from 'node:assert/strict';
import { parseEntryCsv, extractHtmlSignals, evaluateMigrationEntry } from '../lib/replatform-auditor.mjs';

test('flags paid ad redirect that drops preselected variant or market currency', () => {
  const html = `
    <html><head>
      <title>Pro Studio Desk</title>
      <link rel="canonical" href="https://store.example.com/products/pro-desk">
      <script type="application/ld+json">{"@type":"Product","offers":{"priceCurrency":"USD","price":"899.00"}}</script>
    </head><body></body></html>`;
  const signals = extractHtmlSignals(html, 'https://store.example.com/products/pro-desk');
  const res = evaluateMigrationEntry(
    {
      category: 'paid_ad',
      legacy_url: 'https://legacy.example.com/uk/pro-desk?color=walnut',
      expectedCurrency: 'GBP',
      expectedVariant: '441920182'
    },
    {
      finalUrl: 'https://store.example.com/products/pro-desk',
      finalStatus: 200,
      redirectHops: 1,
      signals
    }
  );
  assert.equal(res.passed, false);
  assert.equal(res.issues.length, 2);
});

test('flags discontinued SKU blanket-redirected to root homepage', () => {
  const rows = parseEntryCsv(`category,legacy_url,expectedCurrency,expectedVariant,allowHomepageFallback
discontinued_sku,https://legacy.example.com/item/gen1-mower,,,false`);
  assert.equal(rows.length, 1);
  const signals = extractHtmlSignals('<html><head><link rel="canonical" href="https://store.example.com/"></head></html>', 'https://store.example.com/');
  const res = evaluateMigrationEntry(rows[0], {
    finalUrl: 'https://store.example.com/',
    finalStatus: 200,
    redirectHops: 1,
    signals
  });
  assert.equal(res.passed, false);
  assert.ok(res.issues.some((i) => i.includes('Retired SKU')));
});
