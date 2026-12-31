/** How many different numbers the generator works with: 32 bits' worth. */
const RANGE = 2 ** 32;

/** The largest seed; bigger ones would repeat smaller ones. */
export const MAX_SEED = RANGE - 1;

/** A small seeded random number generator (mulberry32): the same seed always gives the same sequence. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / RANGE;
  };
}

/** A shuffled copy of `items`, using `random` for every choice. */
export function shuffled(items, random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
