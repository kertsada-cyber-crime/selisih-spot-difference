// diffs.js — the 12 kinds of difference in SELISIH and how each one
// changes a prop's options when the B panel is drawn.

export const DIFF_TYPES = [
  'hilang', 'tambah', 'warna', 'ukuran', 'pindah', 'rotasi',
  'cermin', 'bentuk', 'jumlah', 'pola', 'bayangan', 'ekspresi',
];

export const DIFF_VERB = {
  hilang: 'menghilang',
  tambah: 'muncul',
  warna: 'berganti warna',
  ukuran: 'berubah ukuran',
  pindah: 'berpindah',
  rotasi: 'berputar',
  cermin: 'tercermin',
  bentuk: 'berubah bentuk',
  jumlah: 'berubah jumlah',
  pola: 'berganti pola',
  bayangan: 'kehilangan bayangan',
  ekspresi: 'berubah ekspresi',
};

// Props whose painter draws a ground shadow (so a 'bayangan' diff is visible).
export const HAS_SHADOW = new Set([
  'tree', 'palm', 'pine', 'bush', 'house', 'umbrella', 'sandcastle',
  'lion', 'zebra', 'giraffe', 'elephant', 'panda', 'snowman', 'cat',
  'dog', 'frog', 'turtle', 'penguin', 'cow', 'sheep', 'pig', 'chicken',
  'pumpkin', 'castle', 'windmill', 'barn', 'tent', 'lighthouse', 'igloo',
  'volcano', 'car', 'train', 'appleTree', 'cactus',
]);

const ALT_COLORS = [
  '#7c3aed', '#00b4d8', '#ff5d8f', '#ff9f1c', '#06d6a0', '#ef476f',
];

/** A colour clearly different from `base`, picked deterministically by `rng`. */
export function altColor(base, rng) {
  const choices = ALT_COLORS.filter((c) => c.toLowerCase() !== String(base || '').toLowerCase());
  return choices.length > 0 ? rng.pick(choices) : '#e03131';
}

/** Apply one difference to a prop's draw options (used when drawing panel B). */
export function applyDiffToOpts(opts, diff, rng) {
  const o = Object.assign({}, opts);
  switch (diff.type) {
    case 'warna':
      o.c = diff.altC || altColor(opts.c || '#2f9e44', rng);
      break;
    case 'ukuran':
      o.scaleMul = diff.factor || 1.35;
      break;
    case 'pindah':
      o.dx = diff.dx || 0;
      o.dy = diff.dy || 0;
      break;
    case 'rotasi':
      o.rot = diff.rot || 28;
      break;
    case 'cermin':
      o.flip = !o.flip;
      break;
    case 'bentuk':
      o.variant = !o.variant;
      break;
    case 'jumlah':
      o.n = Math.max(1, (o.n || 0) + (diff.delta || -1));
      break;
    case 'pola':
      o.pat = o.pat === 'dots' ? 'lines' : 'dots';
      break;
    case 'bayangan':
      o.shadow = false;
      break;
    case 'ekspresi':
      o.expr = 'frown';
      break;
    default:
      break;
  }
  return o;
}

/** A short Indonesian label for a difference, used on postcards. */
export function diffLabel(propName, type, factor) {
  if (type === 'ukuran') return `${propName} ${factor && factor < 1 ? 'mengecil' : 'membesar'}`;
  if (type === 'jumlah') return `${propName} berkurang`;
  if (type === 'tambah') return `${propName} muncul`;
  return `${propName} ${DIFF_VERB[type] || 'berubah'}`;
}
