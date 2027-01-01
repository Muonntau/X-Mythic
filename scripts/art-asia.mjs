import { cutout } from './brush.mjs';

export const asia = [
  // A red fox springs after foxfire. Its three young tails curl behind.
  cutout('kitsune', '912b29 f56a23 ffb34b a03745 48f3f9 ffe9c5', ({ fill, arc, stroke, eye, oval, beat: b }) => {
    for (let i = 0; i < 3; i++) {
      const x = 26 + 14 * i,
        y = 6 + 4 * i * i + b * 3;
      arc(1, 5, 41, 36, x + 6, 23, x, y + 5);
      arc(2, 4, 40, 35, x + 5, 23, x, y + 5);
      arc(3, 1.5, 39, 34, x + 1, 23, x - 1, y + 5);
      fill(6, x - 4, y + 8, x - 4, y, x + 4, y + 7, x + 4, y + 11);
    }
    fill(1, 24, 33, 27, 43, 12, 56, 8, 54, 20, 39, 42, 31, 52, 47, 47, 54, 43, 53, 45, 45);
    oval(2, 32, 36, 14, 8);
    fill(6, 15, 34, 30, 40, 21, 48, 19, 44, 17, 47);
    stroke(2, 3, 23, 38, 20, 49, 16, 52);
    stroke(2, 3, 39, 36, 35, 47, 38, 52);
    fill(2, 4, 34, 10, 27, 8, 16, 16, 22, 24, 12, 25, 27, 29, 31, 20, 36, 11, 38);
    fill(1, 23, 17, 18, 23, 23, 25);
    fill(6, 5, 35, 23, 30, 18, 37, 10, 38);
    eye(14, 29);
    stroke(4, 0, 19, 29, 25, 26);
    oval(5, 8, 44 + 2 * b, 3, 4);
    oval(7, 8, 45 + 2 * b, 1, 2);
  }),
  cutout('kappa', '184c48 59b653 bdea72 9a602a ffcc49 57f0ff', ({ fill, arc, oval, eye, stroke, beat: b }) => {
    oval(1, 39, 36, 15, 15);
    oval(4, 41, 35, 12, 13);
    stroke(5, 1, 36, 30, 44, 29, 48, 35, 45, 41, 39, 42, 35, 37, 36, 30);
    stroke(5, 1, 48, 35, 53, 35);
    oval(2, 29, 39, 10, 13);
    oval(3, 26, 40, 6, 9);
    for (const y of [36, 40, 44]) stroke(1, 0, 22, y, 30, y);
    for (const s of [-1, 1]) {
      const x = 31 + s * 12;
      oval(2, x, 48, 8, 6);
      fill(3, x, 49, x + 7, 57, x, 55, x - 4, 58, x - 9, 55);
    }
    arc(2, 3, 22, 32, 10, 40, 8, 31 + b * 3);
    arc(2, 3, 36, 32, 44, 40, 34, 46 + b);
    oval(2, 24, 22, 14, 11);
    oval(3, 20, 24, 10, 8);
    eye(15, 22, 'o');
    eye(28, 22, 'o');
    fill(4, 6, 27, 17, 23, 27, 27, 19, 32);
    fill(5, 6, 27, 17, 23, 27, 27);
    for (let i = 0; i < 6; i++) fill(1, 9 + i * 5, 17, 8 + i * 5, 10, 17 + i * 5, 15);
    oval(5, 24, 12, 13, 4);
    oval(6, 24, 11, 10, 2);
    oval(7, 20 + b * 4, 10, 3, 1);
    oval(6, 33, 5 - 2 * b, 2);
  }),
  cutout('tengu', '323351 e0332e ff7741 746fc8 ffd14e c6dfec', ({ fill, arc, oval, eye, stroke, beat: b }) => {
    for (let i = 0; i < 5; i++) {
      const x = 4 + i * 2,
        y = 7 + i * 7 + 3 * b;
      fill(1, 32, 30, 21, 16, x, y, x + 5, y + 9, 27, 42);
      stroke(4, 1, x + 2, y + 4, 22, 30 + i);
    }
    for (let j = 0; j < 3; j++) stroke(4, 1, 10 + j * 4, 22 + 3 * b + j, 21 + j, 32);
    stroke(1, 3, 31, 40, 25, 55, 20, 55);
    stroke(1, 3, 39, 40, 46, 49, 49, 48);
    stroke(5, 1, 18, 58, 27, 58);
    stroke(5, 1, 45, 53, 54, 50);
    fill(4, 30, 24, 20, 45, 45, 44, 39, 24);
    fill(6, 22, 25, 37, 35, 39, 24, 43, 36, 34, 40);
    oval(2, 35, 19, 10, 10);
    fill(3, 39, 18, 59, 16 + b, 60, 19 + b, 38, 23);
    eye(39, 17, 5);
    stroke('o', 1, 32, 12, 40, 15);
    stroke(1, 1, 40, 24, 44, 23);
    fill(1, 26, 18, 24, 9, 41, 8, 33, 13, 31, 27, 23, 30);
    fill('o', 28, 10, 30, 4, 38, 4, 40, 9);
    stroke(5, 0, 29, 8, 38, 8);
    for (let i = 0; i < 5; i++) oval(5, 27 + i * 3, 27 + Math.sin(i) * 3, 2);
    stroke(6, 1, 13, 47, 55, 30 + b * 2);
    stroke(5, 1.5, 18, 38, 23, 48);
    oval(2, 22, 40, 4);
  }),
  cutout('bake-kujira', '254568 77a3b5 c8e4fa 377d98 6cffff 8f96fa', ({ fill, stroke, oval, arc, beat: b }) => {
    const y = 17 + b * 4;
    fill(2, 51, 29, 46, y - 6, 54, y - 1, 60, y - 9, 59, y + 4, 55, 29);
    stroke(7, 1, 48, y - 4, 54, y, 60, y - 7);
    arc(2, 2, 12, 30, 42, 21, 53, 31);
    for (let i = 0; i < 7; i++) {
      const x = 25 + 4 * i;
      arc(3, 1.5, x, 27, x - 5, 39 - b, x + 2, 46 - i);
      stroke(7, 0, x - 1, 27, x + 1, 24 - (i % 2));
    }
    fill(3, 3, 36, 7, 27, 19, 21, 24, 26, 19, 37);
    stroke(7, 1, 4, 36, 16, 38, 22, 36);
    arc(3, 1.5, 4, 39, 16, 46, 22, 40);
    oval(1, 16, 30, 4);
    oval(5, 16, 30, 2);
    stroke(2, 1.5, 28, 37, 36, 50, 44, 54);
    for (let i = 0; i < 3; i++) {
      const x = 9 + i * 16 + b * (i + 1),
        u = 14 - (i % 2) * 5;
      stroke(6, 1, x, u, x + 4, u + 3, x + 9, u - 1);
    }
    for (let i = 0; i < 2; i++) {
      const x = 9 + 12 * i + b * 2;
      oval(4, x, 51 + i * 4, 4, 2);
      fill(5, x + 2, 51 + i * 4, x + 7, 47 + i * 4, x + 7, 55 + i * 4);
    }
  }),
  cutout('kumiho', '41467a 949ce6 e1e4ff bb2864 ff3778 a28aff', ({ fill, arc, stroke, eye, oval, beat: b }) => {
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.49 + b * 0.06,
        x = 32 + Math.sin(a) * 26,
        y = 33 - Math.cos(a) * 29;
      const u = 32 + Math.sin(a) * 13,
        v = 33 - Math.cos(a) * 13;
      fill(2, u - 4, v + 4, x - Math.cos(a) * 4, y + 7, x, y, x + Math.cos(a) * 4, y + 7, u + 4, v + 4);
      arc(1, 4.5, 32, 47, x, 33, x, y + 7);
      arc(3, 3.5, 32, 47, x, 33, x, y + 7);
      arc(7, 1, 32, 47, x - 2, 33, x, y + 7);
      oval(6, x, y + 5, 1.5, 2);
    }
    oval(1, 32, 48, 14, 11);
    oval(3, 32, 47, 10, 10);
    fill(7, 24, 57, 27, 41, 31, 57, 33, 57, 37, 41, 40, 57);
    fill(4, 21, 37, 43, 37, 33, 46);
    fill(1, 17, 29, 20, 15, 30, 23, 36, 23, 45, 15, 47, 30, 32, 42);
    fill(7, 18, 32, 21, 18, 29, 25, 35, 25, 44, 18, 46, 32, 32, 40);
    for (const s of [-1, 1]) {
      stroke(4, 1.5, 32 + s * 4, 32, 32 + s * 9, 28);
      stroke(4, 0, 32 + s * 5, 35, 32 + s * 11, 32);
      oval(5, 32 + s * 5, 31, 1.4);
    }
    oval('o', 32, 36, 2, 1);
    oval(5, 32, 28, 1, 3);
  }),
  cutout('haetae', '36506c 5b92aa aeddec ce5724 ffca38 fff2a7', ({ arc, oval, stroke, fill, eye, beat: b }) => {
    arc(2, 2, 47, 39, 62, 33, 54, 20 + b * 2);
    oval(3, 53, 21 + b * 2, 5);
    oval(1, 52, 21 + b * 2, 2);
    oval(2, 39, 36, 14, 11);
    for (let i = 0; i < 5; i++) stroke(1, 1, 31 + i * 4, 30, 32 + i * 4, 39);
    for (const x of [14, 24, 37, 47]) {
      stroke(1, 4, x, 39, x, 53);
      oval(3, x - 1, 53, 5, 3);
      stroke(5, 1, x - 3, 49, x + 3, 49);
    }
    for (let i = 0; i < 11; i++) {
      const x = 23 + Math.cos(i * 0.57) * 14,
        y = 28 + Math.sin(i * 0.57) * 14;
      oval(1, x, y, 6);
      oval(3, x - 1, y - 1, 4);
      oval(2, x, y, 2);
    }
    oval(2, 22, 28, 11);
    oval(3, 21, 32, 9, 5);
    fill(5, 18, 20, 21, 3, 26, 20);
    stroke(4, 1, 21, 13, 24, 12);
    eye(16, 25);
    eye(27, 25);
    oval('o', 21, 30, 4, 2);
    oval(4, 21, 36, 6, 2);
    fill(4, 6, 31, 8, 40, 16, 33, 13, 41, 21, 36, 17, 46, 9, 47, 4, 42);
    fill(5, 8, 38 + b * 4, 11, 43, 19, 38, 15, 46, 9, 45);
  }),
  cutout('qilin', '165863 159d92 75efbb c06b36 ffda65 ffcf7a', ({ arc, stroke, fill, oval, eye, beat: b }) => {
    for (let i = 0; i < 4; i++) arc(i % 2 ? 5 : 4, 1.5, 46, 34, 51, 9 + i * 3, 59 - i, 17 + i * 3 + b * 2);
    for (let i = 0; i < 4; i++) {
      const x = [24, 30, 40, 46][i],
        u = [12, 33, 35, 52][i],
        y = [46 + b * 3, 56, 52, 55][i];
      stroke(1, 2, x, 35, x - 4, 46, u, y);
      stroke(5, 1, u - 2, y + 2, u + 2, y + 2);
    }
    oval(2, 35, 35, 15, 8);
    for (let i = 0; i < 5; i++) arc(3, 1, 28 + 4 * i, 32, 30 + 4 * i, 39, 32 + 4 * i, 32);
    arc(2, 6, 30, 36, 21, 31, 20, 21);
    arc(3, 1.5, 27, 40, 18, 31, 17, 22);
    for (let i = 0; i < 4; i++) fill(5, 20, 18 + i * 3, 34 + i * 2, 10 + i * 6 + b * 2, 26, 26 + i * 3);
    fill(2, 5, 23, 17, 13, 25, 20, 20, 24, 7, 29);
    eye(16, 20);
    oval(3, 8, 26, 4, 3);
    stroke(5, 1.3, 20, 15, 16, 8, 19, 4);
    stroke(5, 1, 17, 10, 11, 9, 9, 5);
    stroke(4, 1.4, 24, 18, 29, 8, 34, 6);
  }),
  cutout('long', '8b1927 e3352f ff9e3a 7d421d fde467 43f0da', ({ arc, stroke, fill, oval, eye, beat: b }) => {
    for (let i = 40; i >= 0; i--) {
      const x = 32 + 18 * Math.sin(i * 0.22),
        y = 18 + i + b * Math.sin(i * 0.4),
        r = 6 - i / 10;
      oval(1, x, y, r + 1, r);
      oval(2, x, y - 1, r, r);
      oval(5, x - 1, y + 1, r * 0.67, r * 0.48);
      if (i % 3 === 0) fill(3, x - 3, y - 2, x + 2, y - 8, x + 3, y);
    }
    for (const s of [-1, 1]) {
      const x = 32 + s * 13,
        y = s === 1 ? 32 : 43;
      stroke(2, 2, x, y, x + 5 * s, y + 3, x + 8 * s, y - 2);
      for (const i of [-2, 0, 2]) stroke(5, 0, x + 8 * s, y - 2, x + 8 * s + i, y - 5);
    }
    fill(3, 11, 20, 36, 10, 29, 17, 39, 19, 27, 24, 18, 30);
    fill(2, 5, 20, 15, 19, 17, 13, 28, 15, 22, 25, 6, 25);
    eye(17, 18);
    stroke(5, 1, 19, 14, 23, 7, 33, 4);
    stroke(5, 1, 27, 6, 26, 3);
    stroke(5, 1, 15, 15, 11, 6, 16, 4);
    oval(4, 7, 21, 3, 2);
    arc(5, 0.8, 8, 23, 3, 41 + b * 3, 20, 29);
    arc(5, 0.8, 10, 22, 16, 38 + b * 3, 28, 30);
    oval(6, 50, 9 + b, 4);
    oval(7, 49, 8 + b, 1.5);
  }),
  cutout('jiangshi', '352459 5148aa 888be5 a1244d fadc59 89cfb5', ({ arc, stroke, fill, oval, eye, beat: b }) => {
    const d = b * 3;
    for (let i = 0; i < 2; i++) {
      const x = 29 + 8 * i;
      stroke(1, 3, x, 44 + d, x, 54 + d);
      oval('o', x - 2, 55 + d, 5, 2);
      stroke(7, 1, x - 6, 57 + d, x + 3, 57 + d);
    }
    fill(1, 24, 25 + d, 40, 25 + d, 49, 50 + d, 15, 50 + d);
    fill(2, 24, 25 + d, 37, 25 + d, 40, 48 + d, 20, 48 + d);
    stroke(5, 0, 16, 49 + d, 47, 49 + d);
    for (let i = 0; i < 2; i++) {
      const x = 7 + i * 12,
        y = 27 + d + i * 6;
      stroke(6, 2, x - 2, y, x + 17, y);
      fill(2, x + 6, y - 4, x + 23, y - 5, x + 22, y + 5, x + 6, y + 7);
      stroke(3, 2, x + 7, y - 3, x + 7, y + 5);
      stroke(5, 1, x + 10, y - 3, x + 10, y + 4);
    }
    oval(6, 31, 20 + d, 11, 9);
    eye(24, 21 + d, 4);
    eye(35, 21 + d, 4);
    stroke('o', 0, 26, 25 + d, 32, 25 + d);
    stroke(7, 1, 27, 26 + d, 27, 28 + d);
    oval(4, 32, 13 + d, 12, 7);
    oval(1, 32, 15 + d, 16, 3);
    oval(5, 32, 6 + d, 3, 2);
    fill(5, 26, 14 + d, 32, 14 + d, 31 + b, 28 + d, 25 + b, 28 + d);
    stroke(4, 0, 27, 16 + d, 30, 18 + d, 27, 20 + d, 30, 23 + d);
    arc(4, 1.5, 41, 17 + d, 52, 16 + d, 54, 37 + d);
    oval(5, 54, 39 + d, 2);
  }),
  cutout('naga', '104653 0d9886 47e6b0 b96b32 ffe073 f43966', ({ oval, fill, stroke, arc, eye, beat: b }) => {
    oval(1, 31, 52, 22, 7);
    oval(2, 30, 50, 20, 6);
    arc(3, 2, 14, 50, 32, 45, 45, 53);
    arc(2, 3, 19, 53, 47, 61, 56, 41 + b * 4);
    oval(5, 56, 40 + b * 4, 2);
    oval(1, 31, 45, 17, 6);
    oval(2, 31, 43, 16, 5);
    for (const s of [-1, 1]) {
      const x = 32 + s * 14;
      arc(2, 4, x, 19, x + 6 * s, 31, 32, 46);
      oval(3, x, 21, 7, 9);
      oval(1, x, 22, 5, 6);
      oval(5, x, 14, 3, 3);
      eye(x + s * 2, 22, 5);
      stroke(6, 0, x, 26, x + s * 4, 29 + b * 2);
    }
    oval(2, 32, 23, 11, 15);
    fill(5, 25, 23, 39, 23, 36, 47, 27, 47);
    for (let y = 30; y < 47; y += 4) stroke(4, 0, 27, y, 36, y);
    oval(3, 32, 22, 9, 7);
    eye(27, 21);
    eye(37, 21);
    fill(4, 23, 16, 23, 8, 28, 12, 32, 3, 36, 12, 41, 8, 41, 16);
    stroke(5, 1, 23, 15, 41, 15);
    oval(6, 32, 12, 2);
    stroke(6, 1, 32, 26, 32 + b, 31);
  }),
  cutout('garuda', '85351b e98820 ffcd4c c32d38 8bf5e9 f6e4a2', ({ oval, fill, stroke, eye, beat: b }) => {
    for (let i = -2; i < 3; i++) fill(i % 2 ? 4 : 3, 29, 33, 35, 33, 32 + i * 7, 59 - Math.abs(i) * 4);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const x = 32 + s * (28 - i),
          y = 8 + i * 6 + 4 * b;
        fill(i % 2 ? 4 : 2, 32, 30, 32 + s * 12, 18, x, y, x - s * 4, y + 9, 32, 39);
        stroke(3, 1, x, y, 32 + s * 11, 21 + i * 2);
      }
      stroke(2, 3, 32 + s * 5, 35, 32 + s * 14, 41, 32 + s * 10, 49);
      for (let j = -3; j <= 3; j += 3) stroke(3, 1, 32 + s * 10, 49, 32 + s * 12 + j, 53);
      stroke(2, 3, 32 + s * 6, 28, 32 + s * 14, 31, 32 + s * 12, 21);
      oval(5, 32 + s * 12, 24, 3, 1);
    }
    oval(4, 32, 31, 9, 11);
    fill(3, 23, 25, 41, 25, 32, 38);
    oval(5, 32, 30, 3);
    oval(6, 32, 19, 8, 8);
    eye(28, 18, 4);
    eye(36, 18, 4);
    fill(2, 27, 21, 32, 18, 37, 21, 32, 29);
    fill(3, 24, 14, 24, 7, 28, 10, 32, 2, 36, 10, 40, 7, 40, 14);
    oval(4, 32, 10, 2);
  }),
  cutout('yeti', '303357 95b8e4 e2f2fa 466e9d f9b754 55dcf6', ({ oval, fill, stroke, eye, beat: b }) => {
    for (const s of [-1, 1]) {
      const x = 31 + s * 11;
      stroke(4, 6, x, 39, x + 3 * s, 52 + b * s);
      oval(2, x + 3 * s, 54 + b * s, 9, 4);
      for (let j = -4; j <= 4; j += 4) oval(7, x + 4 * s + j, 56 + b * s, 2, 2);
    }
    oval(2, 33, 31, 19, 18);
    oval(3, 31, 29, 17, 15);
    for (let i = 0; i < 6; i++) fill(3, 17 + i * 5, 36, 26 + i * 5, 37, 21 + i * 5, 47 - (i % 2) * 4);
    for (const s of [-1, 1]) {
      const x = 32 + s * 16,
        y = 36 + s * b * 3;
      stroke(2, 8, x, 25, x + s * 6, y, x + s * 5, y + 9);
      stroke(3, 5, x, 24, x + s * 5, y);
      oval(1, x + s * 5, y + 10, 6, 5);
      for (let j = -4; j <= 4; j += 4) oval(4, x + s * 5 + j, y + 12, 2, 3);
    }
    oval(3, 28, 19, 13, 12);
    oval(1, 25, 19, 10, 6);
    for (let i = 0; i < 4; i++) fill(7, 18 + 4 * i, 13, 22 + 4 * i, 4 + (i % 2) * 4, 24 + 4 * i, 14);
    eye(21, 18);
    eye(29, 18);
    oval(4, 24, 24, 7, 4);
    stroke(1, 1, 21, 24, 27, 24);
    fill(7, 17, 25, 25, 30, 32, 25, 26, 37);
  }),
  cutout(
    'manananggal',
    '46133d 9c2f5e ff5d70 492968 ffe7ac e49b98',
    ({ arc, stroke, oval, fill, eye, beat: b }) => {
      for (const s of [-1, 1]) {
        const y = 12 + 4 * b;
        fill(
          4,
          32,
          29,
          32 + s * 16,
          y,
          32 + s * 25,
          y + 6,
          32 + s * 30,
          39,
          32 + s * 20,
          32,
          32 + s * 16,
          37,
          32 + s * 12,
          33,
          32 + s * 8,
          38,
        );
        for (let j = 0; j < 3; j++) {
          const x = 32 + s * (14 + j * 8);
          fill(2, 32 + s * 16, y, x, 36, x - s * 6, 32);
          stroke(1, 1, 32 + s * 16, y, x, 36);
        }
        stroke(3, 1, 32, 28, 32 + s * 16, y, 32 + s * 24, y + 5);
        stroke(6, 2, 32 + s * 4, 28, 32 + s * 10, 39, 32 + s * 14, 41);
      }
      for (let i = 0; i < 4; i++)
        arc(i % 2 ? 2 : 3, 1.7, 28 + i * 2, 34, 17 + i * 10, 49, 27 + i * 3 + 4 * b, 58 - i * 2);
      oval(1, 32, 20, 12, 15);
      oval(6, 32, 20, 8, 8);
      fill(1, 23, 20, 25, 12, 36, 10, 40, 20, 34, 14);
      eye(28, 20, 3);
      eye(36, 20, 3);
      fill(3, 24, 27, 32, 30, 40, 27, 36, 38, 28, 38);
      stroke(5, 0, 27, 35, 37, 35);
    },
  ),
  cutout('tikbalang', '352135 994637 df8455 4a4157 ffd559 92f9c3', ({ fill, stroke, eye, oval, arc, beat: b }) => {
    stroke(1, 3, 33, 36, 44, 44, 43, 56, 38, 58);
    stroke(2, 3, 30, 37, 17, 39, 19, 54, 14, 57);
    stroke(4, 2, 41, 57, 37, 58);
    stroke(4, 2, 18, 55, 14, 57);
    fill(2, 22, 20, 43, 21, 36, 39, 27, 40);
    fill(3, 23, 23, 40, 23, 31, 30);
    stroke(1, 2, 23, 24, 11, 34, 10, 49);
    stroke(3, 1, 22, 23, 10, 33, 9, 45);
    stroke(2, 2, 41, 24, 49, 35, 52, 18 + 3 * b);
    oval(5, 52, 21 + 3 * b, 3, 1);
    for (let j = 0; j < 5; j++) fill(4, 27, 8 + 3 * j, 43 + b * 3, 12 + 4 * j, 31, 15 + 3 * j);
    fill(2, 11, 22, 22, 11, 21, 4, 27, 8, 33, 3, 32, 15, 27, 24, 15, 29);
    fill(3, 14, 19, 22, 11, 25, 13, 17, 21);
    oval(1, 15, 24, 6, 4);
    eye(24, 15);
    stroke(5, 1, 13, 25, 17, 25);
    arc(4, 1.5, 34, 35, 43, 35, 53, 48 + b * 3);
  }),
  cutout('bakunawa', '342666 744fc3 c691f7 eb548a ffc471 61def1', ({ fill, arc, oval, stroke, eye, beat: b }) => {
    // The jaw opens around the eclipsed moon.
    oval(5, 33, 28 + b, 12);
    oval(7, 31, 27 + b, 11);
    oval(5, 28, 22 + b, 3);
    oval(5, 35, 30 + b, 2);
    for (let i = 0; i <= 50; i++) {
      const a = 1.12 + i * 0.114,
        x = 32 + 23 * Math.cos(a),
        y = 32 + 22 * Math.sin(a);
      oval(1, x, y, 2 + i / 10);
      oval(2, x, y - 1, 1.6 + i / 12);
      if (i % 3 === 0) oval(6, x, y - 2, 1.6);
    }
    fill(2, 52, 25, 48, 16, 34, 8, 48, 8, 58, 16, 54, 34);
    fill(3, 58, 19, 44, 20, 33, 26 - 2 * b, 42, 17, 55, 14);
    fill(3, 54, 33, 34, 41 + 2 * b, 49, 43, 57, 38);
    for (let i = 0; i < 3; i++) fill(7, 40 + 4 * i, 22 - i, 44 + 4 * i, 20 - i, 42 + 4 * i, 26 - i);
    eye(49, 15);
    stroke(4, 2, 56, 16, 47, 11, 43, 4);
    for (let i = 0; i < 4; i++) fill(6, 9, 27 + 4 * i, 3, 22 + 6 * i, 9, 34 + 4 * i);
  }),
  cutout('barong', '70272a d83925 f77926 553133 ffd24b ffe8a1', ({ fill, stroke, oval, eye, arc, beat: b }) => {
    for (const x of [14, 25, 38, 49]) {
      stroke(4, 3, x, 38, x, 55 + b * (x % 2));
      oval(5, x - 2, 56 + b * (x % 2), 5, 2);
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = 32 + s * (12 + i * 3);
        fill(i % 2 ? 5 : 6, x - 4, 20, x + 3, 18, x + s * b * 2, 51 - (i % 2) * 6);
      }
      oval(1, 32 + s * 20, 18, 7, 8);
      oval(5, 32 + s * 20, 18, 5, 6);
      oval(2, 32 + s * 20, 18, 3);
    }
    oval(1, 32, 29, 18, 16);
    oval(2, 32, 28, 15, 14);
    for (let j = -2; j < 3; j++) {
      const x = 32 + 6 * j,
        y = 4 + Math.abs(j) * 3;
      fill(5, x - 5, 18, x, y, x + 5, 18);
      oval(3, x, y + 5, 2);
    }
    oval(6, 32, 15, 3);
    for (const s of [-1, 1]) {
      const x = 32 + s * 8;
      oval(5, x, 24, 7);
      oval(7, x, 24, 5);
      eye(x, 24, 'o');
      arc(6, 2, x, 32, x + s * 8, 43, x + s * 9, 31);
    }
    oval(4, 32, 36, 9, 5);
    oval(3, 32, 32, 6, 3);
    for (let i = -1; i < 2; i++) oval(7, 32 + i * 4, 36, 1.5, 2);
    fill(2, 27, 39, 37, 39, 35, 49 + b, 32, 53 + b, 29, 49 + b);
    stroke(5, 1, 32, 40, 32, 48 + b);
  }),
  cutout(
    'krasue',
    '301942 842957 f74474 d7a48d ffd25b 68fbd3',
    ({ oval, eye, arc, stroke, fill, glint, beat: b }) => {
      for (let i = 0; i < 5; i++) {
        const x = 28 + i * 2,
          u = 23 + i * 4 + b * 4;
        arc(2, 2.4, x, 28, 8 + i * 12, 41, u, 57 - (i % 3) * 5);
        arc(i % 2 ? 5 : 3, 1, x, 28, 8 + i * 12, 41, u, 57 - (i % 3) * 5);
        oval(6, u, 58 - (i % 3) * 5, 1.4);
      }
      oval(6, 32, 35, 6, 5);
      oval(5, 31, 35, 3);
      oval(1, 32, 20, 16, 15);
      for (const s of [-1, 1]) arc(1, 3.5, 32 + s * 14, 16, 32 + s * 18, 35, 32 + s * (24 + b * 2), 32);
      oval(4, 32, 22, 11, 10);
      fill(1, 20, 21, 22, 10, 40, 9, 45, 23, 34, 14, 29, 21, 29, 16);
      eye(26, 23, 6);
      eye(38, 23, 6);
      stroke(2, 1, 30, 28, 34, 28);
      glint(10, 19 + 3 * b, 6);
      glint(49, 44 - 3 * b, 5);
    },
  ),
];
