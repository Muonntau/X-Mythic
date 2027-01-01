import { cutout } from './brush.mjs';

export const africa = [
  // Suspended from a thread. Eight jointed legs frame the clever grin.
  cutout('anansi', '302055 6d317e b13a68 ec6238 fed365 77ffff', ({ beat, arc, stroke, oval, fill, eye }) => {
    const a = beat * 3;
    stroke(6, 0, 32, 2, 32, 13 + a);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const x = 32 + s * (19 + (i % 2) * 6),
          y = 10 + i * 12 + a;
        const u = 32 + s * (28 - i),
          v = i === 0 ? 5 : 16 + i * 13;
        stroke(1, 2, 32, 29 + a + i * 3, x, y);
        stroke(2, 1.5, x, y, u, v);
        oval(5, x, y, 2.2);
        oval(4, u, v, 1.6);
      }
    }
    oval(1, 32, 25 + a, 13, 15);
    oval(2, 32, 24 + a, 11, 13);
    fill(4, 21, 24 + a, 32, 11 + a, 43, 24 + a, 32, 34 + a);
    fill(5, 25, 23 + a, 32, 14 + a, 39, 23 + a, 32, 30 + a);
    oval(1, 32, 22 + a, 3, 5);
    oval(1, 32, 40 + a, 14, 12);
    for (const x of [22, 26, 38, 42]) oval(4, x, 33 + a, 1.5, 1.5);
    for (const x of [26, 38]) eye(x, 39 + a, 5, 5);
    arc(7, 1, 25, 45 + a, 32, 51 + a, 39, 44 + a);
    stroke(3, 0, 21, 35 + a, 25, 32 + a);
    stroke(3, 0, 39, 32 + a, 43, 35 + a);
  }),

  // Long hair flowing into the water, a gold comb and a live serpent.
  cutout('mami-wata', '301734 914744 eaa267 147b81 ffd565 62f9d1', ({ oval, arc, stroke, fill, beat, eye }) => {
    const a = beat * 3;
    oval(1, 30, 23, 16, 19);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        arc(1, 3, 30 + s * 11, 15, 30 + s * (18 + i), 27, 30 + s * (10 + 3 * i) + a, 48);
      }
    }
    fill(2, 24, 23, 35, 23, 40, 44, 44, 51, 15, 51, 22, 38);
    arc(3, 2.5, 22, 31, 10, 40, 8, 23);
    for (let i = 0; i < 4; i++) stroke(5, 0, 4 + i * 2, 17, 5 + i * 2, 23);
    stroke(5, 1.6, 5, 23, 12, 22);
    oval(2, 30, 19, 10, 11);
    oval(3, 29, 20, 8, 8);
    fill(1, 18, 19, 21, 10, 34, 8, 42, 19, 30, 13, 26, 16);
    arc(5, 1.6, 19, 12, 30, 5, 41, 12);
    oval(5, 30, 9, 2, 4);
    for (const x of [26, 33]) stroke(1, 1, x - 1, 20, x + 1, 20);
    for (const x of [19, 41]) oval(5, x, 25, 1.8, 3);
    stroke(1, 0, 28, 25, 31, 25);
    arc(5, 1.6, 24, 30, 30, 36, 36, 30);
    fill(4, 19, 36, 28, 40, 38, 35, 41, 49, 16, 50);
    // The snake rears well above the water, with a flicking forked tongue.
    arc(4, 4, 12, 46, 54, 58, 53, 31);
    arc(6, 2, 12, 45, 52, 55, 52, 31);
    arc(4, 3, 53, 31, 64, 18 + a, 54, 10 + a);
    arc(6, 1.5, 52, 31, 61, 18 + a, 53, 10 + a);
    stroke(3, 0, 48, 11 + a, 43, 14 + a);
    stroke(3, 0, 43, 14 + a, 42, 12 + a);
    stroke(3, 0, 43, 14 + a, 43, 16 + a);
    oval(4, 52, 10 + a, 6, 4);
    eye(51, 9 + a, 5, 2);
    arc(6, 1.6, 2, 49, 14, 56 + a, 27, 52);
    arc(4, 2, 24, 53, 47, 60, 59, 48 + a);
    stroke(6, 0, 15, 58, 35, 58);
  }),

  // A firefly, caught just as its lantern flares. Short covers over glass wings.
  cutout('adze', '322052 733650 ff773c 4da2c9 f6d947 ffff89', ({ oval, arc, stroke, fill, beat, glint, eye }) => {
    const a = beat * 6;
    for (const s of [-1, 1]) {
      const x = (d) => 32 + d * s;
      arc(4, 1, x(4), 18, x(9), 3, x(16), 7);
      oval(6, x(16), 7, 2);
      fill(4, 32, 29, x(16), 15 + a, x(26), 13 + a, x(29), 20 + a, x(24), 28 + a, x(11), 32);
      fill(7, x(8), 26, x(19), 17 + a, x(26), 16 + a, x(21), 21 + a);
      arc(5, 1, x(5), 29, x(21), 28 + a, x(27), 18 + a);
      fill(2, x(3), 28, x(19), 34 - a, x(18), 43 - a, x(7), 39);
      for (let j = 0; j < 3; j++) stroke(3, 1, x(6), 21 + j * 4, x(12 + j * 2), 20 + j * 8);
    }
    oval(1, 32, 21, 9, 9);
    oval(2, 32, 30, 8, 8);
    for (const x of [27, 37]) eye(x, 19, 3, 3);
    oval(3, 32, 43, 10 + beat, 12 + beat);
    oval(5, 32, 44, 8 + beat, 10 + beat);
    oval(6, 32, 46, 6, 7 + beat);
    oval(7, 32, 47, 3, 4);
    for (let i = 0; i < 3; i++) arc(1, 1, 24, 29 + i * 3, 32, 33 + i * 3, 40, 29 + i * 3);
    glint(17, 49 + beat, 5, 2);
    glint(46, 54 - beat, 6, 2);
  }),

  // A narrow crocodilian snout, crown of spines, and coils amid reeds.
  cutout('ninki-nanka', '214035 529244 bdeb68 a44a23 ffd842 ff692c', ({ oval, arc, stroke, fill, eye, beat }) => {
    const a = beat * 2;
    arc(1, 4, 55, 49, 62, 31, 45, 39);
    arc(2, 2, 53, 49, 59, 34, 43, 41);
    for (let i = 0; i < 4; i++) fill(4, 32, 17 + i * 6, 48 + a, 10 + i * 8, 35, 26 + i * 5);
    arc(1, 8, 24, 22, 44, 25, 25, 46);
    arc(2, 6, 24, 20, 43, 26, 28, 46);
    arc(3, 2.5, 22, 20, 36, 27, 25, 44);
    for (let y = 25; y <= 40; y += 4) stroke(1, 0, 30, y, 38, y - 2);
    fill(2, 4, 22, 15, 21, 18, 14, 31, 14, 36, 21, 25, 28, 4, 28);
    fill(4, 16, 16, 12, 6 + a, 22, 12, 26, 3, 30, 12, 40, 5 - a, 34, 17);
    fill(5, 15, 14, 22, 15, 26, 7, 29, 14, 35, 12, 32, 17, 18, 18);
    eye(22, 20, 6, 3.5);
    oval(1, 6, 22, 2, 1);
    stroke(5, 0, 5, 26, 20, 26);
    oval(1, 32, 49, 23, 8);
    oval(2, 33, 47, 20, 6);
    oval(1, 36, 45, 9, 2);
    arc(3, 1.5, 15, 46, 24, 54, 48, 49);
    for (const x of [7, 12, 54, 58]) fill(3, x, 53, x - 3 + a, 38 + (x % 7), x + 3, 51);
  }),

  // A furtive water cutout reaching up to a bed raised out of reach on bricks.
  cutout('tokoloshe', '311d4f 684b97 a484d2 23acaf ff9544 b9ffcd', ({ fill, stroke, arc, oval, beat, eye }) => {
    const a = beat * 2;
    fill(5, 41, 44, 59, 44, 59, 53, 41, 53);
    stroke(1, 0, 41, 48, 59, 48);
    stroke(1, 0, 48, 49, 48, 53);
    stroke(1, 0, 53, 44, 53, 48);
    stroke(5, 2.6, 50, 42, 50, 18);
    oval(5, 50, 15, 4);
    fill(4, 45, 22, 60, 22, 60, 34, 53, 32, 51, 35, 46, 32);
    stroke(6, 1.2, 46, 24, 60, 24);
    oval(1, 22, 43, 11, 11);
    oval(2, 23, 39, 9, 9);
    arc(2, 2.4, 26, 38, 37, 46, 40, 31 + a);
    for (let i = 0; i < 3; i++) stroke(3, 0, 39, 34 + a, 38 + i * 3, 29 + a);
    arc(3, 2, 17, 39, 23, 47, 31, 41);
    oval(2, 24, 28, 13, 11);
    oval(3, 28, 29, 9, 8);
    fill(2, 16, 24, 4, 14, 9, 30, 16, 33);
    fill(4, 27, 23, 17, 17, 25, 8 + a, 24, 16, 33, 13, 31, 18, 38, 20);
    eye(31, 26, 5, 4);
    stroke(1, 0, 31, 34, 35, 32);
    oval(3, 28, 51, 7, 3);
    arc(4, 2, 4, 51, 10, 58 + a, 36, 54);
    stroke(6, 0, 12, 57, 26, 57);
  }),

  // The lightning bird dives beak-first, one wing foreshortened.
  cutout('impundulu', '2b174b 702c7f ee4565 5778dd ffbb49 fffda5', ({ fill, stroke, oval, eye, beat, arc }) => {
    const a = beat * 3;
    fill(1, 27, 31, 30, 12, 21, 7 + a, 23, 20, 17, 13, 21, 32);
    fill(2, 17, 36, 43, 22, 59, 20 + a, 45, 29, 61, 31 + a, 39, 36, 51, 41, 25, 41);
    fill(3, 27, 30, 40, 5 + a, 47, 10, 39, 18, 56, 8 + a, 41, 28);
    fill(5, 25, 30, 39, 10 + a, 35, 23, 43, 18, 33, 31);
    oval(1, 27, 34, 13, 8);
    oval(2, 23, 32, 9, 7);
    arc(3, 2, 14, 35, 17, 24, 34, 27);
    fill(5, 21, 37, 4, 47, 9, 36, 16, 33);
    eye(16, 33, 6, 3);
    stroke(3, 1.5, 24, 39, 32, 44);
    fill(6, 33, 33, 27, 49, 36, 46, 29 + a, 61, 47, 40, 37, 42, 42, 32);
    stroke(7, 0, 38, 37, 32, 45);
  }),

  // Elephant ears, sweeping tusks and a serpentine coil around a diamond.
  cutout('grootslang', '34254c 645283 b9a4e4 20618e ffe4b2 61fff2', ({ oval, arc, stroke, fill, eye, beat }) => {
    const a = beat * 3;
    arc(4, 4, 36, 40, 70, 53, 53, 21 + a);
    arc(6, 1, 38, 38, 65, 52, 53, 21 + a);
    oval(1, 32, 46, 24, 11);
    oval(2, 30, 44, 22, 10);
    oval(1, 33, 42, 16, 5);
    arc(3, 1.4, 12, 47, 23, 56, 45, 50);
    oval(1, 25, 24, 14, 16);
    for (const s of [-1, 1]) {
      const x = (d) => 25 + s * d;
      fill(2, x(8), 15, x(19), 8 + a, x(23), 14 + a, x(20), 31, x(12), 37, x(6), 25);
      fill(3, x(12), 17, x(19), 12 + a, x(16), 28);
      arc(5, 1.7, x(5), 29, x(12), 39, x(18), 23);
    }
    oval(2, 25, 21, 11, 12);
    oval(3, 24, 16, 8, 5);
    for (const x of [19, 31]) eye(x, 24, 6, 2.6);
    arc(1, 4, 24, 28, 27, 48, 10, 41);
    arc(2, 3, 24, 26, 24, 46, 10, 39);
    for (let j = 0; j < 3; j++) stroke(3, 0, 21, 29 + 3 * j, 26, 29 + 3 * j);
    fill(6, 30, 39, 34, 33, 43, 33, 48, 39, 39, 48);
    fill(7, 32, 38, 37, 34, 39, 45);
    stroke(4, 0, 32, 39, 47, 39);
  }),

  cutout('popobawa', '1d153c 542375 a245bc 5d518e f691e8 ff9258', ({ oval, stroke, fill, arc, eye, beat }) => {
    const a = beat * 5;
    for (const s of [-1, 1]) {
      const x = (d) => 32 + s * d;
      fill(
        1,
        x(4),
        27,
        x(19),
        9 + a,
        x(29),
        16 + a,
        x(29),
        44 - a,
        x(24),
        37 - a,
        x(21),
        49 - a,
        x(15),
        40 - a,
        x(9),
        47,
        x(3),
        35,
      );
      for (const u of [11, 20, 28]) {
        fill(2, x(19), 14 + a, x(u - 4), 36 - a, x(u), 42 - a);
        stroke(3, 0, x(19), 13 + a, x(u), 41 - a);
      }
      stroke(4, 1.8, x(5), 29, x(19), 10 + a);
      stroke(3, 0, x(19), 10 + a, x(28), 17 + a);
      fill(3, x(3), 26, x(9), 11, x(10), 31);
    }
    fill(1, 23, 31, 40, 31, 32, 55);
    oval(2, 32, 29, 10, 10);
    eye(32, 28, 6, 6);
    stroke('o', 0, 32, 25, 32, 30);
    arc(5, 1, 27, 34, 32, 38, 37, 34);
    for (const x of [27, 35]) fill(7, x, 35, x + 1, 40, x + 3, 35);
  }),

  // Fish head and barbels emerge above a pair of rapids.
  cutout('nyami-nyami', '143c78 147bad 65f5e0 c14c39 ffd470 c3f9ff', ({ arc, oval, fill, eye, stroke, beat }) => {
    const a = beat * 3;
    arc(1, 8, 10, 47, 14, 13, 42, 25);
    arc(2, 6, 10, 47, 14, 12, 42, 25);
    arc(3, 2, 12, 47, 19, 18, 38, 26);
    for (let j = 0; j < 4; j++) stroke(5, 0, 14 + j * 3, 30 - j * 3, 21 + j * 3, 34 - j * 3);
    fill(4, 25, 19, 26, 6 + a, 35, 12, 39, 5 + a, 47, 23);
    oval(2, 43, 23, 15, 11);
    oval(3, 44, 26, 13, 7);
    arc(1, 1, 37, 15, 30, 25, 39, 31);
    fill(4, 35, 26, 25, 32 + a, 33, 42 + a, 41, 30);
    stroke(5, 0, 33, 30, 33, 36 + a);
    eye(46, 20, 5, 4);
    oval(1, 56, 25, 4, 5);
    arc(5, 1, 51, 27, 57, 45, 43 + a, 36);
    arc(5, 1, 56, 28, 63, 37, 58, 38 + a);
    for (const x of [4, 16, 28, 40]) {
      arc(2, 3, x, 52, x + 10, 34 + a, x + 17, 48);
      arc(6, 1.4, x, 51, x + 10, 33 + a, x + 17, 47);
      stroke(3, 0, x + 1, 55, x + 10, 55);
    }
  }),

  // Reclining royal guardian, human face, striped nemes and lion's forepaws.
  cutout('sphinx', '873923 c97a32 ffce68 163468 3dd6d5 fff1b3', ({ oval, stroke, arc, eye, fill, beat }) => {
    const a = beat * 3;
    arc(1, 1.7, 47, 45, 61, 51, 59, 28 + a);
    oval(2, 58, 27 + a, 2.5, 5);
    oval(1, 39, 41, 17, 12);
    oval(2, 42, 39, 13, 10);
    oval(3, 44, 37, 10, 6);
    oval(2, 47, 46, 9, 7);
    stroke(3, 2, 36, 50, 50, 50);
    fill(2, 14, 25, 32, 24, 36, 50, 14, 50);
    for (const x of [15, 25]) {
      stroke(3, 3.5, x, 39, x + 1, 51);
      oval(3, x - 3, 52, 7, 3);
      stroke(1, 0, x - 6, 51, x - 6, 53);
      stroke(1, 0, x - 3, 51, x - 3, 53);
    }
    fill(4, 7, 12, 14, 6, 29, 6, 36, 16, 32, 26, 38, 40, 10, 38, 13, 28);
    for (let y = 12; y <= 36; y += 4) stroke(3, 0, 10 + (y % 3), y, 32 + (y % 3), y);
    oval(2, 20, 21, 10, 12);
    oval(3, 18, 22, 8, 9);
    stroke(4, 2, 10, 16, 30, 16);
    stroke(5, 0, 11, 15, 30, 15);
    fill(6, 16, 12, 19, 5, 22, 12, 19, 18);
    for (const x of [15, 23]) eye(x, 21, 4, 2.2);
    stroke(1, 0, 17, 27, 21, 27);
    fill(4, 17, 30, 22, 30, 21, 37, 18, 37);
  }),

  // Sacred heron with swept double plume, one leg tucked under the wing.
  cutout('bennu', '323066 486dac 80d1e7 e65527 ffb537 ffed79', ({ oval, stroke, arc, fill, eye, beat }) => {
    const a = beat * 2;
    oval(4, 26, 16, 13);
    oval(5, 26, 16, 11);
    oval(6, 25, 15, 9);
    stroke(4, 1.3, 33, 39, 31, 57);
    stroke(5, 0, 31, 57, 22, 58);
    stroke(4, 1.2, 37, 39, 40, 48);
    stroke(5, 0, 40, 48, 28, 43);
    arc(2, 4, 36, 35, 14, 37, 24, 14);
    arc(7, 2.6, 33, 36, 13, 35, 23, 14);
    oval(2, 26, 15, 8, 5);
    fill(1, 20, 14, 2, 19, 21, 18);
    eye(24, 14, 5, 2);
    arc(1, 1.3, 29, 14, 44, 5, 56, 16 + a);
    arc(3, 1, 32, 15, 45, 10, 53, 22 + a);
    oval(7, 36, 35, 14, 9);
    fill(1, 30, 29, 48, 29, 60, 49 + a, 34, 39);
    for (let i = 0; i < 4; i++) {
      fill(i % 2 ? 2 : 3, 28 + i * 3, 31, 35 + i * 3, 28, 44 + i * 5, 44 - i + a);
    }
    stroke(5, 0, 13, 59, 46, 59);
  }),
];
