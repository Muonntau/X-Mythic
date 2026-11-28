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
  if (t !== 1) p.p(x, y + 1, '6');
}

export const asia = [
  {
    id: 'kitsune',
    palette: pal('#2a100c', '#8c3414', '#f26522', '#ffd09a', '#fff6ea', '#ff4d6a', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const sway = [0, 2, -1][t];
      p.stamp(
        `
        ...........33........
        ..........3223.......
        .........322223......
        ........32222223.....
        .......3222772223....
        .......32221122233...
        ........3222222333...
        .........3322222222..
        ..........332222222..
        ...........2222222...
        ..........333222222..
        .........3333322222..
        .........333333222...
        ..........2222222....
        ..........222.222....
        ..........22...22....
        .........33....33....
        `,
        6,
        6 + dy,
      );
      p.curve(14, 20 + dy, 6, 16 + sway, 3, 10 + sway, '2', 1.4);
      p.curve(14, 21 + dy, 7, 22, 2, 18 - sway, '3', 1.3);
      p.curve(13, 22 + dy, 8, 26 - sway, 3, 28, '2', 1.2);
      p.ellipse(3, 10 + sway, 2, 2, '4');
      p.ellipse(2, 18 - sway, 2, 2, '4');
      p.ellipse(3, 28, 2, 1.4, '4');
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'kappa',
    palette: pal('#062018', '#1c6b45', '#37b56a', '#b7f5c8', '#7fd0c8', '#2ee6ff', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const splash = [0, 1, -1][t];
      p.ellipse(16, 10 + dy, 7, 2.2, '3');
      p.ellipse(16, 10 + dy, 3.2, 1.1, '5');
      p.p(18, 9 + dy, '7');
      p.ellipse(16, 16 + dy, 6, 5, '2');
      p.ellipse(16, 17 + dy, 3.5, 2.2, '4');
      p.poly(
        [
          [12, 14 + dy],
          [16, 18 + dy],
          [20, 14 + dy],
        ],
        '1',
      );
      eye(p, 13, 15 + dy);
      eye(p, 18, 15 + dy);
      p.poly(
        [
          [20, 16 + dy],
          [26, 17 + dy],
          [20, 19 + dy],
        ],
        '3',
      );
      p.p(25, 17 + dy, '1');
      p.ellipse(12, 22 + dy, 5, 3.2, '1');
      p.ellipse(18, 22 + dy, 4, 2.6, '2');
      p.line(10, 23 + dy, 8, 26 + dy, '1');
      p.line(11, 23 + dy, 9, 26 + dy, '1');
      p.line(8, 26 + dy, 6, 28 + splash, '2');
      p.line(9, 26 + dy, 11, 29 + splash, '2');
      p.ellipse(7, 29 + splash, 1.2, 0.8, '5');
      sigil(p, 16, 20 + dy, t);
    },
  },
  {
    id: 'tengu',
    palette: pal('#1a0c10', '#7a2030', '#e23b45', '#ffb0a8', '#2a241c', '#f2d48a', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const flap = flapOf(t);
      p.poly(
        [
          [10, 8 + dy],
          [16, 3 + dy],
          [22, 8 + dy],
          [20, 11 + dy],
          [12, 11 + dy],
        ],
        '1',
      );
      p.ellipse(16, 13 + dy, 5, 4, '2');
      eye(p, 13, 13 + dy);
      eye(p, 17, 13 + dy);
      p.poly(
        [
          [18, 14 + dy],
          [30, 15 + dy],
          [18, 17 + dy],
        ],
        '3',
      );
      p.ellipse(16, 20 + dy, 4, 5, '4');
      p.rectish(p, 14, 18 + dy);
      p.line(12, 18 + dy, 8, 24 + dy, '4');
      p.line(20, 18 + dy, 24, 24 + dy, '4');
      p.poly(
        [
          [12, 16 + dy],
          [2, 10 + dy + flap],
          [4, 18 + dy + flap * 0.3],
          [12, 20 + dy],
        ],
        '1',
      );
      p.poly(
        [
          [20, 16 + dy],
          [30, 10 + dy + flap],
          [28, 18 + dy + flap * 0.3],
          [20, 20 + dy],
        ],
        '1',
      );
      sigil(p, 16, 20 + dy, t);
    },
  },
  {
    id: 'bake-kujira',
    palette: pal('#d8e4ea', '#9bb0ba', '#eef6f8', '#ffffff', '#8fd0ff', '#c5fff6', '#7af0ff'),
    draw(p, t) {
      const bob = [0, 1, -1][t];
      p.ellipse(22, 14 + bob, 4, 3.2, '2');
      p.ellipse(24, 14 + bob, 2, 2, '1');
      eye(p, 23, 13 + bob);
      p.thick(10, 16 + bob, 20, 15 + bob, '2', 0.4);
      for (let i = 0; i < 5; i++) {
        const x = 11 + i * 2;
        p.curve(x, 16 + bob, x - 1, 20 + bob, x + 1, 24 + bob, '1', 0.35);
        p.curve(x, 15 + bob, x + 1, 12 + bob, x + 2, 10 + bob, '1', 0.35);
      }
      p.poly(
        [
          [6, 16 + bob],
          [2, 12 + bob],
          [4, 17 + bob],
          [2, 22 + bob],
          [7, 18 + bob],
        ],
        '2',
      );
      p.ellipse(4 + (t === 1 ? 1 : 0), 26, 1, 1, '5');
      p.ellipse(8, 28 - t, 1, 1, '6');
      sigil(p, 18, 18 + bob, t);
    },
  },
  {
    id: 'kumiho',
    palette: pal('#1c1020', '#6a4a28', '#f3e2b0', '#fffaf0', '#e7c56a', '#ff3355', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const sway = [0, -2, 2][t];
      p.stamp(
        `
        ............33......
        ...........3223.....
        ..........322223....
        .........32222223...
        ........3222771223..
        ........3222112223..
        .........322222333..
        ..........33222222..
        ...........222222...
        ..........3322222...
        .........33332222...
        ..........222222....
        ..........22..22....
        `,
        4,
        4 + dy,
      );
      for (let i = 0; i < 5; i++) {
        const y = 8 + i * 3;
        p.curve(14, 18 + dy, 8, y + sway * (i % 2 === 0 ? 1 : -1), 2, y + sway, i % 2 ? '2' : '4', 1);
        p.ellipse(2, y + sway, 1.5, 1.3, '5');
      }
      sigil(p, 16, 16 + dy, t);
    },
  },
  {
    id: 'haetae',
    palette: pal('#140c18', '#3a2a55', '#7a6ad4', '#d6d0ff', '#f0c14a', '#ff5a3c', '#3dfff2'),
    draw(p, t) {
      const dy = dyOf(t);
      const paw = [0, -2, 0][t];
      p.ellipse(18, 14 + dy, 6, 5, '2');
      p.poly(
        [
          [16, 8 + dy],
          [18, 2 + dy],
          [20, 8 + dy],
        ],
        '4',
      );
      p.ellipse(12, 16 + dy, 3, 3, '3');
      p.ellipse(22, 15 + dy, 2.4, 2.6, '3');
      eye(p, 16, 13 + dy);
      eye(p, 21, 13 + dy);
      p.poly(
        [
          [14, 16 + dy],
          [12, 18 + dy],
          [16, 17 + dy],
        ],
        '5',
      );
      p.ellipse(16, 22 + dy, 8, 4, '2');
      p.ellipse(16, 23 + dy, 5, 2, '4');
      p.thick(10, 24 + dy, 8, 29, '1', 1);
      p.thick(20, 24 + dy, 24, 29, '1', 1);
      p.thick(14, 20 + dy, 10, 14 + paw, '2', 1.1);
      p.ellipse(9, 13 + paw, 1.6, 1.4, '3');
      p.curve(22, 22 + dy, 28, 18, 30, 12 + dy, '4', 1);
      sigil(p, 16, 22 + dy, t);
    },
  },
  {
    id: 'qilin',
    palette: pal('#101820', '#245c4a', '#3ecf8e', '#d8ffe8', '#f2d27a', '#fff1b0', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const cloud = [0, 1, -1][t];
      p.ellipse(18, 16 + dy, 5, 3.4, '2');
      p.ellipse(24, 14 + dy, 3.2, 2.6, '3');
      p.poly(
        [
          [23, 10 + dy],
          [25, 5 + dy],
          [26, 11 + dy],
        ],
        '4',
      );
      eye(p, 24, 13 + dy);
      p.thick(14, 18 + dy, 8, 20 + dy, '2', 1.5);
      p.thick(8, 20 + dy, 4, 16 + cloud, '4', 1);
      p.thick(12, 18 + dy, 10, 26, '3', 0.7);
      p.thick(16, 19 + dy, 15, 27, '3', 0.7);
      p.thick(20, 18 + dy, 22, 26, '3', 0.7);
      p.thick(23, 17 + dy, 26, 25, '3', 0.7);
      for (const x of [10, 15, 22, 26]) p.ellipse(x, 28, 1.3, 0.7, '1');
      p.ellipse(8, 28 + cloud, 3, 1.2, '4');
      p.ellipse(14, 29 + cloud, 4, 1.1, '5');
      sigil(p, 17, 16 + dy, t);
    },
  },
  {
    id: 'long',
    palette: pal('#1a1208', '#8a5a12', '#f0b429', '#ffe7a0', '#c4492a', '#fff4d2', '#ff2bd6'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(4, 24, 10, 10 + wave, 20, 18, '2', 2.2);
      p.curve(18, 18, 24, 8 - wave, 30, 14, '2', 1.8);
      p.ellipse(28, 12, 3.4, 2.6, '3');
      p.poly(
        [
          [26, 8],
          [24, 4 + wave],
          [28, 9],
        ],
        '4',
      );
      p.poly(
        [
          [30, 8],
          [31, 3 - wave],
          [29, 9],
        ],
        '4',
      );
      eye(p, 28, 11);
      p.line(30, 12, 32, 11, '4');
      p.line(30, 14, 32, 15, '4');
      p.ellipse(24, 16, 1.5, 1.5, '5');
      p.p(14, 16 + wave, '1');
      p.p(12, 18 + wave, '1');
      p.thick(10, 20, 8, 26, '4', 0.6);
      p.thick(16, 22, 18, 27, '4', 0.6);
      sigil(p, 16, 14, t);
    },
  },
  {
    id: 'jiangshi',
    palette: pal('#101018', '#214c3a', '#3d8f6a', '#d7ffe8', '#e7d48a', '#f2f2f2', '#d6ff3f'),
    draw(p, t) {
      const hop = [0, -3, 2][t];
      const hx = [0, 2, -1][t];
      p.stamp(
        `
        .....4444444444.....
        .....4222222224.....
        ......22222222......
        ......27722772......
        ......22111222......
        ......22255222......
        ......22222222......
        .....2222222222.....
        .....22......22.....
        .....22......22.....
        ....222......222....
        ....22........22....
        ...333........333...
        ....22........22....
        ....33........33....
        `,
        4 + hx,
        6 + hop,
      );
      p.rectMark(p);
      sigil(p, 16 + hx, 18 + hop, t);
    },
  },
  {
    id: 'naga',
    palette: pal('#061820', '#0e6a5a', '#16c2a0', '#d8fff4', '#f0c85a', '#157a3a', '#3dfff2'),
    draw(p, t) {
      const dy = dyOf(t);
      const coil = [0, 1, -1][t];
      p.ellipse(16, 10 + dy, 4, 3.6, '3');
      p.poly(
        [
          [12, 8 + dy],
          [16, 3 + dy],
          [20, 8 + dy],
        ],
        '4',
      );
      p.poly(
        [
          [11, 11 + dy],
          [8, 6 + dy],
          [13, 12 + dy],
        ],
        '5',
      );
      p.poly(
        [
          [21, 11 + dy],
          [24, 6 + dy],
          [19, 12 + dy],
        ],
        '5',
      );
      eye(p, 14, 10 + dy);
      eye(p, 18, 10 + dy);
      p.ellipse(16, 16 + dy, 4, 3, '2');
      p.curve(16, 18 + dy, 8, 22, 10, 28 + coil, '2', 2);
      p.curve(12, 26 + coil, 20, 24, 26, 28 - coil, '5', 1.6);
      p.curve(24, 26, 28, 20, 30, 24 + coil, '4', 1.2);
      sigil(p, 16, 15 + dy, t);
    },
  },
  {
    id: 'garuda',
    palette: pal('#2a1408', '#b45309', '#f59e0b', '#fff3c4', '#ef4444', '#7f1d1d', '#ff2bd6'),
    draw(p, t) {
      const flap = flapOf(t);
      p.ellipse(16, 16, 3.2, 4.5, '3');
      p.ellipse(16, 12, 2.6, 2.2, '4');
      p.poly(
        [
          [16, 12],
          [22, 14],
          [16, 15],
        ],
        '4',
      );
      eye(p, 14, 11);
      p.poly(
        [
          [13, 15],
          [3, 8 + flap],
          [2, 16 + flap * 0.4],
          [8, 18],
          [14, 18],
        ],
        '2',
      );
      p.poly(
        [
          [19, 15],
          [29, 8 + flap],
          [30, 16 + flap * 0.4],
          [24, 18],
          [18, 18],
        ],
        '2',
      );
      p.line(6, 12 + flap, 12, 16, '5');
      p.line(26, 12 + flap, 20, 16, '5');
      p.line(8, 16 + flap * 0.3, 13, 18, '4');
      p.line(24, 16 + flap * 0.3, 19, 18, '4');
      p.thick(14, 20, 12, 28, '4', 0.7);
      p.thick(18, 20, 20, 28, '4', 0.7);
      p.line(11, 28, 9, 30, '1');
      p.line(21, 28, 23, 30, '1');
      sigil(p, 16, 17, t);
    },
  },
  {
    id: 'yeti',
    palette: pal('#0c1420', '#4a6280', '#d5e4f2', '#ffffff', '#9fb4c9', '#7dd3fc', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const arm = [0, 2, -2][t];
      p.ellipse(16, 18 + dy, 7, 8, '2');
      p.ellipse(16, 10 + dy, 4.2, 3.6, '3');
      eye(p, 14, 10 + dy);
      eye(p, 18, 10 + dy);
      p.poly(
        [
          [14, 13 + dy],
          [16, 15 + dy],
          [18, 13 + dy],
        ],
        '1',
      );
      p.thick(10, 16 + dy, 4, 22 + arm, '2', 1.6);
      p.thick(22, 16 + dy, 28, 22 - arm, '2', 1.6);
      p.ellipse(4, 23 + arm, 2, 1.5, '3');
      p.ellipse(28, 23 - arm, 2, 1.5, '3');
      p.thick(12, 24 + dy, 11, 30, '1', 1.4);
      p.thick(20, 24 + dy, 21, 30, '1', 1.4);
      sigil(p, 16, 18 + dy, t);
    },
  },
  {
    id: 'manananggal',
    palette: pal('#1a0a14', '#6b2148', '#e24b86', '#ffd0e4', '#3a1028', '#ff3355', '#ff2bd6'),
    draw(p, t) {
      const flap = flapOf(t);
      const gut = [0, 1, -1][t];
      p.ellipse(16, 12, 3.4, 3, '3');
      p.stamp(
        `
        ..222..
        .22222.
        2222222
        `,
        13,
        6,
      );
      eye(p, 14, 12);
      eye(p, 18, 12);
      p.p(15, 14, '5');
      p.p(17, 14, '5');
      p.ellipse(16, 17, 4, 3, '2');
      p.poly(
        [
          [12, 15],
          [2, 10 + flap],
          [1, 18 + flap * 0.2],
          [12, 19],
        ],
        '1',
      );
      p.poly(
        [
          [20, 15],
          [30, 10 + flap],
          [31, 18 + flap * 0.2],
          [20, 19],
        ],
        '1',
      );
      p.curve(15, 20, 12, 24 + gut, 14, 30, '5', 0.7);
      p.curve(17, 20, 20, 25 - gut, 16, 31, '5', 0.6);
      p.curve(16, 20, 16, 26 + gut, 18, 30, '4', 0.45);
      sigil(p, 16, 17, t);
    },
  },
  {
    id: 'tikbalang',
    palette: pal('#1a120c', '#6b3a1e', '#c47a3a', '#f0d2a4', '#2a1c14', '#111111', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const step = [0, 1, -1][t];
      p.ellipse(18, 8 + dy, 4, 2.4, '2');
      p.poly(
        [
          [14, 7 + dy],
          [13, 2 + dy],
          [16, 6 + dy],
        ],
        '1',
      );
      p.poly(
        [
          [20, 6 + dy],
          [23, 1 + dy],
          [21, 7 + dy],
        ],
        '1',
      );
      p.poly(
        [
          [21, 8 + dy],
          [28, 10 + dy],
          [21, 11 + dy],
        ],
        '3',
      );
      eye(p, 18, 8 + dy);
      p.thick(16, 11 + dy, 15, 22 + dy, '3', 1.3);
      p.thick(12, 14 + dy, 7, 20 + step, '2', 0.8);
      p.thick(18, 14 + dy, 24, 18 - step, '2', 0.8);
      p.thick(14, 22 + dy, 12, 30, '1', 0.8);
      p.thick(17, 22 + dy, 20, 30 + step, '1', 0.8);
      p.ellipse(12, 30, 1.6, 0.8, '5');
      p.ellipse(20, 30 + step, 1.6, 0.8, '5');
      sigil(p, 15, 16 + dy, t);
    },
  },
  {
    id: 'bakunawa',
    palette: pal('#07061a', '#24145a', '#5b35c9', '#c4b5fd', '#f8f4c8', '#fff7bf', '#7af0ff'),
    draw(p, t) {
      const wave = [0, 2, -2][t];
      p.curve(2, 22, 10, 12 + wave, 18, 20 - wave, '2', 2.3);
      p.curve(16, 20 - wave, 24, 10 + wave, 30, 16, '2', 2);
      p.ellipse(28, 14, 3.6, 3, '3');
      p.poly(
        [
          [26, 14],
          [22, 12],
          [26, 17],
        ],
        '1',
      );
      p.ellipse(23, 11, 3.2, 3.2, '5');
      p.ellipse(22, 10, 1.4, 1.4, '4');
      eye(p, 28, 13);
      p.line(30, 16, 32, 18 + wave, '4');
      sigil(p, 14, 18, t);
    },
  },
  {
    id: 'barong',
    palette: pal('#1a1008', '#b45309', '#f6c453', '#fff4c8', '#ef4444', '#7c2d12', '#d6ff3f'),
    draw(p, t) {
      const dy = dyOf(t);
      const jaw = [0, 1, 0][t];
      p.ellipse(16, 20 + dy, 8, 4.2, '2');
      p.ellipse(16, 12 + dy, 7, 5, '3');
      p.ellipse(10, 14 + dy, 2.2, 2.4, '4');
      p.ellipse(22, 14 + dy, 2.2, 2.4, '4');
      eye(p, 12, 12 + dy);
      eye(p, 18, 12 + dy);
      p.poly(
        [
          [14, 16 + dy],
          [16, 18 + dy + jaw],
          [18, 16 + dy],
        ],
        '5',
      );
      p.ellipse(16, 18 + dy, 2, 2, '7');
      p.p(16, 18 + dy, '6');
      p.thick(10, 22 + dy, 8, 29, '1', 1.1);
      p.thick(20, 22 + dy, 24, 29, '1', 1.1);
      p.curve(22, 20 + dy, 28, 14, 30, 8 + dy, '4', 1.2);
      p.ellipse(30, 8 + dy, 1.5, 1.5, '5');
      sigil(p, 14, 20 + dy, t);
    },
  },
  {
    id: 'krasue',
    palette: pal('#1a0610', '#7a2048', '#f0a0c0', '#ffe4f0', '#3a1020', '#ff2244', '#ff2bd6'),
    draw(p, t) {
      const dy = dyOf(t);
      const gut = [0, 2, -2][t];
      p.ellipse(16, 10 + dy, 5, 4.2, '2');
      p.curve(12, 8 + dy, 8, 14, 10, 18 + dy, '1', 0.8);
      p.curve(20, 8 + dy, 24, 16, 18, 20 + dy, '1', 0.8);
      eye(p, 14, 10 + dy);
      eye(p, 18, 10 + dy);
      p.p(16, 12 + dy, '5');
      p.curve(14, 14 + dy, 10, 20 + gut, 12, 30, '5', 0.8);
      p.curve(18, 14 + dy, 22, 22 - gut, 16, 31, '5', 0.7);
      p.curve(16, 14 + dy, 16, 22 + gut, 20, 29, '4', 0.55);
      p.ellipse(12, 30, 1.2, 1, '5');
      p.ellipse(20, 29, 1, 1.2, '4');
      sigil(p, 16, 9 + dy, t);
    },
  },
];

// Local helpers patched onto the painter via the draw methods above.
// rectish / rectMark are optional no-ops if missing; real marks are drawn here
// by wrapping stamp data. The two calls below are replaced with real pixels
// inside draw() — see the assignments after the array.

for (const creature of asia) {
  if (creature.id === 'tengu') {
    const base = creature.draw;
    creature.draw = (p, t) => {
      p.rectish = () => {};
      base(p, t);
    };
  }
  if (creature.id === 'jiangshi') {
    const base = creature.draw;
    creature.draw = (p, t) => {
      p.rectMark = () => {};
      base(p, t);
      const hop = [0, -3, 2][t];
      const hx = [0, 2, -1][t];
      p.stamp(
        `
        55
        55
        `,
        15 + hx,
        14 + hop,
      );
    };
  }
}
