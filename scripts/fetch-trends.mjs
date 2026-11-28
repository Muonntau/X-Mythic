/**
 * Pull regional trends from X API v2 and write public/data/trends.json.
 *
 *   GET https://api.x.com/2/trends/by/woeid/{woeid}?max_trends=20&trend.fields=trend_name,tweet_count
 *
 * The bearer token is read from X_BEARER_TOKEN and never written to disk.
 * With no token the process exits 0 and leaves the existing file alone,
 * so a GitHub Actions run without the secret stays green.
 *
 * tweet_count is null when X omits it (the count is only returned at or
 * above about 1,000 posts in 24 hours).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const API_BASE = (process.env.X_API_BASE || 'https://api.x.com').replace(/\/$/, '');
const OUT_PATH = resolve(process.env.TRENDS_OUT || resolve(ROOT, 'public/data/trends.json'));
const DELAY_MS = Number(process.env.TRENDS_DELAY_MS ?? 400);
const SIGNALS_PATH = resolve(process.env.WOEID_FILE || resolve(ROOT, 'src/data/signals.json'));

export function trendSearchUrl(name) {
  return `https://x.com/search?q=${encodeURIComponent(name)}`;
}

/** Map one X API v2 trends payload into the file shape. Missing counts stay null. */
export function parseTrendPayload(body) {
  const rows = Array.isArray(body?.data) ? body.data : [];
  const trends = [];
  for (const row of rows) {
    const name = String(row?.trend_name ?? row?.name ?? '').trim();
    if (!name) continue;
    const count = row?.tweet_count;
    trends.push({
      name,
      tweet_count: typeof count === 'number' && Number.isFinite(count) ? count : null,
      url: trendSearchUrl(name),
    });
  }
  return trends;
}

export function loadSignals() {
  const list = JSON.parse(readFileSync(SIGNALS_PATH, 'utf8'));
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error(`No WOEIDs in ${SIGNALS_PATH}`);
  }
  return list;
}

function sleep(ms) {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
}

export async function fetchWoeid(woeid, token, fetchImpl = fetch) {
  const url = `${API_BASE}/2/trends/by/woeid/${woeid}?max_trends=20&trend.fields=${encodeURIComponent('trend_name,tweet_count')}`;
  let response = await fetchImpl(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 429) {
    const retryAfter = Number(response.headers.get('retry-after') || 2);
    await sleep(Math.min(Math.max(retryAfter, 1), 30) * 1000);
    response = await fetchImpl(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status} for WOEID ${woeid}${detail ? `: ${detail.slice(0, 180)}` : ''}`);
  }
  const body = await response.json();
  return {
    trends: parseTrendPayload(body),
    countryCode: body?.meta?.location?.country_code ?? '',
  };
}

function readExisting() {
  if (!existsSync(OUT_PATH)) return null;
  try {
    return JSON.parse(readFileSync(OUT_PATH, 'utf8'));
  } catch {
    return null;
  }
}

export async function runFetch({ token, signals, fetchImpl = fetch, delayMs = DELAY_MS, log = console.log }) {
  const previous = readExisting();
  const regions = {};
  if (previous?.regions && typeof previous.regions === 'object') {
    for (const [id, region] of Object.entries(previous.regions)) regions[id] = region;
  }

  let ok = 0;
  let failed = 0;
  for (let i = 0; i < signals.length; i++) {
    const signal = signals[i];
    if (i > 0 && delayMs > 0) await sleep(delayMs);
    try {
      const result = await fetchWoeid(signal.woeid, token, fetchImpl);
      regions[signal.id] = {
        woeid: signal.woeid,
        name: signal.name,
        country_code: result.countryCode || '',
        trends: result.trends,
      };
      ok += 1;
      log(`ok ${signal.id} (${signal.woeid}) ${result.trends.length} trends`);
    } catch (error) {
      failed += 1;
      const message = error instanceof Error ? error.message : String(error);
      log(`error ${signal.id} (${signal.woeid}): ${message}`);
      const prior = regions[signal.id];
      regions[signal.id] = {
        woeid: signal.woeid,
        name: signal.name,
        country_code: prior?.country_code ?? '',
        trends: Array.isArray(prior?.trends) ? prior.trends : [],
        error: message,
      };
    }
  }

  if (ok === 0) {
    throw new Error(`Every region failed (${failed}). trends.json was not modified.`);
  }

  const payload = {
    generated_at: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    source: 'x-api-v2',
    regions,
  };
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`);
  log(`wrote ${OUT_PATH} (${ok} ok, ${failed} failed)`);
  return payload;
}

async function main() {
  const token = process.env.X_BEARER_TOKEN?.trim();
  if (!token) {
    console.log('X_BEARER_TOKEN not set; skipping trend fetch.');
    return;
  }
  const signals = loadSignals();
  await runFetch({ token, signals });
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath && invokedPath === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
