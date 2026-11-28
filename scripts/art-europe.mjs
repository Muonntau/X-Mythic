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

export const europe = [
  {
    id: 'jinn',
    palette: pal('#2a0c08', '#9a3412', '#fb923c', '#ffedd5', '#fef08a', '#ef4444', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const flame = [0, 2, -2][t];
      p.ellipse(16, 10 + dy, 3.2, 3, '3');
      eye(p, 15, 10 + dy);
      p.poly(
        [
          [13, 8 + dy],
          [16, 3 + dy + flame],
          [19, 8 + dy],
        ],
        '5',
      );
      p.ellipse(16, 16 + dy, 4, 3, '2');
      p.curve(14, 18 + dy, 8, 24 + flame, 12, 31, '4', 1.3);
      p.curve(18, 18 + dy, 24, 22 - flame, 20, 31, '5', 1.2);
      p.curve(16, 18 + dy, 16, 26 + flame, 16, 30, '3', 0.8);
      sigil(p, 16, 15 + dy, t);
    },
  },
  {
    id: 'simurgh',
    palette: pal('#1a1030', '#7c3aed', '#c4b5fd', '#f5d0fe', '#fbbf24', '#22d3ee', '#d6ff3f'),
    draw(p, t) {
      const fan = [0, 2, -1][t];
      p.ellipse(14, 16, 4, 3, '2');
      p.ellipse(20, 14, 2.6, 2, '3');
      p.poly(
        [
          [21, 14],
          [26, 15],
          [21, 16],
        ],
        '4',
      );
      eye(p, 20, 13);
      for (let i = 0; i < 5; i++) {
        const y = 10 + i * 3;
        p.curve(10, 16, 4, y + fan * (i % 2 ? 1 : -1), 2, y, i % 2 ? '5' : '4', 1);
        p.ellipse(3, y, 1.3, 1.3, '3');
        p.p(3, y, '1');
      }
      sigil(p, 14, 16, t);
    },
  },
  {
    id: 'shahmaran',
    palette: pal('#1a0830', '#6d28d9', '#ddd6fe', '#faf5ff', '#f472b6', '#16a34a', '#ff2bd6'),
    draw(p, t) {
      const coil = [0, 1, -1][t];
      p.ellipse(16, 8, 3, 2.8, '3');
      p.ellipse(16, 5, 1.6, 0.8, '4');
      eye(p, 15, 8);
      p.ellipse(16, 13, 3.4, 2.6, '2');
      p.curve(16, 15, 8, 20 + coil, 12, 28, '5', 1.8);
      p.curve(12, 26, 22, 22 - coil, 26, 28, '4', 1.4);
      p.ellipse(26, 27, 1.5, 1.2, '5');
      eye(p, 26, 26);
      p.ellipse(8, 24 + coil, 1.3, 1, '4');
      sigil(p, 16, 13, t);
    },
  },
  {
    id: 'domovoi',
    palette: pal('#1c140c', '#78350f', '#d6b48a', '#fef3c7', '#44403c', '#f97316', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.stamp(
        `
        11111111
        12222221
        12555521
        12555521
        11111111
        `,
        2,
        14 + dy,
      );
      p.p(5, 16 + dy, '5');
      p.ellipse(21, 18 + dy, 5, 4.5, '2');
      p.ellipse(21, 12 + dy, 3.4, 2.8, '3');
      p.ellipse(21, 16 + dy, 4.2, 2.4, '4');
      eye(p, 20, 12 + dy);
      p.thick(17, 21 + dy, 16, 28, '1', 0.8);
      p.thick(24, 21 + dy, 26, 28, '1', 0.8);
      sigil(p, 21, 19 + dy, t);
    },
  },
  {
    id: 'baba-yaga',
    palette: pal('#140c10', '#4c1d24', '#a78b8b', '#f5e6d3', '#3f3f46', '#84cc16', '#ff2bd6'),
    draw(p, t) {
      const bob = dyOf(t);
      p.stamp(
        `
        .333333.
        32222223
        32777223
        32211223
        .333333.
        `,
        18,
        4 + bob,
      );
      p.thick(20, 10 + bob, 18, 20, '1', 0.7);
      p.thick(24, 10 + bob, 27, 20, '1', 0.7);
      p.ellipse(27, 21, 1.2, 0.8, '4');
      p.ellipse(18, 21, 1.2, 0.8, '4');
      p.ellipse(10, 20 + bob, 4.2, 2.6, '4');
      p.ellipse(9, 15 + bob, 2.6, 2.4, '3');
      p.poly(
        [
          [8, 15 + bob],
          [4, 16 + bob],
          [8, 17 + bob],
        ],
        '2',
      );
      eye(p, 8, 15 + bob);
      p.curve(7, 18 + bob, 2, 12, 1, 22 + (t === 1 ? 2 : 0), '1', 0.7);
      p.line(13, 21 + bob, 17, 28, '5');
      sigil(p, 10, 19 + bob, t);
    },
  },
  {
    id: 'firebird',
    palette: pal('#2a0c04', '#c2410c', '#fb923c', '#fde68a', '#ef4444', '#fff7ed', '#ff2bd6'),
    draw(p, t) {
      const flick = [0, 2, -2][t];
      p.ellipse(20, 16, 3.4, 2.6, '2');
      p.ellipse(25, 15, 2, 1.6, '3');
      p.poly(
        [
          [26, 15],
          [30, 16],
          [25, 17],
        ],
        '4',
      );
      eye(p, 25, 15);
      for (let i = 0; i < 4; i++) {
        p.curve(18, 16, 10, 8 + i * 4 + flick, 4, 6 + i * 5, i % 2 ? '5' : '4', 1);
      }
      p.poly(
        [
          [18, 14],
          [12, 8 + flick],
          [16, 16],
        ],
        '3',
      );
      sigil(p, 20, 16, t);
    },
  },
  {
    id: 'kelpie',
    palette: pal('#061018', '#0f3d3e', '#115e59', '#99f6e4', '#042f2e', '#5eead4', '#3dfff2'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 18 + dy, 7, 4, '2');
      p.ellipse(24, 14 + dy, 3.2, 2.6, '3');
      p.poly(
        [
          [22, 10 + dy],
          [20, 6 + dy],
          [25, 12 + dy],
        ],
        '1',
      );
      eye(p, 24, 13 + dy);
      p.p(26, 16 + dy, '5');
      p.curve(20, 12 + dy, 14, 8, 10, 14 + (t === 1 ? 2 : 0), '4', 0.7);
      p.curve(18, 11 + dy, 12, 6, 8, 12, '4', 0.5);
      p.ellipse(16, 26, 12, 1.5, '5');
      p.thick(12, 20 + dy, 10, 25, '1', 0.8);
      p.thick(20, 20 + dy, 22, 25, '1', 0.8);
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'nessie',
    palette: pal('#071018', '#164e63', '#67e8f9', '#ecfeff', '#155e75', '#a5f3fc', '#d6ff3f'),
    draw(p, t) {
      const neck = [0, -2, 1][t];
      p.ellipse(10, 22, 4, 2.2, '2');
      p.ellipse(18, 23, 3.2, 1.8, '2');
      p.ellipse(24, 22, 2.4, 1.4, '1');
      p.thick(12, 20, 16, 10 + neck, '2', 1.3);
      p.ellipse(17, 8 + neck, 2.4, 2, '3');
      eye(p, 17, 8 + neck);
      p.ellipse(16, 28, 12, 1.3, '5');
      sigil(p, 18, 22, t);
    },
  },
  {
    id: 'nuckelavee',
    palette: pal('#2a0608', '#7f1d1d', '#ef4444', '#fecaca', '#450a0a', '#fb7185', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 20 + dy, 8, 4, '2');
      p.ellipse(24, 16 + dy, 3, 2.4, '3');
      p.ellipse(25, 15 + dy, 1.2, 1.2, '7');
      p.p(25, 15 + dy, '1');
      p.ellipse(16, 12 + dy, 3, 3.4, '3');
      p.ellipse(16, 10 + dy, 2, 1.6, '2');
      p.ellipse(16, 10 + dy, 0.8, 0.8, '7');
      p.thick(14, 14 + dy, 6, 28, '2', 0.7);
      p.thick(18, 14 + dy, 26, 28 - (t === 1 ? 1 : 0), '2', 0.7);
      p.thick(10, 22 + dy, 8, 28, '1', 0.6);
      p.thick(22, 22 + dy, 26, 28, '1', 0.6);
      p.line(8, 26, 6, 24, '5');
      p.line(26, 26, 28, 24, '5');
      sigil(p, 16, 20 + dy, t);
    },
  },
  {
    id: 'banshee',
    palette: pal('#120818', '#6b21a8', '#e9d5ff', '#faf5ff', '#312e81', '#c4b5fd', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const cry = [0, -1, 1][t];
      p.ellipse(16, 20 + dy, 5, 6, '2');
      p.ellipse(16, 12 + dy, 3, 3, '3');
      p.curve(12, 10 + dy, 6, 16, 10, 28, '4', 0.7);
      p.curve(20, 10 + dy, 26, 18, 22, 30, '4', 0.7);
      eye(p, 15, 12 + dy);
      p.ellipse(16, 15 + dy + cry, 1.2, 1.4, '1');
      p.thick(12, 14 + dy, 8, 12 + cry, '3', 0.6);
      p.thick(20, 14 + dy, 24, 12 - cry, '3', 0.6);
      sigil(p, 16, 20 + dy, t);
    },
  },
  {
    id: 'draugr',
    palette: pal('#071018', '#1e3a4c', '#64748b', '#e2e8f0', '#0f172a', '#86efac', '#3dfff2'),
    draw(p, t) {
      const dy = dyOf(t);
      const reach = [0, 2, -2][t];
      p.ellipse(16, 16 + dy, 6, 7, '2');
      p.ellipse(16, 8 + dy, 3, 2.6, '3');
      eye(p, 14, 8 + dy);
      eye(p, 18, 8 + dy);
      p.p(15, 8 + dy, '5');
      p.p(19, 8 + dy, '5');
      p.line(13, 14 + dy, 19, 14 + dy, '1');
      p.line(13, 17 + dy, 19, 17 + dy, '1');
      p.thick(11, 14 + dy, 5, 20 + reach, '1', 1);
      p.thick(21, 14 + dy, 27, 18 - reach, '1', 1);
      p.ellipse(8, 26 + dy, 8, 2, '4');
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'kraken',
    palette: pal('#06101c', '#1e3a5f', '#fb7185', '#ffe4e6', '#0f172a', '#38bdf8', '#ff2bd6'),
    draw(p, t) {
      p.ellipse(16, 12, 5, 4, '2');
      eye(p, 14, 11);
      eye(p, 18, 11);
      for (let i = 0; i < 6; i++) {
        const x = 8 + i * 3;
        const bend = Math.sin(i + t) * 3;
        p.curve(14 + (i % 3), 15, x, 22 + bend, x + bend, 30, i % 2 ? '2' : '4', 0.9);
        p.p(x, 24, '1');
        p.p(x + 2, 27, '1');
      }
      p.stamp(
        `
        333
        353
        `,
        22,
        18 + (t === 1 ? -1 : 0),
      );
      sigil(p, 16, 12, t);
    },
  },
  {
    id: 'golem',
    palette: pal('#1c140e', '#78716c', '#d6d3d1', '#fafaf9', '#a8a29e', '#fbbf24', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.stamp(
        `
        ..333333..
        .33222233.
        .32777223.
        .32211223.
        .33255233.
        .33333333.
        3333333333
        3322222233
        3322..2233
        3322..2233
        .33....33.
        .22....22.
        `,
        8,
        6 + dy,
      );
      p.p(15, 12 + dy, '4');
      sigil(p, 16, 20 + dy, t);
    },
  },
  {
    id: 'basilisk',
    palette: pal('#140818', '#3f6212', '#84cc16', '#ecfccb', '#facc15', '#ef4444', '#d6ff3f'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(6, 24, 14, 16 + wave, 22, 22, '2', 1.8);
      p.ellipse(24, 16, 3, 2.6, '3');
      p.poly(
        [
          [22, 12],
          [24, 8 + (t === 1 ? -1 : 1)],
          [26, 13],
        ],
        '4',
      );
      p.poly(
        [
          [26, 12],
          [29, 9],
          [27, 14],
        ],
        '5',
      );
      eye(p, 24, 15);
      p.p(25, 15, '5');
      p.ellipse(24, 10, 1.2, 0.8, '4');
      sigil(p, 14, 20, t);
    },
  },
  {
    id: 'tarasque',
    palette: pal('#1a1208', '#166534', '#86efac', '#fef9c3', '#a16207', '#ef4444', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 18 + dy, 7, 5, '4');
      p.ellipse(16, 18 + dy, 5, 3.4, '2');
      p.line(12, 16 + dy, 20, 20 + dy, '1');
      p.line(12, 20 + dy, 20, 16 + dy, '1');
      p.ellipse(24, 15 + dy, 3.2, 2.8, '3');
      eye(p, 24, 14 + dy);
      p.poly(
        [
          [22, 16 + dy],
          [28, 18 + dy],
          [22, 18 + dy],
        ],
        '5',
      );
      for (const x of [10, 14, 18, 22]) p.thick(x, 22 + dy, x + (t === 1 ? 1 : 0), 28, '1', 0.55);
      p.curve(10, 18 + dy, 4, 14, 2, 20 + (t === 2 ? 2 : 0), '4', 1);
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'basajaun',
    palette: pal('#1a1208', '#44403c', '#a8a29e', '#e7e5e4', '#292524', '#84cc16', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      p.ellipse(16, 16 + dy, 5, 8, '2');
      p.ellipse(16, 8 + dy, 3, 2.6, '3');
      p.curve(13, 6 + dy, 8, 14, 12, 24 + dy, '1', 0.5);
      p.curve(19, 6 + dy, 24, 16, 20, 26 + dy, '1', 0.5);
      eye(p, 15, 8 + dy);
      p.thick(12, 14 + dy, 8, 22 + (t === 1 ? 1 : 0), '2', 0.9);
      p.line(8, 10 + dy, 8, 4 + dy, '4');
      p.ellipse(8, 4 + dy, 1.2, 0.8, '5');
      sigil(p, 16, 16 + dy, t);
    },
  },
  {
    id: 'minotaur',
    palette: pal('#1a1008', '#78350f', '#d97706', '#ffedd5', '#44403c', '#ef4444', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      p.stamp(
        `
        1.1.1.1
        .1.1.1.
        1.1.1.1
        `,
        4,
        6 + dy,
      );
      p.ellipse(18, 18 + dy, 4, 6, '3');
      p.ellipse(18, 10 + dy, 3.4, 2.8, '2');
      p.poly(
        [
          [15, 8 + dy],
          [13, 3 + dy],
          [17, 9 + dy],
        ],
        '1',
      );
      p.poly(
        [
          [21, 8 + dy],
          [24, 2 + dy],
          [20, 9 + dy],
        ],
        '1',
      );
      eye(p, 17, 10 + dy);
      p.poly(
        [
          [16, 12 + dy],
          [14, 14 + dy],
          [20, 13 + dy],
        ],
        '1',
      );
      p.thick(15, 16 + dy, 10, 22 + (t === 2 ? 2 : 0), '2', 1);
      sigil(p, 18, 18 + dy, t);
    },
  },
  {
    id: 'siren',
    palette: pal('#1a1030', '#7c3aed', '#e9d5ff', '#faf5ff', '#fbbf24', '#38bdf8', '#ff2bd6'),
    draw(p, t) {
      const flap = flapOf(t);
      p.ellipse(16, 24, 6, 2, '1');
      p.ellipse(16, 16, 3, 4, '2');
      p.ellipse(16, 10, 2.4, 2.4, '3');
      p.curve(14, 8, 10, 12, 12, 16, '4', 0.45);
      eye(p, 15, 10);
      p.poly(
        [
          [13, 15],
          [6, 10 + flap],
          [8, 18],
          [13, 18],
        ],
        '5',
      );
      p.poly(
        [
          [19, 15],
          [26, 10 + flap],
          [24, 18],
          [19, 18],
        ],
        '5',
      );
      const notes = [0, 1, -1][t];
      p.p(28, 8 + notes, '4');
      p.p(29, 10 + notes, '7');
      p.p(27, 12, '4');
      sigil(p, 16, 16, t);
    },
  },
];
