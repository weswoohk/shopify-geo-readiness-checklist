/**
 * @weswoo/shopify-geo-check — Core zero-dependency GEO & Technical SEO auditor
 * RFC 9309 robots.txt per-agent evaluation, JSON-LD Product/Offer graph check,
 * canonical/hreflang inspection, llms.txt & sitemap lastmod hygiene check.
 */

export const AI_SEARCH_BOTS = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Googlebot", "Bingbot"];
export const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"];
export const ALL_MONITORED_BOTS = [...AI_SEARCH_BOTS, ...AI_TRAINING_BOTS];

/**
 * Parse robots.txt according to RFC 9309 group precedence and longest-path match.
 */
export function parseRobotsPolicy(robotsTxt = "", testPath = "/") {
  const cleanLines = String(robotsTxt)
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, "").trim())
    .filter(Boolean);

  const groups = [];
  let currentAgents = [];
  let currentRules = [];
  let seenDirectiveInGroup = false;
  const sitemaps = [];
  let hasCloudflareContentSignal = false;

  for (const line of cleanLines) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase();
    const val = line.slice(colonIdx + 1).trim();

    if (key === "content-signal") {
      hasCloudflareContentSignal = true;
      continue;
    }
    if (key === "sitemap") {
      if (val) sitemaps.push(val);
      continue;
    }
    if (key === "user-agent") {
      if (seenDirectiveInGroup && currentAgents.length > 0) {
        groups.push({ agents: currentAgents, rules: currentRules });
        currentAgents = [];
        currentRules = [];
        seenDirectiveInGroup = false;
      }
      if (val) currentAgents.push(val.toLowerCase());
      continue;
    }
    if (key === "allow" || key === "disallow") {
      seenDirectiveInGroup = true;
      currentRules.push({ type: key, pattern: val });
    }
  }
  if (currentAgents.length > 0) {
    groups.push({ agents: currentAgents, rules: currentRules });
  }

  function matchesPath(pattern, pathToCheck) {
    if (!pattern) return false;
    let regexStr = "^" + pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    if (regexStr.endsWith("\\$")) {
      regexStr = regexStr.slice(0, -2) + "$";
    }
    try {
      return new RegExp(regexStr).test(pathToCheck);
    } catch {
      return pathToCheck.startsWith(pattern);
    }
  }

  function evalRules(rules, pathToCheck) {
    let best = null;
    for (const r of rules) {
      if (!r.pattern) continue;
      if (matchesPath(r.pattern, pathToCheck)) {
        const len = r.pattern.length;
        if (!best || len > best.len || (len === best.len && r.type === "allow")) {
          best = { type: r.type, len, pattern: r.pattern };
        }
      }
    }
    return best ? best.type === "allow" : true;
  }

  const botPolicies = {};
  for (const bot of ALL_MONITORED_BOTS) {
    const botLower = bot.toLowerCase();
    const specificRules = groups.filter((g) => g.agents.includes(botLower)).flatMap((g) => g.rules);
    if (specificRules.length > 0) {
      const allowed = evalRules(specificRules, testPath);
      botPolicies[bot] = allowed ? "allowed_explicit" : "blocked_explicit";
      continue;
    }
    const wildcardGroup = groups.filter((g) => g.agents.includes("*")).flatMap((g) => g.rules);
    const explicitEmptyGroup = groups.some((g) => g.agents.includes(botLower) && g.rules.length === 0);
    if (explicitEmptyGroup) {
      botPolicies[bot] = "allowed_explicit";
    } else if (wildcardGroup.length > 0) {
      const allowed = evalRules(wildcardGroup, testPath);
      botPolicies[bot] = allowed ? "allowed_wildcard" : "blocked_wildcard";
    } else {
      botPolicies[bot] = "allowed_wildcard";
    }
  }

  return {
    botPolicies,
    explicitlyMentionedBots: ALL_MONITORED_BOTS.filter((b) =>
      groups.some((g) => g.agents.includes(b.toLowerCase()))
    ),
    sitemapsDeclared: sitemaps,
    hasCloudflareContentSignal
  };
}

/**
 * Inspect sitemap.xml for urlset/sitemapindex count and uniform build-timestamp lastmod anti-pattern.
 */
export function inspectSitemapXml(xmlText = "") {
  const txt = String(xmlText);
  if (!txt.trim()) {
    return { kind: "empty", entryCount: 0, lastmodCount: 0, uniqueLastmodCount: 0, uniformLastmodWarning: false };
  }
  const isIndex = /<sitemapindex\b/i.test(txt);
  const isUrlset = /<urlset\b/i.test(txt);
  const kind = isIndex ? "sitemapindex" : isUrlset ? "urlset" : "unknown";
  const locMatches = [...txt.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
  const lastmods = [...txt.matchAll(/<lastmod>([^<]+)<\/lastmod>/gi)].map((m) => m[1].trim());
  const uniqueLastmods = new Set(lastmods);
  const uniformLastmodWarning = lastmods.length >= 10 && uniqueLastmods.size === 1;

  return {
    kind,
    entryCount: locMatches.length,
    lastmodCount: lastmods.length,
    uniqueLastmodCount: uniqueLastmods.size,
    uniformLastmodWarning
  };
}

/**
 * Parse HTML for canonical, hreflang, meta robots, JSON-LD entities, Product/Offer fields, and crawlable specs.
 */
export function inspectHtmlSignals(html = "", xRobotsHeader = "") {
  const src = String(html);
  const canonicalMatch =
    src.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
    src.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);

  const hreflangs = [...src.matchAll(/<link\b[^>]*hreflang=["']([^"']+)["']/gi)].map((m) => m[1]);
  const metaRobotsMatches = [
    ...src.matchAll(/<meta\b[^>]*name=["'](robots|googlebot)["'][^>]*content=["']([^"']+)["']/gi),
    ...src.matchAll(/<meta\b[^>]*content=["']([^"']+)["'][^>]*name=["'](robots|googlebot)["']/gi)
  ];
  const directivesRaw = [
    xRobotsHeader || "",
    ...metaRobotsMatches.map((m) => (m[1].toLowerCase() === "robots" || m[1].toLowerCase() === "googlebot" ? m[2] : m[1]))
  ]
    .join(" ")
    .toLowerCase();

  const hasNoindex = /\bnoindex\b/.test(directivesRaw);
  const hasNoai = /\bnoai\b|\bnoimageai\b/.test(directivesRaw);
  const isShopifyDetected = /Shopify\.shop|cdn\.shopify\.com|shopify-digital-wallet/i.test(src);

  const jsonLdBlocks = [
    ...src.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
  ];
  let validJsonLd = 0;
  let invalidJsonLd = 0;
  const schemaTypes = new Set();
  const productSignals = {
    hasProductSchema: false,
    hasOfferPrice: false,
    hasPriceCurrency: false,
    hasAvailability: false,
    hasIdentifier: false
  };

  const inspectOffer = (offer) => {
    if (!offer || typeof offer !== "object") return;
    if (Array.isArray(offer)) {
      offer.forEach(inspectOffer);
      return;
    }
    if (offer.price !== undefined || offer.lowPrice !== undefined) productSignals.hasOfferPrice = true;
    if (offer.priceCurrency) productSignals.hasPriceCurrency = true;
    if (offer.availability) productSignals.hasAvailability = true;
  };

  const walkNode = (node) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(walkNode);
      return;
    }
    const rawType = node["@type"];
    const types = rawType ? (Array.isArray(rawType) ? rawType : [rawType]).map(String) : [];
    types.forEach((t) => schemaTypes.add(t));
    if (types.some((t) => t.toLowerCase() === "product" || t.toLowerCase() === "productgroup")) {
      productSignals.hasProductSchema = true;
      if (node.sku || node.gtin || node.gtin13 || node.gtin12 || node.gtin14 || node.mpn) {
        productSignals.hasIdentifier = true;
      }
      if (node.offers) inspectOffer(node.offers);
    }
    if (types.some((t) => t.toLowerCase() === "offer" || t.toLowerCase() === "aggregateoffer")) {
      inspectOffer(node);
    }
    if (node["@graph"]) walkNode(node["@graph"]);
  };

  for (const [, raw] of jsonLdBlocks) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed);
      validJsonLd++;
      walkNode(parsed);
    } catch {
      invalidJsonLd++;
    }
  }

  return {
    canonical: canonicalMatch ? canonicalMatch[1] : null,
    hreflangCount: hreflangs.length,
    hreflangs: [...new Set(hreflangs)],
    hasXDefaultHreflang: hreflangs.some((h) => h.toLowerCase() === "x-default"),
    hasNoindex,
    hasNoai,
    isShopifyDetected,
    jsonLdBlocks: jsonLdBlocks.length,
    validJsonLdBlocks: validJsonLd,
    invalidJsonLdBlocks: invalidJsonLd,
    detectedSchemaTypes: [...schemaTypes],
    productSignals,
    semanticSpecTables: {
      tableTags: (src.match(/<table\b/gi) || []).length,
      definitionLists: (src.match(/<dl\b/gi) || []).length
    }
  };
}

export async function defaultSafeFetch(url, timeoutMs = 12000) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        "User-Agent": "WESWOO-Shopify-GEO-Check/1.1 (+https://www.weswoo.com/en/shopify-geo/)",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5"
      }
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      xRobotsTag: res.headers.get("x-robots-tag") || "",
      cacheControl: res.headers.get("cache-control") || "",
      text
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      xRobotsTag: "",
      cacheControl: "",
      text: "",
      error: String(err?.message || err)
    };
  }
}

/**
 * Run end-to-end GEO & Technical SEO audit against a live URL (or with injected fetcher for tests).
 */
export async function auditStorefront(targetInput, options = {}) {
  const fetcher = options.fetcher || defaultSafeFetch;
  const timeoutMs = options.timeoutMs || 12000;
  const baseUrl = new URL(targetInput.startsWith("http") ? targetInput : `https://${targetInput}`);
  const origin = baseUrl.origin;

  const [page, robots, llms, sitemap] = await Promise.all([
    fetcher(baseUrl.href, timeoutMs),
    fetcher(`${origin}/robots.txt`, timeoutMs),
    fetcher(`${origin}/llms.txt`, timeoutMs),
    fetcher(`${origin}/sitemap.xml`, timeoutMs)
  ]);

  const htmlSignals = inspectHtmlSignals(page.text || "", page.xRobotsTag);
  const robotsPolicy = parseRobotsPolicy(robots.ok ? robots.text : "", baseUrl.pathname || "/");
  const sitemapSignals = sitemap.ok ? inspectSitemapXml(sitemap.text) : {
    kind: "unavailable",
    entryCount: 0,
    lastmodCount: 0,
    uniqueLastmodCount: 0,
    uniformLastmodWarning: false
  };
  const hasLlmsTxt = Boolean(llms.ok && llms.text && llms.text.trim().length > 80 && !/<html\b/i.test(llms.text.slice(0, 200)));

  const findings = [];
  if (page.status !== 200) {
    findings.push({ level: "fail", code: "HTTP_STATUS", message: `Target returned HTTP ${page.status}${page.error ? ` (${page.error})` : ""}.` });
  }
  if (htmlSignals.hasNoindex) {
    findings.push({ level: "fail", code: "NOINDEX_ACTIVE", message: "Page emits a Search noindex directive (meta robots or X-Robots-Tag)." });
  }
  if (!htmlSignals.canonical) {
    findings.push({ level: "warn", code: "CANONICAL_MISSING", message: "Missing <link rel=\"canonical\"> tag." });
  }
  if (htmlSignals.invalidJsonLdBlocks > 0) {
    findings.push({ level: "warn", code: "INVALID_JSON_LD", message: `${htmlSignals.invalidJsonLdBlocks} JSON-LD script block(s) failed JSON.parse.` });
  }
  if (htmlSignals.validJsonLdBlocks === 0) {
    findings.push({ level: "warn", code: "NO_JSON_LD", message: "No valid application/ld+json structured data found on this URL." });
  }
  if (htmlSignals.productSignals.hasProductSchema) {
    const ps = htmlSignals.productSignals;
    if (!ps.hasOfferPrice || !ps.hasPriceCurrency || !ps.hasAvailability) {
      findings.push({
        level: "warn",
        code: "INCOMPLETE_PRODUCT_OFFER",
        message: "Product JSON-LD detected, but Offer price/currency/availability is incomplete."
      });
    }
  }
  const blockedSearchBots = AI_SEARCH_BOTS.filter((b) => robotsPolicy.botPolicies[b]?.startsWith("blocked"));
  if (blockedSearchBots.length > 0) {
    findings.push({
      level: "warn",
      code: "AI_SEARCH_BOT_BLOCKED",
      message: `Search/citation crawler(s) blocked in robots.txt: ${blockedSearchBots.join(", ")}.`
    });
  }
  if (sitemapSignals.uniformLastmodWarning) {
    findings.push({
      level: "warn",
      code: "UNIFORM_SITEMAP_LASTMOD",
      message: `All ${sitemapSignals.lastmodCount} <lastmod> timestamps in /sitemap.xml are identical (likely build-time timestamp instead of real content update date).`
    });
  }
  if (!hasLlmsTxt) {
    findings.push({
      level: "info",
      code: "LLMS_TXT_ABSENT",
      message: "/llms.txt not published yet (optional AI navigation index)."
    });
  }

  return {
    toolVersion: "1.1.0",
    auditedAt: new Date().toISOString(),
    target: baseUrl.href,
    finalUrl: page.finalUrl,
    httpStatus: page.status,
    isShopifyDetected: htmlSignals.isShopifyDetected,
    canonical: htmlSignals.canonical,
    hreflangCount: htmlSignals.hreflangCount,
    hreflangs: htmlSignals.hreflangs,
    hasXDefaultHreflang: htmlSignals.hasXDefaultHreflang,
    hasNoindex: htmlSignals.hasNoindex,
    hasNoai: htmlSignals.hasNoai,
    jsonLdBlocks: htmlSignals.jsonLdBlocks,
    validJsonLdBlocks: htmlSignals.validJsonLdBlocks,
    invalidJsonLdBlocks: htmlSignals.invalidJsonLdBlocks,
    detectedSchemaTypes: htmlSignals.detectedSchemaTypes,
    productSignals: htmlSignals.productSignals,
    semanticSpecTables: htmlSignals.semanticSpecTables,
    robotsTxtStatus: robots.status,
    explicitCrawlerRules: robotsPolicy.explicitlyMentionedBots,
    crawlerAccess: robotsPolicy.botPolicies,
    hasCloudflareContentSignal: robotsPolicy.hasCloudflareContentSignal,
    sitemapStatus: sitemap.status,
    sitemap: sitemapSignals,
    llmsTxtStatus: llms.status,
    hasLlmsTxt,
    findings,
    referenceGuide: "https://www.weswoo.com/en/guides/seo-geo/"
  };
}
