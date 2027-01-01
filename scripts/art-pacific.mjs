import { cutout } from './brush.mjs';

export const pacific = [
  // Only the head and a paw break the surface among billabong reeds.
  cutout('bunyip', '253254 476083 81aca7 218485 7dfcef ffda72', ({ oval, fill, arc, stroke, eye, beat }) => {
    const h = beat * 2;
    for (const x of [7, 13, 53, 57]) {
      const y = 12 + ((x * 5) % 18);
      arc(4, 1.2, x, 46, x + 3, 31, x + beat, y);
      oval(6, x + beat, y, 1.5, 5);
    }
    oval(1, 32, 47, 29, 8);
    oval(4, 32, 46, 26, 6);
    fill(
      1,
      10,
      43,
      11,
      26 + h,
      6,
      21 + h,
      13,
      22 + h,
      9,
      15 + h,
      23,
      20 + h,
      34,
      16 + h,
      43,
      21 + h,
      54,
      15 + h,
      51,
      24 + h,
      57,
      22 + h,
      52,
      36 + h,
      54,
      44,
    );
    oval(2, 31, 33 + h, 19, 15);
    for (const x of [18, 43]) {
      oval(2, x, 25 + h, 7, 8);
      oval(3, x - 1, 23 + h, 6, 4);
      eye(x, 26 + h, 6, 4);
    }
    fill(1, 23, 24 + h, 31, 27 + h, 39, 24 + h, 35, 32 + h, 26, 33 + h);
    oval(3, 30, 37 + h, 15, 8);
    oval(1, 30, 34 + h, 8, 5);
    oval('o', 30, 33 + h, 7, 3);
    stroke(3, 0, 26, 31 + h, 31, 31 + h);
    arc(1, 1, 20, 39 + h, 30, 44 + h, 40, 38 + h);
    for (const x of [18, 41]) fill(7, x - 2, 38 + h, x + 1, 44 + h, x + 2, 38 + h);
    arc(5, 1, 5, 46, 21, 42 + beat, 31, 47);
    arc(5, 1, 33, 50, 46, 52 + beat, 57, 46);
    oval(1, 44, 46, 9, 4);
    for (const x of [39, 44, 49]) {
      oval(2, x, 45, 2.5, 4);
      stroke(7, 0, x - 1, 46, x, 49);
    }
    stroke(5, 0, 15, 55 + beat, 30, 55 + beat);
    oval(5, 7, 35 - h, 2, 2);
  }),

  // A band of colours travels along an arch above the water.
  cutout(
    'rainbow-serpent',
    '5439a3 246ed3 3fdccd 29b968 ffd852 f54b51',
    ({ arc, oval, fill, eye, beat, stroke }) => {
      const a = beat * 3;
      for (const [i, c] of [6, 5, 4, 3, 2, 1].entries()) {
        arc(c, 1.65, 5 + i * 2, 45, 21, 1 + i * 4 + a, 46 - i * 2, 28);
        arc(c, 1.7, 46 - i * 2, 28, 52 - i * 2, 43, 49 - i * 2, 38);
      }
      arc(1, 4, 10, 40, 6, 58, 32, 51);
      arc(3, 2, 8, 40, 7, 54, 32, 50);
      fill(5, 24, 50, 37, 44 + a, 32, 51, 45, 54 + a);
      oval(4, 47, 36, 11, 10);
      fill(4, 40, 33, 52, 31, 61, 39, 58, 46, 46, 46);
      fill(5, 39, 38, 48, 41, 60, 40, 57, 45, 49, 47, 41, 44);
      oval(3, 46, 30, 7, 3);
      eye(49, 34, 5, 4);
      stroke('o', 0, 54, 39, 59, 40);
      stroke(6, 0, 55, 45, 59, 48 + beat);
      stroke(6, 0, 59, 48 + beat, 61, 46 + beat);
      for (const x of [9, 18, 27]) stroke(7, 0, x, 57 + beat, x + 4, 57 + beat);
    },
  ),

  // Broad, low river guardian in profile, paddling with webbed feet.
  cutout('taniwha', '133449 117878 3be4b5 3974a1 b9ffeb ff9955', ({ arc, oval, stroke, eye, fill, beat }) => {
    const a = beat * 3;
    arc(1, 5, 29, 35, 64, 41, 56, 14 + a);
    arc(2, 3, 29, 33, 63, 39, 56, 14 + a);
    fill(3, 54, 23 + a, 45, 11 + a, 55, 14 + a, 60, 5 + a, 59, 21 + a);
    for (let i = 0; i < 5; i++) {
      const x = 24 + 5 * i;
      fill(3, x, 30, x + 6, 16 + i * 2, x + 6, 33);
    }
    oval(1, 31, 35, 18, 10);
    oval(2, 31, 33, 17, 9);
    for (let i = 0; i < 4; i++) fill(1, 25 + 5 * i, 26, 29 + 5 * i, 27, 26 + 5 * i, 34);
    for (const x of [22, 41]) {
      const dx = x === 22 ? a : -a;
      arc(2, 3.6, x, 35, x + 9, 43, x + dx, 49);
      fill(3, x + dx, 45, x + dx - 9, 52, x + dx - 4, 52, x + dx - 5, 56, x + dx + 6, 51);
      stroke(5, 0, x + 2, 36, x + 5, 40);
    }
    fill(2, 3, 31, 12, 29, 14, 22, 26, 21, 29, 36, 21, 43, 4, 40);
    fill(5, 3, 34, 20, 35, 24, 32, 21, 41, 6, 39);
    stroke(1, 0, 5, 36, 22, 36);
    fill(6, 10, 36, 13, 29, 14, 36);
    eye(18, 27, 6, 4);
    stroke(3, 1.2, 14, 22, 22, 20);
    arc(3, 1, 3, 45, 7, 48, 13, 46 + beat);
  }),

  // A climbing pond lizard. Splayed toes and a curling tail read even in silhouette.
  cutout('moo', '174438 34a252 a3ee69 0a8a93 7bffde ffd756', ({ arc, oval, stroke, fill, eye, beat }) => {
    const s = beat * 2;
    arc(1, 3.5, 33, 35, 25, 60, 51, 55);
    arc(2, 2, 34, 33, 27, 58, 51, 54);
    arc(3, 1.5, 50, 54, 63, 50 + s, 51, 42 + s);
    arc(3, 1, 51, 42 + s, 42, 42 + s, 46, 48 + s);
    for (const [x, y, u, v, k, j] of [
      [24, 23, 7, 25, 9, 15],
      [28, 22, 39, 9, 49, 16],
      [31, 34, 12, 40, 19, 48],
      [34, 34, 48, 31, 54, 23],
    ]) {
      const end = j + (x === 24 ? s : 0);
      stroke(1, 2.6, x, y, u, v);
      stroke(2, 2, u, v, k, end);
      for (const d of [-4, 0, 4]) {
        stroke(3, 0, k, end, k + d, end + Math.sign(j - v) * 4);
        oval(5, k + d, end + Math.sign(j - v) * 4, 1.4);
      }
    }
    arc(1, 7.5, 20, 16, 35, 19, 33, 39);
    arc(2, 6.5, 20, 16, 36, 23, 32, 38);
    arc(3, 2.2, 23, 18, 33, 25, 34, 36);
    for (let i = 0; i < 4; i++) stroke(4, 1.1, 24 + i * 2, 25 + i * 4, 32 + i * 2, 21 + i * 4);
    fill(2, 12, 7, 27, 8, 31, 15, 26, 23, 17, 20);
    fill(3, 12, 7, 24, 9, 18, 15);
    eye(22, 14, 6, 4);
    stroke(5, 0, 14, 13, 16, 17);
  }),
];
