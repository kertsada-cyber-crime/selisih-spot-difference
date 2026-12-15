// modes.js — the 8 play modes of SELISIH. Each mode is a small config
// the game engine reads: timer, hearts, streak rules, panel effects.

export const MODES = [
  {
    id: 'normal', name: 'Normal', icon: '◉', desc: '90 detik per adegan, 3 hint, salah klik −10 detik.',
    time: 90, hearts: 0, streakMul: true, mirror: false, dark: false, rush: false, zoom: false,
  },
  {
    id: 'lentera', name: 'Lentera', icon: '🔦', desc: 'Layar gelap — hanya lingkaran cahaya mengikuti kursormu.',
    time: 120, hearts: 0, streakMul: true, mirror: false, dark: 'lantern', rush: false, zoom: false,
  },
  {
    id: 'kilat', name: 'Kilat', icon: '⚡', desc: '60 detik per adegan, streak melipat skor sampai ×3.',
    time: 60, hearts: 0, streakMul: true, mirror: false, dark: false, rush: false, zoom: false,
  },
  {
    id: 'cermin', name: 'Cermin', icon: '🪞', desc: 'Panel kanan dicerminkan — klik tetap di tempat yang sama.',
    time: 120, hearts: 0, streakMul: true, mirror: true, dark: false, rush: false, zoom: false,
  },
  {
    id: 'hati', name: 'Hati', icon: '❤️', desc: '3 nyawa. Salah klik −1 hati; habis berarti tamat.',
    time: 0, hearts: 3, streakMul: true, mirror: false, dark: false, rush: false, zoom: false,
  },
  {
    id: 'malam', name: 'Malam', icon: '🌙', desc: 'Selubung malam + bintang + cahaya lampu.',
    time: 120, hearts: 0, streakMul: true, mirror: false, dark: 'night', rush: false, zoom: false,
  },
  {
    id: 'rush', name: 'Timed Rush', icon: '⏱️', desc: '60 detik untuk semua adegan; tiap temuan +5 detik.',
    time: 60, hearts: 0, streakMul: true, mirror: false, dark: false, rush: true, zoom: false,
  },
  {
    id: 'zoom', name: 'Zoom', icon: '🔍', desc: 'Kaca pembesar 2× mengikuti kursor di kedua panel.',
    time: 120, hearts: 0, streakMul: true, mirror: false, dark: false, rush: false, zoom: true,
  },
];

export function modeById(id) {
  return MODES.find((m) => m.id === id) || MODES[0];
}

/** Points for a find: 250 base, streak multiplier 1.00 -> 3.00. */
export function findPoints(streak) {
  const mul = Math.min(3, 1 + 0.25 * Math.max(0, streak - 1));
  return { points: Math.round(250 * mul), mul };
}

/** Stars for a finished scene: 3 with no hint and at most 1 wrong click. */
export function starsFor(hintsUsed, wrong) {
  if (hintsUsed === 0 && wrong <= 1) return 3;
  if (wrong <= 3) return 2;
  return 1;
}
