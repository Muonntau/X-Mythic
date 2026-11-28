import { SPRITES } from './data/sprites';

const ORDER = '.o1234567';

export function prerenderSprites(): Record<string, HTMLCanvasElement[]> {
  const cache: Record<string, HTMLCanvasElement[]> = {};
  for (const [id, sprite] of Object.entries(SPRITES)) {
    cache[id] = sprite.frames.map((rows) => {
      const canvas = document.createElement('canvas');
      canvas.width = sprite.w;
      canvas.height = sprite.h;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error(`Could not draw ${id}`);
      const img = ctx.createImageData(sprite.w, sprite.h);
      for (let y = 0; y < sprite.h; y++) {
        const row = rows[y] ?? '';
        for (let x = 0; x < sprite.w; x++) {
          const index = ORDER.indexOf(row[x] ?? '.');
          if (index <= 0) continue;
          const hex = sprite.palette[index] ?? '#ff00ff';
          const offset = (y * sprite.w + x) * 4;
          img.data[offset] = Number.parseInt(hex.slice(1, 3), 16);
          img.data[offset + 1] = Number.parseInt(hex.slice(3, 5), 16);
          img.data[offset + 2] = Number.parseInt(hex.slice(5, 7), 16);
          img.data[offset + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return canvas;
    });
  }
  return cache;
}
