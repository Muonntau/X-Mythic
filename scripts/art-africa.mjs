import { pal } from './pixlib.mjs';

const dyOf = (t) => [0, -1, 1][t];
const flapOf = (t) => [0, -3, 2][t];

function eye(p, x, y) {
  p.p(x, y, '7');
  p.p(x + 1, y, '1');
}

function sigil(p, x, y, t) {
  p.p(x, y, '6');
  p.p(x + (t === 1 ? -1 : 1), y, '6');
  if (t !== 2) p.p(x, y + 1, '6');
}

export const africa = [
  {
    id: 'anansi',
    palette: pal('#1c1008', '#44403c', '#78716c', '#fdba74', '#292524', '#fbbf24', '#d6ff3f'),
    draw(p, t) {
      p.ellipse(16, 18, 4, 5, '2');
      p.ellipse(16, 12, 2.4, 2, '3');
      eye(p, 15, 12);
      p.p(16, 14, '5');
      for (let i = 0; i < 8; i++) {
        const side = i < 4 ? -1 : 1;
        const k = i % 4;
        const y = 14 + k * 2;
        const wobble = Math.sin(t * 1.2 + i) * 2;
        p.line(16, y, 16 + side * (8 + wobble), y + 4 + (t === 1 ? 1 : 0), '1');
      }
      sigil(p, 16, 18, t);
    },
  },
  {
    id: 'mami-wata',
    palette: pal('#1a0830', '#6d28d9', '#e9d5ff', '#faf5ff', '#f59e0b', '#22c55e', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const coil = [0, 2, -2][t];
      p.ellipse(16, 10 + dy, 3, 3, '3');
      p.curve(13, 8 + dy, 8, 12, 12, 18 + dy, '1', 0.55);
      p.curve(19, 8 + dy, 24, 12, 20, 16 + dy, '1', 0.55);
      eye(p, 15, 10 + dy);
      p.ellipse(16, 16 + dy, 3.2, 3, '2');
      p.ellipse(16, 8 + dy, 1.4, 0.7, '4');
      p.curve(16, 18 + dy, 8, 22 + coil, 14, 30, '5', 1.5);
      p.curve(14, 28, 22, 24 - coil, 28, 28, '4', 1);
      p.ellipse(28, 27, 1.6, 1.2, '5');
      eye(p, 27, 26);
      sigil(p, 16, 15 + dy, t);
    },
  },
  {
    id: 'adze',
    palette: pal('#140818', '#4a044e', '#d946ef', '#fae8ff', '#fef08a', '#facc15', '#d6ff3f'),
    draw(p, t) {
      const glow = [1.6, 2.4, 1.2][t];
      p.ellipse(16, 18, glow + 1.5, glow + 0.8, '5');
      p.ellipse(16, 18, glow, glow * 0.5, '3');
      p.ellipse(20, 16, 2, 1.6, '2');
      eye(p, 20, 16);
      p.line(14, 16, 4, 10 + t, '4');
      p.line(14, 18, 5, 20 - t, '4');
      p.line(14, 15, 6, 8, '3');
      p.line(18, 14, 26, 8 + t, '4');
      p.p(6, 10 + t, '7');
      sigil(p, 16, 18, t);
    },
  },
  {
    id: 'ninki-nanka',
    palette: pal('#07140c', '#14532d', '#4ade80', '#dcfce7', '#fbbf24', '#166534', '#3dfff2'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(4, 22, 14, 12 + wave, 24, 20 - wave, '2', 2.2);
      p.ellipse(26, 16, 4, 2.6, '3');
      p.poly(
        [
          [24, 14],
          [22, 10 + t],
          [26, 15],
        ],
        '4',
      );
      p.poly(
        [
          [28, 13],
          [31, 9 - t],
          [30, 15],
        ],
        '4',
      );
      eye(p, 27, 15);
      p.thick(10, 20, 8, 26, '5', 0.6);
      p.thick(16, 18, 16, 26, '5', 0.6);
      p.line(30, 17, 32, 19, '1');
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'tokoloshe',
    palette: pal('#1a0a08', '#7f1d1d', '#b45309', '#fed7aa', '#44403c', '#86efac', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 20 + dy, 4, 3.2, '2');
      p.ellipse(16, 14 + dy, 4.2, 3.4, '3');
      p.ellipse(11, 14 + dy, 1.6, 1.8, '4');
      p.ellipse(21, 14 + dy, 1.6, 1.8, '4');
      eye(p, 14, 14 + dy);
      eye(p, 18, 14 + dy);
      p.poly(
        [
          [14, 16 + dy],
          [16, 18 + dy],
          [18, 16 + dy],
        ],
        '5',
      );
      p.thick(13, 22 + dy, 12, 28, '1', 0.7);
      p.thick(19, 22 + dy, 20, 28, '1', 0.7);
      p.line(20, 18 + dy, 26, 16 + (t === 1 ? -2 : 2), '2');
      sigil(p, 16, 19 + dy, t);
    },
  },
  {
    id: 'impundulu',
    palette: pal('#18080c', '#7f1d1d', '#e5e7eb', '#ffffff', '#facc15', '#ef4444', '#ff2bd6'),
    draw(p, t) {
      const flap = flapOf(t);
      p.ellipse(16, 16, 3, 4, '2');
      p.ellipse(16, 11, 2.2, 1.8, '3');
      p.poly(
        [
          [16, 12],
          [21, 13],
          [16, 14],
        ],
        '5',
      );
      eye(p, 15, 11);
      p.poly(
        [
          [13, 15],
          [4, 10 + flap],
          [6, 18],
          [13, 18],
        ],
        '1',
      );
      p.poly(
        [
          [19, 15],
          [28, 10 + flap],
          [26, 18],
          [19, 18],
        ],
        '1',
      );
      p.line(16, 20, 14 + t, 28, '4');
      p.line(14 + t, 28, 18, 26, '4');
      p.thick(15, 20, 14, 30, '2', 0.4);
      p.thick(17, 20, 18, 30, '2', 0.4);
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'grootslang',
    palette: pal('#1a140c', '#57534e', '#a8a29e', '#f5f5f4', '#78716c', '#fbbf24', '#d6ff3f'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(4, 24, 12, 16 + wave, 20, 22, '2', 2.4);
      p.ellipse(24, 16, 5, 4, '3');
      p.ellipse(20, 14, 2.2, 3, '4');
      p.ellipse(28, 14, 2.2, 3, '4');
      eye(p, 23, 15);
      p.curve(24, 18, 22, 24, 18, 28, '1', 0.7);
      p.line(21, 18, 18, 22, '5');
      p.line(27, 18, 30, 22, '5');
      sigil(p, 14, 20, t);
    },
  },
  {
    id: 'popobawa',
    palette: pal('#050510', '#1e1b4b', '#312e81', '#c4b5fd', '#020617', '#f472b6', '#7af0ff'),
    draw(p, t) {
      const flap = flapOf(t);
      p.ellipse(16, 16, 3, 5, '1');
      p.ellipse(16, 12, 2.6, 2.4, '2');
      p.ellipse(16, 12, 1.6, 1.4, '5');
      p.p(16, 12, '7');
      p.poly(
        [
          [13, 14],
          [2, 8 + flap],
          [4, 20 + flap * 0.2],
          [13, 18],
        ],
        '1',
      );
      p.poly(
        [
          [19, 14],
          [30, 8 + flap],
          [28, 20 + flap * 0.2],
          [19, 18],
        ],
        '1',
      );
      p.thick(14, 20, 12, 28, '2', 0.6);
      p.thick(18, 20, 20, 28, '2', 0.6);
      sigil(p, 16, 18, t);
    },
  },
  {
    id: 'nyami-nyami',
    palette: pal('#082018', '#155e75', '#67e8f9', '#ecfeff', '#fbbf24', '#0e7490', '#3dfff2'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(4, 20, 14, 10 + wave, 26, 18, '2', 2);
      p.ellipse(28, 16, 3.4, 2.8, '3');
      eye(p, 28, 15);
      p.line(30, 17, 32, 20, '4');
      p.line(30, 18, 32, 22 + t, '4');
      p.poly(
        [
          [26, 14],
          [24, 10],
          [28, 15],
        ],
        '5',
      );
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'sphinx',
    palette: pal('#2a1c0c', '#a16207', '#f5d08a', '#fff7e0', '#7c2d12', '#1e3a8a', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(14, 20 + dy, 8, 4, '2');
      p.ellipse(22, 16 + dy, 3, 2.4, '3');
      p.thick(22, 14 + dy, 22, 8 + dy, '3', 1.3);
      p.ellipse(22, 7 + dy, 2.2, 2, '3');
      for (let i = 0; i < 4; i++) {
        p.line(20, 8 + dy + i, 24, 8 + dy + i, i % 2 ? '5' : '4');
      }
      eye(p, 21, 7 + dy);
      p.thick(8, 22 + dy, 6, 28, '1', 1);
      p.thick(18, 22 + dy, 20, 27, '1', 1);
      p.curve(20, 20 + dy, 28, 18, 30, 22 + (t === 1 ? 1 : 0), '4', 0.8);
      sigil(p, 12, 19 + dy, t);
    },
  },
  {
    id: 'bennu',
    palette: pal('#1a1408', '#b45309', '#fbbf24', '#fffbeb', '#0ea5e9', '#ef4444', '#ff2bd6'),
    draw(p, t) {
      const flap = flapOf(t) * 0.4;
      p.ellipse(16, 16, 3, 4, '2');
      p.thick(16, 12, 16, 7, '3', 0.7);
      p.ellipse(16, 6, 1.6, 1.4, '3');
      p.ellipse(16, 3, 2.2, 2.2, '4');
      p.p(16, 3, '5');
      p.poly(
        [
          [16, 7],
          [22, 8],
          [16, 9],
        ],
        '4',
      );
      eye(p, 15, 6);
      p.poly(
        [
          [13, 15],
          [8, 12 + flap],
          [10, 18],
          [14, 17],
        ],
        '5',
      );
      p.poly(
        [
          [19, 15],
          [24, 12 + flap],
          [22, 18],
          [18, 17],
        ],
        '5',
      );
      p.thick(15, 20, 14, 31, '1', 0.45);
      p.thick(17, 20, 18, 31, '1', 0.45);
      sigil(p, 16, 16, t);
    },
  },
];
