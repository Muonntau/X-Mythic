import '@fontsource/press-start-2p/latin-400.css';
import '@fontsource/silkscreen/latin-400.css';
import './style.css';
import { MythicAudio } from './audio';
import { loadCodex, saveCodex } from './codex';
import { CREATURE_BY_ID, CREATURES, REGION_BY_ID, REGIONS } from './data/atlas';
import { SPRITES } from './data/sprites';
import { EarthMap, MAP_H, MAP_W, project } from './earth';
import { prerenderSprites } from './sprites';
import {
  ageLabel,
  freshness,
  formatCount,
  hashString,
  planSpawns,
  type SpawnOrder,
  type TrendFile,
} from './trends';
import { missingVoiceIds, spokenLine, voiceFor } from './voices';

declare global {
  interface Window {
    __xmythicHits?: { id: string; name: string; x: number; y: number }[];
  }
}

for (const creature of CREATURES) {
  if (!SPRITES[creature.id]) throw new Error(`Missing sprite for ${creature.id}`);
  if (!REGION_BY_ID.has(creature.regionId)) throw new Error(`Missing region ${creature.regionId}`);
}
const voiceless = missingVoiceIds(CREATURES.map((creature) => creature.id));
if (voiceless.length) throw new Error(`Missing voices: ${voiceless.join(', ')}`);

interface Live {
  uid: number;
  order: SpawnOrder;
  born: number;
  life: number;
  seed: number;
  sx: number;
  sy: number;
  size: number;
  line: string;
  lineUntil: number;
  bounceUntil: number;
}

function must<T>(value: T | null | undefined, name: string): T {
  if (value == null) throw new Error(`Missing ${name}`);
  return value;
}

const canvas = must(document.querySelector<HTMLCanvasElement>('#map'), 'map');
const statusEl = must(document.querySelector<HTMLElement>('#status'), 'status');
const statEntities = must(document.querySelector<HTMLElement>('#stat-entities'), 'entities');
const statCodex = must(document.querySelector<HTMLElement>('#stat-codex'), 'codex');
const hoverEl = must(document.querySelector<HTMLElement>('#hover'), 'hover');
const bubbles = must(document.querySelector<HTMLElement>('#bubbles'), 'bubbles');
const bestiary = must(document.querySelector<HTMLElement>('#bestiary'), 'bestiary');
const bestiaryList = must(document.querySelector<HTMLElement>('#bestiary-list'), 'bestiary list');
const bestiarySearch = must(document.querySelector<HTMLInputElement>('#bestiary-search'), 'search');
const bestiaryRegion = must(document.querySelector<HTMLSelectElement>('#bestiary-region'), 'region filter');
const bestiaryState = must(document.querySelector<HTMLSelectElement>('#bestiary-state'), 'discovery filter');
const lore = must(document.querySelector<HTMLElement>('#lore'), 'lore');
const loreName = must(document.querySelector<HTMLElement>('#lore-name'), 'lore name');
const loreCulture = must(document.querySelector<HTMLElement>('#lore-culture'), 'lore culture');
const loreMyth = must(document.querySelector<HTMLElement>('#lore-myth'), 'lore myth');
const loreNano = must(document.querySelector<HTMLElement>('#lore-nano'), 'lore nano');
const loreQuip = must(document.querySelector<HTMLElement>('#lore-quip'), 'lore quip');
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
let loreCreatureId = '';
let nextBanter = 0;
let selectedUid = 0;
const seen = new Set<string>();
const codex = loadCodex();
const summonLog: string[] = [];
interface PointerTrack {
  x: number;
  y: number;
  startX: number;
  startY: number;
  pointerType: string;
  panning: boolean;
  loreWasOpen: boolean;
}

const pointers = new Map<number, PointerTrack>();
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
  camera.s = Math.max(camera.s, Math.min(8, Math.min(viewW, viewH) / 180));
  clampCamera();
}

function moodOf(count: number | null): number {
  if (count == null) return 0.2;
  return Math.min(1, Math.log10(count + 10) / 6);
}

function quipFor(order: SpawnOrder, kind: 'pet' | 'say' | 'meet', salt: string, other = ''): string {
  return spokenLine(
    order.creatureId,
    kind,
    salt,
    {
      trend: order.trend.name,
      place: order.anchorName,
      other,
    },
    order.trend.name,
  );
}

function refreshTicker(): void {
  const line = summonLog.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
  tickerTrack.innerHTML = line ? `${line}${line}` : '';
}

function noteSummon(order: SpawnOrder, loud: boolean): void {
  const creature = CREATURE_BY_ID.get(order.creatureId);
  if (!creature) return;
  const said = quipFor(order, 'say', `${order.trend.name}|${order.anchorName}|${summonLog.length}`);
  const prefix = loud ? '⟡ LOUD' : '⟡';
  summonLog.unshift(`${prefix} ${creature.name} over ${order.anchorName}: “${said}” — ${order.trend.name}`);
  if (summonLog.length > 14) summonLog.length = 14;
  refreshTicker();
}

function fileInCodex(id: string): boolean {
  if (codex.has(id)) return false;
  codex.add(id);
  saveCodex(codex);
  paintCodex();
  return true;
}

function paintCodex(): void {
  statCodex.textContent = `Codex ${codex.size}/${CREATURES.length}`;
  document.body.dataset.seen = String(codex.size);
}

function spawnOne(order: SpawnOrder, born = performance.now()): Live {
  const mood = moodOf(order.trend.tweet_count);
  const loud = mood > 0.72;
  const entity: Live = {
    uid: uid++,
    order,
    born,
    life: 58_000 + (Math.abs(Math.round(order.lat * 80 + order.lon * 30)) % 22_000),
    seed: (order.lat + order.lon) * 10,
    sx: 0,
    sy: 0,
    size: 32,
    line: '',
    lineUntil: 0,
    bounceUntil: 0,
  };
  if (loud) {
    entity.line = quipFor(order, 'say', `spawn|${entity.uid}`);
    entity.lineUntil = born + 5200;
  }
  entities.push(entity);
  const first = fileInCodex(order.creatureId);
  if (!seen.has(order.creatureId)) {
    seen.add(order.creatureId);
    if (!bestiary.hidden) renderBestiary();
  }
  noteSummon(order, loud || first);
  audio.blip(loud ? 640 : 360 + (entities.length % 6) * 48);
  statEntities.textContent = `${entities.length} on the map`;
  document.body.dataset.entities = String(entities.length);
  return entity;
}

function maintain(now: number): void {
  if (now < replayUntil || !orders.length) return;
  const previous = entities.length;
  entities = entities.filter((entity) => now - entity.born < entity.life);
  if (entities.length < previous) cursor = (cursor + 1) % orders.length;
  const occupied = new Set(entities.map((e) => e.order.regionId));
  // Rotate through local reports instead of stacking copies of a creature.
  for (let i = 0; i < orders.length; i++) {
    const order = orders[(cursor + i) % orders.length];
    if (occupied.has(order.regionId)) continue;
    occupied.add(order.regionId);
    spawnOne(order, now - 1200);
  }
}

let replayTimer = 0;
function replay(): void {
  clearTimeout(replayTimer);
  entities = [];
  cursor = 0;
  replayUntil = performance.now() + orders.length * 260 + 800;
  let index = 0;
  const step = (): void => {
    if (index >= orders.length) return;
    const order = orders[index++];
    entities = entities.filter((e) => e.order.regionId !== order.regionId);
    spawnOne(order);
    replayTimer = window.setTimeout(step, 260);
  };
  step();
}

function renderBestiary(): void {
  const query = bestiarySearch.value.trim().toLowerCase();
  const regionFilter = bestiaryRegion.value;
  const state = bestiaryState.value;
  const liveIds = new Set(entities.map((entity) => entity.order.creatureId));
  bestiaryList.replaceChildren();
  for (const creature of CREATURES) {
    const region = REGION_BY_ID.get(creature.regionId);
    const hay =
      `${creature.name} ${creature.culture} ${region?.name ?? ''} ${voiceFor(creature.id)?.myth ?? ''}`.toLowerCase();
    if (query && !hay.includes(query)) continue;
    if (regionFilter && creature.regionId !== regionFilter) continue;
    const filed = codex.has(creature.id);
    const live = liveIds.has(creature.id);
    if (state === 'codex' && !filed) continue;
    if (state === 'missing' && filed) continue;
    if (state === 'live' && !live) continue;
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = filed ? 'row seen' : 'row unseen';
    const thumb = document.createElement('canvas');
    thumb.width = 64;
    thumb.height = 64;
    const thumbCtx = thumb.getContext('2d');
    const frame = sprites[creature.id]?.[0];
    if (thumbCtx && frame) {
      thumbCtx.imageSmoothingEnabled = false;
      thumbCtx.drawImage(frame, 0, 0);
    }
    const text = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = filed ? `✦ ${creature.name}` : creature.name;
    const meta = document.createElement('span');
    const quiet = live ? 'on the map' : filed ? 'filed in the codex' : 'quiet in this feed';
    meta.textContent = `${creature.culture} · ${region?.name ?? ''} · ${quiet}`;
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

function liveFor(creatureId: string): Live | undefined {
  return entities.find((entity) => entity.order.creatureId === creatureId);
}

function utter(entity: Live, text: string, ms = 4600): void {
  entity.line = text;
  entity.lineUntil = performance.now() + ms;
  entity.bounceUntil = performance.now() + 700;
}

function openLore(creatureId: string, order?: SpawnOrder | null, speak: 'pet' | 'say' | 'none' = 'pet'): void {
  audio.blip(329.63);
  const creature = CREATURE_BY_ID.get(creatureId);
  const voice = voiceFor(creatureId);
  if (!creature || !voice) return;
  const region = REGION_BY_ID.get(creature.regionId);
  loreCreatureId = creatureId;
  loreOrder = order ?? liveFor(creatureId)?.order ?? null;
  fileInCodex(creatureId);
  loreName.textContent = creature.name;
  loreCulture.textContent = `${creature.culture} · ${region?.name ?? ''}`;
  loreMyth.textContent = voice.myth;
  loreNano.textContent = voice.nano;
  const salt = `${creatureId}|${loreOrder?.trend.name ?? 'quiet'}|${Math.floor(performance.now() / 700)}`;
  const quip = loreOrder
    ? spokenLine(
        creatureId,
        'say',
        salt,
        {
          trend: loreOrder.trend.name,
          place: loreOrder.anchorName,
          other: '',
        },
        loreOrder.trend.name,
      )
    : voice.pet[hashString(salt) % voice.pet.length];
  loreQuip.textContent = quip;
  const speaker = liveFor(creatureId);
  if (speaker && speak === 'pet') {
    utter(speaker, voice.pet[hashString(`${salt}|pet`) % voice.pet.length]);
  } else if (speaker && speak === 'say') utter(speaker, quip);
  loreSummon.replaceChildren();
  if (loreOrder) {
    const prefix = document.createTextNode('Summoned by ');
    const link = document.createElement('a');
    link.href = loreOrder.trend.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = loreOrder.trend.name;
    const suffix = document.createTextNode(
      ` · ${formatCount(loreOrder.trend.tweet_count)} posts · ${loreOrder.anchorName}`,
    );
    loreSummon.append(prefix, link, suffix);
  } else {
    loreSummon.textContent = codex.has(creatureId)
      ? 'Filed in your codex. This feed has not called them back yet.'
      : 'The region is quiet. They are still in the atlas.';
  }
  const frame = sprites[creatureId]?.[0];
  const loreCtx = loreSprite.getContext('2d');
  if (loreCtx && frame) {
    loreCtx.imageSmoothingEnabled = false;
    loreCtx.clearRect(0, 0, 64, 64);
    loreCtx.drawImage(frame, 0, 0);
  }
  lore.hidden = false;
}

function closeLore(): void {
  lore.hidden = true;
}

function setStatus(mode: 'LIVE' | 'SNAPSHOT', age: string): void {
  statusEl.textContent = `${mode} · updated ${age}`;
  statusEl.title = 'Last published X trends. The page checks for updates every three minutes.';
  statusEl.classList.toggle('live', mode === 'LIVE');
  document.body.dataset.mode = mode;
}

function applyTrends(data: TrendFile): void {
  if (trendFile && trendFile.generated_at !== data.generated_at) {
    entities = [];
    cursor = 0;
    replayUntil = 0;
    clearTimeout(replayTimer);
  }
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

// Displace nearby encounters just enough to make each one selectable.
function drawEntities(now: number): void {
  const placed: Live[] = [];
  const size = Math.round(Math.min(104, Math.max(viewW < 650 ? 36 : 46, 27 * camera.s)));
  const spacing = size * 0.84;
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
    const lat = entity.order.lat;
    const lon = entity.order.lon;
    const [mx, my] = project(lat, lon);
    const ax = viewW / 2 + (mx - camera.cx) * camera.s;
    const ay = viewH / 2 + (my - camera.cy) * camera.s;
    let sx = ax,
      sy = ay;
    const near = placed.filter((e) => Math.abs(e.sx - ax) < size * 5 && Math.abs(e.sy - ay) < size * 5);
    for (let ring = 1; ring <= 4 && near.some((e) => Math.hypot(sx - e.sx, sy - e.sy) < spacing); ring++) {
      for (let k = 0; k < ring * 6; k++) {
        const angle = (k * Math.PI) / (3 * ring);
        sx = ax + Math.cos(angle) * size * ring;
        sy = ay + Math.sin(angle) * size * ring;
        if (sy < 104 || sy > viewH - 60 || sx < size / 2 || sx > viewW - size / 2) continue;
        if (near.every((e) => Math.hypot(sx - e.sx, sy - e.sy) >= spacing)) break;
      }
    }
    placed.push(entity);
    const frames = sprites[entity.order.creatureId];
    if (!frames) continue;
    const frame = frames[Math.abs(Math.floor((reduce ? 0 : now) / 315 + entity.seed)) % frames.length];

    const bounce =
      !reduce && now < entity.bounceUntil ? Math.sin(((entity.bounceUntil - now) / 700) * Math.PI) * 6 : 0;
    entity.sx = sx;
    entity.sy = sy - bounce;
    entity.size = size;
    if (sx < -90 || sy < -90 || sx > viewW + 90 || sy > viewH + 90) continue;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (Math.abs(sx - ax) + Math.abs(sy - ay) > size * 0.7) {
      ctx.strokeStyle = '#bbf6ff5c';
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }

    ctx.imageSmoothingEnabled = false;
    if (!reduce && glitch > 0.08) {
      ctx.drawImage(frame, sx - size / 2 + 4, sy - size / 2, size, size);
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(frame, sx - size / 2 - 4, sy - size / 2, size, size);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.drawImage(frame, entity.sx - size / 2, entity.sy - size / 2, size, size);
    ctx.restore();
    const mood = moodOf(entity.order.trend.tweet_count);

    if (!reduce && age < 1100) strokeRing(sx, entity.sy, (age / 1100) * size * (mood > 0.72 ? 1 : 0.7), '#3dfff2');
    if (entity.uid === selectedUid) strokeRing(sx, entity.sy, size * 0.64, '#ff89b8');
  }
}

function maybeBanter(now: number): void {
  if (now < nextBanter || entities.length < 2) return;
  nextBanter = now + 8000;
  const quiet = entities.filter((entity) => entity.lineUntil < now && entity.sx > 0 && entity.sx < viewW);
  if (quiet.length < 2) return;
  let bestA = quiet[0];
  let bestB = quiet[1];
  let best = Infinity;
  for (let i = 0; i < quiet.length; i++) {
    for (let j = i + 1; j < quiet.length; j++) {
      const dist = Math.hypot(quiet[i].sx - quiet[j].sx, quiet[i].sy - quiet[j].sy);
      if (dist < best && dist < 220 && quiet[i].order.creatureId !== quiet[j].order.creatureId) {
        best = dist;
        bestA = quiet[i];
        bestB = quiet[j];
      }
    }
  }
  if (best === Infinity) return;
  const otherName = CREATURE_BY_ID.get(bestB.order.creatureId)?.name ?? 'someone';
  const nameA = CREATURE_BY_ID.get(bestA.order.creatureId)?.name ?? 'someone';
  utter(bestA, quipFor(bestA.order, 'meet', `meet|${now}|a`, otherName), 5200);
  utter(bestB, quipFor(bestB.order, 'meet', `meet|${now}|b`, nameA), 5200);
  summonLog.unshift(`⟡ ${nameA} to ${otherName}, about ${bestA.order.trend.name}`);
  if (summonLog.length > 14) summonLog.length = 14;
  refreshTicker();
}

function syncBubbles(now: number): void {
  const speaking = entities.filter(
    (entity) => entity.line && entity.lineUntil > now && entity.sx > -20 && entity.sx < viewW + 20,
  );
  const visible = speaking
    .filter((e) => e.sy > 80 && e.sy < viewH - 40)
    .sort((a, b) => Number(b.uid === selectedUid) - Number(a.uid === selectedUid) || b.lineUntil - a.lineUntil)
    .slice(0, viewW < 800 ? 1 : 2);
  const keep = new Set(visible.map((e) => String(e.uid)));
  for (const node of [...bubbles.children]) if (!keep.has((node as HTMLElement).dataset.uid ?? '')) node.remove();
  for (const [index, entity] of visible.entries()) {
    let node = bubbles.querySelector<HTMLElement>(`[data-uid="${entity.uid}"]`);
    if (!node) {
      node = document.createElement('p');
      node.className = 'bubble';
      node.dataset.uid = String(entity.uid);
      bubbles.append(node);
    }
    const name = CREATURE_BY_ID.get(entity.order.creatureId)?.name ?? '';
    if (node.textContent !== entity.line) node.textContent = entity.line;
    if (node.dataset.speaker !== name) node.dataset.speaker = name;
    node.style.left = index === 0 ? '20px' : 'auto';
    node.style.right = index === 0 ? 'auto' : '20px';
  }
}

function frame(now: number): void {
  maintain(now);
  maybeBanter(now);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  earth.render(still ? Math.floor(now / 60000) * 60000 : now, new Date());
  ctx.imageSmoothingEnabled = false;
  const destW = Math.max(1, Math.round(MAP_W * camera.s));
  const destH = Math.max(1, Math.round(MAP_H * camera.s));
  const dx = Math.round(viewW / 2 - camera.cx * camera.s);
  const dy = Math.round(viewH / 2 - camera.cy * camera.s);
  ctx.clearRect(0, 0, viewW, viewH);
  ctx.fillStyle = '#080f24';
  ctx.fillRect(0, 0, viewW, viewH);
  ctx.drawImage(earth.canvas, dx, dy, destW, destH);
  drawEntities(now);
  syncBubbles(now);
  if (statEntities.textContent !== `${entities.length} on the map`)
    statEntities.textContent = `${entities.length} on the map`;
  canvas.dataset.cx = camera.cx.toFixed(2);
  canvas.dataset.cy = camera.cy.toFixed(2);
  canvas.dataset.cs = camera.s.toFixed(4);
  window.__xmythicHits = entities.map((entity) => ({
    id: entity.order.creatureId,
    name: CREATURE_BY_ID.get(entity.order.creatureId)?.name ?? '',
    x: entity.sx,
    y: entity.sy,
  }));
  requestAnimationFrame(frame);
}

function pick(sx: number, sy: number): Live | null {
  let best: Live | null = null;
  let bestDist = Infinity;
  for (const entity of entities) {
    const dist = Math.hypot(entity.sx - sx, entity.sy - sy);
    const limit = Math.max(23, entity.size * 0.6);
    if (dist <= limit && dist < bestDist) {
      best = entity;
      bestDist = dist;
    }
  }
  return best;
}

function dragThreshold(pointerType: string): number {
  return pointerType === 'touch' ? 8 : 5;
}

function localPoint(event: { clientX: number; clientY: number }): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function updateHover(point: { x: number; y: number }): void {
  if (canvas.classList.contains('dragging')) return;
  const hovered = pick(point.x, point.y);
  if (hovered) {
    canvas.classList.add('over-entity');
    hoverEl.hidden = false;
    hoverEl.textContent = [CREATURE_BY_ID.get(hovered.order.creatureId)?.name, hovered.order.anchorName].join(
      ' · ',
    );
    hoverEl.style.left = `${Math.max(4, Math.min(viewW - hoverEl.offsetWidth - 8, point.x + 14))}px`;
    hoverEl.style.top = `${point.y + 14}px`;
  } else {
    canvas.classList.remove('over-entity');
    hoverEl.hidden = true;
  }
}

function beginPinch(): void {
  const tracks = [...pointers.values()];
  if (tracks.length < 2) return;
  const distance = Math.hypot(tracks[0].x - tracks[1].x, tracks[0].y - tracks[1].y);
  pinch = { distance: Math.max(1, distance), scale: camera.s };
  for (const track of tracks) track.panning = true;
  canvas.classList.add('dragging');
  hoverEl.hidden = true;
}

canvas.addEventListener('pointerdown', (event) => {
  if (event.target !== canvas) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const point = localPoint(event);
  pointers.set(event.pointerId, {
    x: point.x,
    y: point.y,
    startX: point.x,
    startY: point.y,
    pointerType: event.pointerType,
    panning: false,
    loreWasOpen: !lore.hidden,
  });
  if (pointers.size === 2) beginPinch();
});

window.addEventListener('pointermove', (event) => {
  const track = pointers.get(event.pointerId);
  if (!track) return;
  const point = localPoint(event);
  const dx = point.x - track.x;
  const dy = point.y - track.y;
  track.x = point.x;
  track.y = point.y;
  if (pointers.size >= 2 && pinch) {
    const tracks = [...pointers.values()];
    const distance = Math.hypot(tracks[0].x - tracks[1].x, tracks[0].y - tracks[1].y);
    camera.s = pinch.scale * (distance / pinch.distance);
    clampCamera();
    return;
  }
  const travel = Math.hypot(point.x - track.startX, point.y - track.startY);
  if (!track.panning && travel >= dragThreshold(track.pointerType)) {
    track.panning = true;
    canvas.classList.add('dragging');
    canvas.classList.remove('over-entity');
    hoverEl.hidden = true;
    if (!canvas.hasPointerCapture(event.pointerId)) {
      canvas.setPointerCapture(event.pointerId);
    }
  }
  if (!track.panning) return;
  camera.cx -= dx / camera.s;
  camera.cy -= dy / camera.s;
  clampCamera();
});

canvas.addEventListener('pointermove', (event) => {
  if (event.target !== canvas || pointers.has(event.pointerId)) return;
  updateHover(localPoint(event));
});

canvas.addEventListener('pointerleave', () => {
  if (pointers.size === 0) {
    hoverEl.hidden = true;
    canvas.classList.remove('over-entity');
  }
});

function endPointer(event: PointerEvent): void {
  const track = pointers.get(event.pointerId);
  pointers.delete(event.pointerId);
  if (pointers.size < 2) pinch = null;
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  if (pointers.size === 0) canvas.classList.remove('dragging');
  if (!track || track.panning || event.type !== 'pointerup') return;
  if (event.target !== canvas) return;
  const hit = pick(track.startX, track.startY);
  if (hit) {
    hoverEl.hidden = true;
    canvas.classList.remove('over-entity');
    openLore(hit.order.creatureId, hit.order);
  } else if (track.loreWasOpen) closeLore();
  else updateHover(localPoint(event));
}

window.addEventListener('pointerup', endPointer);
window.addEventListener('pointercancel', endPointer);
canvas.addEventListener(
  'wheel',
  (event) => {
    if (event.target !== canvas) return;
    event.preventDefault();
    const point = localPoint(event);
    zoomAt(point.x, point.y, event.deltaY < 0 ? 1.12 : 1 / 1.12);
  },
  { passive: false },
);

document.querySelector('#btn-fit')?.addEventListener('click', fit);
document.querySelector('#btn-zoom-in')?.addEventListener('click', () => zoomAt(viewW / 2, viewH / 2, 1.25));
document.querySelector('#btn-zoom-out')?.addEventListener('click', () => zoomAt(viewW / 2, viewH / 2, 1 / 1.25));
document
  .querySelector('#btn-bestiary')
  ?.addEventListener('click', () => (bestiary.hidden ? openBestiary() : closeBestiary()));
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
bestiaryState.addEventListener('change', renderBestiary);
document.querySelector('#lore-again')?.addEventListener('click', () => {
  if (loreCreatureId) openLore(loreCreatureId, loreOrder, 'say');
});
document.querySelector('#lore-share')?.addEventListener('click', async (event) => {
  if (!loreCreatureId) return;
  const url = new URL(location.href);
  url.hash = `lore/${loreCreatureId}`;
  history.replaceState(null, '', url);
  const button = event.currentTarget as HTMLButtonElement;
  try {
    await navigator.clipboard.writeText(url.toString());
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Link set';
  }
  window.setTimeout(() => {
    button.textContent = 'Copy link';
  }, 1600);
});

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
  else if (event.key === '[' || event.key === 'ArrowLeft') cycleEntity(-1);
  else if (event.key === ']' || event.key === 'ArrowRight') cycleEntity(1);
  else if (event.key === 'Enter') {
    const current = entities.find((entity) => entity.uid === selectedUid);
    if (current) openLore(current.order.creatureId, current.order, 'pet');
  }
});

function visibleEntities(): Live[] {
  return entities.filter(
    (entity) => entity.sx > 24 && entity.sx < viewW - 24 && entity.sy > 80 && entity.sy < viewH - 48,
  );
}

function cycleEntity(direction: number): void {
  const list = visibleEntities();
  if (!list.length) return;
  const found = list.findIndex((entity) => entity.uid === selectedUid);
  const index = found < 0 ? 0 : found;
  const next = list[(index + direction + list.length) % list.length];
  selectedUid = next.uid;
  openLore(next.order.creatureId, next.order, 'none');
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char,
  );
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

paintCodex();
resize();
function travel(lat: number, lon: number): void {
  const [cx, cy] = project(lat, lon);
  const scale = Math.min(viewW / 105, viewH / 100) / 2;
  Object.assign(camera, { cx, cy, s: scale });
  clampCamera();
}
const travelMenu = must(document.querySelector<HTMLSelectElement>('#travel'), 'travel');
travelMenu.addEventListener('change', () => {
  const value = travelMenu.value;
  if (!value) return;
  if (value === 'world') fit();
  else {
    const [lat, lon] = value.split(',').map(Number);
    travel(lat, lon);
  }
  travelMenu.value = '';
});
if (viewH > viewW * 1.18) travel(19, 111);
window.addEventListener('hashchange', applyHash);
void refreshTrends().then(() => {
  applyHash();
  document.body.dataset.ready = '1';
});
window.setInterval(() => void refreshTrends(), 180_000);
requestAnimationFrame(frame);
