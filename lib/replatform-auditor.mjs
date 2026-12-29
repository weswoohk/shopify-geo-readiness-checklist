export function parseEntryCsv(csvText) {
  const lines = String(csvText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = line.split(',').map((c) => c.trim());
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = cols[idx] ?? '';
    });
    return row;
  });
}

export function extractHtmlSignals(html, finalUrl) {
  const raw = String(html || '');
  const canonicalMatch =
    raw.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
    raw.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  const robotsMatch =
    raw.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i) ||
    raw.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']robots["']/i);
  const titleMatch = raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);

  const currencies = new Set();
  for (const m of raw.matchAll(/"priceCurrency"\s*:\s*"([A-Z]{3})"/g)) {
    currencies.add(m[1]);
  }
  for (const m of raw.matchAll(/Shopify\.currency\s*=\s*\{\s*"active"\s*:\s*"([A-Z]{3})"/g)) {
    currencies.add(m[1]);
  }

  let parsedUrl = null;
  try {
    parsedUrl = new URL(finalUrl);
  } catch {
    parsedUrl = null;
  }

  const isRootHomepage = parsedUrl ? /^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(parsedUrl.pathname) : false;

  return {
    title: titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '',
    canonical: canonicalMatch ? canonicalMatch[1].trim() : null,
    robots: robotsMatch ? robotsMatch[1].trim().toLowerCase() : '',
    hasNoindex: robotsMatch ? /\bnoindex\b/i.test(robotsMatch[1]) : false,
    detectedCurrencies: Array.from(currencies),
    variantParam: parsedUrl ? parsedUrl.searchParams.get('variant') : null,
    utmSource: parsedUrl ? parsedUrl.searchParams.get('utm_source') : null,
    isRootHomepage
  };
}

export function evaluateMigrationEntry(entry, observation) {
  const issues = [];
  const category = (entry.category || 'organic_seo').toLowerCase();

  if (observation.finalStatus !== 200) {
    issues.push(`Expected final HTTP 200, received ${observation.finalStatus}`);
  }
  if (observation.redirectHops > 1) {
    issues.push(`Redirect chain has ${observation.redirectHops} hops (target <= 1 single 301 hop)`);
  }
  if (observation.signals.isRootHomepage && entry.allowHomepageFallback !== 'true') {
    issues.push('Blanket redirect landed on root homepage (high soft-404 and ad bounce risk)');
  }

  if (category === 'paid_ad') {
    if (entry.expectedCurrency && !observation.signals.detectedCurrencies.includes(entry.expectedCurrency.toUpperCase())) {
      issues.push(`Expected market currency ${entry.expectedCurrency.toUpperCase()}, detected [${observation.signals.detectedCurrencies.join(', ') || 'none'}]`);
    }
    if (entry.expectedVariant && observation.signals.variantParam !== entry.expectedVariant) {
      issues.push(`Preselected variant lost after redirect (expected variant=${entry.expectedVariant}, got ${observation.signals.variantParam || 'none'})`);
    }
  }

  if (category === 'organic_seo') {
    if (observation.signals.hasNoindex) {
      issues.push('Destination page outputs meta robots noindex');
    }
    if (!observation.signals.canonical) {
      issues.push('Destination page is missing <link rel="canonical">');
    }
  }

  if (category === 'discontinued_sku' && observation.signals.isRootHomepage) {
    issues.push('Retired SKU redirected to homepage instead of successor model or discontinued notice page');
  }

  return {
    category,
    legacyUrl: entry.legacy_url,
    finalUrl: observation.finalUrl,
    finalStatus: observation.finalStatus,
    redirectHops: observation.redirectHops,
    passed: issues.length === 0,
    issues
  };
}

export async function traceAndAuditEntry(entry, fetchImpl = globalThis.fetch) {
  let currentUrl = entry.legacy_url;
  let hops = 0;
  let lastResp = null;

  for (let i = 0; i < 6; i++) {
    lastResp = await fetchImpl(currentUrl, {
      redirect: 'manual',
      headers: {
        'User-Agent': 'WESWOO-Shopify-Replatform-Auditor/1.2 (+https://www.weswoo.com/en/shopify-plus/)'
      }
    });
    if ([301, 302, 307, 308].includes(lastResp.status)) {
      const loc = lastResp.headers.get('location');
      if (!loc) break;
      currentUrl = new URL(loc, currentUrl).toString();
      hops += 1;
      continue;
    }
    break;
  }

  const html = lastResp && lastResp.status === 200 ? await lastResp.text() : '';
  const signals = extractHtmlSignals(html, currentUrl);
  return evaluateMigrationEntry(entry, {
    finalUrl: currentUrl,
    finalStatus: lastResp ? lastResp.status : 0,
    redirectHops: hops,
    signals
  });
}
