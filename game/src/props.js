// props.js — procedural SVG prop painters for SELISIH.
// Every prop is drawn by code (no external images), so differences are
// deterministic. Each painter takes (x, y, s, o) where x,y is the anchor,
// s the scale, and o the options: c (main colour), c2 (second colour),
// flip, rot, expr (smile/frown), pat (pattern variant), n (count),
// shadow (false removes the ground shadow), variant (shape variant).

export function tr(x, y, s, o) {
  const fx = o && o.flip ? -1 : 1;
  const rot = o && o.rot ? ` rotate(${o.rot})` : '';
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * fx).toFixed(3)} ${s.toFixed(3)})${rot}`;
}

export function shadowEl(rx, ry, cy) {
  return `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(20,30,20,0.20)"/>`;
}

export function face(cx, cy, r, expr, dark) {
  const mouth =
    expr === 'frown'
      ? `<path d="M ${cx - r * 0.45} ${cy + r * 0.55} Q ${cx} ${cy + r * 0.1} ${cx + r * 0.45} ${cy + r * 0.55}" stroke="${dark}" stroke-width="${r * 0.14}" fill="none" stroke-linecap="round"/>`
      : `<path d="M ${cx - r * 0.45} ${cy + r * 0.15} Q ${cx} ${cy + r * 0.6} ${cx + r * 0.45} ${cy + r * 0.15}" stroke="${dark}" stroke-width="${r * 0.14}" fill="none" stroke-linecap="round"/>`;
  return `<circle cx="${cx - r * 0.35}" cy="${cy - r * 0.1}" r="${r * 0.13}" fill="${dark}"/>`
    + `<circle cx="${cx + r * 0.35}" cy="${cy - r * 0.1}" r="${r * 0.13}" fill="${dark}"/>`
    + `<circle cx="${cx - r * 0.32}" cy="${cy - r * 0.13}" r="${r * 0.05}" fill="#fff"/>`
    + `<circle cx="${cx + r * 0.38}" cy="${cy - r * 0.13}" r="${r * 0.05}" fill="#fff"/>`
    + `<circle cx="${cx - r * 0.62}" cy="${cy + r * 0.3}" r="${r * 0.14}" fill="#ff9d9d" opacity="0.7"/>`
    + `<circle cx="${cx + r * 0.62}" cy="${cy + r * 0.3}" r="${r * 0.14}" fill="#ff9d9d" opacity="0.7"/>`
    + mouth;
}

// Indonesian display names, used for postcards and diff labels.
export const PROP_NAME = {
  tree: 'Pohon rindang', palm: 'Palem', pine: 'Pohon cemara', flower: 'Bunga', flowers: 'Rumpun bunga',
  bush: 'Semak', rock: 'Batu', mushroom: 'Jamur', butterfly: 'Kupu-kupu', bird: 'Burung',
  fish: 'Ikan', sun: 'Matahari', moon: 'Bulan', cloud: 'Awan', appleTree: 'Pohon apel',
  sunflower: 'Bunga matahari', cactus: 'Kaktus', coral: 'Karang', shell: 'Kerang',
  house: 'Rumah', boat: 'Perahu', umbrella: 'Payung pantai', sandcastle: 'Istana pasir',
  star: 'Bintang laut', planet: 'Planet', rocket: 'Roket', lion: 'Singa', zebra: 'Zebra',
  giraffe: 'Jerapah', elephant: 'Gajah', panda: 'Panda', snowman: 'Manusia salju',
  lantern: 'Lampion', kite: 'Layang-layang', balloon: 'Balon udara', car: 'Mobil',
  train: 'Kereta', books: 'Tumpukan buku', lamp: 'Lampu jalan', cup: 'Cangkir',
  cake: 'Kue', cat: 'Kucing', dog: 'Anjing', frog: 'Katak', turtle: 'Kura-kura',
  penguin: 'Penguin', crab: 'Kepiting', octopus: 'Gurita', whale: 'Paus',
  castle: 'Kastil', windmill: 'Kincir angin', fountain: 'Air mancur', bench: 'Bangku',
  barn: 'Lumbung', cow: 'Sapi', sheep: 'Domba', pig: 'Babi', chicken: 'Ayam',
  pumpkin: 'Labu', tent: 'Tenda', campfire: 'Api unggun', lighthouse: 'Mercusuar',
  igloo: 'Igloo', volcano: 'Gunung berapi', bridge: 'Jembatan',
};

// What each prop can do as a difference target.
export const PROP_CAPS = {
  tree: { shape: 1, pat: 1 }, palm: { flip: 1 }, pine: { shape: 1 }, flower: {},
  flowers: { count: 1 }, bush: { pat: 1 }, rock: { pat: 1 }, mushroom: { pat: 1 },
  butterfly: { rot: 1, flip: 1 }, bird: { count: 1, flip: 1 }, fish: { shape: 1, flip: 1 },
  sun: { face: 1 }, moon: { face: 1 }, cloud: { shape: 1 }, appleTree: { count: 1 },
  sunflower: { face: 1 }, cactus: { shape: 1 }, coral: { pat: 1 }, shell: { shape: 1 },
  house: { shape: 1, pat: 1 }, boat: { flip: 1, shape: 1 }, umbrella: { pat: 1 },
  sandcastle: { shape: 1 }, star: { face: 1 }, planet: { pat: 1 }, rocket: { rot: 1 },
  lion: { face: 1, pat: 1 }, zebra: { pat: 1, face: 1 }, giraffe: { pat: 1, face: 1, flip: 1 },
  elephant: { face: 1 }, panda: { face: 1 }, snowman: { face: 1 }, lantern: { pat: 1 },
  kite: { rot: 1 }, balloon: { pat: 1 }, car: {}, train: {}, books: { count: 1 },
  lamp: {}, cup: {}, cake: { count: 1 }, cat: { face: 1 }, dog: { face: 1 },
  frog: { face: 1 }, turtle: { pat: 1 }, penguin: { face: 1 }, crab: { rot: 1, flip: 1 },
  octopus: { face: 1 }, whale: { face: 1 }, castle: { shape: 1 }, windmill: { rot: 1 },
  fountain: {}, bench: {}, barn: { shape: 1 }, cow: { pat: 1, face: 1 }, sheep: { face: 1 },
  pig: { face: 1 }, chicken: { face: 1 }, pumpkin: { face: 1 }, tent: { shape: 1 },
  campfire: {}, lighthouse: { pat: 1 }, igloo: {}, volcano: {}, bridge: {},
};

const PAINTERS = {};

PAINTERS.tree = (x, y, s, o) => {
  const c = o.c || '#2f9e44';
  const c2 = o.c2 || '#40b954';
  const round = !o.variant;
  const canopy = round
    ? `<circle cx="0" cy="-58" r="34" fill="${c}"/><circle cx="-26" cy="-44" r="24" fill="${c2}"/><circle cx="26" cy="-44" r="24" fill="${c2}"/><circle cx="0" cy="-72" r="24" fill="${c2}"/>`
    : `<path d="M 0 -96 L 30 -52 L 18 -52 L 38 -22 L -38 -22 L -18 -52 L -30 -52 Z" fill="${c}"/><circle cx="0" cy="-58" r="16" fill="${c2}"/>`;
  const fruits = o.pat === 'dots'
    ? `<circle cx="-16" cy="-52" r="4" fill="#ff6b6b"/><circle cx="12" cy="-66" r="4" fill="#ff6b6b"/><circle cx="20" cy="-40" r="4" fill="#ffd43b"/>`
    : `<circle cx="-16" cy="-52" r="4" fill="#ff6b6b"/><circle cx="12" cy="-66" r="4" fill="#ff6b6b"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(34, 7, 0)}`
    + `<path d="M -7 0 L -4 -52 L 4 -52 L 7 0 Z" fill="#8d5a2b"/><path d="M -4 -30 L -16 -44 M 4 -36 L 16 -50" stroke="#8d5a2b" stroke-width="4" stroke-linecap="round"/>`
    + canopy + fruits + `</g>`;
};

PAINTERS.palm = (x, y, s, o) => {
  // Natural palm: curved trunk, 8 drooping Bezier fronds with leaflets on both sides.
  let fronds = '';
  for (let i = 0; i < 8; i++) {
    const a = (-160 + i * 23) * (Math.PI / 180);
    const len = 62 + (i % 3) * 7;
    const tx = Math.cos(a) * len;
    const ty = -62 + Math.sin(a) * len * 0.55 + 26;
    const cx1 = Math.cos(a) * len * 0.45;
    const cy1 = -62 + Math.sin(a) * len * 0.3 - 14;
    let leaflets = '';
    for (let k = 1; k <= 5; k++) {
      const t = k / 6;
      const lx = cx1 + (tx - cx1) * t;
      const ly = cy1 + (ty - cy1) * t + 8 * t * t;
      const ll = 13 - t * 6;
      leaflets += `<path d="M ${lx.toFixed(1)} ${ly.toFixed(1)} l ${(-ll * 0.5).toFixed(1)} ${(-ll * 0.7).toFixed(1)} M ${lx.toFixed(1)} ${ly.toFixed(1)} l ${(ll * 0.5).toFixed(1)} ${(ll * 0.4).toFixed(1)}" stroke="#2f9e44" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
    }
    fronds += `<path d="M 0 -62 Q ${cx1.toFixed(1)} ${cy1.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#37b24d" stroke-width="4.5" fill="none" stroke-linecap="round"/>` + leaflets;
  }
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(30, 6, 0)}`
    + `<path d="M -6 0 Q -12 -34 -4 -62 L 4 -62 Q 10 -34 6 0 Z" fill="#a9713f"/>`
    + `<path d="M -6 -14 Q 0 -10 6 -14 M -5 -30 Q 0 -26 5 -30 M -4 -46 Q 0 -42 4 -46" stroke="#7d4f24" stroke-width="2" fill="none"/>`
    + fronds
    + `<circle cx="-8" cy="-56" r="6" fill="#8d5a2b"/><circle cx="8" cy="-54" r="6" fill="#8d5a2b"/><circle cx="0" cy="-50" r="6" fill="#7d4f24"/>`
    + `</g>`;
};

PAINTERS.pine = (x, y, s, o) => {
  const c = o.c || '#1f7a3a';
  const tiers = o.variant
    ? `<path d="M 0 -92 L 26 -48 L 14 -48 L 34 -12 L -34 -12 L -14 -48 L -26 -48 Z" fill="${c}"/>`
    : `<path d="M 0 -96 L 22 -58 L 12 -58 L 30 -26 L 18 -26 L 38 0 L -38 0 L -18 -26 L -30 -26 L -12 -58 L -22 -58 Z" fill="${c}"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(30, 6, 0)}`
    + `<rect x="-5" y="-14" width="10" height="14" fill="#8d5a2b"/>` + tiers
    + `<circle cx="-12" cy="-40" r="3.5" fill="#ffd43b"/><circle cx="10" cy="-62" r="3.5" fill="#ff6b6b"/><circle cx="2" cy="-28" r="3.5" fill="#fff"/>`
    + `</g>`;
};

PAINTERS.flower = (x, y, s, o) => {
  const c = o.c || '#ff6b9d';
  const petals = [0, 60, 120, 180, 240, 300].map((a) => {
    const r = (a * Math.PI) / 180;
    return `<ellipse cx="${(Math.cos(r) * 9).toFixed(1)}" cy="${(-34 + Math.sin(r) * 9).toFixed(1)}" rx="6" ry="8" fill="${c}" transform="rotate(${a} 0 -34)"/>`;
  }).join('');
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M 0 0 Q 2 -18 0 -32" stroke="#2f9e44" stroke-width="3.5" fill="none"/>`
    + `<path d="M 0 -16 Q -12 -20 -14 -10 Q -6 -8 0 -16" fill="#40b954"/>`
    + petals + `<circle cx="0" cy="-34" r="6.5" fill="#ffd43b"/><circle cx="-2" cy="-36" r="1.6" fill="#fff"/>` + `</g>`;
};

PAINTERS.flowers = (x, y, s, o) => {
  const n = o.n || 5;
  const cols = ['#ff6b9d', '#ffd43b', '#9775fa', '#ff8787', '#69b7ff'];
  let out = `<g transform="${tr(x, y, s, o)}">`;
  for (let i = 0; i < n; i++) {
    const fx = -26 + i * 13;
    const fy = i % 2 === 0 ? 0 : -5;
    out += `<g transform="translate(${fx} ${fy})">`
      + `<path d="M 0 0 L 0 -14" stroke="#2f9e44" stroke-width="2.5"/>`
      + [0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * 5).toFixed(1)}" cy="${(-18 + Math.sin((a * Math.PI) / 180) * 5).toFixed(1)}" r="4" fill="${cols[i % cols.length]}"/>`).join('')
      + `<circle cx="0" cy="-18" r="3.4" fill="#fff3bf"/></g>`;
  }
  return out + `</g>`;
};

PAINTERS.bush = (x, y, s, o) => {
  const c = o.c || '#2f9e44';
  const berries = o.pat === 'dots'
    ? `<circle cx="-14" cy="-12" r="3" fill="#ff6b6b"/><circle cx="8" cy="-18" r="3" fill="#ff6b6b"/><circle cx="18" cy="-8" r="3" fill="#ffd43b"/>` : '';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(32, 6, 0)}`
    + `<circle cx="-18" cy="-10" r="14" fill="${c}"/><circle cx="0" cy="-18" r="18" fill="${c}"/><circle cx="18" cy="-10" r="14" fill="${c}"/>`
    + `<circle cx="-8" cy="-20" r="7" fill="#40b954" opacity="0.7"/><circle cx="10" cy="-12" r="6" fill="#40b954" opacity="0.7"/>`
    + berries + `</g>`;
};

PAINTERS.rock = (x, y, s, o) => {
  const c = o.c || '#adb5bd';
  const cracks = o.pat === 'dots'
    ? `<circle cx="-6" cy="-8" r="2.4" fill="#868e96"/><circle cx="8" cy="-12" r="2.4" fill="#868e96"/><circle cx="2" cy="-4" r="2" fill="#69b7ff"/>`
    : `<path d="M -8 -6 L 0 -12 L 6 -4" stroke="#868e96" stroke-width="2" fill="none"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -24 0 L -18 -20 L 2 -26 L 20 -16 L 24 0 Z" fill="${c}"/>`
    + `<path d="M -18 -20 L 2 -26 L 8 -12 L -10 -10 Z" fill="#ced4da" opacity="0.8"/>`
    + `<path d="M -22 0 Q 0 -4 22 0 L 22 2 L -22 2 Z" fill="#74c69d" opacity="0.7"/>`
    + cracks + `</g>`;
};

PAINTERS.mushroom = (x, y, s, o) => {
  const c = o.c || '#e03131';
  const spots = o.pat === 'dots'
    ? `<circle cx="-10" cy="-22" r="3" fill="#fff"/><circle cx="8" cy="-26" r="3.6" fill="#fff"/><circle cx="0" cy="-14" r="2.4" fill="#fff"/>`
    : `<circle cx="-10" cy="-22" r="3" fill="#fff"/><circle cx="8" cy="-26" r="3.6" fill="#fff"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<rect x="-6" y="-14" width="12" height="14" rx="4" fill="#fff3bf"/>`
    + `<path d="M -22 -12 Q 0 -34 22 -12 Q 0 -6 -22 -12 Z" fill="${c}"/>` + spots
    + `<circle cx="-3" cy="-6" r="1.4" fill="#495057"/><circle cx="3" cy="-6" r="1.4" fill="#495057"/>` + `</g>`;
};

PAINTERS.butterfly = (x, y, s, o) => {
  const c = o.c || '#9775fa';
  const c2 = o.c2 || '#ffd43b';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M 0 -12 Q -3 -22 -10 -24 M 0 -12 Q 3 -22 10 -24" stroke="#495057" stroke-width="1.6" fill="none"/>`
    + `<path d="M -2 -10 Q -22 -26 -20 -6 Q -14 6 -2 -2 Z" fill="${c}"/>`
    + `<path d="M 2 -10 Q 22 -26 20 -6 Q 14 6 2 -2 Z" fill="${c}"/>`
    + `<circle cx="-13" cy="-14" r="4.5" fill="${c2}"/><circle cx="13" cy="-14" r="4.5" fill="${c2}"/>`
    + `<circle cx="-10" cy="-4" r="2.6" fill="#fff" opacity="0.8"/><circle cx="10" cy="-4" r="2.6" fill="#fff" opacity="0.8"/>`
    + `<ellipse cx="0" cy="-8" rx="3" ry="9" fill="#495057"/>` + `</g>`;
};

PAINTERS.bird = (x, y, s, o) => {
  const c = o.c || '#495057';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -14 0 Q -6 -10 0 0 Q 6 -10 14 0" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `</g>`;
};

PAINTERS.fish = (x, y, s, o) => {
  const c = o.c || '#ff922b';
  const tail = o.variant
    ? `<path d="M -22 0 L -34 -10 L -34 10 Z" fill="${c}"/>`
    : `<path d="M -22 0 Q -34 -12 -36 -2 Q -34 2 -36 6 Q -34 12 -22 0 Z" fill="${c}"/>`;
  const scales = o.pat === 'dots'
    ? `<circle cx="2" cy="-4" r="2" fill="#fff" opacity="0.6"/><circle cx="10" cy="2" r="2" fill="#fff" opacity="0.6"/><circle cx="-6" cy="4" r="2" fill="#fff" opacity="0.6"/>`
    : `<path d="M -6 -8 Q 0 0 -6 8 M 4 -8 Q 10 0 4 8" stroke="#e8590c" stroke-width="1.6" fill="none"/>`;
  return `<g transform="${tr(x, y, s, o)}">` + tail
    + `<ellipse cx="0" cy="0" rx="24" ry="12" fill="${c}"/>`
    + `<path d="M 6 -10 Q 12 -16 18 -10 L 16 0 Z" fill="#e8590c"/>`
    + scales
    + `<circle cx="14" cy="-3" r="3" fill="#fff"/><circle cx="15" cy="-3" r="1.6" fill="#212529"/>`
    + `<path d="M 20 3 Q 22 5 20 6" stroke="#e8590c" stroke-width="1.6" fill="none"/>` + `</g>`;
};

PAINTERS.sun = (x, y, s, o) => {
  const c = o.c || '#ffd43b';
  const rays = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    rays.push(`<line x1="${(Math.cos(a) * 30).toFixed(1)}" y1="${(Math.sin(a) * 30).toFixed(1)}" x2="${(Math.cos(a) * 40).toFixed(1)}" y2="${(Math.sin(a) * 40).toFixed(1)}" stroke="#fab005" stroke-width="4" stroke-linecap="round"/>`);
  }
  return `<g transform="${tr(x, y, s, o)}">${rays.join('')}`
    + `<circle cx="0" cy="0" r="28" fill="${c}"/><circle cx="0" cy="0" r="28" fill="none" stroke="#fab005" stroke-width="2"/>`
    + face(0, 0, 22, o.expr || 'smile', '#5c4000') + `</g>`;
};

PAINTERS.moon = (x, y, s, o) => {
  const c = o.c || '#fff3bf';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<circle cx="0" cy="0" r="26" fill="${c}"/>`
    + `<circle cx="-8" cy="-8" r="5" fill="#e9d8a6"/><circle cx="10" cy="4" r="3.5" fill="#e9d8a6"/><circle cx="-2" cy="10" r="2.6" fill="#e9d8a6"/>`
    + face(0, 0, 20, o.expr || 'smile', '#5c4000') + `</g>`;
};

PAINTERS.cloud = (x, y, s, o) => {
  const c = o.c || '#ffffff';
  const big = o.variant;
  return `<g transform="${tr(x, y, s, o)}" opacity="0.95">`
    + `<ellipse cx="0" cy="0" rx="${big ? 46 : 34}" ry="16" fill="${c}"/>`
    + `<circle cx="${big ? -24 : -16}" cy="-8" r="${big ? 20 : 14}" fill="${c}"/>`
    + `<circle cx="${big ? 6 : 4}" cy="-14" r="${big ? 24 : 17}" fill="${c}"/>`
    + `<circle cx="${big ? 28 : 20}" cy="-6" r="${big ? 16 : 12}" fill="${c}"/>`
    + `<ellipse cx="0" cy="8" rx="${big ? 40 : 28}" ry="8" fill="#dbe4ff" opacity="0.55"/>`
    + `</g>`;
};

PAINTERS.appleTree = (x, y, s, o) => {
  const n = o.n || 5;
  const spots = [[-18, -52], [10, -64], [22, -42], [-4, -70], [0, -44], [-26, -38], [16, -56]];
  let apples = '';
  for (let i = 0; i < n; i++) {
    const p = spots[i % spots.length];
    apples += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#e03131"/><circle cx="${p[0] - 1.5}" cy="${p[1] - 1.5}" r="1.6" fill="#fff" opacity="0.8"/>`;
  }
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(34, 7, 0)}`
    + `<path d="M -7 0 L -4 -52 L 4 -52 L 7 0 Z" fill="#8d5a2b"/>`
    + `<circle cx="0" cy="-58" r="34" fill="#2f9e44"/><circle cx="-26" cy="-44" r="24" fill="#40b954"/><circle cx="26" cy="-44" r="24" fill="#40b954"/>`
    + apples + `</g>`;
};

PAINTERS.sunflower = (x, y, s, o) => {
  const petals = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    petals.push(`<ellipse cx="${(Math.cos(a) * 16).toFixed(1)}" cy="${(-30 + Math.sin(a) * 16).toFixed(1)}" rx="5" ry="9" fill="#ffd43b" transform="rotate(${i * 30} 0 -30)"/>`);
  }
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M 0 0 Q 2 -16 0 -28" stroke="#2f9e44" stroke-width="4" fill="none"/>`
    + `<path d="M 0 -12 Q -12 -16 -14 -6 Q -6 -4 0 -12" fill="#40b954"/>`
    + petals.join('')
    + `<circle cx="0" cy="-30" r="13" fill="#8d5a2b"/>` + face(0, -30, 11, o.expr || 'smile', '#3b2a00') + `</g>`;
};

PAINTERS.cactus = (x, y, s, o) => {
  const c = o.c || '#2f9e44';
  const arms = o.variant
    ? `<rect x="-24" y="-30" width="12" height="22" rx="6" fill="${c}"/><rect x="12" y="-42" width="12" height="26" rx="6" fill="${c}"/>`
    : `<rect x="-26" y="-22" width="12" height="16" rx="6" fill="${c}"/><rect x="14" y="-36" width="12" height="20" rx="6" fill="${c}"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(24, 5, 0)}`
    + `<rect x="-9" y="-58" width="18" height="58" rx="9" fill="${c}"/>` + arms
    + `<circle cx="0" cy="-62" r="6" fill="#ff6b9d"/><circle cx="0" cy="-62" r="2.4" fill="#ffd43b"/>`
    + `<path d="M -4 -40 h 3 M 3 -28 h 3 M -4 -16 h 3" stroke="#1f7a3a" stroke-width="1.6"/>` + `</g>`;
};

PAINTERS.coral = (x, y, s, o) => {
  const c = o.c || '#ff6b9d';
  const c2 = o.c2 || '#ff8787';
  const dots = o.pat === 'dots'
    ? `<circle cx="-14" cy="-34" r="2.6" fill="#fff"/><circle cx="6" cy="-44" r="2.6" fill="#fff"/><circle cx="16" cy="-26" r="2.6" fill="#fff"/>` : '';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M 0 0 Q -4 -22 -18 -32 M 0 0 Q 0 -30 2 -46 M 0 0 Q 6 -20 20 -28" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-18" cy="-32" r="6" fill="${c2 || '#ff8787'}"/><circle cx="2" cy="-46" r="6.5" fill="${c2 || '#ff8787'}"/><circle cx="20" cy="-28" r="5.5" fill="${c2 || '#ff8787'}"/>`
    + dots + `</g>`;
};

PAINTERS.shell = (x, y, s, o) => {
  const c = o.c || '#ff8787';
  const ridges = o.variant
    ? `<path d="M 0 -4 L -16 -22 M 0 -4 L 0 -26 M 0 -4 L 16 -22" stroke="#e03131" stroke-width="2.4"/>`
    : `<path d="M 0 -4 Q -14 -16 -18 -8 M 0 -4 Q 0 -18 0 -10 M 0 -4 Q 14 -16 18 -8" stroke="#e03131" stroke-width="2.2" fill="none"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -24 0 Q -26 -26 0 -28 Q 26 -26 24 0 Q 0 6 -24 0 Z" fill="${c}"/>` + ridges
    + `<circle cx="-8" cy="-12" r="2" fill="#fff" opacity="0.7"/><circle cx="8" cy="-14" r="2" fill="#fff" opacity="0.7"/>` + `</g>`;
};

PAINTERS.house = (x, y, s, o) => {
  const c = o.c || '#ffd43b';
  const roof = o.variant
    ? `<path d="M -34 -26 L 0 -48 L 34 -26 Z" fill="#e03131"/>`
    : `<path d="M -38 -24 L 0 -52 L 38 -24 L 30 -24 L 0 -44 L -30 -24 Z" fill="#e03131"/><rect x="-38" y="-26" width="76" height="6" fill="#c92a2a"/>`;
  const winPat = o.pat === 'dots'
    ? `<circle cx="-18" cy="-10" r="2.4" fill="#fff"/><circle cx="18" cy="-10" r="2.4" fill="#fff"/>` : '';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(40, 7, 0)}`
    + `<rect x="-32" y="-26" width="64" height="26" fill="${c}"/>` + roof
    + `<rect x="-6" y="-14" width="12" height="14" fill="#8d5a2b"/><circle cx="4" cy="-7" r="1.6" fill="#ffd43b"/>`
    + `<rect x="-26" y="-20" width="12" height="12" fill="#a5d8ff" stroke="#fff" stroke-width="1.6"/>`
    + `<rect x="14" y="-20" width="12" height="12" fill="#a5d8ff" stroke="#fff" stroke-width="1.6"/>`
    + `<rect x="24" y="-44" width="7" height="18" fill="#adb5bd"/><rect x="22" y="-48" width="11" height="5" fill="#868e96"/>`
    + winPat + `</g>`;
};

PAINTERS.boat = (x, y, s, o) => {
  const sail = o.variant
    ? `<path d="M 0 -52 L 0 -12 L 26 -12 Z" fill="#fff"/><path d="M -4 -46 L -4 -12 L -24 -12 Z" fill="#ff8787"/>`
    : `<path d="M 0 -56 L 0 -12 L 28 -12 Z" fill="#fff"/><path d="M -4 -48 L -4 -12 L -26 -12 Z" fill="#ff6b6b"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -34 -10 L 34 -10 L 26 4 L -26 4 Z" fill="#8d5a2b"/>`
    + `<path d="M -34 -10 L 34 -10 L 30 -4 L -30 -4 Z" fill="#a9713f"/>`
    + `<rect x="-2" y="-58" width="4" height="48" fill="#6b4423"/>` + sail
    + `<path d="M 2 -58 L 16 -54 L 2 -50 Z" fill="#ffd43b"/>`
    + `<path d="M -30 8 Q -10 14 10 8 Q 30 12 40 6" stroke="#69b7ff" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `</g>`;
};

PAINTERS.umbrella = (x, y, s, o) => {
  const c = o.c || '#ff6b6b';
  const stripes = o.pat === 'dots'
    ? `<circle cx="-14" cy="-34" r="3" fill="#fff"/><circle cx="6" cy="-40" r="3" fill="#fff"/><circle cx="18" cy="-30" r="3" fill="#fff"/>`
    : `<path d="M -12 -44 L -6 -22 M 0 -46 L 0 -20 M 12 -44 L 6 -22" stroke="#fff" stroke-width="3" opacity="0.8"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(30, 6, 0)}`
    + `<path d="M -34 -20 Q 0 -52 34 -20 Q 17 -26 0 -20 Q -17 -26 -34 -20 Z" fill="${c}"/>`
    + `<path d="M -34 -20 Q -17 -14 0 -20 Q 17 -14 34 -20" fill="none" stroke="#e03131" stroke-width="2"/>`
    + stripes
    + `<rect x="-1.6" y="-20" width="3.2" height="20" fill="#8d5a2b"/>`
    + `<circle cx="0" cy="-50" r="3" fill="#e03131"/>` + `</g>`;
};

PAINTERS.sandcastle = (x, y, s, o) => {
  const c = o.c || '#e9c46a';
  const towers = o.variant
    ? `<rect x="-26" y="-26" width="16" height="26" fill="${c}"/><rect x="-8" y="-36" width="16" height="36" fill="${c}"/><rect x="10" y="-26" width="16" height="26" fill="${c}"/>`
    : `<rect x="-26" y="-22" width="16" height="22" fill="${c}"/><rect x="-8" y="-34" width="16" height="34" fill="${c}"/><rect x="10" y="-22" width="16" height="22" fill="${c}"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(32, 6, 0)}`
    + towers
    + `<path d="M -28 -22 L 28 -22 L 30 0 L -30 0 Z" fill="${c}"/>`
    + `<path d="M -26 -26 L -10 -26 L -10 -30 L -26 -30 Z M -8 -36 L 8 -36 L 8 -40 L -8 -40 Z M 10 -26 L 26 -26 L 26 -30 L 10 -30 Z" fill="#d9a441"/>`
    + `<rect x="-1" y="-56" width="2" height="18" fill="#6b4423"/><path d="M 1 -56 L 12 -53 L 1 -50 Z" fill="#e03131"/>`
    + `<circle cx="-18" cy="-10" r="2" fill="#8d5a2b"/><circle cx="14" cy="-12" r="2" fill="#8d5a2b"/>` + `</g>`;
};

PAINTERS.star = (x, y, s, o) => {
  const c = o.c || '#ff922b';
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + i * 36) * (Math.PI / 180);
    const r = i % 2 === 0 ? 24 : 10;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return `<g transform="${tr(x, y, s, o)}">`
    + `<polygon points="${pts.join(' ')}" fill="${c}"/>`
    + `<circle cx="-5" cy="-2" r="2" fill="#5c4000"/><circle cx="5" cy="-2" r="2" fill="#5c4000"/>`
    + `<path d="M -4 5 Q 0 9 4 5" stroke="#5c4000" stroke-width="1.8" fill="none" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.planet = (x, y, s, o) => {
  const c = o.c || '#9775fa';
  const spots = o.pat === 'dots'
    ? `<circle cx="-10" cy="-6" r="4" fill="#fff" opacity="0.5"/><circle cx="8" cy="8" r="3" fill="#fff" opacity="0.5"/><circle cx="12" cy="-10" r="2.4" fill="#fff" opacity="0.5"/>`
    : `<ellipse cx="-8" cy="-4" rx="12" ry="4" fill="#b197fc" opacity="0.8"/><ellipse cx="6" cy="8" rx="9" ry="3" fill="#b197fc" opacity="0.8"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<ellipse cx="0" cy="0" rx="34" ry="9" fill="none" stroke="#ffd43b" stroke-width="3.4" transform="rotate(-18)"/>`
    + `<circle cx="0" cy="0" r="22" fill="${c}"/>` + spots
    + `<circle cx="-7" cy="-7" r="4" fill="#fff" opacity="0.35"/>` + `</g>`;
};

PAINTERS.rocket = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M 0 -46 Q 14 -30 12 -6 L 12 6 L -12 6 L -12 -6 Q -14 -30 0 -46 Z" fill="#f8f9fa"/>`
    + `<path d="M 0 -46 Q 8 -32 8 -12 L -8 -12 Q -8 -32 0 -46 Z" fill="#ff6b6b"/>`
    + `<path d="M -12 -6 L -24 10 L -12 8 Z M 12 -6 L 24 10 L 12 8 Z" fill="#e03131"/>`
    + `<circle cx="0" cy="-24" r="7" fill="#a5d8ff" stroke="#495057" stroke-width="2"/>`
    + `<circle cx="0" cy="-8" r="3" fill="#ffd43b"/><circle cx="0" cy="2" r="3" fill="#ff922b"/>`
    + `<path d="M -5 8 Q 0 22 5 8 Q 0 14 -5 8 Z" fill="#ffa94d"/>`
    + `<path d="M -2 8 Q 0 16 2 8 Z" fill="#ffd43b"/>` + `</g>`;
};

PAINTERS.lantern = (x, y, s, o) => {
  const c = o.c || '#e03131';
  const deco = o.pat === 'dots'
    ? `<circle cx="-8" cy="-18" r="2.6" fill="#ffd43b"/><circle cx="8" cy="-18" r="2.6" fill="#ffd43b"/><circle cx="0" cy="-28" r="2.6" fill="#ffd43b"/>`
    : `<path d="M -12 -28 L 12 -28 M -12 -12 L 12 -12" stroke="#ffd43b" stroke-width="2.4"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<line x1="0" y1="-52" x2="0" y2="-40" stroke="#8d5a2b" stroke-width="2.4"/>`
    + `<rect x="-5" y="-42" width="10" height="5" fill="#ffd43b"/>`
    + `<ellipse cx="0" cy="-20" rx="17" ry="20" fill="${c}"/>`
    + `<path d="M -17 -20 Q 0 -34 17 -20 M -17 -20 Q 0 -6 17 -20" stroke="#c92a2a" stroke-width="2" fill="none"/>`
    + `<path d="M 0 -40 L 0 0" stroke="#ffd43b" stroke-width="2" opacity="0.6"/>` + deco
    + `<rect x="-5" y="0" width="10" height="4" fill="#ffd43b"/>`
    + `<line x1="0" y1="4" x2="0" y2="14" stroke="#ffd43b" stroke-width="2.4"/>`
    + `<circle cx="0" cy="17" r="2.4" fill="#ffd43b"/>` + `</g>`;
};

PAINTERS.kite = (x, y, s, o) => {
  const c = o.c || '#ff6b9d';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M 0 -28 L 20 0 L 0 28 L -20 0 Z" fill="${c}"/>`
    + `<path d="M 0 -28 L 0 28 M -20 0 L 20 0" stroke="#fff" stroke-width="2"/>`
    + `<circle cx="0" cy="0" r="4" fill="#ffd43b"/>`
    + `<path d="M 0 28 Q -4 40 2 48 Q 6 56 0 62" stroke="#495057" stroke-width="1.8" fill="none"/>`
    + `<path d="M -2 40 l 5 3 l -5 3 Z M 1 50 l 5 3 l -5 3 Z" fill="#ffd43b"/>` + `</g>`;
};

PAINTERS.balloon = (x, y, s, o) => {
  const c = o.c || '#ff6b6b';
  const panels = o.pat === 'dots'
    ? `<circle cx="-10" cy="-52" r="3" fill="#fff"/><circle cx="10" cy="-60" r="3" fill="#fff"/><circle cx="0" cy="-42" r="3" fill="#fff"/>`
    : `<path d="M -14 -70 Q -8 -50 -14 -30 M 14 -70 Q 8 -50 14 -30" stroke="#fff" stroke-width="2.4" fill="none" opacity="0.7"/>`;
  return `<g transform="${tr(x, y, s, o)}">`
    + `<ellipse cx="0" cy="-52" rx="26" ry="30" fill="${c}"/>` + panels
    + `<ellipse cx="-8" cy="-62" rx="7" ry="9" fill="#fff" opacity="0.35"/>`
    + `<path d="M -14 -26 L -8 0 M 14 -26 L 8 0 M 0 -22 L 0 0" stroke="#8d5a2b" stroke-width="2"/>`
    + `<rect x="-10" y="0" width="20" height="12" rx="3" fill="#a9713f"/>` + `</g>`;
};

PAINTERS.car = (x, y, s, o) => {
  const c = o.c || '#e03131';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(36, 6, 2)}`
    + `<path d="M -36 0 L -34 -12 L -20 -14 L -14 -24 L 12 -24 L 20 -14 L 34 -12 L 36 0 Z" fill="${c}"/>`
    + `<path d="M -12 -22 L 10 -22 L 16 -14 L -10 -14 Z" fill="#a5d8ff"/>`
    + `<circle cx="-20" cy="0" r="8" fill="#212529"/><circle cx="-20" cy="0" r="3.4" fill="#ced4da"/>`
    + `<circle cx="20" cy="0" r="8" fill="#212529"/><circle cx="20" cy="0" r="3.4" fill="#ced4da"/>`
    + `<circle cx="33" cy="-7" r="3" fill="#fff3bf"/><circle cx="-33" cy="-7" r="3" fill="#ff8787"/>`
    + `<rect x="-4" y="-12" width="3" height="8" fill="#495057"/>` + `</g>`;
};

PAINTERS.train = (x, y, s, o) => {
  const c = o.c || '#1971c2';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(44, 6, 2)}`
    + `<rect x="-44" y="-26" width="88" height="26" rx="6" fill="${c}"/>`
    + `<rect x="-44" y="-34" width="30" height="10" rx="4" fill="${c}"/>`
    + `<rect x="-40" y="-32" width="12" height="8" fill="#a5d8ff"/><rect x="-24" y="-32" width="12" height="8" fill="#a5d8ff"/>`
    + `<rect x="-6" y="-20" width="10" height="9" fill="#a5d8ff"/><rect x="8" y="-20" width="10" height="9" fill="#a5d8ff"/><rect x="22" y="-20" width="10" height="9" fill="#a5d8ff"/>`
    + `<circle cx="-32" cy="2" r="6" fill="#212529"/><circle cx="-12" cy="2" r="6" fill="#212529"/><circle cx="10" cy="2" r="6" fill="#212529"/><circle cx="30" cy="2" r="6" fill="#212529"/>`
    + `<rect x="-48" y="6" width="96" height="3" fill="#868e96"/>`
    + `<path d="M -40 -34 L -44 -44 M -32 -34 L -34 -44" stroke="#868e96" stroke-width="2"/>` + `</g>`;
};

PAINTERS.books = (x, y, s, o) => {
  const n = o.n || 4;
  const cols = ['#e03131', '#1971c2', '#2f9e44', '#f08c00', '#9775fa'];
  let out = `<g transform="${tr(x, y, s, o)}">`;
  for (let i = 0; i < n; i++) {
    const w = 40 - (i % 2) * 6;
    out += `<rect x="${-w / 2}" y="${-8 - i * 9}" width="${w}" height="8" rx="1.5" fill="${cols[i % cols.length]}"/>`
      + `<rect x="${w / 2 - 4}" y="${-8 - i * 9}" width="4" height="8" fill="#fff3bf"/>`;
  }
  out += `<path d="M 12 ${-8 - (n - 1) * 9 - 12} L 18 ${-8 - (n - 1) * 9} L 6 ${-8 - (n - 1) * 9} Z" fill="#ffd43b"/>`;
  return out + `</g>`;
};

PAINTERS.lamp = (x, y, s, o) => {
  const c = o.c || '#495057';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<ellipse cx="0" cy="-52" rx="18" ry="22" fill="#ffd43b" opacity="0.25"/>`
    + `<rect x="-2" y="-56" width="4" height="56" fill="${c}"/>`
    + `<path d="M -2 -56 Q -2 -62 4 -62 L 14 -62" stroke="${c}" stroke-width="4" fill="none"/>`
    + `<path d="M 8 -66 L 20 -56 L 8 -52 Z" fill="#ffd43b"/>`
    + `<ellipse cx="0" cy="0" rx="10" ry="2.6" fill="${c}"/>` + `</g>`;
};

PAINTERS.cup = (x, y, s, o) => {
  const c = o.c || '#fff';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -4 -30 Q -8 -38 -2 -42 M 4 -30 Q 0 -38 6 -42" stroke="#adb5bd" stroke-width="2" fill="none" stroke-linecap="round"/>`
    + `<path d="M -14 -26 L 14 -26 L 10 -6 L -10 -6 Z" fill="${c}" stroke="#dee2e6" stroke-width="1.6"/>`
    + `<path d="M 14 -22 Q 24 -22 22 -14 Q 20 -8 10 -8" fill="none" stroke="#dee2e6" stroke-width="2.4"/>`
    + `<ellipse cx="0" cy="-4" rx="16" ry="3" fill="#dee2e6"/>`
    + `<circle cx="-4" cy="-16" r="2.4" fill="#ff6b9d"/><circle cx="4" cy="-16" r="2.4" fill="#69b7ff"/>` + `</g>`;
};

PAINTERS.cake = (x, y, s, o) => {
  const n = o.n || 3;
  const c = o.c || '#ff8787';
  let out = `<g transform="${tr(x, y, s, o)}">`;
  out += `<ellipse cx="0" cy="0" rx="26" ry="4" fill="#dee2e6"/>`;
  out += `<rect x="-24" y="-16" width="48" height="16" rx="3" fill="${c}"/>`;
  out += `<rect x="-24" y="-16" width="48" height="6" rx="3" fill="#fff"/>`;
  out += `<rect x="-18" y="-30" width="36" height="14" rx="3" fill="#ffd43b"/>`;
  for (let i = 0; i < n; i++) {
    const cx = -12 + i * 12;
    out += `<rect x="${cx - 1}" y="-42" width="2" height="12" fill="#fff"/>`
      + `<ellipse cx="${cx}" cy="-44" rx="2.6" ry="4" fill="#ffa94d"/>`;
  }
  out += `<circle cx="-14" cy="-8" r="2" fill="#fff"/><circle cx="10" cy="-8" r="2" fill="#fff"/>`;
  return out + `</g>`;
};

PAINTERS.castle = (x, y, s, o) => {
  const c = o.c || '#ced4da';
  const tops = o.variant
    ? `<path d="M -34 -30 L -26 -46 L -18 -30 Z M -8 -36 L 0 -54 L 8 -36 Z M 18 -30 L 26 -46 L 34 -30 Z" fill="#e03131"/>`
    : `<path d="M -36 -28 L -36 -40 L -30 -40 L -30 -34 L -24 -34 L -24 -40 L -18 -40 L -18 -28 Z M -10 -34 L -10 -46 L -4 -46 L -4 -40 L 2 -40 L 2 -46 L 8 -46 L 8 -34 Z M 18 -28 L 18 -40 L 24 -40 L 24 -34 L 30 -34 L 30 -40 L 36 -40 L 36 -28 Z" fill="#e03131"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(40, 7, 0)}`
    + `<rect x="-36" y="-28" width="18" height="28" fill="${c}"/><rect x="-10" y="-34" width="20" height="34" fill="${c}"/><rect x="18" y="-28" width="18" height="28" fill="${c}"/>`
    + `<rect x="-36" y="-10" width="72" height="10" fill="${c}"/>` + tops
    + `<rect x="-30" y="-20" width="6" height="8" fill="#495057"/><rect x="-3" y="-24" width="6" height="8" fill="#495057"/><rect x="24" y="-20" width="6" height="8" fill="#495057"/>`
    + `<path d="M -4 0 L -4 -12 Q 0 -16 4 -12 L 4 0 Z" fill="#8d5a2b"/>`
    + `<rect x="0" y="-58" width="2" height="10" fill="#6b4423"/><path d="M 2 -58 L 12 -55 L 2 -52 Z" fill="#ffd43b"/>` + `</g>`;
};

PAINTERS.windmill = (x, y, s, o) => {
  const rot = o.rot || 0;
  const blades = [0, 90, 180, 270].map((a) => `<g transform="rotate(${a + rot})"><path d="M 0 -4 L 6 -34 L 14 -30 L 4 0 Z" fill="#f8f9fa" stroke="#adb5bd" stroke-width="1"/></g>`).join('');
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 6, 0)}`
    + `<path d="M -14 0 L -8 -52 L 8 -52 L 14 0 Z" fill="#e9c46a"/>`
    + `<path d="M -8 -52 L 0 -60 L 8 -52 Z" fill="#e03131"/>`
    + `<rect x="-4" y="-30" width="8" height="8" fill="#495057"/>`
    + `<g transform="translate(0 -40)">${blades}</g>`
    + `<circle cx="0" cy="-40" r="4" fill="#e03131"/>` + `</g>`;
};

PAINTERS.fountain = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">`
    + `<ellipse cx="0" cy="0" rx="34" ry="7" fill="#a5d8ff"/>`
    + `<ellipse cx="0" cy="-2" rx="28" ry="5" fill="#74c0fc"/>`
    + `<rect x="-4" y="-34" width="8" height="32" fill="#ced4da"/>`
    + `<ellipse cx="0" cy="-34" rx="14" ry="4" fill="#a5d8ff"/>`
    + `<path d="M -12 -34 Q -20 -20 -16 -6 M 12 -34 Q 20 -20 16 -6 M 0 -38 Q 0 -26 0 -18" stroke="#74c0fc" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    + `<circle cx="0" cy="-40" r="3.4" fill="#74c0fc"/>` + `</g>`;
};

PAINTERS.bench = (x, y, s, o) => {
  const c = o.c || '#a9713f';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<rect x="-24" y="-18" width="48" height="5" rx="2" fill="${c}"/><rect x="-24" y="-10" width="48" height="5" rx="2" fill="${c}"/>`
    + `<rect x="-24" y="-32" width="48" height="5" rx="2" fill="${c}"/><rect x="-24" y="-24" width="48" height="5" rx="2" fill="${c}"/>`
    + `<rect x="-20" y="-6" width="4" height="6" fill="#495057"/><rect x="16" y="-6" width="4" height="6" fill="#495057"/>`
    + `<rect x="-24" y="-32" width="4" height="26" fill="#495057"/><rect x="20" y="-32" width="4" height="26" fill="#495057"/>` + `</g>`;
};

PAINTERS.barn = (x, y, s, o) => {
  const c = o.c || '#e03131';
  const roof = o.variant
    ? `<path d="M -36 -18 L 0 -44 L 36 -18 Z" fill="#8d5a2b"/>`
    : `<path d="M -40 -16 L -36 -34 L 0 -46 L 36 -34 L 40 -16 Z" fill="#8d5a2b"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(40, 7, 0)}`
    + `<rect x="-34" y="-18" width="68" height="18" fill="${c}"/>` + roof
    + `<rect x="-8" y="-12" width="16" height="12" fill="#fff3bf" stroke="#8d5a2b" stroke-width="2"/>`
    + `<path d="M -8 -12 L 8 0 M 8 -12 L -8 0" stroke="#8d5a2b" stroke-width="2"/>`
    + `<rect x="-28" y="-14" width="10" height="8" fill="#a5d8ff"/><rect x="18" y="-14" width="10" height="8" fill="#a5d8ff"/>`
    + `<circle cx="0" cy="-38" r="4" fill="#ffd43b"/>` + `</g>`;
};

PAINTERS.tent = (x, y, s, o) => {
  const c = o.c || '#f08c00';
  const door = o.variant
    ? `<path d="M -8 0 L 0 -20 L 8 0 Z" fill="#495057"/>`
    : `<path d="M -9 0 Q 0 -22 9 0 Z" fill="#5c4000"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(32, 6, 0)}`
    + `<path d="M -34 0 L 0 -40 L 34 0 Z" fill="${c}"/>`
    + `<path d="M 0 -40 L 12 0 L 34 0 Z" fill="#e8590c" opacity="0.55"/>` + door
    + `<rect x="-1" y="-52" width="2" height="12" fill="#6b4423"/><path d="M 1 -52 L 11 -49 L 1 -46 Z" fill="#e03131"/>` + `</g>`;
};

PAINTERS.campfire = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">`
    + `<ellipse cx="0" cy="0" rx="18" ry="5" fill="#868e96"/>`
    + `<circle cx="-10" cy="-3" r="3.4" fill="#adb5bd"/><circle cx="10" cy="-3" r="3.4" fill="#adb5bd"/><circle cx="0" cy="-5" r="3" fill="#ced4da"/>`
    + `<path d="M -14 0 L 14 -6 M -14 -6 L 14 0" stroke="#8d5a2b" stroke-width="4" stroke-linecap="round"/>`
    + `<path d="M 0 -22 Q 10 -10 6 0 Q 0 -4 -6 0 Q -10 -10 0 -22 Z" fill="#ffa94d"/>`
    + `<path d="M 0 -16 Q 6 -8 3 0 Q 0 -3 -3 0 Q -6 -8 0 -16 Z" fill="#ffd43b"/>` + `</g>`;
};

PAINTERS.lighthouse = (x, y, s, o) => {
  const stripes = o.pat === 'dots'
    ? `<circle cx="0" cy="-58" r="3" fill="#e03131"/><circle cx="0" cy="-38" r="3" fill="#e03131"/><circle cx="0" cy="-18" r="3" fill="#e03131"/>`
    : `<rect x="-13" y="-52" width="26" height="10" fill="#e03131"/><rect x="-11" y="-28" width="22" height="10" fill="#e03131"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 6, 0)}`
    + `<path d="M -14 0 L -10 -64 L 10 -64 L 14 0 Z" fill="#f8f9fa"/>` + stripes
    + `<rect x="-12" y="-74" width="24" height="10" rx="2" fill="#495057"/>`
    + `<circle cx="0" cy="-69" r="4" fill="#ffd43b"/>`
    + `<path d="M -12 -69 L -34 -74 M -12 -69 L -34 -64 M 12 -69 L 34 -74 M 12 -69 L 34 -64" stroke="#ffd43b" stroke-width="2" opacity="0.7"/>`
    + `<path d="M -16 0 L -22 4 L 22 4 L 16 0 Z" fill="#adb5bd"/>` + `</g>`;
};

PAINTERS.igloo = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(30, 6, 0)}`
    + `<path d="M -30 0 Q -30 -34 0 -34 Q 30 -34 30 0 Z" fill="#e7f5ff"/>`
    + `<path d="M -30 -12 Q 0 -18 30 -12 M -24 -24 Q 0 -28 24 -24" stroke="#a5d8ff" stroke-width="2" fill="none"/>`
    + `<path d="M -8 0 L -8 -12 Q 0 -16 8 -12 L 8 0 Z" fill="#495057"/>`
    + `<circle cx="-16" cy="-6" r="2" fill="#a5d8ff"/><circle cx="16" cy="-8" r="2" fill="#a5d8ff"/>` + `</g>`;
};

PAINTERS.volcano = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(40, 7, 0)}`
    + `<path d="M -44 0 L -16 -52 L 16 -52 L 44 0 Z" fill="#868e96"/>`
    + `<path d="M -16 -52 L 16 -52 L 22 -40 L -22 -40 Z" fill="#fff"/>`
    + `<path d="M -8 -50 Q -4 -34 -10 -22 Q -4 -16 0 -26 Q 4 -14 8 -24 Q 2 -36 6 -50 Z" fill="#ff6b6b"/>`
    + `<circle cx="-26" cy="-40" r="4" fill="#adb5bd"/><circle cx="26" cy="-34" r="4" fill="#adb5bd"/>`
    + `<circle cx="0" cy="-62" r="5" fill="#ced4da" opacity="0.8"/><circle cx="-10" cy="-58" r="3.4" fill="#ced4da" opacity="0.8"/>` + `</g>`;
};

PAINTERS.bridge = (x, y, s, o) => {
  const c = o.c || '#e03131';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -44 0 Q 0 -30 44 0 L 44 6 Q 0 -22 -44 6 Z" fill="${c}"/>`
    + `<path d="M -40 -6 L -40 -22 M -20 -14 L -20 -28 M 0 -18 L 0 -30 M 20 -14 L 20 -28 M 40 -6 L 40 -22" stroke="${c}" stroke-width="3"/>`
    + `<path d="M -44 -6 Q 0 -34 44 -6" stroke="#495057" stroke-width="2" fill="none"/>`
    + `<path d="M -30 2 Q -10 6 10 2 Q 30 6 40 2" stroke="#69b7ff" stroke-width="3" fill="none"/>` + `</g>`;
};

PAINTERS.lion = (x, y, s, o) => {
  const mane = o.pat === 'dots'
    ? `<circle cx="0" cy="-24" r="26" fill="#e8590c"/><circle cx="-18" cy="-32" r="10" fill="#d9480f"/><circle cx="18" cy="-32" r="10" fill="#d9480f"/>`
    : `<circle cx="0" cy="-24" r="26" fill="#e8590c"/><circle cx="-20" cy="-34" r="12" fill="#f08c00"/><circle cx="20" cy="-34" r="12" fill="#f08c00"/><circle cx="-24" cy="-12" r="11" fill="#f08c00"/><circle cx="24" cy="-12" r="11" fill="#f08c00"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(30, 6, 0)}`
    + `<ellipse cx="0" cy="-6" rx="26" ry="12" fill="#f0a35e"/>`
    + mane
    + `<circle cx="-20" cy="-42" r="6" fill="#f0a35e"/><circle cx="-20" cy="-42" r="3" fill="#ff8787"/>`
    + `<circle cx="20" cy="-42" r="6" fill="#f0a35e"/><circle cx="20" cy="-42" r="3" fill="#ff8787"/>`
    + `<circle cx="0" cy="-24" r="18" fill="#ffd8a8"/>`
    + face(0, -26, 15, o.expr || 'smile', '#5c4000')
    + `<ellipse cx="0" cy="-18" rx="4.5" ry="3.4" fill="#a44a1f"/>`
    + `<circle cx="-2" cy="-16" r="1" fill="#5c4000"/><circle cx="2" cy="-16" r="1" fill="#5c4000"/>`
    + `<path d="M -12 -14 L -22 -16 M -12 -11 L -22 -10 M 12 -14 L 22 -16 M 12 -11 L 22 -10" stroke="#8d5a2b" stroke-width="1.4"/>`
    + `<path d="M -14 -2 L -16 0 M 14 -2 L 16 0" stroke="#8d5a2b" stroke-width="3" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.zebra = (x, y, s, o) => {
  const stripes = o.pat === 'dots'
    ? `<circle cx="-8" cy="-34" r="2.6" fill="#212529"/><circle cx="8" cy="-28" r="2.6" fill="#212529"/><circle cx="0" cy="-12" r="2.6" fill="#212529"/>`
    : `<path d="M -14 -40 L -6 -30 M 2 -44 L 10 -34 M -16 -18 L -8 -10 M 8 -16 L 16 -8" stroke="#212529" stroke-width="3.4"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(32, 6, 0)}`
    + `<ellipse cx="0" cy="-8" rx="28" ry="13" fill="#f8f9fa"/>`
    + `<path d="M -22 -12 L -14 -4 M -6 -16 L 0 -6 M 10 -16 L 16 -6" stroke="#212529" stroke-width="3.4"/>`
    + `<rect x="14" y="-40" width="9" height="26" rx="4" fill="#f8f9fa" transform="rotate(8 18 -28)"/>`
    + `<path d="M 16 -40 L 24 -30" stroke="#212529" stroke-width="3" transform="rotate(8 18 -28)"/>`
    + `<ellipse cx="18" cy="-42" rx="9" ry="12" fill="#f8f9fa"/>`
    + `<circle cx="14" cy="-52" r="4" fill="#f8f9fa"/><circle cx="14" cy="-52" r="2" fill="#ff8787"/>`
    + `<circle cx="22" cy="-52" r="4" fill="#f8f9fa"/><circle cx="22" cy="-52" r="2" fill="#ff8787"/>`
    + stripes
    + face(18, -42, 8, o.expr || 'smile', '#212529')
    + `<ellipse cx="26" cy="-36" rx="4" ry="3" fill="#e9ecef"/>`
    + `<path d="M -14 -2 L -16 0 M 14 -2 L 16 0" stroke="#212529" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -26 -8 Q -34 -16 -30 -24" stroke="#212529" stroke-width="2.4" fill="none"/>` + `</g>`;
};

PAINTERS.giraffe = (x, y, s, o) => {
  const spots = o.pat === 'dots'
    ? `<circle cx="-2" cy="-58" r="3.4" fill="#a16207"/><circle cx="8" cy="-44" r="3.4" fill="#a16207"/><circle cx="-6" cy="-14" r="3.4" fill="#a16207"/>`
    : `<path d="M -8 -62 L -2 -56 L -8 -50 L -14 -56 Z M 4 -48 L 10 -42 L 4 -36 L -2 -42 Z M -10 -20 L -4 -14 L -10 -8 L -16 -14 Z" fill="#a16207"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(28, 6, 0)}`
    + `<ellipse cx="0" cy="-8" rx="24" ry="12" fill="#f0c674"/>`
    + `<path d="M -4 -16 Q -12 -52 -6 -66 L 6 -66 Q 12 -52 8 -16 Z" fill="#f0c674"/>`
    + `<ellipse cx="2" cy="-70" rx="12" ry="10" fill="#f0c674"/>`
    + `<circle cx="2" cy="-64" r="2.6" fill="#a16207"/>`
    + `<line x1="-4" y1="-78" x2="-6" y2="-84" stroke="#a16207" stroke-width="2.4"/><circle cx="-6" cy="-85" r="2.6" fill="#a16207"/>`
    + `<line x1="8" y1="-78" x2="10" y2="-84" stroke="#a16207" stroke-width="2.4"/><circle cx="10" cy="-85" r="2.6" fill="#a16207"/>`
    + spots
    + face(2, -70, 9, o.expr || 'smile', '#5c4000')
    + `<ellipse cx="12" cy="-64" rx="3.4" ry="2.6" fill="#e8b04b"/>`
    + `<circle cx="-4" cy="-46" r="1.6" fill="#212529"/><circle cx="-4" cy="-44" r="1.2" fill="#212529"/>`
    + `<path d="M -14 -2 L -16 0 M 14 -2 L 16 0" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M 22 -10 Q 30 -16 26 -26" stroke="#a16207" stroke-width="2.4" fill="none"/>` + `</g>`;
};

PAINTERS.elephant = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(34, 7, 0)}`
    + `<ellipse cx="0" cy="-10" rx="30" ry="16" fill="#adb5bd"/>`
    + `<path d="M 26 -22 Q 40 -30 38 -14 Q 36 -2 24 -6 Q 30 -14 26 -22 Z" fill="#868e96"/>`
    + `<path d="M 26 -22 Q 30 -16 26 -10" stroke="#868e96" stroke-width="2" fill="none"/>`
    + `<circle cx="30" cy="-24" r="10" fill="#adb5bd"/>`
    + `<circle cx="34" cy="-32" r="5" fill="#adb5bd"/><circle cx="34" cy="-32" r="2.4" fill="#ff8787"/>`
    + `<path d="M 38 -16 Q 46 -2 40 8 Q 36 12 34 8" stroke="#adb5bd" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<path d="M 38 -16 Q 40 -8 38 0 M 40 2 Q 38 8 36 8" stroke="#868e96" stroke-width="1.6" fill="none"/>`
    + `<circle cx="40" cy="8" r="1.6" fill="#495057"/><circle cx="36" cy="8" r="1.6" fill="#495057"/>`
    + `<path d="M 42 -12 Q 46 -6 44 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + face(30, -26, 8, o.expr || 'smile', '#212529')
    + `<path d="M -16 -2 L -18 0 M 16 -2 L 18 0 M -8 -2 L -10 0 M 8 -2 L 10 0" stroke="#868e96" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -28 -12 Q -36 -18 -32 -26" stroke="#adb5bd" stroke-width="2.4" fill="none"/>` + `</g>`;
};

PAINTERS.panda = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(24, 5, 0)}`
    + `<ellipse cx="0" cy="-6" rx="20" ry="12" fill="#f8f9fa"/>`
    + `<circle cx="0" cy="-26" r="16" fill="#f8f9fa"/>`
    + `<circle cx="-12" cy="-40" r="5.5" fill="#212529"/><circle cx="12" cy="-40" r="5.5" fill="#212529"/>`
    + `<ellipse cx="-7" cy="-28" rx="4" ry="5.4" fill="#212529" transform="rotate(-18 -7 -28)"/>`
    + `<ellipse cx="7" cy="-28" rx="4" ry="5.4" fill="#212529" transform="rotate(18 7 -28)"/>`
    + `<circle cx="-7" cy="-28" r="1.8" fill="#fff"/><circle cx="7" cy="-28" r="1.8" fill="#fff"/>`
    + `<ellipse cx="0" cy="-20" rx="3.4" ry="2.6" fill="#212529"/>`
    + `<path d="M -4 -14 Q 0 -12 4 -14" stroke="#212529" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-8" cy="0" r="4" fill="#212529"/><circle cx="8" cy="0" r="4" fill="#212529"/>`
    + `<path d="M -14 -2 L -16 0 M 14 -2 L 16 0" stroke="#212529" stroke-width="3" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.snowman = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 5, 0)}`
    + `<circle cx="0" cy="-8" r="20" fill="#f8f9fa"/><circle cx="0" cy="-34" r="14" fill="#f8f9fa"/><circle cx="0" cy="-54" r="10" fill="#f8f9fa"/>`
    + `<path d="M -12 -70 L 12 -70 L 10 -62 L -10 -62 Z" fill="#212529"/><rect x="-14" y="-62" width="28" height="3" fill="#212529"/>`
    + `<path d="M 8 -54 L 22 -51 L 8 -48 Z" fill="#f08c00"/>`
    + face(0, -56, 8, o.expr || 'smile', '#212529')
    + `<circle cx="0" cy="-32" r="2" fill="#212529"/><circle cx="0" cy="-24" r="2" fill="#212529"/>`
    + `<path d="M -12 -34 L -22 -42 M 12 -34 L 22 -42" stroke="#8d5a2b" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M -14 -8 Q -20 -10 -22 -14 M 14 -8 Q 20 -10 22 -14" stroke="#8d5a2b" stroke-width="2" fill="none"/>` + `</g>`;
};

PAINTERS.cat = (x, y, s, o) => {
  const c = o.c || '#f08c00';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 5, 0)}`
    + `<ellipse cx="0" cy="-6" rx="22" ry="11" fill="${c}"/>`
    + `<circle cx="18" cy="-24" r="13" fill="${c}"/>`
    + `<path d="M 8 -32 L 10 -42 L 16 -33 Z M 20 -34 L 26 -42 L 28 -32 Z" fill="${c}"/>`
    + `<path d="M 10 -34 L 11 -39 L 14 -34 Z M 22 -35 L 25 -39 L 26 -33 Z" fill="#ff8787"/>`
    + face(18, -25, 10, o.expr || 'smile', '#5c4000')
    + `<path d="M 30 -22 Q 38 -24 40 -18" stroke="${c}" stroke-width="2.4" fill="none"/>`
    + `<path d="M -16 -2 L -18 0 M 16 -2 L 18 0" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -20 -8 Q -28 -14 -24 -20" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.dog = (x, y, s, o) => {
  const c = o.c || '#a9713f';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 5, 0)}`
    + `<ellipse cx="0" cy="-6" rx="22" ry="11" fill="${c}"/>`
    + `<circle cx="18" cy="-24" r="13" fill="${c}"/>`
    + `<path d="M 8 -30 Q 4 -22 8 -16 Q 12 -20 12 -28 Z M 28 -30 Q 32 -22 28 -16 Q 24 -20 24 -28 Z" fill="#7d4f24"/>`
    + `<ellipse cx="24" cy="-18" rx="7" ry="5" fill="#e9c46a"/>`
    + face(18, -27, 10, o.expr || 'smile', '#3b2a00')
    + `<ellipse cx="26" cy="-19" rx="3.4" ry="2.6" fill="#212529"/>`
    + `<path d="M -16 -2 L -18 0 M 16 -2 L 18 0" stroke="#7d4f24" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -20 -8 Q -28 -14 -24 -22" stroke="#7d4f24" stroke-width="3" fill="none" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.frog = (x, y, s, o) => {
  const c = o.c || '#40b954';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(24, 5, 0)}`
    + `<ellipse cx="0" cy="-8" rx="22" ry="12" fill="${c}"/>`
    + `<circle cx="-10" cy="-22" r="7" fill="${c}"/><circle cx="10" cy="-22" r="7" fill="${c}"/>`
    + `<circle cx="-10" cy="-24" r="4" fill="#fff"/><circle cx="10" cy="-24" r="4" fill="#fff"/>`
    + `<circle cx="-10" cy="-24" r="2" fill="#212529"/><circle cx="10" cy="-24" r="2" fill="#212529"/>`
    + `<path d="M -8 -14 Q 0 -8 8 -14" stroke="#1f7a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-16" cy="-6" r="2.4" fill="#ff8787" opacity="0.7"/><circle cx="16" cy="-6" r="2.4" fill="#ff8787" opacity="0.7"/>`
    + `<path d="M -16 -2 L -18 0 M 16 -2 L 18 0" stroke="#1f7a3a" stroke-width="3" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.turtle = (x, y, s, o) => {
  const c = o.c || '#2f9e44';
  const pat = o.pat === 'dots'
    ? `<circle cx="-8" cy="-18" r="2.4" fill="#ffd43b"/><circle cx="6" cy="-22" r="2.4" fill="#ffd43b"/><circle cx="0" cy="-12" r="2.4" fill="#ffd43b"/>`
    : `<path d="M -14 -14 L -4 -26 L 6 -26 L 14 -14 M -4 -26 L -4 -10 M 6 -26 L 6 -10" stroke="#1f7a3a" stroke-width="1.8" fill="none"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 5, 0)}`
    + `<ellipse cx="0" cy="-14" rx="22" ry="14" fill="${c}"/>` + pat
    + `<circle cx="22" cy="-18" r="7" fill="#74c69d"/>`
    + `<circle cx="24" cy="-20" r="1.6" fill="#212529"/>`
    + `<path d="M 27 -14 Q 29 -12 27 -11" stroke="#212529" stroke-width="1.4" fill="none"/>`
    + `<path d="M -20 -4 L -24 0 M -8 -2 L -10 0 M 8 -2 L 10 0 M 20 -4 L 24 0" stroke="#1f7a3a" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -22 -12 Q -28 -14 -28 -20" stroke="#74c69d" stroke-width="2.4" fill="none"/>` + `</g>`;
};

PAINTERS.penguin = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(20, 5, 0)}`
    + `<ellipse cx="0" cy="-16" rx="14" ry="20" fill="#212529"/>`
    + `<ellipse cx="0" cy="-12" rx="9" ry="14" fill="#f8f9fa"/>`
    + `<circle cx="0" cy="-34" r="10" fill="#212529"/>`
    + `<circle cx="-4" cy="-36" r="1.8" fill="#fff"/><circle cx="4" cy="-36" r="1.8" fill="#fff"/>`
    + `<path d="M -2 -32 L 2 -32 L 0 -29 Z" fill="#f08c00"/>`
    + `<path d="M -4 -28 Q 0 -26 4 -28" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    + `<path d="M -12 -18 Q -18 -10 -12 -4 M 12 -18 Q 18 -10 12 -4" stroke="#212529" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `<path d="M -6 2 L -10 5 L -2 5 Z M 6 2 L 2 5 L 10 5 Z" fill="#f08c00"/>` + `</g>`;
};

PAINTERS.crab = (x, y, s, o) => {
  const c = o.c || '#e03131';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<ellipse cx="0" cy="-8" rx="22" ry="12" fill="${c}"/>`
    + `<circle cx="-22" cy="-22" r="7" fill="${c}"/><circle cx="22" cy="-22" r="7" fill="${c}"/>`
    + `<path d="M -22 -28 L -26 -32 M 22 -28 L 26 -32" stroke="${c}" stroke-width="2.4"/>`
    + `<circle cx="-8" cy="-16" r="3" fill="#fff"/><circle cx="8" cy="-16" r="3" fill="#fff"/>`
    + `<circle cx="-8" cy="-16" r="1.6" fill="#212529"/><circle cx="8" cy="-16" r="1.6" fill="#212529"/>`
    + `<path d="M -4 -8 Q 0 -5 4 -8" stroke="#7d1f1f" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    + `<path d="M -20 -4 L -28 2 M -20 -8 L -28 -6 M 20 -4 L 28 2 M 20 -8 L 28 -6" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.octopus = (x, y, s, o) => {
  const c = o.c || '#9775fa';
  let tent = '';
  for (let i = -3; i <= 3; i++) {
    tent += `<path d="M ${i * 6} -4 Q ${i * 7 + (i % 2 === 0 ? 4 : -4)} 8 ${i * 6} 14" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  return `<g transform="${tr(x, y, s, o)}">` + tent
    + `<path d="M -20 -4 Q -22 -26 0 -28 Q 22 -26 20 -4 Q 0 2 -20 -4 Z" fill="${c}"/>`
    + `<circle cx="-8" cy="-16" r="3" fill="#fff"/><circle cx="8" cy="-16" r="3" fill="#fff"/>`
    + `<circle cx="-8" cy="-16" r="1.6" fill="#212529"/><circle cx="8" cy="-16" r="1.6" fill="#212529"/>`
    + `<path d="M -5 -8 Q 0 -5 5 -8" stroke="#5c3d99" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-12" cy="-10" r="2.4" fill="#ff9d9d" opacity="0.7"/><circle cx="12" cy="-10" r="2.4" fill="#ff9d9d" opacity="0.7"/>` + `</g>`;
};

PAINTERS.whale = (x, y, s, o) => {
  const c = o.c || '#1971c2';
  return `<g transform="${tr(x, y, s, o)}">`
    + `<path d="M -40 0 Q -42 -22 -10 -24 L 20 -22 Q 40 -16 38 0 Q 20 12 -10 10 Q -34 8 -40 0 Z" fill="${c}"/>`
    + `<path d="M 36 -6 L 52 -16 L 50 -4 L 54 4 L 38 2 Z" fill="${c}"/>`
    + `<path d="M -10 -24 Q -6 -32 0 -30 M 0 -24 Q 4 -34 10 -30" stroke="#74c0fc" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-28" cy="-12" r="2.6" fill="#fff"/><circle cx="-28" cy="-12" r="1.4" fill="#212529"/>`
    + `<path d="M -34 -2 Q -30 2 -26 -2" stroke="#0b4d8a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="-8" cy="-6" rx="14" ry="6" fill="#a5d8ff" opacity="0.6"/>`
    + `<path d="M -20 12 Q 0 18 24 10" stroke="#69b7ff" stroke-width="2.4" fill="none" opacity="0.7"/>` + `</g>`;
};

PAINTERS.cow = (x, y, s, o) => {
  const spots = o.pat === 'dots'
    ? `<circle cx="-8" cy="-14" r="4" fill="#212529"/><circle cx="10" cy="-10" r="3.4" fill="#212529"/>`
    : `<path d="M -14 -20 Q -6 -12 -14 -6 Q -20 -12 -14 -20 Z M 6 -18 Q 14 -12 8 -6 Q 2 -12 6 -18 Z" fill="#212529"/>`;
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(30, 6, 0)}`
    + `<ellipse cx="0" cy="-10" rx="28" ry="14" fill="#f8f9fa"/>` + spots
    + `<circle cx="24" cy="-22" r="13" fill="#f8f9fa"/>`
    + `<path d="M 16 -32 Q 14 -38 18 -38 L 20 -32 Z M 28 -34 Q 30 -40 32 -36 L 30 -30 Z" fill="#f8f9fa"/>`
    + `<ellipse cx="30" cy="-16" rx="8" ry="5.4" fill="#ff8787"/>`
    + `<circle cx="27" cy="-17" r="1.2" fill="#212529"/><circle cx="33" cy="-17" r="1.2" fill="#212529"/>`
    + face(24, -27, 10, o.expr || 'smile', '#212529')
    + `<path d="M -16 -2 L -18 0 M -6 -2 L -8 0 M 8 -2 L 6 0 M 18 -2 L 16 0" stroke="#212529" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -28 -10 Q -36 -16 -32 -24" stroke="#f8f9fa" stroke-width="3" fill="none"/>` + `</g>`;
};

PAINTERS.sheep = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 5, 0)}`
    + `<circle cx="-14" cy="-12" r="11" fill="#f8f9fa"/><circle cx="0" cy="-18" r="13" fill="#f8f9fa"/><circle cx="14" cy="-12" r="11" fill="#f8f9fa"/><circle cx="0" cy="-8" r="12" fill="#f8f9fa"/>`
    + `<circle cx="22" cy="-18" r="9" fill="#495057"/>`
    + `<circle cx="16" cy="-26" r="3" fill="#495057"/><circle cx="28" cy="-26" r="3" fill="#495057"/>`
    + `<circle cx="20" cy="-20" r="1.6" fill="#fff"/><circle cx="24" cy="-20" r="1.6" fill="#fff"/>`
    + `<path d="M 19 -14 Q 22 -12 25 -14" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    + `<path d="M -12 -2 L -14 0 M 12 -2 L 14 0" stroke="#495057" stroke-width="3" stroke-linecap="round"/>` + `</g>`;
};

PAINTERS.pig = (x, y, s, o) => {
  const c = o.c || '#ff8787';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(26, 5, 0)}`
    + `<ellipse cx="0" cy="-8" rx="24" ry="12" fill="${c}"/>`
    + `<circle cx="20" cy="-20" r="11" fill="${c}"/>`
    + `<path d="M 12 -28 L 14 -36 L 19 -29 Z M 24 -30 L 28 -37 L 30 -29 Z" fill="${c}"/>`
    + `<ellipse cx="28" cy="-18" rx="5.4" ry="4" fill="#ff6b6b"/>`
    + `<circle cx="26" cy="-18" r="1" fill="#7d1f1f"/><circle cx="30" cy="-18" r="1" fill="#7d1f1f"/>`
    + face(20, -24, 9, o.expr || 'smile', '#7d1f1f')
    + `<path d="M -14 -2 L -16 0 M 14 -2 L 16 0" stroke="#e03131" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M -22 -8 Q -30 -12 -26 -20" stroke="#e03131" stroke-width="2.4" fill="none"/>` + `</g>`;
};

PAINTERS.chicken = (x, y, s, o) => {
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(18, 4, 0)}`
    + `<ellipse cx="0" cy="-8" rx="16" ry="11" fill="#f8f9fa"/>`
    + `<circle cx="12" cy="-22" r="9" fill="#f8f9fa"/>`
    + `<path d="M 8 -30 Q 10 -38 14 -32 Q 16 -38 18 -31" fill="#e03131"/>`
    + `<path d="M 20 -22 L 26 -20 L 20 -18 Z" fill="#f08c00"/>`
    + `<circle cx="14" cy="-24" r="1.8" fill="#212529"/>`
    + `<path d="M 12 -16 Q 14 -14 16 -16" stroke="#e03131" stroke-width="1.6" fill="none"/>`
    + `<path d="M -8 -2 L -10 0 M 8 -2 L 10 0" stroke="#f08c00" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M -14 -8 L -22 -4 L -14 -2 Z" fill="#e9ecef"/>` + `</g>`;
};

PAINTERS.pumpkin = (x, y, s, o) => {
  const c = o.c || '#f08c00';
  return `<g transform="${tr(x, y, s, o)}">${o.shadow === false ? '' : shadowEl(24, 5, 0)}`
    + `<ellipse cx="0" cy="-12" rx="22" ry="16" fill="${c}"/>`
    + `<path d="M -10 -26 Q -12 -12 -10 2 M 10 -26 Q 12 -12 10 2 M 0 -28 L 0 4" stroke="#d9480f" stroke-width="2" fill="none"/>`
    + `<rect x="-2" y="-32" width="5" height="8" rx="2" fill="#2f9e44" transform="rotate(12)"/>`
    + face(0, -14, 12, o.expr || 'smile', '#5c4000') + `</g>`;
};

/** Draw one prop by name. Unknown names draw a small flower so a scene never breaks. */
export function paintProp(name, x, y, s, o) {
  const fn = PAINTERS[name] || PAINTERS.flower;
  return fn(x, y, s, o || {});
}

export function propNames() {
  return Object.keys(PAINTERS);
}
