import { pal } from './pixlib.mjs';

const dyOf = (t) => [0, -1, 1][t];

function eye(p, x, y) {
  p.p(x, y, '7');
  p.p(x + 1, y, '1');
}

function sigil(p, x, y, t) {
  p.p(x, y, '6');
  p.p(x + (t === 1 ? -1 : 1), y, '6');
  if (t !== 2) p.p(x, y + 1, '6');
}

export const pacific = [
  {
    id: 'bunyip',
    palette: pal('#07140e', '#1d3a28', '#3f6b42', '#c8e2a4', '#0e2418', '#e8ff8a', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const jaw = [0, 2, 1][t];
      p.ellipse(16, 18 + dy, 10, 5, '2');
      p.ellipse(16, 20 + dy, 7, 2.4, '3');
      p.ellipse(24, 15 + dy, 4, 3, '2');
      p.poly(
        [
          [22, 16 + dy],
          [30, 18 + dy + jaw],
          [22, 20 + dy],
        ],
        '1',
      );
      p.line(24, 17 + dy, 29, 18 + dy + jaw, '5');
      eye(p, 25, 14 + dy);
      p.ellipse(8, 22 + dy, 3, 1.4, '1');
      p.ellipse(22, 23 + dy, 3, 1.3, '1');
      p.p(12, 16 + dy, '1');
      p.p(15, 15 + dy, '1');
      p.p(18, 16 + dy, '1');
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'rainbow-serpent',
    palette: pal('#140818', '#7c2d12', '#f97316', '#fde047', '#22c55e', '#38bdf8', '#ff2bd6'),
    draw(p, t) {
      const bands = ['2', '3', '4', '5'];
      for (let i = 0; i < 18; i++) {
        const x = 4 + i * 1.4;
        const y = 16 + Math.sin(i * 0.55 + t * 0.9) * 6;
        p.ellipse(x, y, 2.1, 1.7, bands[(i + t) % 4]);
      }
      p.ellipse(28, 16 + Math.sin(18 * 0.55 + t) * 3, 3, 2.4, '3');
      eye(p, 28, 15);
      p.poly(
        [
          [27, 12],
          [30, 8 + t],
          [31, 14],
        ],
        '5',
      );
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'taniwha',
    palette: pal('#061018', '#134e4a', '#14b8a6', '#ccfbf1', '#fbbf24', '#0f766e', '#3dfff2'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(6, 24, 12, 12 + wave, 22, 18 - wave, '2', 2.4);
      p.curve(20, 18, 28, 10, 30, 20 + wave, '2', 1.6);
      p.ellipse(8, 22, 3.4, 2.6, '3');
      p.poly(
        [
          [6, 20],
          [2, 18 + wave],
          [6, 24],
        ],
        '1',
      );
      eye(p, 7, 21);
      p.line(4, 23, 1, 25, '4');
      p.ellipse(28, 16, 2, 2, '4');
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'moo',
    palette: pal('#10180c', '#3f6212', '#84cc16', '#ecfccb', '#14532d', '#facc15', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const tail = [0, 2, -2][t];
      p.ellipse(18, 18 + dy, 7, 3, '2');
      p.ellipse(26, 16 + dy, 3, 2.2, '3');
      eye(p, 26, 15 + dy);
      p.curve(12, 18 + dy, 6, 14 + tail, 3, 22 + tail, '4', 1.2);
      for (let i = 0; i < 4; i++) {
        p.line(14 + i * 3, 15 + dy, 15 + i * 3, 12 + dy - (i % 2), '1');
      }
      p.thick(14, 20 + dy, 12, 26, '2', 0.7);
      p.thick(20, 20 + dy, 22, 26, '2', 0.7);
      sigil(p, 18, 18 + dy, t);
    },
  },
];
