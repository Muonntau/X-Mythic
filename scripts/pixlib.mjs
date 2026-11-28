/** 32×32 palette canvas used to hand-place every Nanogramic sprite. */

export const W = 32;
export const H = 32;
const ORDER = ['.', 'o', '1', '2', '3', '4', '5', '6', '7'];

export class Pix {
  constructor() {
    this.g = Array.from({ length: H }, () => Array(W).fill('.'));
  }

  p(x, y, c) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (c === '.' || c === ' ') return;
    if (ix < 0 || iy < 0 || ix >= W || iy >= H) return;
    this.g[iy][ix] = c;
  }

  ellipse(cx, cy, rx, ry, c) {
    if (rx <= 0 || ry <= 0) return;
    const y0 = Math.floor(cy - ry);
    const y1 = Math.ceil(cy + ry);
    for (let y = y0; y <= y1; y++) {
      const ny = (y + 0.5 - cy) / ry;
      if (ny < -1 || ny > 1) continue;
      const xx = rx * Math.sqrt(Math.max(0, 1 - ny * ny));
      const x0 = Math.ceil(cx - xx);
      const x1 = Math.floor(cx + xx);
      for (let x = x0; x <= x1; x++) this.p(x, y, c);
    }
  }

  line(x0, y0, x1, y1, c) {
    let ix0 = Math.round(x0);
    let iy0 = Math.round(y0);
    const ix1 = Math.round(x1);
    const iy1 = Math.round(y1);
    const dx = Math.abs(ix1 - ix0);
    const dy = Math.abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      this.p(ix0, iy0, c);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        ix0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  thick(x0, y0, x1, y1, c, r = 1) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      this.ellipse(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, r, r, c);
    }
  }

  curve(x0, y0, cx, cy, x1, y1, c, r = 1) {
    const steps = 14;
    let px = x0;
    let py = y0;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      this.thick(px, py, x, y, c, r);
      px = x;
      py = y;
    }
  }

  poly(pts, c) {
    if (pts.length < 3) return;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [, y] of pts) {
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    for (let y = Math.floor(minY); y <= Math.ceil(maxY); y++) {
      const scan = y + 0.5;
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        if (y0 === y1) continue;
        const ymin = Math.min(y0, y1);
        const ymax = Math.max(y0, y1);
        if (scan < ymin || scan >= ymax) continue;
        const t = (scan - y0) / (y1 - y0);
        xs.push(x0 + t * (x1 - x0));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        for (let x = Math.ceil(xs[i]); x <= Math.floor(xs[i + 1]); x++) this.p(x, y, c);
      }
    }
  }

  stamp(ascii, ox = 0, oy = 0) {
    let rows = ascii.replace(/^\n/, '').replace(/\n$/, '').split('\n');
    const indents = rows.filter((row) => row.trim()).map((row) => row.match(/^ */)?.[0].length ?? 0);
    const cut = indents.length ? Math.min(...indents) : 0;
    rows = rows.map((row) => row.slice(cut));
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (!ch || ch === ' ' || ch === '.') continue;
        this.p(ox + x, oy + y, ch);
      }
    }
  }

  shade() {
    const copy = this.g.map((row) => row.slice());
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const c = copy[y][x];
        if (c !== '2') continue;
        const above = y > 0 ? copy[y - 1][x] : '.';
        if (above === '.' || above === '3') this.g[y][x] = '3';
      }
    }
  }

  outline() {
    const copy = this.g.map((row) => row.slice());
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (copy[y][x] !== '.') continue;
        let touch = false;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          if (copy[ny][nx] !== '.') touch = true;
        }
        if (touch) this.g[y][x] = 'o';
      }
    }
  }

  rows() {
    return this.g.map((row) => row.join(''));
  }

  counts() {
    const n = {};
    for (const row of this.g) {
      for (const ch of row) n[ch] = (n[ch] || 0) + 1;
    }
    return n;
  }
}

export function pal(outline, shadow, main, light, warm, hot, neon, eye = '#f4f7ff') {
  return ['#00000000', outline, shadow, main, light, warm, hot, neon, eye];
}

export function bakeFrames(draw) {
  const frames = [];
  for (let t = 0; t < 3; t++) {
    const pix = new Pix();
    draw(pix, t);
    pix.shade();
    pix.outline();
    frames.push(pix.rows());
  }
  return frames;
}

export function indexOf(ch) {
  return ORDER.indexOf(ch);
}

export { ORDER };
