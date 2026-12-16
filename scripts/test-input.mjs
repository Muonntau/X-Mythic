/**
 * Real mouse events against the built site: clicks must open lore and
 * the bestiary, wheel over the panel must scroll it, and only a drag pans.
 */
import puppeteer from 'puppeteer-core';

const base = process.env.SHOT_URL || 'http://127.0.0.1:4173/';
const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
await page.waitForFunction(() => document.body.dataset.ready === '1' && window.__xmythicHits?.length > 5, { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 400));

const mapBox = await page.$eval('#map', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x, y: rect.y };
});

async function camera() {
  return page.$eval('#map', (el) => ({
    cx: Number(el.dataset.cx),
    cy: Number(el.dataset.cy),
    s: Number(el.dataset.cs),
  }));
}

async function hits() {
  return page.evaluate(() => window.__xmythicHits ?? []);
}

function onScreen(hit) {
  const x = mapBox.x + hit.x;
  const y = mapBox.y + hit.y;
  return x > 40 && y > 140 && x < 1000 && y < 820;
}

const beforeClick = await camera();
const target = (await hits()).find(onScreen);
assert(target, 'no on-screen entity to click');
await page.mouse.move(mapBox.x + target.x, mapBox.y + target.y);
await page.mouse.down();
await page.mouse.move(mapBox.x + target.x + 3, mapBox.y + target.y + 2, { steps: 2 });
await page.mouse.up();
await new Promise((resolve) => setTimeout(resolve, 200));
const lore = await page.$eval('#lore', (el) => ({
  hidden: el.hasAttribute('hidden'),
  name: document.querySelector('#lore-name')?.textContent ?? '',
}));
assert(!lore.hidden, 'lore card stayed closed after an entity click');
assert(lore.name === target.name, `lore opened ${lore.name}, expected ${target.name}`);
const afterClick = await camera();
assert(Math.abs(afterClick.cx - beforeClick.cx) < 1, `entity click panned the map (${beforeClick.cx} -> ${afterClick.cx})`);

const bestiaryButton = await page.$('#btn-bestiary');
const buttonBox = await bestiaryButton.boundingBox();
assert(buttonBox, 'bestiary button has no box');
const camBeforeUi = await camera();
await page.mouse.click(buttonBox.x + buttonBox.width / 2, buttonBox.y + buttonBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 150));
const bestiaryOpen = await page.$eval('#bestiary', (el) => !el.hasAttribute('hidden'));
assert(bestiaryOpen, 'bestiary button did not open the panel');
const camAfterUi = await camera();
assert(Math.abs(camAfterUi.cx - camBeforeUi.cx) < 0.2, 'clicking Bestiary panned the map');
assert(!(await page.$eval('#lore', (el) => el.hasAttribute('hidden'))), 'opening the bestiary closed the lore card');

const row = await page.$('#bestiary-list button.row');
const rowBox = await row.boundingBox();
assert(rowBox, 'bestiary row has no box');
const rowName = await page.$eval('#bestiary-list button.row b', (el) => el.textContent.replace(/^✦\s*/, '').trim());
await page.mouse.click(rowBox.x + rowBox.width / 2, rowBox.y + 20);
await new Promise((resolve) => setTimeout(resolve, 150));
const fromList = await page.$eval('#lore-name', (el) => el.textContent);
assert(fromList === rowName, `bestiary click opened ${fromList}, expected ${rowName}`);

const scrollBefore = await page.$eval('#bestiary-list', (el) => el.scrollTop);
const listBox = await page.$eval('#bestiary-list', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x + rect.width / 2, y: rect.y + Math.min(80, rect.height / 2) };
});
const camBeforeWheel = await camera();
await page.mouse.move(listBox.x, listBox.y);
await page.mouse.wheel({ deltaY: 480 });
await new Promise((resolve) => setTimeout(resolve, 100));
const scrollAfter = await page.$eval('#bestiary-list', (el) => el.scrollTop);
const camAfterWheel = await camera();
assert(scrollAfter > scrollBefore + 40, `panel did not scroll (${scrollBefore} -> ${scrollAfter})`);
assert(Math.abs(camAfterWheel.s - camBeforeWheel.s) < 0.01, 'wheel over the bestiary zoomed the map');

await page.mouse.click(buttonBox.x + buttonBox.width / 2, buttonBox.y + buttonBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 100));
const closedPanel = await page.$eval('#bestiary', (el) => el.hasAttribute('hidden'));
assert(closedPanel, 'second click on Bestiary did not close it');

const camBeforeDrag = await camera();
const dragX = 180;
const dragY = 520;
await page.mouse.move(dragX, dragY);
await page.mouse.down();
await page.mouse.move(dragX + 90, dragY + 20, { steps: 8 });
await page.mouse.up();
await new Promise((resolve) => setTimeout(resolve, 80));
const camAfterDrag = await camera();
assert(Math.abs(camAfterDrag.cx - camBeforeDrag.cx) > 5, 'dragging the map did not pan');
const stillOpen = await page.$eval('#lore', (el) => !el.hasAttribute('hidden'));
assert(stillOpen, 'a map drag closed the lore card');

const occupied = await hits();
const loreBox = await page.$eval('#lore', (el) => el.getBoundingClientRect());
let empty = null;
for (let y = 180; y < 800 && !empty; y += 36) {
  for (let x = 70; x < 980; x += 36) {
    const onCard = x > loreBox.left - 12 && x < loreBox.right + 12 && y > loreBox.top - 12 && y < loreBox.bottom + 12;
    const clear = !onCard && occupied.every((hit) => Math.hypot(hit.x - x, hit.y - y) > 90);
    if (clear) {
      empty = { x, y };
      break;
    }
  }
}
assert(empty, 'could not find empty map for a closing click');
await page.mouse.click(mapBox.x + empty.x, mapBox.y + empty.y);
await new Promise((resolve) => setTimeout(resolve, 120));
const closedByEmpty = await page.$eval('#lore', (el) => el.hasAttribute('hidden'));
assert(closedByEmpty, 'a click on empty map did not close the lore card');

const again = (await hits()).find(onScreen);
assert(again, 'no entity left to reopen');
await page.mouse.click(mapBox.x + again.x, mapBox.y + again.y);
await new Promise((resolve) => setTimeout(resolve, 250));
const reopened = await page.$eval('#lore', (el) => ({
  hidden: el.hasAttribute('hidden'),
  name: document.querySelector('#lore-name')?.textContent ?? '',
}));
assert(!reopened.hidden && reopened.name === again.name, `reopen failed: ${JSON.stringify(reopened)}`);
await page.screenshot({ path: '/opt/cursor/artifacts/lore-after-click.png' });
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await new Promise((resolve) => setTimeout(resolve, 400));
await page.screenshot({ path: '/opt/cursor/artifacts/lore-mobile.png' });

if (errors.length) throw new Error(errors.join('\n'));
console.log(`test-input: ok (clicked ${again.name})`);
await browser.close();
