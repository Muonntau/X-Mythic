/**
 * The fetch script must skip cleanly when no token is present, and it must
 * parse a mocked X API payload, keeping omitted tweet_count values as null.
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseTrendPayload, trendSearchUrl } from './fetch-trends.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = resolve(ROOT, 'scripts/fetch-trends.mjs');

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

function runNode(args, env) {
  return new Promise((resolveRun, reject) => {
    const child = spawn(process.execPath, args, {
      env: { ...process.env, ...env },
      cwd: ROOT,
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', reject);
    child.on('close', (code) => resolveRun({ code, stdout, stderr }));
  });
}

const parsed = parseTrendPayload({
  data: [
    { trend_name: 'Lakers', tweet_count: 39754 },
    { trend_name: 'Quiet Trend' },
    { trend_name: 'Broken', tweet_count: null },
  ],
  meta: { location: { woeid: 1, name: 'Worldwide' } },
});
assert(parsed.length === 3, 'expected 3 trends');
assert(parsed[0].tweet_count === 39754, 'numeric count should pass through');
assert(parsed[1].tweet_count === null, 'omitted tweet_count should be null');
assert(parsed[2].tweet_count === null, 'explicit null tweet_count should stay null');
assert(parsed[0].url === trendSearchUrl('Lakers'), 'search url should be encoded');
assert(parsed[0].url.includes('q=Lakers'), parsed[0].url);

const skipped = await runNode([SCRIPT], { X_BEARER_TOKEN: '' });
assert(skipped.code === 0, `skip should exit 0, got ${skipped.code}: ${skipped.stderr}`);
assert(
  /skipping trend fetch/i.test(skipped.stdout),
  `skip message missing:\n${skipped.stdout}\n${skipped.stderr}`,
);

const dir = mkdtempSync(resolve(tmpdir(), 'x-mythic-trends-'));
const outFile = resolve(dir, 'trends.json');
const woeidFile = resolve(dir, 'woeids.json');
const { writeFileSync } = await import('node:fs');
writeFileSync(
  woeidFile,
  JSON.stringify([
    { id: 'worldwide', woeid: 1, name: 'Worldwide' },
    { id: 'japan', woeid: 23424856, name: 'Japan' },
  ]),
);

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  if (!req.headers.authorization?.startsWith('Bearer ')) {
    res.writeHead(401, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'unauthorized' }));
    return;
  }
  if (url.pathname.endsWith('/23424856')) {
    res.writeHead(500, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ title: 'boom' }));
    return;
  }
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(
    JSON.stringify({
      data: [
        { trend_name: '#GMMTVStarlympics2026', tweet_count: 565002 },
        { trend_name: 'クルゼイロドスル' },
      ],
      meta: { location: { woeid: 1, name: 'Worldwide', country_code: '' } },
    }),
  );
});

await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
const { port } = server.address();

try {
  const fetched = await runNode([SCRIPT], {
    X_BEARER_TOKEN: 'test-token',
    X_API_BASE: `http://127.0.0.1:${port}`,
    TRENDS_OUT: outFile,
    WOEID_FILE: woeidFile,
    TRENDS_DELAY_MS: '0',
  });
  assert(fetched.code === 0, `mock fetch should exit 0:\n${fetched.stdout}\n${fetched.stderr}`);
  const body = JSON.parse(readFileSync(outFile, 'utf8'));
  assert(body.source === 'x-api-v2', 'source should be the live api tag');
  assert(typeof body.generated_at === 'string' && body.generated_at.endsWith('Z'), 'generated_at');
  assert(body.regions.worldwide.trends[0].name === '#GMMTVStarlympics2026', 'trend name');
  assert(body.regions.worldwide.trends[0].tweet_count === 565002, 'trend count');
  assert(body.regions.worldwide.trends[1].tweet_count === null, 'missing count stays null');
  assert(body.regions.worldwide.trends[1].name === 'クルゼイロドスル', 'non-latin name');
  assert(Array.isArray(body.regions.japan.trends) && body.regions.japan.trends.length === 0, 'failed region kept');
  assert(typeof body.regions.japan.error === 'string', 'per-region error recorded');
  console.log('test-fetch-trends: ok');
} finally {
  server.close();
  rmSync(dir, { recursive: true, force: true });
}
