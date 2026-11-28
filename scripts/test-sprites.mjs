/** Every baked creature must be a 32×32 palette sprite with three different frames. */
import { bakeFrames } from './pixlib.mjs';
import { asia } from './art-asia.mjs';
import { pacific } from './art-pacific.mjs';
import { americas } from './art-americas.mjs';
import { africa } from './art-africa.mjs';
import { europe } from './art-europe.mjs';

const creatures = [...asia, ...pacific, ...americas, ...africa, ...europe];
const ids = new Set();
if (creatures.length < 40) throw new Error(`expected at least 40 creatures, got ${creatures.length}`);

for (const creature of creatures) {
  if (ids.has(creature.id)) throw new Error(`duplicate ${creature.id}`);
  ids.add(creature.id);
  if (!Array.isArray(creature.palette) || creature.palette.length < 8) {
    throw new Error(`${creature.id} palette`);
  }
  const frames = bakeFrames(creature.draw);
  if (frames.length < 3) throw new Error(`${creature.id} frames`);
  const joined = frames.map((frame) => frame.join('\n'));
  if (new Set(joined).size < 3) throw new Error(`${creature.id} animation collapsed`);
  const opaque = [...joined[0]].filter((ch) => ch !== '.' && ch !== '\n').length;
  if (opaque < 40) throw new Error(`${creature.id} too empty (${opaque})`);
  const colors = new Set([...joined[0]].filter((ch) => ch !== '.' && ch !== '\n' && ch !== 'o'));
  if (colors.size < 3) throw new Error(`${creature.id} palette use ${[...colors].join('')}`);
}

console.log(`test-sprites: ok (${creatures.length})`);
