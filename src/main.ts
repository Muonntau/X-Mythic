import '@fontsource/press-start-2p/latin-400.css';
import '@fontsource/silkscreen/latin-400.css';
import './style.css';
import { MythicAudio } from './audio';
import { CREATURE_BY_ID, CREATURES, REGION_BY_ID, REGIONS } from './data/atlas';
import { SPRITES } from './data/sprites';
import { EarthMap, MAP_H, MAP_W, project } from './earth';
import { prerenderSprites } from './sprites';
import {
  ageLabel,
  freshness,
  formatCount,
  planSpawns,
  type SpawnOrder,
  type TrendFile,
} from './trends';

for (const creature of CREATURES) {
  if (!SPRITES[creature.id]) throw new Error(`Missing sprite for ${creature.id}`);
  if (!REGION_BY_ID.has(creature.regionId)) throw new Error(`Missing region ${creature.regionId}`);
}

interface Live {
  uid: number;
  order: SpawnOrder;
  born: number;
  life: number;
  seed: number;
  sx: number;
  sy: number;
  size: number;
}

function must<T>(value: T | null | undefined, name: string): T {
  if (value == null) throw new Error(`Missing ${name}`);
  return value;
}

const canvas = must(document.querySelector<HTMLCanvasElement>('#map'), 'map');
const statusEl = must(document.querySelector<HTMLElement>('#status'), 'status');
const statEntities = must(document.querySelector<HTMLElement>('#stat-entities'), 'entities');
const statSeen = must(document.querySelector<HTMLElement>('#stat-seen'), 'seen');
const hoverEl = must(document.querySelector<HTMLElement>('#hover'), 'hover');
const bestiary = must(document.querySelector<HTMLElement>('#bestiary'), 'bestiary');
const bestiaryList = must(document.querySelector<HTMLElement>('#bestiary-list'), 'bestiary list');
const bestiarySearch = must(document.querySelector<HTMLInputElement>('#bestiary-search'), 'search');
const bestiaryRegion = must(document.querySelector<HTMLSelectElement>('#bestiary-region'), 'region filter');
const bestiarySeen = must(document.querySelector<HTMLInputElement>('#bestiary-seen'), 'seen filter');
const lore = must(document.querySelector<HTMLElement>('#lore'), 'lore');
const loreName = must(document.querySelector<HTMLElement>('#lore-name'), 'lore name');
const loreCulture = must(document.querySelector<HTMLElement>('#lore-culture'), 'lore culture');
const loreMyth = must(document.querySelector<HTMLElement>('#lore-myth'), 'lore myth');
const loreNano = must(document.querySelector<HTMLElement>('#lore-nano'), 'lore nano');
const loreSummon = must(document.querySelector<HTMLElement>('#lore-summon'), 'lore summon');
const loreSprite = must(document.querySelector<HTMLCanvasElement>('#lore-sprite'), 'lore sprite');
const tickerTrack = must(document.querySelector<HTMLElement>('#ticker-track'), 'ticker');

const view = canvas.getContext('2d');
if (!view) throw new Error('Could not create the map context');
const ctx = view;

const earth = new EarthMap();
const sprites = prerenderSprites();
const audio = new MythicAudio();
const camera = { cx: MAP_W / 2, cy: MAP_H / 2, s: 2 };
let viewW = 1;
let viewH = 1;
let entities: Live[] = [];
let orders: SpawnOrder[] = [];
let cursor = 0;
let uid = 1;
let replayUntil = 0;
let trendFile: TrendFile | null = null;
let loreOrder: SpawnOrder | null = null;
const seen = new Set<string>();
const summonLog: string[] = [];
const pointers = new Map<number, { x: number; y: number }>();
let dragMoved = false;
let pinch: { distance: number; scale: number } | null = null;

function resize(): void {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  viewW = canvas.clientWidth;
  viewH = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(viewW * dpr));
  canvas.height = Math.max(1, Math.round(viewH * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
  fit();
}

function fit(): void {
  if (viewW < 2 || viewH < 2) return;
  camera.s = Math.min(viewW / MAP_W, viewH / MAP_H) * 0.96;
  camera.cx = MAP_W / 2;
  camera.cy = MAP_H / 2;
  clampCamera();
}

function clampCamera(): void {
  const minS = Math.min(viewW / MAP_W, viewH / MAP_H) * 0.86;
  camera.s = Math.max(minS, Math.min(14, camera.s));
  camera.cx = Math.max(20, Math.min(MAP_W - 20, camera.cx));
  camera.cy = Math.max(12, Math.min(MAP_H - 12, camera.cy));
}

function screenToMap(sx: number, sy: number): [number, number] {
  return [(sx - viewW / 2) / camera.s + camera.cx, (sy - viewH / 2) / camera.s + camera.cy];
}

function zoomAt(sx: number, sy: number, factor: number): void {
  const before = screenToMap(sx, sy);
  camera.s *= factor;
  clampCamera();
  const after = screenToMap(sx, sy);
  camera.cx += before[0] - after[0];
  camera.cy += before[1] - after[1];
  clampCamera();
}

function focusRegion(regionId: string): void {
  const region = REGION_BY_ID.get(regionId);
  if (!region) return;
  const [mx, my] = project(region.anchors[0].lat, region.anchors[0].lon);
  camera.cx = mx;
  camera.cy = my;
  camera.s = Math.max(camera.s, Math.min(8, (Math.min(viewW, viewH) / 180)));
  clampCamera();
}

function noteSummon(order: SpawnOrder): void {
  const creature = CREATURE_BY_ID.get(order.creatureId);
  if (!creature) return;
  summonLog.unshift(`⟡ ${creature.name.toUpperCase()} manifested over ${order.anchorName} — summoned by ${order.trend.name}`);
  if (summonLog.length > 16) summonLog.length = 16;
  const line = summonLog.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
  tickerTrack.innerHTML = `${line}${line}`;
}

function spawnOne(order: SpawnOrder, born = performance.now()): void {
  entities.push({
    uid: uid++,
    order,
    born,
    life: 58_000 + (Math.abs(Math.round(order.lat * 80 + order.lon * 30)) % 22_000),
    seed: (order.lat + order.lon) * 10,
    sx: 0,
    sy: 0,
    size: 32,
  });
  if (!seen.has(order.creatureId)) {
    seen.add(order.creatureId);
    if (!bestiary.hidden) renderBestiary();
  }
  noteSummon(order);
  audio.blip(360 + (entities.length % 6) * 48);
  statEntities.textContent = `${entities.length} entities`;
  statSeen.textContent = `${seen.size}/${CREATURES.length} seen`;
  document.body.dataset.entities = String(entities.length);
  document.body.dataset.seen = String(seen.size);
}

function maintain(now: number): void {
  if (now < replayUntil || !orders.length) return;
  entities = entities.filter((entity) => now - entity.born < entity.life);
  let guard = 0;
  while (entities.length < Math.min(orders.length, 64) && guard < 80) {
    spawnOne(orders[cursor % orders.length], now - (guard < 4 ? 0 : 1200));
    cursor += 1;
    guard += 1;
  }
}

function replay(): void {
  entities = [];
  cursor = 0;
  replayUntil = performance.now() + orders.length * 260 + 800;
  let index = 0;
  const step = (): void => {
    if (index >= orders.length) return;
    spawnOne(orders[index]);
    index += 1;
    window.setTimeout(step, 260);
  };
  step();
}

function renderBestiary(): void {
  const query = bestiarySearch.value.trim().toLowerCase();
  const regionFilter = bestiaryRegion.value;
  const onlySeen = bestiarySeen.checked;
  bestiaryList.replaceChildren();
  for (const creature of CREATURES) {
    const region = REGION_BY_ID.get(creature.regionId);
    const hay = `${creature.name} ${creature.culture} ${region?.name ?? ''}`.toLowerCase();
    if (query && !hay.includes(query)) continue;
    if (regionFilter && creature.regionId !== regionFilter) continue;
    if (onlySeen && !seen.has(creature.id)) continue;
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = seen.has(creature.id) ? 'row seen' : 'row unseen';
    const thumb = document.createElement('canvas');
    thumb.width = 32;
    thumb.height = 32;
    const thumbCtx = thumb.getContext('2d');
    const frame = sprites[creature.id]?.[0];
    if (thumbCtx && frame) {
      thumbCtx.imageSmoothingEnabled = false;
      thumbCtx.drawImage(frame, 0, 0);
    }
    const text = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = seen.has(creature.id) ? `✦ ${creature.name}` : creature.name;
    const meta = document.createElement('span');
    meta.textContent = `${creature.culture} · ${region?.name ?? ''}`;
    text.append(title, meta);
    button.append(thumb, text);
    button.addEventListener('click', () => openLore(creature.id));
    item.append(button);
    bestiaryList.append(item);
  }
}

function openBestiary(): void {
  bestiary.hidden = false;
  document.querySelector('#btn-bestiary')?.setAttribute('aria-pressed', 'true');
  renderBestiary();
}

function closeBestiary(): void {
  bestiary.hidden = true;
  document.querySelector('#btn-bestiary')?.setAttribute('aria-pressed', 'false');
}

function openLore(creatureId: string, order?: SpawnOrder | null): void {
  const creature = CREATURE_BY_ID.get(creatureId);
  if (!creature) return;
  const region = REGION_BY_ID.get(creature.regionId);
  loreOrder = order ?? entities.find((entity) => entity.order.creatureId === creatureId)?.order ?? null;
  loreName.textContent = creature.name;
  loreCulture.textContent = `${creature.culture} · ${region?.name ?? ''}`;
  loreMyth.textContent = creature.myth;
  loreNano.textContent = creature.nano;
  loreSummon.replaceChildren();
  if (loreOrder) {
    const prefix = document.createTextNode('Summoned by ');
    const link = document.createElement('a');
    link.href = loreOrder.trend.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = loreOrder.trend.name;
    const suffix = document.createTextNode(` · ${formatCount(loreOrder.trend.tweet_count)} posts · ${loreOrder.anchorName}`);
    loreSummon.append(prefix, link, suffix);
  } else {
    loreSummon.textContent = seen.has(creatureId)
      ? 'Seen this session. The summoning has already faded.'
      : 'Not yet summoned this session.';
  }
  const frame = sprites[creatureId]?.[0];
  const loreCtx = loreSprite.getContext('2d');
  if (loreCtx && frame) {
    loreCtx.imageSmoothingEnabled = false;
    loreCtx.clearRect(0, 0, 32, 32);
    loreCtx.drawImage(frame, 0, 0);
  }
  lore.hidden = false;
}

function closeLore(): void {
  lore.hidden = true;
}

function setStatus(mode: 'LIVE' | 'SNAPSHOT', age: string): void {
  statusEl.textContent = `${mode} · updated ${age}`;
  statusEl.classList.toggle('live', mode === 'LIVE');
  document.body.dataset.mode = mode;
}

function applyTrends(data: TrendFile): void {
  trendFile = data;
  orders = planSpawns(data);
  const fresh = freshness(data);
  setStatus(fresh.mode, ageLabel(fresh.ageMs));
  document.body.dataset.orders = String(orders.length);
}

async function refreshTrends(): Promise<void> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data/trends.json?t=${Date.now()}`);
    if (!response.ok) return;
    const data = (await response.json()) as TrendFile;
    if (!data || typeof data.generated_at !== 'string' || !data.regions) return;
    applyTrends(data);
  } catch {
    if (trendFile) setStatus('SNAPSHOT', ageLabel(freshness(trendFile).ageMs));
  }
}

function strokeRing(x: number, y: number, radius: number, color: string): void {
  ctx.fillStyle = color;
  const steps = Math.max(10, Math.floor(radius));
  for (let i = 0; i < steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    ctx.fillRect(Math.round(x + Math.cos(angle) * radius), Math.round(y + Math.sin(angle) * radius), 2, 2);
  }
}

function drawEntities(now: number): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const entity of entities) {
    const age = now - entity.born;
    const remain = entity.life - age;
    let alpha = 1;
    let glitch = 0;
    if (age < 1000) {
      alpha = age / 1000;
      glitch = 1 - alpha;
    } else if (remain < 1000) {
      alpha = Math.max(0, remain / 1000);
      glitch = 1 - alpha;
    }
    const seconds = reduce ? 0 : age / 1000;
    const lat = entity.order.lat + Math.sin(seconds * 0.45 + entity.seed) * 0.25;
    const lon = entity.order.lon + Math.cos(seconds * 0.32 + entity.seed) * 0.32;
    const [mx, my] = project(lat, lon);
    const sx = viewW / 2 + (mx - camera.cx) * camera.s;
    const sy = viewH / 2 + (my - camera.cy) * camera.s;
    const frames = sprites[entity.order.creatureId];
    if (!frames) continue;
    const frame = frames[Math.abs(Math.floor(now / 180 + entity.seed)) % frames.length];
    const size = Math.round(Math.min(88, Math.max(32, 18 * camera.s)));
    entity.sx = sx;
    entity.sy = sy;
    entity.size = size;
    if (sx < -90 || sy < -90 || sx > viewW + 90 || sy > viewH + 90) continue;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    if (glitch > 0.08) {
      ctx.drawImage(frame, sx - size / 2 + 4, sy - size / 2, size, size);
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(frame, sx - size / 2 - 4, sy - size / 2, size, size);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.drawImage(frame, sx - size / 2, sy - size / 2, size, size);
    ctx.restore();
    if (entity.order.ascended) strokeRing(sx, sy, size * 0.55, '#d6ff3f');
    if (age < 1100) strokeRing(sx, sy, (age / 1100) * size * 0.7, '#3dfff2');
  }
}

function frame(now: number): void {
  maintain(now);
  earth.render(now, new Date());
  ctx.imageSmoothingEnabled = false;
  const destW = Math.max(1, Math.round(MAP_W * camera.s));
  const destH = Math.max(1, Math.round(MAP_H * camera.s));
  const dx = Math.round(viewW / 2 - camera.cx * camera.s);
  const dy = Math.round(viewH / 2 - camera.cy * camera.s);
  ctx.clearRect(0, 0, viewW, viewH);
  ctx.fillStyle = '#05030f';
  ctx.fillRect(0, 0, viewW, viewH);
  ctx.drawImage(earth.canvas, dx, dy, destW, destH);
  drawEntities(now);
  statEntities.textContent = `${entities.length} entities`;
  requestAnimationFrame(frame);
}

function pick(sx: number, sy: number): Live | null {
  let best: Live | null = null;
  let bestDist = 28;
  for (const entity of entities) {
    const dist = Math.hypot(entity.sx - sx, entity.sy - sy);
    const limit = Math.max(22, entity.size * 0.42);
    if (dist < limit && dist < bestDist) {
      best = entity;
      bestDist = dist;
    }
  }
  return best;
}

function localPoint(event: { clientX: number; clientY: number }): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

canvas.addEventListener('pointerdown', (event) => {
  canvas.setPointerCapture(event.pointerId);
  const point = localPoint(event);
  pointers.set(event.pointerId, point);
  dragMoved = false;
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), scale: camera.s };
  }
});

canvas.addEventListener('pointermove', (event) => {
  const point = localPoint(event);
  const prev = pointers.get(event.pointerId);
  if (prev && pointers.size === 1 && !pinch) {
    const dx = point.x - prev.x;
    const dy = point.y - prev.y;
    if (Math.hypot(dx, dy) > 3) {
      dragMoved = true;
      canvas.classList.add('dragging');
    }
    camera.cx -= dx / camera.s;
    camera.cy -= dy / camera.s;
    clampCamera();
  }
  pointers.set(event.pointerId, point);
  if (pointers.size === 2 && pinch) {
    const [a, b] = [...pointers.values()];
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch.distance > 0) {
      camera.s = pinch.scale * (distance / pinch.distance);
      clampCamera();
    }
  }
  const hovered = pick(point.x, point.y);
  if (hovered) {
    const creature = CREATURE_BY_ID.get(hovered.order.creatureId);
    hoverEl.hidden = false;
    hoverEl.textContent = creature?.name ?? '';
    hoverEl.style.left = `${point.x + 12}px`;
    hoverEl.style.top = `${point.y + 12}px`;
    canvas.style.cursor = 'pointer';
  } else if (!dragMoved) {
    hoverEl.hidden = true;
    canvas.style.cursor = 'grab';
  }
});

function endPointer(event: PointerEvent): void {
  const point = localPoint(event);
  pointers.delete(event.pointerId);
  if (pointers.size < 2) pinch = null;
  canvas.classList.remove('dragging');
  if (!dragMoved && event.type === 'pointerup') {
    const hit = pick(point.x, point.y);
    if (hit) openLore(hit.order.creatureId, hit.order);
  }
  dragMoved = false;
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (event) => {
  event.preventDefault();
  const point = localPoint(event);
  zoomAt(point.x, point.y, event.deltaY < 0 ? 1.12 : 1 / 1.12);
}, { passive: false });

document.querySelector('#btn-fit')?.addEventListener('click', fit);
document.querySelector('#btn-zoom-in')?.addEventListener('click', () => zoomAt(viewW / 2, viewH / 2, 1.25));
document.querySelector('#btn-zoom-out')?.addEventListener('click', () => zoomAt(viewW / 2, viewH / 2, 1 / 1.25));
document.querySelector('#btn-bestiary')?.addEventListener('click', () => (bestiary.hidden ? openBestiary() : closeBestiary()));
document.querySelector('#bestiary-close')?.addEventListener('click', closeBestiary);
document.querySelector('#lore-close')?.addEventListener('click', closeLore);
document.querySelector('#lore-focus')?.addEventListener('click', () => {
  const creature = CREATURES.find((item) => item.name === loreName.textContent);
  if (creature) focusRegion(creature.regionId);
  closeLore();
  closeBestiary();
});
document.querySelector('#btn-replay')?.addEventListener('click', replay);
document.querySelector('#btn-sound')?.addEventListener('click', (event) => {
  const on = audio.toggle();
  (event.currentTarget as HTMLButtonElement).setAttribute('aria-pressed', String(on));
  (event.currentTarget as HTMLButtonElement).textContent = on ? 'Sound on' : 'Sound';
});
document.querySelector('#btn-crt')?.addEventListener('click', (event) => {
  const on = !document.body.classList.contains('crt');
  document.body.classList.toggle('crt', on);
  (event.currentTarget as HTMLButtonElement).setAttribute('aria-pressed', String(on));
});
bestiarySearch.addEventListener('input', renderBestiary);
bestiaryRegion.addEventListener('change', renderBestiary);
bestiarySeen.addEventListener('change', renderBestiary);

window.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
  if (event.key === 'Escape') {
    closeLore();
    closeBestiary();
  } else if (event.key === 'b' || event.key === 'B') {
    if (bestiary.hidden) openBestiary();
    else closeBestiary();
  } else if (event.key === 'm' || event.key === 'M') {
    const on = audio.toggle();
    document.querySelector('#btn-sound')?.setAttribute('aria-pressed', String(on));
  } else if (event.key === 'c' || event.key === 'C') {
    document.body.classList.toggle('crt');
  } else if (event.key === 'r' || event.key === 'R') replay();
  else if (event.key === '+' || event.key === '=') zoomAt(viewW / 2, viewH / 2, 1.2);
  else if (event.key === '-' || event.key === '_') zoomAt(viewW / 2, viewH / 2, 1 / 1.2);
  else if (event.key === '0') fit();
});

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
}

const regionOption = document.createElement('option');
regionOption.value = '';
regionOption.textContent = 'All regions';
bestiaryRegion.append(regionOption);
for (const region of REGIONS) {
  const option = document.createElement('option');
  option.value = region.id;
  option.textContent = region.name;
  bestiaryRegion.append(option);
}

window.addEventListener('resize', () => {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  viewW = canvas.clientWidth;
  viewH = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(viewW * dpr));
  canvas.height = Math.max(1, Math.round(viewH * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
  clampCamera();
});

function applyHash(): void {
  const hash = location.hash.replace(/^#/, '');
  if (hash === 'bestiary') openBestiary();
  else if (hash.startsWith('lore/')) openLore(decodeURIComponent(hash.slice(5)));
  else if (hash.startsWith('place/')) focusRegion(decodeURIComponent(hash.slice(6)));
}

resize();
window.addEventListener('hashchange', applyHash);
void refreshTrends().then(() => {
  applyHash();
  document.body.dataset.ready = '1';
});
window.setInterval(() => void refreshTrends(), 180_000);
requestAnimationFrame(frame);
