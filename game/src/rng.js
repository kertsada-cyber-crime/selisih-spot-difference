// rng.js — seeded deterministic random for SELISIH scenes.
// Every scene is generated from a fixed seed, so panel A and panel B
// always agree and two runs of the game render byte-identical scenes.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeRng(seed) {
  const rnd = mulberry32(seed);
  return {
    next: rnd,
    range(min, max) {
      return min + rnd() * (max - min);
    },
    int(min, max) {
      return Math.floor(min + rnd() * (max - min + 1));
    },
    pick(list) {
      return list[Math.floor(rnd() * list.length)];
    },
    chance(p) {
      return rnd() < p;
    },
    shuffle(list) {
      const a = list.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    },
  };
}
