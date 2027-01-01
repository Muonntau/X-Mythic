import { cutout } from './brush.mjs';

export const americas = [
  // Gliding head-on, forked discharge from the eyes. No borrowed clan designs.
  cutout('thunderbird', '231d54 4840ac 8982ed f08b32 fff388 56fcff', ({ beat, oval, stroke, fill, eye }) => {
    const lift = beat * 5;
    for (const side of [-1, 1]) {
      const x = (d) => 32 + d * side;
      for (let i = 0; i < 5; i++) {
        const u = x(29 - i * 2),
          v = 9 + i * 7 + lift;
        fill(1, x(3), 24, x(17), 20, u, v, u, Math.min(48, v + 5), x(7), 39);
        fill(i % 2 ? 2 : 3, x(5), 27 + i * 2, u, v, x(19 - i), 28 + i * 3);
        stroke(6, 0, u, v, x(22 - i), v + 3);
      }
      fill(2, x(4), 21, x(17), 16, x(29), 7 + lift, x(20), 25, x(4), 34);
      stroke(3, 1.5, x(7), 22, x(28), 8 + lift);
      fill(4, x(3), 38, x(12), 53, x(3), 50, 32, 59, 32, 36);
    }
    oval(1, 32, 31, 9, 14);
    oval(2, 32, 31, 7, 12);
    for (const y of [32, 37, 42]) fill(5, 27, y - 1, 32, y + 1, 37, y - 1, 32, y + 4);
    fill(3, 21, 13, 30, 17, 32, 8, 34, 17, 43, 13, 39, 27, 32, 32, 25, 27);
    for (const side of [-1, 1]) {
      eye(32 + side * 5, 22, 6, 3);
      const x = 32 + side * 8;
      stroke(6, 1.3, x, 23, x + side * 7, 29);
      stroke(7, 0, x + side * 7, 29, x + side * 3, 33);
      stroke(6, 1.2, x + side * 3, 33, x + side * (14 + beat), 46);
    }
    fill(5, 28, 24, 36, 24, 32, 32);
  }),

  // A gaunt, stooping winter spirit, frost crusting its ribs and fingers.
  cutout('wendigo', '202842 405384 849ec8 c9e6ef 74dadd d5fff8', ({ oval, arc, fill, stroke, beat, glint }) => {
    const h = beat * 2;
    for (const x of [30, 41]) {
      stroke(1, 3, x, 35, x - 5, 46);
      stroke(2, 2, x - 5, 46, x + 1, 57);
      stroke(3, 1.6, x + 1, 57, x - 6, 58);
    }
    fill(1, 21, 20, 30, 12, 44, 15, 51, 25, 42, 31, 39, 38, 27, 39, 31, 31);
    arc(3, 2, 22, 18, 42, 4, 49, 23);
    for (let i = 0; i < 4; i++) arc(3, 1, 29, 22 + i * 3, 35, 25 + i * 3, 42 - i, 20 + i * 3);
    oval('o', 35, 36, 4, 5);
    arc(1, 2.5, 25, 22, 14, 25, 13, 42 + h);
    arc(2, 3, 46, 21, 56, 26, 51, 42 - h);
    stroke(3, 0, 50, 24, 54, 30);
    for (let i = 0; i < 4; i++) {
      stroke(4, 0, 12 + i, 40 + h, 8 + i * 3, 48 + h - i);
      stroke(5, 0, 49 + i, 41 - h, 46 + i * 3, 49 - h - i);
    }
    oval(2, 21, 17 + h, 9, 12);
    fill(3, 11, 16 + h, 13, 8 + h, 24, 4 + h, 29, 15 + h, 24, 23 + h, 19, 31 + h, 13, 26 + h);
    oval('o', 19, 22 + h, 4, 6);
    for (const x of [15, 23]) {
      oval(1, x, 14 + h, 3.5, 4);
      stroke(6, 0, x - 1, 15 + h, x + 1, 15 + h);
    }
    fill(4, 10, 8 + h, 23, 4 + h, 32, 6 + h, 28, 14 + h, 23, 7 + h, 17, 11 + h);
    glint(6, 30 - h, 5, 2);
    glint(49, 10 + h, 4, 2);
  }),

  // Fur-edged amauti and long green fingers at a fractured ice ledge.
  cutout('qalupalik', '112f54 19578c 56b6cf 259b79 90fac0 ffcd78', ({ oval, arc, fill, stroke, eye, beat }) => {
    const y = beat * 2;
    oval(1, 38, 33, 15, 19);
    oval(7, 44, 22, 9, 10);
    oval(2, 44, 24, 7, 9);
    fill(2, 21, 27, 39, 23, 49, 47, 55, 52, 14, 52, 8, 47);
    stroke(6, 2, 17, 36, 43, 36);
    stroke(7, 0, 17, 41, 46, 43);
    oval(7, 27, 23 + y, 17, 17);
    oval(1, 27, 24 + y, 14, 15);
    oval(4, 25, 22 + y, 10, 11);
    oval(5, 24, 23 + y, 8, 8);
    for (const x of [18, 34]) arc(1, 2, x, 17 + y, x - 9, 26, x + beat * 3 - 4, 39);
    fill(1, 16, 22 + y, 20, 11 + y, 31, 11 + y, 35, 21 + y, 27, 16 + y, 26, 19 + y, 24, 16 + y);
    eye(21, 22 + y, 6, 2.4);
    eye(29, 22 + y, 6, 2.4);
    stroke(1, 0, 23, 27 + y, 26, 27 + y);
    fill(3, 2, 48, 18, 44, 34, 48, 51, 43, 61, 47, 52, 56, 32, 54, 18, 58, 5, 55);
    fill(7, 2, 48, 17, 43, 33, 48, 52, 42, 61, 46, 49, 49, 34, 50, 18, 47, 11, 51);
    for (const x of [14, 42]) {
      oval(7, x, 41, 7, 4);
      oval(4, x, 44, 6, 5);
      for (let i = 0; i < 4; i++) stroke(5, 1.2, x - 4 + i * 3, 44, x - 6 + i * 3, 49 + i + beat);
    }
    stroke(1, 0, 31, 49, 28, 53);
  }),

  // Leaping wolf forequarters merging into the saddle and flukes of an orca.
  cutout('akhlut', '111d37 283859 4e7795 80bbcf dff6f9 65efff', ({ stroke, fill, eye, oval, arc, beat }) => {
    const a = beat * 3;
    fill(1, 25, 27, 40, 10, 40, 26);
    arc(1, 8, 24, 28, 47, 17, 51, 40);
    arc(1, 4, 51, 38, 53, 50, 43 + a, 52);
    fill(2, 49 + a, 47, 47 + a, 58, 37 + a, 56, 41 + a, 52, 34 + a, 47, 43 + a, 47);
    arc(3, 1.5, 26, 23, 48, 14, 55, 36);
    arc(5, 3, 24, 31, 39, 22, 51, 42);
    fill(
      1,
      14,
      28,
      13,
      42 + a,
      3,
      49 + a,
      7,
      51 + a,
      23,
      44 + a,
      28,
      33,
      24,
      41 - a,
      16,
      50 - a,
      22,
      51 - a,
      34,
      39 - a,
      35,
      29,
    );
    fill(2, 4, 26, 12, 20, 10, 8, 19, 16, 26, 7, 26, 20, 36, 25, 28, 27, 29, 35, 14, 32, 6, 32);
    fill(5, 5, 28, 13, 27, 22, 23, 17, 31, 9, 32);
    fill(4, 13, 17, 11, 9, 19, 17);
    fill(4, 21, 17, 25, 10, 24, 18);
    oval(5, 25, 21, 3.5, 2);
    eye(15, 22, 6, 2.4);
    oval('o', 5, 26, 3, 2);
    stroke(5, 0, 15, 43 - a, 11, 45 - a);
    for (const x of [9, 20]) oval(4, x, 57, 2, 1.5);
  }),

  cutout('la-llorona', '31204b 625698 b3a6de 4484b6 93e3e7 d9ffff', ({ oval, arc, fill, stroke, beat }) => {
    const a = beat * 4;
    fill(
      3,
      20,
      17,
      27,
      7,
      39,
      9,
      47,
      23,
      59,
      33 + a,
      50,
      31,
      57,
      40 + a,
      41,
      35,
      40,
      46,
      55,
      55 + a,
      39,
      53,
      30,
      60,
      17,
      54,
      8,
      56,
      19,
      42,
      9,
      46,
      15,
      30,
    );
    arc(7, 4, 31, 29, 32, 46, 11, 55 + a);
    arc(6, 3, 33, 27, 39, 50, 50, 55 - a);
    arc(2, 1, 31, 35, 31, 52, 23, 56 - a);
    arc(2, 1, 36, 38, 33, 50, 38, 53 + a);
    oval(7, 30, 19, 13, 15);
    oval(1, 30, 21, 11, 14);
    oval(3, 28, 21, 8, 10);
    for (const x of [24, 32]) {
      arc(1, 1, x - 3, 20, x, 18, x + 2, 20);
      stroke(6, 1.2, x, 21, x - 1, 29 + beat);
    }
    oval(1, 28, 26, 2, 3);
    arc(7, 3, 19, 32, 10, 45, 22, 28);
    arc(7, 3, 40, 30, 44, 44, 33, 28);
    stroke(5, 2, 17, 35, 22, 26);
    stroke(5, 2, 39, 35, 33, 27);
    arc(5, 1, 3, 55, 15, 60, 22, 57);
    stroke(4, 0, 42, 58, 57, 58);
  }),

  // The fifth hand is the end of the tail, poised over the lake.
  cutout('ahuizotl', '34264a 655480 a287ab 227da5 7dfaed feca69', ({ oval, arc, fill, stroke, eye, beat }) => {
    const a = beat * 2;
    arc(1, 3.4, 35, 42, 59, 52, 52, 20);
    arc(3, 1.5, 36, 42, 58, 50, 52, 20);
    oval(2, 51, 17, 6, 7);
    for (let j = 0; j < 4; j++) stroke(3, 1.6, 47 + j * 3, 15, 44 + j * 5 + a, 6 + Math.abs(j - 1) * 2);
    stroke(3, 2, 46, 18, 41, 14 + a);
    oval(1, 27, 40, 17, 9);
    oval(2, 26, 36, 15, 7);
    for (const x of [14, 21, 34, 41]) {
      stroke(1, 2.6, x, 41, x - 2, 51);
      oval(3, x - 3, 51, 4, 2);
    }
    fill(2, 4, 31, 11, 28, 10, 17, 18, 24, 25, 17, 24, 29, 28, 33, 16, 40, 6, 37);
    fill(3, 4, 32, 17, 32, 22, 35, 12, 38, 5, 36);
    eye(15, 28, 6, 3);
    oval(1, 5, 31, 3, 2);
    stroke(5, 0, 29, 33, 34, 34);
    arc(4, 1, 5, 55, 17, 58 + a, 29, 54);
    stroke(5, 0, 37, 55, 54, 54 + a);
  }),

  cutout('chupacabra', '39174d 793288 bb6294 5dabb5 ffc790 ff353e', ({ fill, stroke, oval, eye, arc, beat }) => {
    const a = beat * 2;
    arc(1, 2, 42, 40, 59, 50, 59, 27 + a);
    for (let j = 0; j < 6; j++) {
      const x = 18 + j * 5,
        y = 17 + Math.round(j * j * 0.52);
      fill(4, x, y, x + 7, y - 13 + a, x + 5, y + 6);
      stroke(3, 0, x + 2, y, x + 7, y - 12 + a);
    }
    arc(1, 8, 17, 25, 37, 8, 43, 41);
    arc(2, 6, 20, 23, 37, 12, 45, 40);
    for (let j = 0; j < 4; j++) stroke(1, 1.2, 25 + j * 4, 19 + j, 21 + j * 4, 26 + j * 2);
    fill(1, 34, 40, 43, 32, 51, 40, 45, 51, 51, 56, 35, 56, 39, 51, 33, 47);
    oval(2, 40, 41, 7, 8);
    stroke(3, 1.5, 36, 41, 40, 36);
    fill(2, 22, 26, 30, 33, 20, 38, 15, 53, 7, 53, 13, 36);
    for (let j = 0; j < 3; j++) stroke(5, 0, 10 + 3 * j, 51, 6 + 3 * j, 55);
    oval(2, 15, 25, 11, 10);
    fill(1, 5, 24, 12, 28, 21, 25, 17, 37, 6, 36);
    oval('o', 11, 28, 6, 5);
    oval(6, 10, 28, 4, 3);
    stroke(7, 0, 8, 27, 10, 26);
    fill(5, 6, 34, 9, 35, 7, 42);
    fill(5, 11, 35, 14, 34, 12, 40);
  }),

  // Profile facing left, both footprints point the other way.
  cutout('curupira', '662930 c1693e ffa855 c6232c 76bf4c ffe477', ({ oval, stroke, arc, eye, fill, beat }) => {
    const a = beat * 3;
    arc(1, 2, 39, 33, 41, 42, 48, 37 + a);
    for (const x of [22, 36]) {
      stroke(2, 3, x, 39, x - 3, 54);
      fill(3, x - 6, 52, x + 9, 55, x + 10, 58, x - 6, 58);
    }
    oval(2, 29, 33, 10, 11);
    oval(3, 27, 34, 7, 9);
    for (const x of [15, 21, 27, 33, 39]) fill(5, x + 1, 37, x + 6, 37, x + 4, 47 + a, x - 2, 42);
    fill(4, 12, 26, 7, 8 + a, 19, 13, 26, 3, 34, 11, 50, 4 + a, 45, 15, 59, 14 + a, 44, 26, 52, 29, 34, 34);
    fill(3, 17, 19, 21, 11, 25, 17, 34, 7, 31, 18, 48, 11 + a, 38, 24);
    oval(2, 22, 23, 12, 10);
    oval(3, 19, 24, 10, 8);
    eye(15, 22, 5, 3);
    fill(4, 9, 18, 18, 14, 32, 15, 30, 29, 24, 20, 15, 17);
    arc(1, 1, 11, 27, 15, 30, 19, 26);
    stroke(2, 2.4, 21, 33, 9, 38 + a);
    fill(5, 9, 39 + a, 4, 30 + a, 11, 32 + a);
  }),

  // A bowing river dolphin with a floating straw hat, a nod to the evening visitor.
  cutout('boto', '813458 e77294 ffbfa7 418ccc ffd883 87fafa', ({ oval, stroke, arc, fill, eye, beat }) => {
    const a = beat * 3;
    fill(1, 35, 24, 46, 13, 44, 28);
    arc(1, 7, 17, 25, 39, 17, 49, 43);
    arc(2, 6, 17, 24, 42, 13, 51, 43);
    oval(2, 18, 26, 11, 9);
    arc(3, 2, 19, 22, 40, 14, 49, 37);
    fill(3, 2, 34, 13, 28, 24, 29, 31, 35, 18, 34, 5, 37);
    arc(1, 1, 5, 35, 16, 34, 19, 30);
    eye(16, 26, 6, 2.5);
    fill(2, 25, 29, 32, 31, 42, 42 + a, 31, 38);
    fill(2, 47, 38, 52, 37, 58, 43, 61, 52 + a, 53, 48, 44, 55 + a, 45, 46);
    oval(5, 17, 12 + a, 13, 2);
    oval(5, 17, 9 + a, 7, 5);
    stroke(1, 1.5, 10, 10 + a, 24, 10 + a);
    arc(6, 1, 4, 48, 11, 41 + a, 22, 55);
    arc(4, 1, 13, 53, 26, 59, 40, 54);
    oval(6, 25, 47 - a, 2);
  }),

  cutout('saci', '4f2231 92432d d88644 db2135 ffdf87 fa7151', ({ stroke, oval, arc, fill, eye, beat }) => {
    const a = beat * 4;
    arc(5, 1, 10, 36, 50, 28, 56, 41 + a);
    arc(2, 3, 28, 38, 20, 55, 37, 54);
    oval(2, 29, 32, 8, 10);
    stroke(3, 1.4, 25, 29, 24, 36);
    fill(4, 22, 35, 36, 36, 40, 45, 18, 42);
    arc(2, 2.5, 24, 27, 16, 35, 8, 24 + a);
    arc(2, 2.5, 35, 28, 44, 21, 52, 29 - a);
    oval(1, 28, 19, 11, 10);
    oval(2, 29, 21, 10, 9);
    for (const x of [25, 34]) eye(x, 20, 5, 2.4);
    arc(7, 1, 25, 24, 29, 28, 33, 23);
    fill(4, 16, 16, 22, 6, 35, 3, 47, 9, 54, 6 + a, 49, 16 + a, 36, 10, 40, 17);
    stroke(6, 1.3, 19, 13, 37, 13);
    arc(5, 1.6, 7, 38 + a, 23, 50, 52, 41 - a);
    arc(3, 1, 51, 43 - a, 42, 51, 15, 47 + a);
    arc(5, 1.5, 19, 51, 29, 57, 45, 50 + a);
    stroke(5, 0, 26, 58, 37, 58);
  }),

  // Double-ended Andean serpent, one head above the arch and one below.
  cutout('amaru', '3c2365 6754b2 2acfbe e86643 ffce54 9bffed', ({ arc, stroke, oval, eye, fill, beat }) => {
    const a = beat * 3;
    for (const [i, c] of [4, 5, 3, 2, 1].entries()) {
      arc(c, 2, 13 + i * 2, 22, 32, 62 + a, 45 - i * 2, 25);
      arc(c, 2, 45 - i * 2, 25, 55 - i * 2, 6 + a, 51 - i * 2, 40);
    }
    for (const [x, y, d] of [
      [15, 20 + a, -1],
      [48, 42 - a, 1],
    ]) {
      oval(2, x, y, 10, 8);
      fill(3, x, y, x + 12 * d, y, x + 13 * d, y + 6, x, y + 9);
      fill(5, x, y - 5, x - 7 * d, y - 17, x + 4 * d, y - 6);
      stroke(4, 1.5, x + 5 * d, y - 7, x + 8 * d, y - 14);
      eye(x + 3 * d, y - 2, 5, 3);
      stroke(1, 0, x + 5 * d, y + 5, x + 12 * d, y + 4);
      stroke(6, 0, x + 8 * d, y + 9, x + 8 * d, y + 12 + beat);
    }
  }),

  cutout('pombero', '472539 844133 d87d3a 587d3a ffcb72 a6ff7c', ({ arc, stroke, fill, oval, eye, beat }) => {
    const a = beat * 2;
    for (const x of [16, 34]) {
      oval(1, x, 51, 7, 6);
      oval(3, x + 2, 55, 8, 3);
    }
    oval(1, 24, 36, 17, 18);
    for (let i = 0; i < 7; i++) {
      const x = 9 + i * 5;
      fill(i % 2 ? 1 : 2, x, 30, x + 4, 32, x + 2 + a, 51, x - 3, 44);
    }
    oval(2, 27, 28, 15, 12);
    oval(3, 34, 30, 10, 9);
    oval(1, 30, 23, 11, 5);
    eye(32, 25, 6, 3);
    oval(2, 41, 29, 5, 3);
    oval('o', 43, 34, 3, 2);
    arc(2, 3, 16, 38, 21, 46, 36, 34);
    oval(3, 35, 36, 4);
    fill(4, 9, 20, 20, 8, 30, 6, 40, 18, 51, 22, 28, 22, 4, 26);
    stroke(5, 1.3, 15, 15, 36, 13);
    arc(6, 1.5, 20, 12, 23, 6, 14, 4 + a);
    arc(5, 1, 49, 30, 53 + a, 33, 49, 38);
    arc(5, 1, 54, 26 - a, 62, 33, 55, 40 + a);
  }),
];
