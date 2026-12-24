// Embervale Atlas — terrain dressing: forests, rocks, houses and water,
// scattered once from a seed so every visit (and every screenshot) agrees.
import { REGIONS, WORLD, seededRandom } from './world-data.js';

function scatter(count, seed, place) {
  const rand = seededRandom(seed);
  const out = [];
  for (let i = 0; i < count; i += 1) out.push(place(rand));
  return out;
}
const anywhere = (rand) => ({ x: 120 + rand() * (WORLD.width - 240), y: 120 + rand() * (WORLD.height - 240) });

export const TREES = scatter(900, 1101, (rand) => ({ ...anywhere(rand), s: 0.7 + rand() * 0.9, hue: rand() }));
export const PINES = scatter(520, 2202, (rand) => {
  const r = REGIONS[2];
  return { x: r.x + rand() * r.w, y: r.y + rand() * r.h, s: 0.8 + rand() * 0.8 };
});
export const ROCKS = scatter(340, 3303, (rand) => ({ ...anywhere(rand), s: 0.5 + rand() * 1.1, a: rand() * 6.28 }));
export const FLOWERS = scatter(700, 4404, (rand) => ({ ...anywhere(rand), c: ['#e86a92', '#f2c14e', '#ffffff', '#b388eb'][Math.floor(rand() * 4)] }));
export const HOUSES = scatter(90, 5505, (rand) => {
  const towns = [REGIONS[1], REGIONS[4], REGIONS[7]];
  const r = towns[Math.floor(rand() * towns.length)];
  return { x: r.x + 60 + rand() * (r.w - 120), y: r.y + 60 + rand() * (r.h - 120), s: 0.8 + rand() * 0.7, roof: ['#a63d40', '#4c6b8a', '#8a6d3b', '#6b4c8a'][Math.floor(rand() * 4)] };
});
export const MOUNTAINS = scatter(120, 6606, (rand) => {
  const peaks = [REGIONS[5], REGIONS[6]];
  const r = peaks[Math.floor(rand() * peaks.length)];
  return { x: r.x + rand() * r.w, y: r.y + rand() * r.h, s: 0.7 + rand() * 1.3 };
});
export const LANTERN_POSTS = scatter(160, 7707, (rand) => ({ ...anywhere(rand), glow: 0.6 + rand() * 0.4 }));

// The river that ties the valley together, and the lake it feeds.
export const RIVER = [
  [1050, 720], [1400, 1100], [1750, 1600], [2050, 2050], [2350, 2400],
  [2750, 2650], [3150, 2900], [3500, 3050],
];
export const LAKE = { x: 2325, y: 2025, rx: 430, ry: 300 };
export const SEA = { x: 4300, y: 2750, rx: 950, ry: 620 };

export function inWater(x, y) {
  const inEllipse = (e) => ((x - e.x) / e.rx) ** 2 + ((y - e.y) / e.ry) ** 2 < 1;
  return inEllipse(LAKE) || inEllipse(SEA);
}
export function nearRiver(x, y) {
  return RIVER.some(([rx, ry]) => Math.hypot(x - rx, y - ry) < 90);
}
