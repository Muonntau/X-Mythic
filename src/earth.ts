import earthData from './data/earth.json';

export const MAP_W = earthData.w;
export const MAP_H = earthData.h;

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type RGB = [number, number, number];

const BIOME_DAY: RGB[] = [
  [214, 228, 238],
  [154, 176, 168],
  [212, 176, 96],
  [168, 176, 72],
  [36, 122, 78],
  [46, 118, 72],
  [112, 146, 78],
];
const BIOME_NIGHT: RGB[] = [
  [28, 36, 52],
  [16, 28, 32],
  [42, 32, 22],
  [18, 28, 16],
  [6, 22, 16],
  [8, 24, 18],
  [14, 26, 16],
];

const CITIES: { lat: number; lon: number; w: number }[] = [
  { lat: 35.68, lon: 139.69, w: 3 }, { lat: 34.69, lon: 135.5, w: 2 }, { lat: 43.06, lon: 141.35, w: 1 },
  { lat: 37.57, lon: 126.98, w: 3 }, { lat: 35.18, lon: 129.08, w: 1 },
  { lat: 39.9, lon: 116.4, w: 3 }, { lat: 31.23, lon: 121.47, w: 3 }, { lat: 22.3, lon: 114.17, w: 2 },
  { lat: 25.03, lon: 121.57, w: 2 }, { lat: 14.6, lon: 120.98, w: 3 }, { lat: -6.21, lon: 106.85, w: 3 },
  { lat: 13.75, lon: 100.5, w: 3 }, { lat: 1.35, lon: 103.82, w: 2 }, { lat: 10.82, lon: 106.63, w: 2 },
  { lat: 28.61, lon: 77.21, w: 3 }, { lat: 19.08, lon: 72.88, w: 3 }, { lat: 22.57, lon: 88.36, w: 2 },
  { lat: 24.86, lon: 67.01, w: 2 }, { lat: 23.81, lon: 90.41, w: 2 },
  { lat: 25.2, lon: 55.27, w: 2 }, { lat: 24.71, lon: 46.68, w: 2 }, { lat: 35.69, lon: 51.39, w: 2 },
  { lat: 41.01, lon: 28.96, w: 3 }, { lat: 55.76, lon: 37.62, w: 3 }, { lat: 59.93, lon: 30.34, w: 2 },
  { lat: 30.04, lon: 31.24, w: 3 }, { lat: 6.52, lon: 3.38, w: 3 }, { lat: -1.29, lon: 36.82, w: 2 },
  { lat: -26.2, lon: 28.05, w: 2 }, { lat: -33.92, lon: 18.42, w: 1 }, { lat: 33.57, lon: -7.59, w: 1 },
  { lat: 51.51, lon: -0.13, w: 3 }, { lat: 48.86, lon: 2.35, w: 3 }, { lat: 52.52, lon: 13.41, w: 2 },
  { lat: 40.42, lon: -3.7, w: 2 }, { lat: 41.9, lon: 12.5, w: 2 }, { lat: 52.23, lon: 21.01, w: 1 },
  { lat: 50.08, lon: 14.44, w: 1 }, { lat: 59.33, lon: 18.07, w: 1 }, { lat: 60.17, lon: 24.94, w: 1 },
  { lat: 40.71, lon: -74.01, w: 3 }, { lat: 34.05, lon: -118.24, w: 3 }, { lat: 41.88, lon: -87.63, w: 2 },
  { lat: 19.43, lon: -99.13, w: 3 }, { lat: -23.55, lon: -46.63, w: 3 }, { lat: -22.91, lon: -43.17, w: 2 },
  { lat: -34.6, lon: -58.38, w: 3 }, { lat: -12.05, lon: -77.04, w: 2 },
  { lat: -33.87, lon: 151.21, w: 2 }, { lat: -37.81, lon: 144.96, w: 2 }, { lat: -36.85, lon: 174.76, w: 1 },
  { lat: 49.28, lon: -123.12, w: 1 }, { lat: 43.65, lon: -79.38, w: 2 }, { lat: 21.31, lon: -157.86, w: 1 },
  { lat: 64.15, lon: -21.94, w: 1 }, { lat: -26.2, lon: 28.04, w: 1 },
];

function decodeDist(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function biomeAt(lat: number, lon: number): number {
  const a = Math.abs(lat);
  if (a > 72) return 0;
  if (a > 60) return 1;
  if (lat > 14 && lat < 32 && lon > -16 && lon < 35) return 2;
  if (lat > 14 && lat < 34 && lon > 35 && lon < 60) return 2;
  if (lat > 36 && lat < 48 && lon > 78 && lon < 112) return 2;
  if (lat > 24 && lat < 36 && lon > -118 && lon < -104) return 2;
  if (lat < -20 && lat > -34 && lon > 118 && lon < 146) return 2;
  if (lat < -22 && lat > -30 && lon > 16 && lon < 26) return 2;
  if (lat < -18 && lat > -28 && lon > -72 && lon < -68) return 2;
  if (a < 9) return 4;
  if (a < 18) return 3;
  if (a < 34) return 6;
  return 5;
}

export function sunPosition(date: Date): { decl: number; lon: number } {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86_400_000;
  const decl = -23.44 * Math.cos((2 * Math.PI * (day + 10)) / 365);
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  return { decl, lon: ((12 - hours) * 15 + 540) % 360 - 180 };
}

export function project(lat: number, lon: number): [number, number] {
  const x = ((lon + 180) / 360) * MAP_W;
  const y = ((90 - lat) / 180) * MAP_H;
  return [x, y];
}

function mix(a: RGB, b: RGB, t: number): RGB {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function oceanDay(depth: number): RGB {
  if (depth < 3) return [32, 150, 168];
  if (depth < 8) return [18, 78, 156];
  if (depth < 16) return [12, 46, 120];
  return [7, 22, 72];
}

function oceanNight(depth: number): RGB {
  if (depth < 3) return [8, 22, 48];
  if (depth < 8) return [6, 14, 36];
  return [4, 8, 24];
}

export class EarthMap {
  readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly dist: Uint8Array;
  private readonly coast: Uint8Array;
  private readonly biome: Uint8Array;
  private readonly image: ImageData;
  private readonly light = new Uint8Array(MAP_W * MAP_H);
  private readonly cities: { x: number; y: number; w: number; phase: number }[];
  private readonly clouds: { x: number; y: number; rx: number; ry: number; speed: number }[];

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = MAP_W;
    this.canvas.height = MAP_H;
    const ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Could not create the earth canvas');
    this.ctx = ctx;
    this.image = ctx.createImageData(MAP_W, MAP_H);
    this.dist = decodeDist(earthData.dist);
    if (this.dist.length !== MAP_W * MAP_H) throw new Error('Earth grid size does not match');
    this.coast = new Uint8Array(this.dist.length);
    this.biome = new Uint8Array(this.dist.length);
    for (let y = 0; y < MAP_H; y++) {
      const lat = 90 - ((y + 0.5) / MAP_H) * 180;
      for (let x = 0; x < MAP_W; x++) {
        const i = y * MAP_W + x;
        const lon = ((x + 0.5) / MAP_W) * 360 - 180;
        if (this.dist[i] === 0) this.biome[i] = biomeAt(lat, lon);
        if (this.dist[i] === 0) {
          const water =
            (x > 0 && this.dist[i - 1] > 0) ||
            (x < MAP_W - 1 && this.dist[i + 1] > 0) ||
            (y > 0 && this.dist[i - MAP_W] > 0) ||
            (y < MAP_H - 1 && this.dist[i + MAP_W] > 0);
          if (water) this.coast[i] = 1;
        }
      }
    }
    this.cities = CITIES.map((city, index) => {
      const [x, y] = project(city.lat, city.lon);
      return { x: Math.round(x), y: Math.round(y), w: city.w, phase: index * 17 };
    });
    this.clouds = Array.from({ length: 16 }, (_, i) => ({
      x: (i * 97) % MAP_W,
      y: 30 + ((i * 53) % (MAP_H - 70)),
      rx: 18 + (i % 5) * 8,
      ry: 6 + (i % 3) * 3,
      speed: 4 + (i % 4) * 1.6,
    }));
  }

  render(now: number, date: Date): void {
    const { decl, lon: sunLon } = sunPosition(date);
    const delta = (decl * Math.PI) / 180;
    const sinD = Math.sin(delta);
    const cosD = Math.cos(delta);
    const rowA = new Float32Array(MAP_H);
    const rowB = new Float32Array(MAP_H);
    for (let y = 0; y < MAP_H; y++) {
      const lat = 90 - ((y + 0.5) / MAP_H) * 180;
      const phi = (lat * Math.PI) / 180;
      rowA[y] = Math.sin(phi) * sinD;
      rowB[y] = Math.cos(phi) * cosD;
    }
    const cosHa = new Float32Array(MAP_W);
    for (let x = 0; x < MAP_W; x++) {
      const lon = ((x + 0.5) / MAP_W) * 360 - 180;
      cosHa[x] = Math.cos(((lon - sunLon) * Math.PI) / 180);
    }
    const frame = Math.floor(now / 140);
    const data = this.image.data;
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const i = y * MAP_W + x;
        const zen = rowA[y] + rowB[y] * cosHa[x];
        const dither = BAYER[y & 3][x & 3] / 16;
        const dayness = (zen + 0.18) / 1.2;
        let band = 0;
        if (dayness > 0.78) band = 3;
        else if (dayness > 0.5 + dither * 0.12) band = 2;
        else if (dayness > 0.22 + dither * 0.18) band = 1;
        const t = band / 3;
        this.light[i] = band * 85;
        const depth = this.dist[i];
        let rgb: RGB;
        if (depth === 0) {
          const b = this.biome[i];
          rgb = mix(BIOME_NIGHT[b], BIOME_DAY[b], t);
          if (this.coast[i]) {
            const shore: RGB = t > 0.4 ? [120, 245, 214] : [28, 90, 110];
            rgb = mix(rgb, shore, 0.72);
          }
        } else {
          rgb = mix(oceanNight(depth), oceanDay(depth), t);
          if ((x * 3 + y * 5 + frame) % 29 === 0) {
            rgb = [rgb[0] + 18, rgb[1] + 28, rgb[2] + 36];
          }
          if (x % 60 === 0 || y % 60 === 0) {
            rgb = [rgb[0] * 0.82, rgb[1] * 0.86, rgb[2] * 0.9];
          }
        }
        const o = i * 4;
        data[o] = rgb[0];
        data[o + 1] = rgb[1];
        data[o + 2] = rgb[2];
        data[o + 3] = 255;
      }
    }
    this.paintClouds(now);
    this.paintCities(frame);
    this.paintAurora(now);
    this.ctx.putImageData(this.image, 0, 0);
  }

  private paintClouds(now: number): void {
    const data = this.image.data;
    for (const cloud of this.clouds) {
      const cx = (cloud.x + now * 0.004 * cloud.speed) % (MAP_W + cloud.rx * 2);
      const x0 = Math.max(0, Math.floor(cx - cloud.rx));
      const x1 = Math.min(MAP_W - 1, Math.ceil(cx + cloud.rx));
      const y0 = Math.max(0, Math.floor(cloud.y - cloud.ry));
      const y1 = Math.min(MAP_H - 1, Math.ceil(cloud.y + cloud.ry));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const nx = (x - cx) / cloud.rx;
          const ny = (y - cloud.y) / cloud.ry;
          if (nx * nx + ny * ny > 1) continue;
          if ((x + y + cloud.x) % 3 === 0) continue;
          const i = y * MAP_W + x;
          const day = this.light[i] / 255;
          const lift = 40 + day * 150;
          const o = i * 4;
          data[o] = Math.min(255, data[o] + lift);
          data[o + 1] = Math.min(255, data[o + 1] + lift);
          data[o + 2] = Math.min(255, data[o + 2] + lift * 0.92);
        }
      }
    }
  }

  private paintCities(frame: number): void {
    const data = this.image.data;
    for (const city of this.cities) {
      for (let dy = -city.w; dy <= city.w; dy++) {
        for (let dx = -city.w; dx <= city.w; dx++) {
          const x = city.x + dx;
          const y = city.y + dy;
          if (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H) continue;
          const i = y * MAP_W + x;
          if (this.dist[i] !== 0 || this.light[i] > 90) continue;
          const twinkle = (frame + city.phase + dx * 3 + dy) % 7 === 0 ? 1 : 0.55;
          const hot = (city.w - Math.max(Math.abs(dx), Math.abs(dy)) + 1) * 48 * twinkle;
          const o = i * 4;
          data[o] = Math.min(255, data[o] + hot);
          data[o + 1] = Math.min(255, data[o + 1] + hot * 0.82);
          data[o + 2] = Math.min(255, data[o + 2] + hot * 0.35);
        }
      }
    }
  }

  private paintAurora(now: number): void {
    const data = this.image.data;
    for (let x = 0; x < MAP_W; x++) {
      const curtain = Math.sin(x * 0.09 + now * 0.0007);
      if (curtain < 0.2) continue;
      for (const sign of [1, -1]) {
        const lat = sign * (70 + curtain * 7 + Math.sin(x * 0.23 + now * 0.0012) * 2);
        const yBase = Math.round(((90 - lat) / 180) * MAP_H);
        const height = 4 + Math.floor(curtain * 12);
        for (let dy = 0; dy < height; dy++) {
          const yy = yBase + dy * sign;
          if (yy < 0 || yy >= MAP_H) continue;
          const i = yy * MAP_W + x;
          if (this.light[i] > 110) continue;
          if ((x + dy * 2) % 3 === 0) continue;
          const magenta = (x + dy + Math.floor(now / 180)) % 6 === 0;
          const fade = 1 - dy / height;
          const o = i * 4;
          if (magenta) {
            data[o] = Math.min(255, data[o] + 120 * fade);
            data[o + 2] = Math.min(255, data[o + 2] + 90 * fade);
          } else {
            data[o + 1] = Math.min(255, data[o + 1] + 140 * fade);
            data[o + 2] = Math.min(255, data[o + 2] + 60 * fade);
          }
        }
      }
    }
  }
}
