// Each pose is drawn at native resolution. Transparent negative space separates
// the moving secondary shapes, paws, and plumes from the body.
import { pal } from './pixlib.mjs';
const inks = {
  ember: '742141 e74036 ff9764 f6ce59 fff0be 7affed',
  frost: '324379 7aa9e7 d4edff 907deb bcfaff 5ffff7',
  lagoon: '104467 138e92 69edc2 f29047 ffde80 bcff71',
  amethyst: '39256a 8544be eb9eff f84685 ffca96 60ffff',
  gold: '893242 e77724 ffc949 b23b47 fff4bb 70fff8',
  rose: '782461 e64680 ffa3bb 7656bc ffea99 56fdea',
  storm: '25214d 4c579e 9996ff 2882ad 84ffe8 ffb742',
  jade: '144535 4baa61 bdf27c c88a42 ffe89b 69ffff',
};
export function sprite(id, color, anatomy) {
  const palette = pal('#110f29', ...inks[color].split(' ').map((v) => '#' + v));
  const has = (trait) => anatomy.split(' ').includes(trait);
  return {
    id,
    palette,
    draw(p, t) {
      const rise = [0, -2, 1][t],
        flutter = [0, -4, 3][t];
      const sides = [-1, 1];
      const oval = (x, y, w, h, c) => p.ellipse(x, y + rise, w, h, c);
      const poly = (c, ...points) =>
        p.poly(
          points.map(([x, y]) => [x, y + rise]),
          c,
        );
      const arc = (x, y, u, v, a, b, c, r) => p.curve(x, y + rise, u, v + rise, a, b + rise, c, r);
      const line = (x, y, u, v, c) => p.line(x, y + rise, u, v + rise, c);
      const orb = (x, y, r) => {
        oval(x, y, r, r, '1');
        oval(x, y - 1, r - 1, r - 1, '6');
        oval(x - 1, y - 2, 1, 1, '7');
      };
      function wings(x, y, bat = false) {
        for (const side of sides) {
          const at = (n) => x + side * n;
          for (let i = 5; i >= 0; i--) {
            const tip = at(29 - 1.3 * i),
              end = y - 23 + 6 * i + flutter;
            poly('1', [x, y], [at(16), y - 13], [tip, end], [at(14), y + 14], [x, y + 9]);
            poly(i % 2 ? '2' : '3', [at(5), y], [at(15), y - 10], [tip, end], [at(12), y + 6]);
            line(at(14), y - 7, tip, end, bat ? 'o' : '5');
          }
          arc(at(5), y, at(17), y - 16, at(28), y - 21 + flutter, '4', 1.5);
          if (bat) poly('4', [at(17), y - 11], [at(14), y - 21], [at(21), y - 13]);
          else for (let i = 0; i < 4; i++) oval(at(9 + i * 3), y + 1 - i * 2, 2, 3, '5');
        }
      }
      function head(x, y, r) {
        for (const s of sides) {
          const at = (n) => x + s * n;
          if (has('mane'))
            for (let i = 0; i < 5; i++)
              poly(
                i % 2 ? '4' : '2',
                [at(2), y - 9 + i * 4],
                [at(r + 6), y - 14 + i * 6 + flutter],
                [at(r - 1), y + 5 + i * 2],
              );
          if (has('ear')) {
            poly('1', [at(2), y - 5], [at(r + 2), y - 17], [at(r), y + 2]);
            poly('3', [at(5), y - 5], [at(r + 1), y - 14], [at(r - 2), y - 2]);
          }
          if (has('horn') || has('antler')) {
            arc(at(r - 3), y - 4, at(r + 9), y - 7, at(r + 4), y - 17, '4', 2.4);
            arc(at(r - 3), y - 5, at(r + 8), y - 8, at(r + 4), y - 18, '5', 1.1);
            if (has('antler')) {
              line(at(r + 5), y - 11, at(r), y - 17, '5');
              line(at(r + 5), y - 13, at(r + 9), y - 16, '5');
            }
          }
          if (has('fin')) poly('4', [at(2), y], [at(r + 6), y - 9 + flutter], [at(r + 3), y + 5]);
        }
        oval(x, y, r, r * 0.91, '1');
        oval(x - 1, y - 1, r - 1, r * 0.82, '2');
        oval(x - 2, y - 4, r * 0.72, r * 0.43, '3');
        for (const s of sides) {
          const u = x + s * Math.round(r * 0.48);
          poly('1', [x, y], [u + s * 4, y - 4], [u + s * 3, y + 3], [u - s * 2, y + 3]);
          line(u - s * 2, y + 1, u + s * 2, y - 1, '6');
          oval(u, y, 1.6, 1.7, '7');
          line(u - s * 2, y + 4, u + s * 2, y + 2, '5');
          if (has('fang')) poly('7', [u - 2, y + 5], [u + 2, y + 5], [u, y + 11]);
        }
        if (has('beak')) poly('5', [x - 3, y + 2], [x + 4, y + 2], [x, y + 9]);
        if (has('snout')) {
          oval(x, y + 5, 5, 3, '3');
          oval(x, y + 4, 2.5, 1.8, 'o');
        }
        if (has('crown'))
          poly(
            '5',
            [x - 8, y - 6],
            [x - 10, y - 13],
            [x - 4, y - 10],
            [x, y - 18],
            [x + 4, y - 10],
            [x + 10, y - 13],
            [x + 8, y - 6],
          );
        if (has('hat')) {
          oval(x, y - 8, 14, 3, '1');
          poly('4', [x - 9, y - 9], [x - 6, y - 18], [x + 5, y - 19], [x + 10, y - 9]);
          line(x - 10, y - 9, x + 10, y - 9, '5');
        }
        if (has('dish')) {
          oval(x, y - 8, 10, 3, '5');
          oval(x, y - 9, 7, 2, '6');
        }
        if (has('rune')) poly('5', [x - 3, y - 9], [x + 2, y - 9], [x + 1, y + 6], [x - 2, y + 4]);
        orb(x, y - 6, 2.5);
      }
      if (has('bird')) {
        for (let i = -2; i <= 2; i++) {
          const tip = 32 + i * 6 + flutter;
          arc(32, 32, 30 + i * 8, 49, tip, 58 - Math.abs(i) * 4, '2', 2.7);
          line(32, 36, tip, 56 - Math.abs(i) * 4, '5');
        }
        wings(32, 31);
        oval(32, 32, 8, 12, '1');
        oval(31, 31, 7, 9, '2');
        for (let i = 0; i < 3; i++)
          poly(i % 2 ? '5' : '3', [25 + i, 30 + i * 4], [39 - i, 30 + i * 4], [32, 38 + i * 3]);
        head(32, 22, 8);
      } else if (has('serpent')) {
        if (has('wings')) wings(32, 32);
        for (let i = 46; i >= 0; i--) {
          const x = 32 + Math.sin(i * 0.143) * 16 + (flutter * i) / 50,
            y = 17 + i * 0.84;
          const r = 6 - i * 0.097;
          oval(x, y, r + 1, r + 1, '1');
          oval(x, y - 1, r, r, '2');
          oval(x - 1, y - 2, r * 0.75, r * 0.52, i % 6 < 2 ? '5' : '3');
          if (i % 5 === 0) poly('4', [x - 1, y - 2], [x + 6, y - 8], [x + 2, y + 1]);
        }
        head(29, 21, 10);
      } else if (has('whale')) {
        const tail = 15 + flutter;
        poly('3', [44, 31], [46, tail - 5], [53, tail], [60, tail - 4], [55, tail + 7]);
        arc(20, 32, 42, 52, 53, tail + 3, '2', 5);
        oval(22, 32, 18, 11, '1');
        oval(21, 30, 17, 10, '2');
        oval(19, 27, 14, 6, '3');
        arc(7, 34, 19, 41, 39, 36, '5', 2);
        poly('2', [22, 34], [39, 51 + flutter], [33, 34]);
        if (has('bones'))
          for (let i = 0; i < 6; i++) arc(19 + i * 4, 24, 15 + i * 4, 29, 19 + i * 4, 38, '7', 1.2);
        if (has('ear')) poly('1', [8, 26], [14, 13], [20, 23]);
        oval(13, 31, 3, 2, 'o');
        oval(12, 30, 2, 1, '6');
      } else if (has('beast')) {
        if (has('tails')) {
          for (let i = 0; i < 9; i++) {
            const x = 27 + i * 4,
              y = 6 + i * i * 0.62 + flutter;
            arc(39, 39, 26 + i * 4, 22 + i * 3, x, y, '1', 3.5);
            arc(39, 38, 26 + i * 4, 21 + i * 3, x, y, '2', 2.5);
            poly('5', [x - 3, y + 7], [x + 2, y - 2], [x + 3, y + 5], [x, y + 10]);
          }
        } else arc(42, 38, 62, 38, 54, 17 + flutter, '3', 2);
        for (const i of [0, 1, 2, 3]) {
          const x = [19, 26, 39, 46][i],
            foot = x + (i % 2 ? 4 : -4);
          poly(i % 2 ? '1' : '2', [x - 5, 34], [x + 4, 37], [foot + 1, 54], [foot - 4, 54]);
          oval(foot - 3, 54, 4, 2, '5');
        }
        oval(34, 36, 17, 10, '1');
        oval(34, 34, 16, 9, '2');
        oval(36, 31, 12, 5, '3');
        for (let i = 0; i < 4; i++) poly('4', [28 + i * 5, 28], [31 + i * 5, 29], [30 + i * 5, 37]);
        if (has('wings')) poly('5', [27, 33], [49, 10 + flutter], [45, 23], [50, 21], [40, 34]);
        head(19, 25, 11);
        arc(14, 35, 21, 43, 28, 34, '4', 1.4);
        orb(20, 40, 3);
      } else if (has('legs') || has('tentacles')) {
        for (const s of sides)
          for (let i = 0; i < 4; i++) {
            const outer = 32 + s * (28 - i * 4),
              y = 27 + i * 8 + flutter;
            arc(32, 29, outer, 10 + i * 11, outer, y, '2', has('legs') ? 1.4 : 3);
            arc(outer, y, outer - s * 2, y + 7, outer - s * 5, y + 3, '3', has('legs') ? 1 : 2);
            oval(outer, y, 1.5, 1.5, '5');
          }
        oval(32, 24, 13, 16, '1');
        oval(32, 23, 11, 14, '2');
        oval(30, 17, 8, 7, '3');
        head(32, 32, 11);
      } else {
        if (has('wings') || has('bat')) wings(32, 33, has('bat'));
        if (has('hair') || has('veil'))
          for (const s of sides)
            for (let i = 0; i < 3; i++)
              arc(
                32 + s * 6,
                16,
                32 + s * (18 + i * 3),
                34,
                32 + s * (11 + i * 5) + flutter,
                49 + i * 3,
                i % 2 ? '2' : '1',
                3,
              );
        if (has('specter')) {
          for (let i = -2; i <= 2; i++)
            arc(32, 32, 32 + i * 9, 46, 32 + i * 6 + flutter, 58 - 3 * Math.abs(i), '2', 3 - i * 0.4);
        } else
          for (const s of sides) {
            const u = 32 + s * 7;
            p.thick(u, 38, u + s * 3, 54, '1', 4);
            p.ellipse(u + s * 5, 55, 6, 3, '2');
            p.line(u, 52, u + s * 5, 52, '5');
          }
        const r = has('giant') ? 15 : 10;
        for (const s of sides) {
          const x = 32 + s * (r + 6),
            y = 41 + s * flutter;
          arc(32, 31, x, 24, x, y, '1', has('giant') ? 5 : 3);
          oval(x, y, 4, 5, '3');
          line(x - 3, y - 2, x + 3, y - 2, '4');
          if (has('staff') && s === 1) {
            line(x - 2, 15, x + 2, 56, '5');
            orb(x - 2, 15, 4);
          }
        }
        oval(32, 35, r, 13, '1');
        oval(31, 33, r - 1, 10, '2');
        poly('3', [32 - r, 28], [32 + r, 28], [32, 43]);
        for (let i = 0; i < 3; i++) line(26, 35 + i * 4, 38, 35 + i * 4, '4');
        head(32, 21, 10);
        if (has('beard')) poly('5', [24, 27], [40, 27], [32, 40]);
        orb(32, 35, 3);
      }
      const x = [7, 10, 6][t],
        y = [16, 12, 9][t];
      line(x - 2, y, x + 2, y, '6');
      line(x, y - 2, x, y + 2, '6');
      p.p(x, y + rise, '7');
    },
  };
}
