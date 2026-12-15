// worlds.js — the 15 worlds of SELISIH: 15 worlds x 7 scenes = 105 unique
// scenes, built procedurally from a seed. Every world has explicit sky
// colours (never hue-rotate), a background painter, prop pools for air
// and ground slots, and 7 scene names.

import { makeRng } from './rng.js';
import { paintProp, PROP_NAME, PROP_CAPS } from './props.js';
import { DIFF_TYPES, HAS_SHADOW, altColor, applyDiffToOpts, diffLabel } from './diffs.js';

export const PANEL_W = 640;
export const PANEL_H = 420;

// ---------------------------------------------------------------- backgrounds

function backHills(world, rng) {
  const g1 = world.ground[0];
  const g2 = world.ground[1];
  return `<ellipse cx="140" cy="330" rx="240" ry="90" fill="${g2}"/>`
    + `<ellipse cx="520" cy="335" rx="260" ry="95" fill="${g1}"/>`
    + `<ellipse cx="320" cy="300" rx="230" ry="80" fill="${g2}" opacity="0.85"/>`
    + `<circle cx="80" cy="270" r="10" fill="${g2}"/><circle cx="570" cy="265" r="12" fill="${g1}"/>`;
}

function backSea(world, rng) {
  return `<rect x="0" y="215" width="640" height="110" fill="#69b7ff"/>`
    + `<path d="M 0 235 Q 40 226 80 235 T 160 235 T 240 235 T 320 235 T 400 235 T 480 235 T 560 235 T 640 235" stroke="#a5d8ff" stroke-width="4" fill="none"/>`
    + `<path d="M 0 265 Q 50 256 100 265 T 200 265 T 300 265 T 400 265 T 500 265 T 600 265" stroke="#a5d8ff" stroke-width="3" fill="none" opacity="0.7"/>`
    + `<ellipse cx="120" cy="330" rx="300" ry="60" fill="${world.ground[0]}"/>`
    + `<ellipse cx="540" cy="335" rx="220" ry="55" fill="${world.ground[1]}"/>`;
}

function backForest(world, rng) {
  let trees = '';
  const xs = [40, 130, 230, 330, 430, 530, 610];
  xs.forEach((x, i) => {
    const h = 120 + ((i * 37) % 60);
    trees += `<path d="M ${x - 26} ${300 - h * 0.5} L ${x} ${300 - h} L ${x + 26} ${300 - h * 0.5} Z" fill="${i % 2 ? '#1f7a3a' : '#2f9e44'}" opacity="0.55"/>`;
  });
  return trees + `<ellipse cx="320" cy="330" rx="340" ry="70" fill="${world.ground[0]}"/>`;
}

function backCity(world, rng) {
  let out = '';
  const widths = [70, 90, 60, 100, 80, 70, 95, 65];
  let x = -10;
  widths.forEach((w, i) => {
    const h = 110 + ((i * 53) % 90);
    const c = i % 2 ? '#2b3a67' : '#232f52';
    out += `<rect x="${x}" y="${300 - h}" width="${w}" height="${h}" fill="${c}"/>`;
    for (let wy = 300 - h + 14; wy < 288; wy += 22) {
      for (let wx = x + 10; wx < x + w - 10; wx += 18) {
        if ((wx + wy + i * 7) % 3 === 0) out += `<rect x="${wx}" y="${wy}" width="8" height="10" fill="#ffd43b" opacity="0.9"/>`;
      }
    }
    x += w + 4;
  });
  return out + `<rect x="0" y="300" width="640" height="120" fill="${world.ground[0]}"/>`;
}

function backSpace(world, rng) {
  let stars = '';
  for (let i = 0; i < 46; i++) {
    const sx = Math.floor(rng.range(10, 630));
    const sy = Math.floor(rng.range(10, 290));
    const r = rng.range(1, 3.4).toFixed(1);
    stars += `<circle cx="${sx}" cy="${sy}" r="${r}" fill="#fff" opacity="${rng.range(0.5, 1).toFixed(2)}"/>`;
    if (i % 9 === 0) stars += `<path d="M ${sx - 7} ${sy} L ${sx + 7} ${sy} M ${sx} ${sy - 7} L ${sx} ${sy + 7}" stroke="#fff" stroke-width="1.2" opacity="0.7"/>`;
  }
  return `<ellipse cx="120" cy="180" rx="170" ry="80" fill="#7a4a9a" opacity="0.4"/>`
    + `<ellipse cx="520" cy="120" rx="140" ry="65" fill="#4a6a9a" opacity="0.4"/>`
    + `<ellipse cx="420" cy="260" rx="190" ry="65" fill="#9a4a6a" opacity="0.32"/>`
    + `<ellipse cx="300" cy="80" rx="110" ry="50" fill="#4a9a8a" opacity="0.3"/>`
    + stars
    + `<path d="M 480 60 L 560 30" stroke="#fff" stroke-width="2.4" opacity="0.8"/><circle cx="560" cy="30" r="5" fill="#ffd43b"/><circle cx="545" cy="36" r="2.4" fill="#fff"/>`
    + `<rect x="0" y="310" width="640" height="110" fill="${world.ground[0]}"/>`
    + `<ellipse cx="200" cy="330" rx="200" ry="40" fill="${world.ground[1]}" opacity="0.7"/>`;
}

function backWater(world, rng) {
  let rays = '';
  [120, 260, 420, 560].forEach((x) => {
    rays += `<path d="M ${x} 0 L ${x + 40} 0 L ${x + 90} 300 L ${x + 30} 300 Z" fill="#fff" opacity="0.08"/>`;
  });
  let bubbles = '';
  for (let i = 0; i < 14; i++) {
    bubbles += `<circle cx="${Math.floor(rng.range(20, 620))}" cy="${Math.floor(rng.range(40, 280))}" r="${rng.range(2, 5).toFixed(1)}" fill="#fff" opacity="0.35"/>`;
  }
  return rays + bubbles
    + `<path d="M 90 320 Q 70 220 100 150 Q 120 220 105 320 Z" fill="#1f7a3a" opacity="0.75"/>`
    + `<path d="M 560 320 Q 540 210 575 130 Q 595 210 580 320 Z" fill="#1f7a3a" opacity="0.75"/>`
    + `<path d="M 300 320 Q 285 250 305 190 Q 320 250 312 320 Z" fill="#2f9e44" opacity="0.6"/>`
    + `<path d="M 250 320 Q 238 250 258 200 Q 272 250 262 320 Z" fill="#1f7a3a" opacity="0.6"/>`
    + `<path d="M 400 320 Q 388 250 408 195 Q 422 250 412 320 Z" fill="#1f7a3a" opacity="0.6"/>`
    + `<path d="M 300 320 Q 292 250 306 205 Q 316 250 310 320 Z" fill="#1f7a3a" opacity="0.55"/>`
    + `<path d="M 345 320 Q 337 250 351 205 Q 361 250 355 320 Z" fill="#1f7a3a" opacity="0.55"/>`
    + `<ellipse cx="320" cy="168" rx="34" ry="20" fill="#2f9e44"/><circle cx="352" cy="166" r="10" fill="#2f9e44"/><circle cx="354" cy="162" r="2.4" fill="#212529"/><path d="M 292 158 Q 276 150 268 138 M 292 178 Q 276 186 268 198 M 348 158 Q 362 150 370 138 M 348 178 Q 362 186 370 198" stroke="#2f9e44" stroke-width="6" fill="none"/>`
    + `<ellipse cx="480" cy="315" rx="60" ry="22" fill="#868e96"/>`
    + `<ellipse cx="320" cy="318" rx="70" ry="20" fill="#868e96"/>`
    + `<rect x="0" y="320" width="640" height="100" fill="${world.ground[0]}"/>`
    + `<ellipse cx="150" cy="335" rx="220" ry="40" fill="${world.ground[1]}"/>`;
}

function backField(world, rng) {
  return `<ellipse cx="140" cy="325" rx="260" ry="80" fill="${world.ground[1]}"/>`
    + `<ellipse cx="520" cy="330" rx="260" ry="85" fill="${world.ground[0]}"/>`
    + `<circle cx="90" cy="215" r="46" fill="#2f9e44" opacity="0.85"/><circle cx="90" cy="240" r="26" fill="#40b954" opacity="0.85"/>`
    + `<ellipse cx="560" cy="290" rx="46" ry="26" fill="#e9c46a"/><path d="M 520 290 Q 560 258 600 290" stroke="#d9a441" stroke-width="3" fill="none"/>`
    + `<path d="M 575 300 L 585 170 L 600 300 Z" fill="#b08968"/><circle cx="588" cy="150" r="10" fill="#8d5a2b"/>`
    + `<path d="M 588 150 L 588 105 M 588 150 L 628 138 M 588 150 L 628 162 M 588 150 L 548 138 M 588 150 L 548 162" stroke="#8d5a2b" stroke-width="5"/>`
    + `<circle cx="588" cy="150" r="6" fill="#495057"/>`
    + `<path d="M 0 300 L 640 300" stroke="#8d5a2b" stroke-width="4"/>`
    + [90, 200, 310, 420, 530].map((x) => `<path d="M ${x} 292 L ${x} 312 M ${x - 8} 300 L ${x + 8} 300" stroke="#8d5a2b" stroke-width="3"/>`).join('');
}

function backMountains(world, rng) {
  return `<path d="M -20 320 L 120 110 L 240 320 Z" fill="#748ffc"/>`
    + `<path d="M 120 110 L 160 165 L 130 165 L 150 195 L 110 170 L 90 175 Z" fill="#fff"/>`
    + `<path d="M 180 320 L 360 70 L 540 320 Z" fill="#5c7cfa"/>`
    + `<path d="M 360 70 L 405 135 L 375 135 L 395 170 L 340 140 L 325 145 Z" fill="#fff"/>`
    + `<path d="M 420 320 L 560 150 L 680 320 Z" fill="#748ffc"/>`
    + `<path d="M 560 150 L 590 195 L 565 195 L 580 220 L 545 195 L 530 200 Z" fill="#fff"/>`
    + `<rect x="0" y="315" width="640" height="105" fill="${world.ground[0]}"/>`;
}

function backInterior(world, rng) {
  const wall = world.sky[1];
  let bunting = '';
  const cols = ['#ff6b6b', '#ffd43b', '#69b7ff', '#9775fa', '#40b954'];
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 68;
    bunting += `<path d="M ${x} 18 L ${x + 34} 18 L ${x + 17} 40 Z" fill="${cols[i % cols.length]}"/>`;
  }
  return `<rect x="0" y="0" width="640" height="300" fill="${wall}"/>`
    + `<rect x="0" y="300" width="640" height="120" fill="${world.ground[0]}"/>`
    + `<path d="M 0 18 Q 320 44 640 18" stroke="#8d5a2b" stroke-width="2.5" fill="none"/>` + bunting
    + `<rect x="470" y="60" width="130" height="110" rx="8" fill="#a5d8ff" stroke="#fff" stroke-width="6"/>`
    + `<path d="M 470 115 L 600 115" stroke="#fff" stroke-width="4"/>`
    + `<rect x="40" y="150" width="150" height="10" fill="#8d5a2b"/>`
    + `<rect x="50" y="120" width="16" height="30" fill="#e03131"/><rect x="72" y="114" width="16" height="36" fill="#1971c2"/><rect x="94" y="124" width="16" height="26" fill="#2f9e44"/>`
    + `<rect x="240" y="60" width="70" height="54" rx="6" fill="#fff" stroke="#8d5a2b" stroke-width="4"/>`
    + `<circle cx="275" cy="87" r="16" fill="#ffd43b"/><path d="M 262 100 Q 275 78 288 100 Q 275 92 262 100 Z" fill="#2f9e44"/>`
    + `<rect x="330" y="70" width="56" height="44" rx="6" fill="#fff" stroke="#8d5a2b" stroke-width="4"/>`
    + `<path d="M 340 104 L 358 82 L 376 104 Z" fill="#748ffc"/><circle cx="358" cy="78" r="7" fill="#ffd43b"/>`
    + `<circle cx="420" cy="100" r="24" fill="#fff" stroke="#8d5a2b" stroke-width="4"/>`
    + `<path d="M 420 100 L 420 82 M 420 100 L 432 106" stroke="#212529" stroke-width="2.4"/>`
    + `<rect x="230" y="200" width="170" height="10" fill="#8d5a2b"/>`
    + `<rect x="240" y="172" width="14" height="28" fill="#ff8787"/><rect x="260" y="166" width="14" height="34" fill="#69b7ff"/><circle cx="310" cy="188" r="12" fill="#ffd43b"/><rect x="340" y="176" width="40" height="24" rx="4" fill="#e9ecef"/>`;
}

function backStation(world, rng) {
  return `<rect x="0" y="240" width="640" height="180" fill="${world.ground[0]}"/>`
    + `<rect x="0" y="330" width="640" height="14" fill="#868e96"/>`
    + `<path d="M 0 344 L 640 344 M 0 356 L 640 356" stroke="#495057" stroke-width="3"/>`
    + [60, 160, 260, 360, 460, 560].map((x) => `<path d="M ${x} 330 L ${x} 368" stroke="#495057" stroke-width="3"/>`).join('')
    + `<rect x="60" y="120" width="180" height="120" rx="6" fill="${world.ground[1]}"/>`
    + `<rect x="80" y="140" width="140" height="60" fill="#a5d8ff"/>`
    + `<rect x="400" y="150" width="160" height="90" rx="6" fill="${world.ground[1]}"/>`
    + `<circle cx="480" cy="180" r="26" fill="#fff"/><path d="M 480 180 m -18 0 a 18 18 0 1 0 36 0 a 18 18 0 1 0 -36 0 M 480 180 L 480 166 M 480 180 L 492 184" stroke="#212529" stroke-width="2.4" fill="none"/>`;
}

function backPlayground(world, rng) {
  return `<ellipse cx="320" cy="330" rx="340" ry="75" fill="${world.ground[0]}"/>`
    + `<circle cx="70" cy="170" r="52" fill="#2f9e44" opacity="0.85"/><circle cx="70" cy="200" r="30" fill="#40b954" opacity="0.85"/>`
    + `<circle cx="580" cy="160" r="58" fill="#2f9e44" opacity="0.85"/><circle cx="580" cy="195" r="32" fill="#40b954" opacity="0.85"/>`
    + `<path d="M 0 250 L 640 250" stroke="#fff" stroke-width="6" opacity="0.6"/>`
    + [40, 120, 200, 280, 360, 440, 520, 600].map((x) => `<path d="M ${x} 240 L ${x} 262" stroke="#fff" stroke-width="5"/>`).join('')
    + `<path d="M 60 250 L 60 300 M 580 250 L 580 300" stroke="#8d5a2b" stroke-width="6"/>`;
}

function backFestival(world, rng) {
  let stars = '';
  for (let i = 0; i < 26; i++) {
    stars += `<circle cx="${Math.floor(rng.range(10, 630))}" cy="${Math.floor(rng.range(10, 180))}" r="${rng.range(0.8, 2).toFixed(1)}" fill="#ffd43b" opacity="0.8"/>`;
  }
  let strings = '';
  [70, 200].forEach((y) => {
    strings += `<path d="M 0 ${y} Q 320 ${y + 34} 640 ${y}" stroke="#8d5a2b" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < 7; i++) {
      const x = 40 + i * 90;
      const yy = y + 8 + Math.sin((x / 640) * Math.PI) * 26;
      strings += `<circle cx="${x}" cy="${yy.toFixed(1)}" r="7" fill="${['#e03131', '#ffd43b', '#ff6b9d'][i % 3]}"/>`;
    }
  });
  return stars + strings
    + `<path d="M 90 90 L 150 90 M 120 60 L 120 120 M 100 70 L 140 110 M 140 70 L 100 110" stroke="#ff6b6b" stroke-width="2.4" opacity="0.9"/><circle cx="120" cy="90" r="4" fill="#ffd43b"/><circle cx="96" cy="66" r="3" fill="#ff8787"/><circle cx="144" cy="114" r="3" fill="#ff8787"/>`
    + `<path d="M 460 70 L 520 70 M 490 40 L 490 100 M 470 50 L 510 90 M 510 50 L 470 90" stroke="#69b7ff" stroke-width="2.4" opacity="0.9"/><circle cx="490" cy="70" r="4" fill="#ffd43b"/><circle cx="466" cy="46" r="3" fill="#74c0fc"/><circle cx="514" cy="94" r="3" fill="#74c0fc"/>`
    + `<rect x="30" y="210" width="70" height="95" fill="#232f52"/><rect x="540" y="200" width="80" height="105" fill="#232f52"/>`
    + `<rect x="45" y="225" width="12" height="12" fill="#ffd43b"/><rect x="65" y="245" width="12" height="12" fill="#ffd43b"/><rect x="555" y="215" width="12" height="12" fill="#ffd43b"/><rect x="580" y="240" width="12" height="12" fill="#ffd43b"/>`
    + `<path d="M 280 150 L 280 210 M 360 150 L 360 210" stroke="#8d5a2b" stroke-width="3"/>`
    + `<ellipse cx="280" cy="160" rx="26" ry="34" fill="#ff6b6b"/><ellipse cx="360" cy="160" rx="26" ry="34" fill="#ffd43b"/><ellipse cx="320" cy="175" rx="30" ry="38" fill="#ff8787"/>`
    + `<rect x="180" y="270" width="280" height="32" rx="6" fill="#5c3d2e"/><rect x="180" y="270" width="280" height="8" rx="4" fill="#8d5a2b"/>`
    + `<rect x="0" y="300" width="640" height="120" fill="${world.ground[0]}"/>`
    + `<ellipse cx="320" cy="330" rx="300" ry="55" fill="${world.ground[1]}"/>`;
}

const BACKS = {
  hills: backHills, sea: backSea, forest: backForest, city: backCity,
  space: backSpace, water: backWater, field: backField, mountains: backMountains,
  interior: backInterior, station: backStation, playground: backPlayground,
  festival: backFestival,
};

// ---------------------------------------------------------------- world data

export const WORLDS = [
  {
    id: 'taman', name: 'Taman Pagi', sky: ['#6fbdf0', '#a8dcf5', '#ffe9a8'], sunType: 'sun',
    ground: ['#7ec850', '#5da83c'], back: 'hills', air: ['butterfly', 'bird', 'kite', 'balloon'],
    big: ['tree', 'palm', 'house', 'fountain', 'appleTree'],
    med: ['bush', 'flower', 'rock', 'cat', 'dog', 'bench', 'sunflower'],
    small: ['mushroom', 'flowers', 'rock', 'sunflower', 'butterfly'],
    names: ['Pagi di Taman', 'Piknik Pagi', 'Taman Bunga', 'Jalan Pagi', 'Taman Rahasia', 'Sore di Taman', 'Taman Bermain'],
  },
  {
    id: 'pantai', name: 'Pantai Senja', sky: ['#ff9e5e', '#ffb37a', '#ffd9a0'], sunType: 'sun',
    ground: ['#f2d8a0', '#e9c46a'], back: 'sea', air: ['bird', 'kite', 'balloon', 'butterfly'],
    big: ['palm', 'umbrella', 'boat', 'sandcastle', 'whale'],
    med: ['crab', 'shell', 'star', 'rock', 'fish'],
    small: ['shell', 'fish', 'crab', 'star'],
    names: ['Senja di Pantai', 'Istana Pasir', 'Perahu Layar', 'Ombak Senja', 'Pantai Sepi', 'Bermain Pasir', 'Matahari Terbenam'],
  },
  {
    id: 'dapur', name: 'Dapur Hangat', sky: ['#ffe8c2', '#ffd9a0', '#ffb37a'], sunType: 'sun',
    ground: ['#d9a441', '#b07d2b'], back: 'interior', air: ['butterfly', 'bird', 'kite'],
    big: ['cake', 'cup', 'house'],
    med: ['books', 'cup', 'cake', 'flower', 'cat'],
    small: ['cup', 'mushroom', 'flower', 'books'],
    names: ['Kue Ulang Tahun', 'Teh Sore', 'Dapur Ibu', 'Resep Rahasia', 'Pesta Kecil', 'Sarapan Pagi', 'Kue Stroberi'],
  },
  {
    id: 'hutan', name: 'Hutan Hujan', sky: ['#8fd694', '#a8e6a1', '#d8f3c8'], sunType: 'sun',
    ground: ['#4d8f3a', '#3a7030'], back: 'forest', air: ['butterfly', 'bird', 'kite'],
    big: ['tree', 'palm', 'elephant', 'giraffe', 'appleTree'],
    med: ['frog', 'turtle', 'bush', 'flower', 'mushroom'],
    small: ['mushroom', 'flower', 'butterfly', 'frog'],
    names: ['Hutan Lebat', 'Sungai Hutan', 'Rimba Pagi', 'Pohon Raksasa', 'Hutan Berkabut', 'Sarang Burung', 'Jejak Rimba'],
  },
  {
    id: 'kota', name: 'Kota Malam', sky: ['#1b2a4a', '#2b3a67', '#4a5a8a'], sunType: 'moon',
    ground: ['#495057', '#343a40'], back: 'city', air: ['balloon', 'star', 'rocket', 'kite'],
    big: ['castle', 'house', 'lamp', 'train', 'car'],
    med: ['lamp', 'car', 'house', 'cat', 'books'],
    small: ['lamp', 'flower', 'cat', 'star'],
    names: ['Kota Berkilau', 'Malam di Kota', 'Lampu Kota', 'Jalan Malam', 'Kota Tua', 'Menara Kota', 'Lorong Lampu'],
  },
  {
    id: 'angkasa', name: 'Luar Angkasa', sky: ['#0b1035', '#1b2a5e', '#3b2a6e'], sunType: 'planet',
    ground: ['#6c757d', '#495057'], back: 'space', air: ['rocket', 'star', 'planet'],
    big: ['planet', 'rocket', 'star', 'moon'],
    med: ['planet', 'rocket', 'star', 'moon'],
    small: ['star', 'planet', 'rocket'],
    names: ['Stasiun Luar Angkasa', 'Planet Ungu', 'Roket Meluncur', 'Bintang Jatuh', 'Galaksi', 'Bulan Purnama', 'Komet Lewat'],
  },
  {
    id: 'laut', name: 'Bawah Laut', sky: ['#1a7fbf', '#2fa8d8', '#7fd4f0'], sunType: 'sun',
    ground: ['#e9c46a', '#d9a441'], back: 'water', air: ['fish', 'star', 'butterfly'],
    big: ['whale', 'coral', 'octopus', 'turtle'],
    med: ['fish', 'crab', 'shell', 'coral', 'star'],
    small: ['fish', 'shell', 'star', 'crab'],
    names: ['Terumbu Karang', 'Paus Biru', 'Gurita Raksasa', 'Karang Warna', 'Ikan Badut', 'Harta Karun', 'Arus Laut'],
  },
  {
    id: 'zoo', name: 'Kebun Binatang', sky: ['#79c4f2', '#a8dcf5', '#ffe9a8'], sunType: 'sun',
    ground: ['#7ec850', '#5da83c'], back: 'hills', air: ['butterfly', 'bird', 'kite', 'balloon'],
    big: ['lion', 'zebra', 'giraffe', 'elephant', 'panda'],
    med: ['panda', 'cat', 'dog', 'tree', 'bush'],
    small: ['flower', 'butterfly', 'rock', 'flowers'],
    names: ['Singa Jantan', 'Zebra Belang', 'Jerapah Tinggi', 'Gajah Besar', 'Panda Lucu', 'Kandang Burung', 'Safari Pagi'],
  },
  {
    id: 'tani', name: 'Peternakan', sky: ['#79c4f2', '#a8dcf5', '#ffe9a8'], sunType: 'sun',
    ground: ['#8bc34a', '#689f38'], back: 'field', air: ['butterfly', 'bird', 'kite'],
    big: ['barn', 'cow', 'house', 'windmill'],
    med: ['cow', 'sheep', 'pig', 'chicken', 'pumpkin'],
    small: ['flower', 'chicken', 'rock', 'pumpkin'],
    names: ['Pagi di Lumbung', 'Sapi Perah', 'Kandang Ayam', 'Panen Labu', 'Kincir Angin', 'Domba Putih', 'Babi Kecil'],
  },
  {
    id: 'salju', name: 'Pegunungan Salju', sky: ['#a8d8f0', '#cfe8f7', '#ffffff'], sunType: 'sun',
    ground: ['#e7f5ff', '#d0ebff'], back: 'mountains', air: ['bird', 'kite', 'balloon'],
    big: ['pine', 'snowman', 'igloo', 'castle'],
    med: ['pine', 'snowman', 'penguin', 'tree'],
    small: ['penguin', 'rock', 'mushroom'],
    names: ['Puncak Salju', 'Manusia Salju', 'Rumah Es', 'Badai Salju', 'Penguin Kecil', 'Lereng Putih', 'Danau Beku'],
  },
  {
    id: 'pasar', name: 'Pasar Pagi', sky: ['#79c4f2', '#a8dcf5', '#ffe9a8'], sunType: 'sun',
    ground: ['#d9a441', '#b07d2b'], back: 'station', air: ['butterfly', 'bird', 'kite', 'balloon'],
    big: ['tent', 'house', 'barn'],
    med: ['cake', 'cup', 'books', 'flower', 'car'],
    small: ['cup', 'flower', 'mushroom', 'rock'],
    names: ['Pasar Pagi', 'Kios Buah', 'Tenda Dagang', 'Keramaian Pasar', 'Jajanan Pasar', 'Pasar Bunga', 'Tawar-menawar'],
  },
  {
    id: 'pustaka', name: 'Perpustakaan', sky: ['#ffe8c2', '#f5d9a8', '#e8b878'], sunType: 'sun',
    ground: ['#a9713f', '#8d5a2b'], back: 'interior', air: ['butterfly', 'bird', 'kite'],
    big: ['books', 'lamp', 'house'],
    med: ['books', 'cup', 'lamp', 'cat'],
    small: ['books', 'cup', 'flower', 'cat'],
    names: ['Rak Buku', 'Sudut Baca', 'Buku Tua', 'Perpustakaan Senja', 'Cerita Malam', 'Meja Belajar', 'Dunia Buku'],
  },
  {
    id: 'stasiun', name: 'Stasiun Kereta', sky: ['#79c4f2', '#a8dcf5', '#ffe9a8'], sunType: 'sun',
    ground: ['#adb5bd', '#868e96'], back: 'station', air: ['balloon', 'bird', 'kite'],
    big: ['train', 'house', 'bridge'],
    med: ['train', 'car', 'lamp', 'bench'],
    small: ['lamp', 'flower', 'bench', 'rock'],
    names: ['Kereta Pagi', 'Peron Tiga', 'Jembatan Besi', 'Kereta Malam', 'Stasiun Tua', 'Rel Panjang', 'Penumpang'],
  },
  {
    id: 'main', name: 'Taman Bermain', sky: ['#79c4f2', '#a8dcf5', '#ffe9a8'], sunType: 'sun',
    ground: ['#7ec850', '#5da83c'], back: 'playground', air: ['balloon', 'kite', 'butterfly', 'bird'],
    big: ['castle', 'tent', 'fountain'],
    med: ['fountain', 'bench', 'balloon', 'kite', 'cat', 'dog'],
    small: ['balloon', 'kite', 'flower', 'butterfly'],
    names: ['Ayunan Sore', 'Perosotan', 'Istana Main', 'Bermain Layangan', 'Taman Ceria', 'Pesta Balon', 'Jungkat-jungkit'],
  },
  {
    id: 'lampion', name: 'Festival Lampion', sky: ['#2b1a4a', '#4a2a6e', '#7a4a9a'], sunType: 'moon',
    ground: ['#495057', '#343a40'], back: 'festival', air: ['lantern', 'star', 'balloon', 'kite'],
    big: ['lantern', 'castle', 'house'],
    med: ['lantern', 'balloon', 'kite', 'flower'],
    small: ['lantern', 'star', 'flower', 'butterfly'],
    names: ['Malam Lampion', 'Lampion Merah', 'Festival Cahaya', 'Lampion Terbang', 'Pesta Lampion', 'Cahaya Malam', 'Lampion Emas'],
  },
];

// ---------------------------------------------------------------- scene layout

// Slot positions in the 640x420 panel. Air slots (y <= 240) hold flying
// props; ground slots hold standing props. The centre is deliberately
// filled: a big prop at (320,300), a mid prop at (320,205), hills behind.
const SLOTS = [
  { x: 95, y: 305, s: 1.7, k: 'big' },
  { x: 320, y: 300, s: 2.1, k: 'big' },
  { x: 545, y: 305, s: 1.7, k: 'big' },
  { x: 185, y: 350, s: 1.1, k: 'med' },
  { x: 455, y: 350, s: 1.1, k: 'med' },
  { x: 320, y: 385, s: 0.95, k: 'med' },
  { x: 100, y: 385, s: 0.85, k: 'small' },
  { x: 540, y: 385, s: 0.85, k: 'small' },
  { x: 150, y: 190, s: 0.9, k: 'air' },
  { x: 490, y: 190, s: 0.9, k: 'air' },
  { x: 250, y: 165, s: 0.85, k: 'air' },
  { x: 390, y: 165, s: 0.85, k: 'air' },
  { x: 60, y: 220, s: 1.05, k: 'air' },
  { x: 580, y: 220, s: 1.05, k: 'air' },
  { x: 320, y: 205, s: 1.5, k: 'air' },
];

const SKY_PROPS = {
  sun: { x: 0, y: 0, r: 30 },
  birds: { x: 0, y: 0, r: 34 },
  cloud: { x: 0, y: 0, r: 34 },
};

function pickFrom(rng, list, used) {
  const shuffled = rng.shuffle(list);
  for (const p of shuffled) {
    if (!used.has(p)) {
      used.add(p);
      return p;
    }
  }
  return shuffled[0];
}

function distOk(x, y, list, min) {
  for (const d of list) {
    const dx = d.x - x;
    const dy = d.y - y;
    if (dx * dx + dy * dy < min * min) return false;
  }
  return true;
}

/** Build one scene (world w, scene s): layout, sky, and its 9-10 differences. */
export function buildScene(w, s) {
  const world = WORLDS[w];
  const rng = makeRng(w * 1000 + s * 77 + 13);
  const key = `${w}-${s}`;
  const name = world.names[s % world.names.length];

  // Sky: sun/moon position, clouds in three zones, a bird flock.
  const sunX = Math.floor(rng.range(70, 570));
  const sunY = Math.floor(rng.range(45, 92));
  const clouds = [70, 230, 400, 560].map((cx) => ({
    x: Math.floor(cx + rng.range(-35, 35)),
    y: Math.floor(rng.range(28, 78)),
    big: rng.chance(0.35),
  }));
  const birdCount = rng.int(4, 7);
  const birds = [];
  for (let i = 0; i < birdCount; i++) {
    birds.push({ x: Math.floor(rng.range(60, 580)), y: Math.floor(rng.range(55, 130)) });
  }
  const skyExtra = {
    prop: rng.pick(world.air),
    x: Math.floor(rng.range(70, 570)),
    y: Math.floor(rng.range(60, 120)),
  };
  const skyExtra2 = {
    prop: rng.pick(world.air),
    x: Math.floor(rng.range(70, 570)),
    y: Math.floor(rng.range(90, 150)),
  };
  const skyExtra3 = {
    prop: rng.pick(world.air),
    x: Math.floor(rng.range(70, 570)),
    y: Math.floor(rng.range(120, 170)),
  };

  // Slots: one reserved as the 'tambah' spot (empty in A, filled in B).
  // Never the centre big slot (1), the side bigs (0, 2) or the centre air
  // slot (14): panel A must keep its centre filled.
  const extraCandidates = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  const extraSlot = extraCandidates[rng.int(0, extraCandidates.length - 1)];
  const used = new Set();
  const slots = SLOTS.map((slot, i) => {
    if (i === extraSlot) return null;
    // Inner air slots (10, 11, 14) sit in the centre of the sky: give
    // them big air props (balloon / kite / lantern / rocket / fish),
    // never tiny birds or butterflies that leave the centre empty.
    let pool = slot.k === 'air' ? world.air : slot.k === 'big' ? world.big : slot.k === 'med' ? world.med : world.small;
    if (slot.k === 'air' && (i === 10 || i === 11 || i === 14)) {
      const bigAir = world.air.filter((p) => ['balloon', 'kite', 'lantern', 'rocket', 'fish', 'cloud'].includes(p));
      if (bigAir.length) pool = bigAir;
    }
    const prop = pickFrom(rng, pool, used);
    const jx = Math.floor(rng.range(-14, 14));
    const jy = Math.floor(rng.range(-8, 8));
    return {
      prop,
      x: slot.x + jx,
      y: slot.y + jy,
      s: slot.s * rng.range(0.92, 1.08),
      k: slot.k,
      base: { c: undefined },
    };
  });
  const extra = {
    prop: pickFrom(rng, SLOTS[extraSlot].k === 'air' ? world.air : world.med, used),
    x: SLOTS[extraSlot].x,
    y: SLOTS[extraSlot].y,
    s: SLOTS[extraSlot].s,
  };

  // ---- differences: 10 per scene, 9 for every 12th scene (total 1041).
  const sceneNo = w * 7 + s;
  const diffCount = sceneNo % 12 === 0 ? 9 : 10;
  const diffs = [];
  const placed = [];

  // Candidate prop targets: slots with their capability flags.
  const candidates = [];
  slots.forEach((slot, i) => {
    if (!slot) return;
    candidates.push({ kind: 'slot', idx: i, prop: slot.prop, x: slot.x, y: slot.y, caps: PROP_CAPS[slot.prop] || {} });
  });
  candidates.push({ kind: 'sky', id: 'sun', prop: world.sunType, x: sunX, y: sunY, caps: { face: 1 } });
  candidates.push({ kind: 'sky', id: 'birds', prop: 'bird', x: 320, y: 92, caps: { count: 1 } });
  candidates.push({ kind: 'sky', id: 'cloud', prop: 'cloud', x: clouds[1].x, y: clouds[1].y, caps: { shape: 1 } });

  const typeOrder = rng.shuffle(DIFF_TYPES.slice());
  let ti = 0;
  let guard = 0;
  while (diffs.length < diffCount && guard < 400) {
    guard++;
    const type = typeOrder[ti % typeOrder.length];
    ti++;
    if (type === 'tambah') {
      const d = {
        type, target: 'extra', prop: extra.prop,
        x: extra.x, y: extra.y, xB: extra.x, yB: extra.y, r: 30,
        label: diffLabel(PROP_NAME[extra.prop] || extra.prop, 'tambah'),
      };
      if (distOk(d.x, d.y, placed, 58)) {
        diffs.push(d);
        placed.push(d);
      }
      continue;
    }
    // Pick a target that supports this type.
    const pool = candidates.filter((c) => {
      if (type === 'ekspresi') return !!c.caps.face;
      if (type === 'jumlah') return !!c.caps.count;
      if (type === 'pola') return !!c.caps.pat;
      if (type === 'bentuk') return !!c.caps.shape;
      if (type === 'cermin') return !!c.caps.flip;
      if (type === 'rotasi') return !!c.caps.rot;
      if (type === 'bayangan') return c.kind === 'slot' && HAS_SHADOW.has(c.prop);
      return c.kind === 'slot' || c.kind === 'sky';
    });
    if (pool.length === 0) continue;
    const target = rng.pick(pool);
    if (diffs.some((d) => d.target === target.idx || (d.target === target.id && target.kind === 'sky'))) continue;
    const d = { type, target: target.kind === 'slot' ? target.idx : target.id, prop: target.prop, x: target.x, y: target.y, xB: target.x, yB: target.y, r: 30 };
    if (type === 'ukuran') {
      d.factor = target.k === 'big' ? 0.72 : 1.35;
    }
    if (type === 'pindah') {
      d.dx = rng.pick([-48, -40, 42, 48]);
      d.dy = rng.pick([-26, -18, 20, 26]);
      d.xB = Math.max(40, Math.min(600, target.x + d.dx));
      d.yB = Math.max(60, Math.min(400, target.y + d.dy));
      if (!distOk(d.xB, d.yB, placed, 58)) continue;
    }
    if (type === 'rotasi') d.rot = rng.pick([28, -28, 35]);
    if (type === 'jumlah') d.delta = -1;
    if (type === 'warna') d.altC = altColor(undefined, rng);
    if (type === 'pola' || type === 'bentuk' || type === 'cermin' || type === 'bayangan' || type === 'ekspresi' || type === 'hilang' || type === 'ukuran') {
      // no extra params
    }
    if (!distOk(d.x, d.y, placed, 58)) continue;
    if (type === 'jumlah' && target.id === 'birds' && birdCount + d.delta < 2) continue;
    d.label = diffLabel(PROP_NAME[target.prop] || target.prop, type, d.factor);
    if (target.id === 'sun') d.label = type === 'ekspresi' ? 'Matahari cemberut' : `Matahari ${diffLabel('', type).trim()}`;
    if (target.id === 'birds') d.label = 'Burung berkurang';
    if (target.id === 'cloud') d.label = 'Awan berubah bentuk';
    diffs.push(d);
    placed.push(d);
  }

  return {
    key, world: w, scene: s, name, worldName: world.name,
    slots, extra, extraSlot, sunX, sunY, clouds, birds, birdCount, skyExtra, skyExtra2, skyExtra3,
    diffs, diffCount: diffs.length,
  };
}

// Cache all 105 scenes (built once per page load).
let sceneCache = null;
export function allScenes() {
  if (sceneCache) return sceneCache;
  sceneCache = [];
  for (let w = 0; w < WORLDS.length; w++) {
    for (let s = 0; s < 7; s++) sceneCache.push(buildScene(w, s));
  }
  return sceneCache;
}

export function totalDiffs() {
  return allScenes().reduce((n, sc) => n + sc.diffs.length, 0);
}

// ---------------------------------------------------------------- rendering

let uidCounter = 0;

function skyLayer(scene, side, skyDiffs) {
  const world = WORLDS[scene.world];
  const uid = `sky${++uidCounter}`;
  const [c1, c2, c3] = world.sky;
  let out = `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="${c1}"/><stop offset="0.55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient></defs>`
    + `<rect x="0" y="0" width="640" height="420" fill="url(#${uid})"/>`;
  // Sun / moon / planet in the sky, with a face (ekspresi, warna, ukuran,
  // pindah and hilang diffs can all live here).
  const sunD = skyDiffs.sun;
  if (!(sunD && sunD.type === 'hilang')) {
    const sunOpts = { expr: 'smile' };
    let sx = scene.sunX;
    let sy = scene.sunY;
    let ss = world.sunType === 'planet' ? 1.25 : 1.05;
    if (sunD) {
      if (sunD.type === 'ekspresi') sunOpts.expr = 'frown';
      if (sunD.type === 'warna') sunOpts.c = sunD.altC;
      if (sunD.type === 'ukuran') ss *= sunD.factor || 1.35;
      if (sunD.type === 'pindah') { sx = sunD.xB; sy = sunD.yB; }
    }
    if (world.sunType === 'sun') out += paintProp('sun', sx, sy, ss, sunOpts);
    else if (world.sunType === 'moon') out += paintProp('moon', sx, sy, ss, sunOpts);
    else if (world.sunType === 'planet') out += paintProp('planet', sx, sy, ss, sunOpts);
  }
  // Clouds in three zones, one of them giant.
  const clD = skyDiffs.cloud;
  scene.clouds.forEach((cl, i) => {
    if (clD && clD.type === 'hilang' && i === 1) return;
    let variant = cl.big;
    let cs = 1;
    let cc = {};
    let cx = cl.x;
    let cy = cl.y;
    if (clD && i === 1) {
      if (clD.type === 'bentuk') variant = !cl.big;
      if (clD.type === 'warna') cc.c = clD.altC;
      if (clD.type === 'ukuran') cs = clD.factor || 1.35;
      if (clD.type === 'pindah') { cx = clD.xB; cy = clD.yB; }
    }
    out += paintProp('cloud', cx, cy, cs * 1.5, Object.assign({ variant }, cc));
  });
  // Bird flock (jumlah diff removes one bird).
  const birdD = skyDiffs.birds;
  if (!(birdD && birdD.type === 'hilang')) {
    let n = scene.birdCount;
    if (birdD && birdD.type === 'jumlah') n = Math.max(2, n - 1);
    let bx = 0;
    let by = 0;
    let bs = 0.9;
    let bc = {};
    if (birdD) {
      if (birdD.type === 'pindah') { bx = birdD.dx || 0; by = birdD.dy || 0; }
      if (birdD.type === 'warna') bc.c = birdD.altC;
      if (birdD.type === 'ukuran') bs = 0.9 * (birdD.factor || 1.35);
    }
    for (let i = 0; i < n; i++) {
      const b = scene.birds[i];
      out += paintProp('bird', b.x + bx, b.y + by, bs, bc);
    }
  }
  // Three extra sky props (kite / balloon / lantern / fish / rocket).
  out += paintProp(scene.skyExtra.prop, scene.skyExtra.x, scene.skyExtra.y, 1.0, {});
  out += paintProp(scene.skyExtra2.prop, scene.skyExtra2.x, scene.skyExtra2.y, 0.9, {});
  out += paintProp(scene.skyExtra3.prop, scene.skyExtra3.x, scene.skyExtra3.y, 0.9, {});
  return out;
}

function groundLayer(scene) {
  const world = WORLDS[scene.world];
  const rng = makeRng(scene.world * 1000 + scene.scene * 77 + 999);
  let texture = '';
  for (let i = 0; i < 14; i++) {
    const tx = Math.floor(rng.range(10, 630));
    const ty = Math.floor(rng.range(330, 410));
    texture += `<circle cx="${tx}" cy="${ty}" r="${rng.range(3.5, 6.5).toFixed(1)}" fill="${world.ground[1]}" opacity="0.55"/>`;
  }
  for (let i = 0; i < 9; i++) {
    const tx = Math.floor(rng.range(15, 625));
    const ty = Math.floor(rng.range(325, 405));
    texture += `<path d="M ${tx} ${ty} L ${tx - 5} ${ty - 12} M ${tx} ${ty} L ${tx} ${ty - 14} M ${tx} ${ty} L ${tx + 5} ${ty - 12}" stroke="${world.ground[1]}" stroke-width="2.4" fill="none" opacity="0.7"/>`;
  }
  return `<rect x="0" y="300" width="640" height="120" fill="${world.ground[0]}"/>`
    + `<rect x="0" y="300" width="640" height="10" fill="${world.ground[1]}" opacity="0.6"/>`
    + texture;
}

/** Low bushes / rocks / flowers across the mid band (y ~270-300), behind
 *  the props. Same on both panels; fills the middle of the scene. */
function midLayer(world, rng) {
  // Bushes would float in water, space or an interior wall — skip there.
  if (['water', 'space', 'interior'].includes(world.back)) return '';
  const bush = world.ground[1];
  let out = '';
  const xs = [60, 165, 265, 380, 480, 585];
  xs.forEach((x, i) => {
    const jx = x + Math.floor(rng.range(-14, 14));
    const ry = Math.floor(rng.range(13, 20));
    const rx = Math.floor(rng.range(28, 42));
    out += `<ellipse cx="${jx}" cy="${296 - ry}" rx="${rx}" ry="${ry}" fill="${bush}" opacity="0.85"/>`;
    if (i % 2 === 0) {
      const fx = jx + Math.floor(rng.range(-18, 18));
      out += `<circle cx="${fx}" cy="272" r="5" fill="#ff6b9d"/><circle cx="${fx + 12}" cy="276" r="4" fill="#ffd43b"/><circle cx="${fx - 10}" cy="278" r="4" fill="#fff"/>`;
    }
  });
  return out;
}

/** Render one panel of a scene as an SVG string. side is 'A' or 'B'.
 *  `only` (a diff index) renders B with just that one difference, for
 *  validation that every single difference is actually visible. */
export function renderScene(scene, side, only) {
  const world = WORLDS[scene.world];
  const rng = makeRng(scene.world * 1000 + scene.scene * 77 + 13);
  const isB = side === 'B';

  // Collect the diffs that change the sky, and the per-slot overrides for B.
  const skyDiffs = {};
  const slotDiff = new Map();
  if (isB) {
    for (let di = 0; di < scene.diffs.length; di++) {
      const d = scene.diffs[di];
      if (only !== undefined && di !== only) continue;
      if (d.target === 'sun' || d.target === 'birds' || d.target === 'cloud') skyDiffs[d.target] = d;
      else if (typeof d.target === 'number') slotDiff.set(d.target, d);
    }
  }

  let out = `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${scene.worldName} ${scene.name}">`;
  out += skyLayer(scene, side, skyDiffs);
  out += BACKS[world.back](world, rng);
  out += midLayer(world, rng);
  out += groundLayer(scene);

  scene.slots.forEach((slot, i) => {
    if (!slot) return;
    const d = slotDiff.get(i);
    if (d && d.type === 'hilang') return;
    let opts = {};
    let x = slot.x;
    let y = slot.y;
    let s = slot.s;
    if (d) {
      opts = applyDiffToOpts(opts, d, rng);
      if (opts.dx) { x += opts.dx; y += opts.dy; }
      if (opts.scaleMul) s *= opts.scaleMul;
    }
    out += paintProp(slot.prop, x, y, s, opts);
  });
  if (isB && (only === undefined ? scene.diffs.some((d) => d.type === 'tambah') : scene.diffs[only].type === 'tambah')) {
    out += paintProp(scene.extra.prop, scene.extra.x, scene.extra.y, scene.extra.s, {});
  }
  out += '</svg>';
  return out;
}

/** Validate one scene's data: diff counts, types, spacing, A!=B. Returns issues. */
export function validateScene(scene) {
  const issues = [];
  if (scene.diffs.length < 9) issues.push(`only ${scene.diffs.length} diffs`);
  const types = new Set(scene.diffs.map((d) => d.type));
  if (types.size < 4) issues.push(`only ${types.size} diff types`);
  const pts = scene.diffs.map((d) => [d.x, d.y]);
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i][0] - pts[j][0];
      const dy = pts[i][1] - pts[j][1];
      if (dx * dx + dy * dy < 50 * 50) issues.push(`diffs ${i} and ${j} too close`);
    }
  }
  const a = renderScene(scene, 'A');
  const b = renderScene(scene, 'B');
  if (a === b) issues.push('A == B');
  return issues;
}
