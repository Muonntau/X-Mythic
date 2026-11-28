import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const base = process.env.SHOT_URL || 'http://127.0.0.1:4173/';
const outDir = '/opt/cursor/artifacts';
mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});
page.on('requestfailed', (request) => {
  errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText ?? ''}`);
});

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
await page.waitForFunction(() => document.body.dataset.ready === '1', { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 1800));
const stats = await page.evaluate(() => ({
  ready: document.body.dataset.ready,
  entities: document.body.dataset.entities,
  orders: document.body.dataset.orders,
  seen: document.body.dataset.seen,
  mode: document.body.dataset.mode,
  status: document.querySelector('#status')?.textContent,
}));
console.log(JSON.stringify(stats));
await page.screenshot({ path: `${outDir}/map-full.png` });

await page.evaluate(() => {
  location.hash = '#place/japan';
});
await new Promise((resolve) => setTimeout(resolve, 700));
await page.screenshot({ path: `${outDir}/map-japan.png` });

await page.evaluate(() => {
  location.hash = '#lore/kitsune';
});
await new Promise((resolve) => setTimeout(resolve, 400));
const loreOpen = await page.evaluate(() => ({
  hidden: document.querySelector('#lore')?.hasAttribute('hidden'),
  name: document.querySelector('#lore-name')?.textContent,
  summon: document.querySelector('#lore-summon')?.textContent,
}));
console.log(JSON.stringify(loreOpen));
await page.screenshot({ path: `${outDir}/lore-card.png` });

await page.evaluate(() => {
  document.querySelector('#lore')?.setAttribute('hidden', '');
  location.hash = '#bestiary';
});
await new Promise((resolve) => setTimeout(resolve, 400));
const bestiary = await page.evaluate(() => ({
  hidden: document.querySelector('#bestiary')?.hasAttribute('hidden'),
  rows: document.querySelectorAll('#bestiary-list li').length,
}));
console.log(JSON.stringify(bestiary));
await page.screenshot({ path: `${outDir}/bestiary.png` });

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.evaluate(() => {
  location.hash = '';
  document.querySelector('#bestiary')?.setAttribute('hidden', '');
  document.querySelector('#lore')?.setAttribute('hidden', '');
});
await new Promise((resolve) => setTimeout(resolve, 600));
await page.screenshot({ path: `${outDir}/map-mobile.png` });

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('console: clean');
}
await browser.close();
