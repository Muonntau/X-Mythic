/**
 * Rasterize Natural Earth 1:110m land (via the world-atlas TopoJSON,
 * which redistributes the public-domain Natural Earth coastline) into a
 * low-resolution equirectangular grid.
 *
 * Output: src/data/earth.json
 *   { w, h, dist } where dist is base64 of one byte per cell.
 *   0 = land. 1+ = chamfer distance to the nearest land pixel (water depth).
 */
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { merge } from 'topojson-client';

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'src/data/earth.json');

const W = 720;
const H = 360;

const topology = require('world-atlas/countries-110m.json');
const land = merge(topology, topology.objects.countries.geometries);

const mask = new Uint8Array(W * H);

function paintPolygon(points, value) {
  if (points.length < 3) return;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [, y] of points) {
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  minY = Math.max(0, Math.floor(minY));
  maxY = Math.min(H - 1, Math.ceil(maxY));
  for (let y = minY; y <= maxY; y++) {
    const scan = y + 0.5;
    const xs = [];
    for (let i = 0; i < points.length; i++) {
      const [x0, y0] = points[i];
      const [x1, y1] = points[(i + 1) % points.length];
      if (y0 === y1) continue;
      if (scan < Math.min(y0, y1) || scan >= Math.max(y0, y1)) continue;
      const t = (scan - y0) / (y1 - y0);
      xs.push(x0 + t * (x1 - x0));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      let xStart = Math.max(0, Math.ceil(xs[i] - 1e-6));
      let xEnd = Math.min(W - 1, Math.floor(xs[i + 1] - 1e-6));
      for (let x = xStart; x <= xEnd; x++) mask[y * W + x] = value;
    }
  }
}

function projectRing(ring) {
  const parts = [];
  let current = [];
  let prevX = null;
  for (const coord of ring) {
    const lon = coord[0];
    const lat = coord[1];
    const x = ((lon + 180) / 360) * W;
    const y = ((90 - lat) / 180) * H;
    if (prevX !== null && Math.abs(x - prevX) > W * 0.5) {
      if (current.length > 2) parts.push(current);
      current = [];
    }
    current.push([x, y]);
    prevX = x;
  }
  if (current.length > 2) parts.push(current);
  return parts;
}

function paintGeometry(geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  for (const polygon of polygons) {
    for (const part of projectRing(polygon[0])) paintPolygon(part, 1);
    for (let h = 1; h < polygon.length; h++) {
      for (const part of projectRing(polygon[h])) paintPolygon(part, 0);
    }
  }
}

paintGeometry(land);

const dist = new Uint8Array(W * H);
dist.fill(255);
for (let i = 0; i < mask.length; i++) if (mask[i]) dist[i] = 0;

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    let d = dist[i];
    if (x > 0) d = Math.min(d, dist[i - 1] + 1);
    if (y > 0) d = Math.min(d, dist[i - W] + 1);
    if (x > 0 && y > 0) d = Math.min(d, dist[i - W - 1] + 1);
    if (x < W - 1 && y > 0) d = Math.min(d, dist[i - W + 1] + 1);
    dist[i] = d;
  }
}
for (let y = H - 1; y >= 0; y--) {
  for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x;
    let d = dist[i];
    if (x < W - 1) d = Math.min(d, dist[i + 1] + 1);
    if (y < H - 1) d = Math.min(d, dist[i + W] + 1);
    if (x < W - 1 && y < H - 1) d = Math.min(d, dist[i + W + 1] + 1);
    if (x > 0 && y < H - 1) d = Math.min(d, dist[i + W - 1] + 1);
    dist[i] = d > 48 ? 48 : d;
  }
}

function cell(lat, lon) {
  const x = Math.max(0, Math.min(W - 1, Math.floor(((lon + 180) / 360) * W)));
  const y = Math.max(0, Math.min(H - 1, Math.floor(((90 - lat) / 180) * H)));
  return dist[y * W + x] === 0;
}

const probes = [
  ['Congo basin', 0, 20, true],
  ['Sahara', 25, 10, true],
  ['Kansas', 39, -98, true],
  ['Amazon', -3, -60, true],
  ['Honshu', 36, 138, true],
  ['Scotland', 57, -4, true],
  ['Australia', -25, 134, true],
  ['North Island', -39, 176, true],
  ['Giza', 30, 31, true],
  ['Deccan', 22, 79, true],
  ['Antarctica', -78, 0, true],
  ['Greenland', 72, -40, true],
  ['Iberia', 40, -4, true],
  ['Mid Atlantic', 30, -40, false],
  ['Mid Pacific', 0, -150, false],
  ['South Indian Ocean', -40, 80, false],
];
const failures = [];
for (const [name, lat, lon, expectLand] of probes) {
  if (cell(lat, lon) !== expectLand) failures.push(`${name} (${lat},${lon}) expected ${expectLand ? 'land' : 'water'}`);
}
const thumbH = 36;
const thumbW = 72;
let thumb = '';
for (let ty = 0; ty < thumbH; ty++) {
  for (let tx = 0; tx < thumbW; tx++) {
    const sx = Math.floor((tx + 0.5) * (W / thumbW));
    const sy = Math.floor((ty + 0.5) * (H / thumbH));
    thumb += dist[sy * W + sx] === 0 ? '#' : '.';
  }
  thumb += '\n';
}
console.log(thumb);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

let landPixels = 0;
for (let i = 0; i < dist.length; i++) if (dist[i] === 0) landPixels += 1;
const ratio = landPixels / dist.length;
if (ratio < 0.2 || ratio > 0.45) {
  console.error(`land ratio ${ratio.toFixed(3)} looks wrong`);
  process.exit(1);
}

const payload = {
  w: W,
  h: H,
  source: 'Natural Earth 1:110m via world-atlas countries-110m (public domain)',
  dist: Buffer.from(dist).toString('base64'),
};
writeFileSync(OUT, JSON.stringify(payload));
console.log(`wrote ${OUT} ${W}x${H} land ${(ratio * 100).toFixed(1)}%`);
