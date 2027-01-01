/** Every baked creature must be a 64×64 palette sprite with three different frames. */
import { bakeFrames } from './pixlib.mjs';
import { asia } from './art-asia.mjs';
import { pacific } from './art-pacific.mjs';
import { americas } from './art-americas.mjs';
import { africa } from './art-africa.mjs';
import { europe } from './art-europe.mjs';

const creatures = [...asia, ...pacific, ...americas, ...africa, ...europe];
const ids = new Set();
const silhouettes = new Map();
if (creatures.length < 40) throw new Error(`expected at least 40 creatures, got ${creatures.length}`);

for (const creature of creatures) {
  if (ids.has(creature.id)) throw new Error(`duplicate ${creature.id}`);
  ids.add(creature.id);
  if (creature.palette.length !== 9 || creature.palette.slice(1).some((c) => !/^#[0-9a-f]{6}$/i.test(c))) {
    throw new Error(`${creature.id} palette`);
  }
  const frames = bakeFrames(creature.draw);
  if (frames.length < 3) throw new Error(`${creature.id} frames`);
  for (const frame of frames) {
    if (frame.length !== 64 || frame.some((row) => !/^[.o1-7]{64}$/.test(row))) {
      throw new Error(`${creature.id} invalid pixel data`);
    }
    const edge = frame[0] + frame[63] + frame.map((row) => row[0] + row[63]).join('');
    if (/[^.o]/.test(edge)) throw new Error(`${creature.id} extends into the outline margin`);
  }
  // Compare the resting silhouettes without palette or internal markings.
  const mask = Uint8Array.from(frames[0].join(''), (ch) => Number(ch !== '.'));
  for (const [id, other] of silhouettes) {
    let shared = 0;
    let total = 0;
    for (let i = 0; i < mask.length; i++) {
      shared += mask[i] & other[i];
      total += mask[i] | other[i];
    }
    if (shared / total > 0.93) throw new Error(`Check near-identical silhouettes of ${creature.id} and ${id}`);
  }
  silhouettes.set(creature.id, mask);
  const joined = frames.map((frame) => frame.join('\n'));
  if (new Set(joined).size < 3) throw new Error(`${creature.id} animation collapsed`);
  const opaque = [...joined[0]].filter((ch) => ch !== '.' && ch !== '\n').length;
  if (opaque < 40) throw new Error(`${creature.id} too empty (${opaque})`);
  const colors = new Set([...joined[0]].filter((ch) => ch !== '.' && ch !== '\n' && ch !== 'o'));
  if (colors.size < 3) throw new Error(`${creature.id} palette use ${[...colors].join('')}`);
}

console.log(`test-sprites: ok (${creatures.length})`);
