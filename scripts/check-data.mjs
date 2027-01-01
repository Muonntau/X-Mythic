import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const data = JSON.parse(readFileSync(new URL('../public/data/trends.json', import.meta.url), 'utf8'));
assert(Number.isFinite(Date.parse(data.generated_at)), 'Missing collection timestamp');
assert(typeof data.source === 'string' && data.source.trim(), 'Missing source');
function xLink(value) {
  const url = new URL(value);
  assert(
    url.protocol === 'https:' && ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'].includes(url.hostname),
    'Expected an HTTPS X link',
  );
}
let count = 0;
for (const [region, row] of Object.entries(data.regions)) {
  assert(Array.isArray(row.trends), region);
  for (const trend of row.trends) {
    assert(typeof trend.name === 'string' && trend.name.trim(), region);
    assert(
      trend.tweet_count === null || (Number.isSafeInteger(trend.tweet_count) && trend.tweet_count >= 0),
      region,
    );
    xLink(trend.url);
    for (const sample of trend.samples ?? []) {
      assert(typeof sample.text === 'string', region);
      xLink(sample.url);
    }
    count++;
  }
}
assert(count > 0, 'Empty trend file');
console.log(`Validated ${count} trends across ${Object.keys(data.regions).length} regions.`);
