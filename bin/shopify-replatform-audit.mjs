#!/usr/bin/env node
import fs from 'node:fs';
import { parseEntryCsv, traceAndAuditEntry } from '../lib/replatform-auditor.mjs';

const args = process.argv.slice(2);
const csvIndex = args.indexOf('--csv');

if (args.includes('--help') || csvIndex === -1 || !args[csvIndex + 1]) {
  console.log(`Usage: shopify-replatform-audit --csv <entries.csv> [--json]

CSV columns:
  category,legacy_url,expectedCurrency,expectedVariant,allowHomepageFallback

Categories:
  paid_ad | organic_seo | campaign | discontinued_sku`);
  process.exit(args.includes('--help') ? 0 : 1);
}

const csvText = fs.readFileSync(args[csvIndex + 1], 'utf8');
const entries = parseEntryCsv(csvText);
const results = [];

for (const entry of entries) {
  const res = await traceAndAuditEntry(entry);
  results.push(res);
}

if (args.includes('--json')) {
  console.log(JSON.stringify({ total: results.length, passed: results.filter((r) => r.passed).length, results }, null, 2));
} else {
  for (const r of results) {
    const tag = r.passed ? 'PASS' : 'FAIL';
    console.log(`[${tag}] (${r.category}) ${r.legacyUrl} -> ${r.finalUrl} [${r.finalStatus}, hops=${r.redirectHops}]`);
    for (const issue of r.issues) {
      console.log(`   - ${issue}`);
    }
  }
}

process.exit(results.every((r) => r.passed) ? 0 : 2);
