import { pal } from './pixlib.mjs';

// Six custom pigments plus shared ink and highlights. Strokes and arcs take
// the color and radius first, followed by coordinate pairs on the 64px grid.
export function cutout(id, colors, paint) {
  const palette = pal('#120f28', ...colors.split(' ').map((hex) => '#' + hex), '#fffbee');
  function draw(p, t) {
    function fill(c, ...xy) {
      const pts = [];
      for (let i = 0; i < xy.length; i += 2) pts.push([xy[i], xy[i + 1]]);
      p.poly(pts, String(c));
    }
    function stroke(c, r, ...xy) {
      for (let i = 2; i < xy.length; i += 2) {
        if (r === 0) p.line(xy[i - 2], xy[i - 1], xy[i], xy[i + 1], String(c));
        else p.thick(xy[i - 2], xy[i - 1], xy[i], xy[i + 1], String(c), r);
      }
    }
    const arc = (c, r, x, y, a, b, u, v) => p.curve(x, y, a, b, u, v, String(c), r);
    const oval = (c, x, y, r, h = r) => p.ellipse(x, y, r, h, String(c));
    const eye = (x, y, c = 5, r) => {
      if (r === undefined) {
        oval('o', x, y, 3.2);
        oval(c, x, y, 1.85, 2);
        p.p(x - 1, y - 2, '7');
      } else {
        oval('o', x, y, r + 1, r);
        oval(c, x, y, r - 1);
        p.p(x - 1, y - 1, '7');
      }
    };
    const glint = (x, y, c = 6, r = 2) => {
      stroke(c, 0, x, y - r - 1, x, y + r + 1);
      stroke(c, 0, x - r, y, x + r, y);
      p.p(x, y, '7');
    };
    paint({ fill, stroke, arc, oval, eye, glint, beat: [0, -1, 1][t] });
  }
  return { id, palette, draw };
}
