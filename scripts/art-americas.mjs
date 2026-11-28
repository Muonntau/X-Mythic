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

export const americas = [
  {
    id: 'thunderbird',
    palette: pal('#140c08', '#7c2d12', '#f59e0b', '#ffedd5', '#fef08a', '#e0f2fe', '#d6ff3f'),
    draw(p, t) {
      const flap = flapOf(t);
      p.ellipse(16, 16, 3, 4, '2');
      p.ellipse(16, 12, 2.4, 2, '3');
      p.poly(
        [
          [16, 12],
          [21, 14],
          [16, 14],
        ],
        '4',
      );
      eye(p, 14, 11);
      p.poly(
        [
          [13, 15],
          [2, 6 + flap],
          [4, 16 + flap * 0.3],
          [13, 18],
        ],
        '2',
      );
      p.poly(
        [
          [19, 15],
          [30, 6 + flap],
          [28, 16 + flap * 0.3],
          [19, 18],
        ],
        '2',
      );
      p.line(5, 10 + flap, 12, 15, '4');
      p.line(27, 10 + flap, 20, 15, '4');
      const j = [0, 1, -1][t];
      p.line(16, 20, 13 + j, 24, '5');
      p.line(13 + j, 24, 18, 26, '5');
      p.line(18, 26, 14 + j, 31, '5');
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'wendigo',
    palette: pal('#0c1018', '#334155', '#94a3b8', '#e2e8f0', '#1e293b', '#7dd3fc', '#3dfff2'),
    draw(p, t) {
      const sway = [0, 1, -1][t];
      p.ellipse(16 + sway, 5, 2.4, 2.2, '3');
      eye(p, 15 + sway, 5);
      p.p(17 + sway, 6, '1');
      p.thick(16 + sway, 7, 16, 24, '2', 0.9);
      p.line(14, 12, 18, 12, '1');
      p.line(14, 15, 18, 15, '1');
      p.line(14, 18, 18, 18, '1');
      p.thick(16, 10, 7, 20 + sway, '1', 0.55);
      p.thick(16, 10, 25, 18 - sway, '1', 0.55);
      p.thick(15, 24, 13, 31, '1', 0.5);
      p.thick(17, 24, 19, 31, '1', 0.5);
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'qalupalik',
    palette: pal('#04140f', '#14532d', '#22c55e', '#dcfce7', '#052e16', '#a7f3d0', '#3dfff2'),
    draw(p, t) {
      const dy = dyOf(t);
      const reach = [0, 2, -1][t];
      p.ellipse(16, 14 + dy, 5, 6, '2');
      p.ellipse(16, 9 + dy, 3.2, 2.6, '3');
      p.poly(
        [
          [11, 8 + dy],
          [16, 4 + dy],
          [21, 8 + dy],
          [20, 14 + dy],
          [12, 14 + dy],
        ],
        '1',
      );
      eye(p, 14, 10 + dy);
      p.curve(12, 8 + dy, 6, 16, 8, 28 + reach, '1', 0.7);
      p.curve(20, 8 + dy, 26, 16, 22, 28 - reach, '1', 0.7);
      p.thick(12, 16 + dy, 6, 22 + reach, '2', 0.8);
      p.thick(20, 16 + dy, 26, 22 - reach, '2', 0.8);
      p.line(6, 22 + reach, 4, 24 + reach, '3');
      p.line(6, 22 + reach, 5, 25 + reach, '3');
      sigil(p, 16, 16 + dy, t);
    },
  },
  {
    id: 'akhlut',
    palette: pal('#020617', '#0f172a', '#1e293b', '#f8fafc', '#94a3b8', '#38bdf8', '#d6ff3f'),
    draw(p, t) {
      const bob = dyOf(t);
      p.ellipse(10, 16 + bob, 4, 3, '4');
      p.poly(
        [
          [8, 12 + bob],
          [6, 8 + bob],
          [11, 13 + bob],
        ],
        '4',
      );
      p.poly(
        [
          [12, 12 + bob],
          [14, 8 + bob],
          [13, 14 + bob],
        ],
        '4',
      );
      eye(p, 10, 15 + bob);
      p.poly(
        [
          [12, 16 + bob],
          [16, 18 + bob],
          [12, 18 + bob],
        ],
        '1',
      );
      p.ellipse(22, 17 + bob, 7, 3.4, '1');
      p.ellipse(22, 18 + bob, 5, 1.6, '3');
      p.poly(
        [
          [20, 14 + bob],
          [23, 8 + bob],
          [24, 15 + bob],
        ],
        '1',
      );
      p.poly(
        [
          [28, 16 + bob],
          [31, 12 + (t === 1 ? -1 : 1)],
          [31, 20],
          [28, 18 + bob],
        ],
        '1',
      );
      p.thick(8, 18 + bob, 6, 24, '4', 0.8);
      p.thick(12, 18 + bob, 14, 24, '4', 0.8);
      sigil(p, 18, 16 + bob, t);
    },
  },
  {
    id: 'la-llorona',
    palette: pal('#0c121c', '#334155', '#e2e8f0', '#ffffff', '#0f172a', '#7dd3fc', '#c4b5fd'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 22 + dy, 6, 5, '2');
      p.ellipse(16, 12 + dy, 3, 3.2, '3');
      p.curve(13, 10 + dy, 8, 16, 12, 26 + dy, '1', 0.6);
      p.curve(19, 10 + dy, 24, 16, 20, 26 + dy, '1', 0.6);
      eye(p, 15, 12 + dy);
      p.p(16, 14 + dy, '5');
      p.thick(12, 16 + dy, 6, 20 + (t === 1 ? -2 : 1), '2', 0.7);
      p.thick(20, 16 + dy, 26, 20 + (t === 2 ? -2 : 1), '2', 0.7);
      p.ellipse(16, 29, 10, 1.4, '5');
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'ahuizotl',
    palette: pal('#0a0a0a', '#171717', '#404040', '#a3a3a3', '#262626', '#fca5a5', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const wag = [0, 2, -2][t];
      p.ellipse(14, 18 + dy, 6, 3.4, '2');
      p.ellipse(22, 16 + dy, 3, 2.4, '1');
      eye(p, 22, 15 + dy);
      p.p(24, 17 + dy, '5');
      p.thick(10, 20 + dy, 8, 26, '1', 0.8);
      p.thick(16, 20 + dy, 18, 26, '1', 0.8);
      p.curve(10, 18 + dy, 6, 10 + wag, 12, 8 + wag, '2', 1.1);
      p.stamp(
        `
        .3.3.
        33333
        .3.3.
        `,
        10,
        5 + wag,
      );
      sigil(p, 14, 18 + dy, t);
    },
  },
  {
    id: 'chupacabra',
    palette: pal('#1a0a0c', '#7f1d1d', '#b91c1c', '#fecaca', '#450a0a', '#fb7185', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 18 + dy, 8, 4, '2');
      p.ellipse(24, 15 + dy, 3.2, 2.6, '3');
      eye(p, 24, 14 + dy);
      p.p(25, 14 + dy, '5');
      p.poly(
        [
          [22, 17 + dy],
          [28, 19 + dy],
          [22, 18 + dy],
        ],
        '1',
      );
      for (let i = 0; i < 5; i++) {
        const x = 10 + i * 2.4;
        p.poly(
          [
            [x, 15 + dy],
            [x + 1, 10 + dy - (i === t ? 1 : 0)],
            [x + 2, 15 + dy],
          ],
          '1',
        );
      }
      p.thick(10, 21 + dy, 8, 28, '1', 0.7);
      p.thick(20, 21 + dy, 24, 28, '1', 0.7);
      sigil(p, 16, 19 + dy, t);
    },
  },
  {
    id: 'curupira',
    palette: pal('#2a0c08', '#9a3412', '#fb923c', '#ffedd5', '#7f1d1d', '#ef4444', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 20 + dy, 4, 5, '3');
      p.ellipse(16, 12 + dy, 4, 3, '2');
      for (let i = 0; i < 5; i++) p.line(13 + i, 10 + dy, 12 + i + (t === 1 ? -1 : 1), 6 + dy, '5');
      eye(p, 14, 12 + dy);
      eye(p, 18, 12 + dy);
      p.thick(14, 24 + dy, 12, 29, '3', 0.7);
      p.thick(18, 24 + dy, 20, 29, '3', 0.7);
      p.line(12, 29, 15, 28, '1');
      p.line(20, 29, 17, 28, '1');
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'boto',
    palette: pal('#3b0764', '#9d174d', '#f472b6', '#fbcfe8', '#fdf2f8', '#ffffff', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 18 + dy, 8, 4, '2');
      p.ellipse(24, 16 + dy, 4, 2.4, '3');
      p.poly(
        [
          [26, 16 + dy],
          [31, 15 + dy],
          [26, 18 + dy],
        ],
        '3',
      );
      eye(p, 24, 15 + dy);
      p.poly(
        [
          [14, 14 + dy],
          [16, 8 + dy + t],
          [18, 15 + dy],
        ],
        '4',
      );
      p.poly(
        [
          [8, 18 + dy],
          [3, 14 + (t === 2 ? 2 : 0)],
          [3, 22],
          [8, 20 + dy],
        ],
        '2',
      );
      if (t === 1) p.stamp('444\n474\n444', 20, 8);
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'saci',
    palette: pal('#1c0a04', '#7c2d12', '#c2410c', '#fdba74', '#b91c1c', '#fde047', '#d6ff3f'),
    draw(p, t) {
      const hop = [0, -2, 1][t];
      p.ellipse(16, 16 + hop, 4, 5, '2');
      p.ellipse(16, 10 + hop, 3, 2.6, '3');
      p.poly(
        [
          [12, 9 + hop],
          [16, 4 + hop],
          [20, 9 + hop],
        ],
        '4',
      );
      eye(p, 15, 10 + hop);
      p.thick(16, 20 + hop, 16, 28, '1', 0.9);
      p.ellipse(16, 29, 2, 1, '1');
      p.line(13, 14 + hop, 8, 18 + hop, '2');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 0.8;
        p.p(16 + Math.cos(a) * 10, 18 + Math.sin(a) * 8, i % 2 ? '5' : '4');
      }
      sigil(p, 16, 16 + hop, t);
    },
  },
  {
    id: 'amaru',
    palette: pal('#1a0830', '#6d28d9', '#a78bfa', '#fef08a', '#22d3ee', '#fb7185', '#d6ff3f'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(6, 16, 16, 8 + wave, 26, 16, '2', 2);
      p.curve(8, 20, 16, 26 - wave, 24, 20, '4', 1.4);
      p.ellipse(6, 14, 2.6, 2.2, '3');
      p.ellipse(26, 14, 2.6, 2.2, '3');
      eye(p, 5, 13);
      eye(p, 25, 13);
      p.poly(
        [
          [4, 12],
          [2, 8 + t],
          [7, 12],
        ],
        '5',
      );
      p.poly(
        [
          [28, 12],
          [30, 8 - t],
          [24, 12],
        ],
        '5',
      );
      sigil(p, 16, 16, t);
    },
  },
  {
    id: 'pombero',
    palette: pal('#1a1208', '#44403c', '#a8a29e', '#f5f5f4', '#292524', '#84cc16', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 18 + dy, 4, 4, '2');
      p.ellipse(16, 12 + dy, 3.4, 2.8, '3');
      p.poly(
        [
          [12, 10 + dy],
          [16, 6 + dy],
          [20, 10 + dy],
          [18, 12 + dy],
          [14, 12 + dy],
        ],
        '1',
      );
      eye(p, 14, 12 + dy);
      eye(p, 18, 12 + dy);
      p.p(16, 14 + dy, '1');
      p.thick(13, 20 + dy, 11, 28, '1', 0.7);
      p.thick(19, 20 + dy, 21, 28, '1', 0.7);
      p.line(20, 14 + dy, 26, 12 + (t === 1 ? -2 : 1), '4');
      sigil(p, 16, 17 + dy, t);
    },
  },
];
