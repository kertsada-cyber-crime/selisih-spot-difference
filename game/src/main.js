// main.js — SELISIH game engine: screens, clicks, rings, hints, timer,
// streaks, hearts, keyboard play, and the 8 modes' overlays.
// All art is procedural SVG from worlds.js; nothing loads over the network.

import { allScenes, renderScene, totalDiffs, WORLDS } from './worlds.js';
import { MODES, modeById, findPoints, starsFor } from './modes.js';
import { hudRow1, hudRow2, timerBar, fmtScore } from './hud.js';
import { galleryHTML } from './gallery.js';
import { mascotSVG } from './mascot.js';
import { stageShot } from './shots.js';

const scenes = allScenes();
const TOTAL_DIFFS = totalDiffs();

const $ = (id) => document.getElementById(id);

const state = {
  screen: 'cover',
  sceneIdx: 0,
  mode: 'normal',
  found: new Set(),
  score: 0,
  streak: 0,
  streakMul: 1,
  wrong: 0,
  hints: 3,
  hintsUsed: 0,
  hearts: 0,
  timeLeft: 0,
  rushTime: 0,
  done: {},
  timerId: null,
  completeTimer: null,
  overTimer: null,
  freezeTimer: false,
  reticle: { panel: 'A', x: 320, y: 210 },
  lensOn: false,
};

function scene() {
  return scenes[state.sceneIdx];
}

function mode() {
  return modeById(state.mode);
}

function remaining() {
  return scene().diffs.length - state.found.size;
}

// ---------------------------------------------------------------- screens

function show(id) {
  for (const s of ['coverScreen', 'gridScreen', 'playScreen', 'galleryScreen', 'endScreen']) {
    $(s).classList.toggle('hidden', s !== id);
  }
  $('hud').classList.toggle('hidden', id === 'coverScreen' || id === 'galleryScreen' || id === 'gridScreen');
  state.screen = id.replace('Screen', '');
}

function showCover() {
  stopTimer();
  show('coverScreen');
  $('coverScreen').innerHTML = `
    <div class="cover">
      <div class="cover-left">
        <div class="cover-kicker">GAME CARI PERBEDAAN</div>
        <h1 class="cover-title">SELISIH</h1>
        <p class="cover-sub">Dua gambar hampir sama. Temukan semua perbedaannya sebelum waktu habis!</p>
        <div class="cover-stats">
          <span><b>105</b> ADEGAN</span><span><b>${TOTAL_DIFFS}</b> PERBEDAAN</span>
          <span><b>12</b> JENIS</span><span><b>8</b> MODE</span>
        </div>
        <div class="cover-actions">
          <button class="bigbtn" id="playBtn" type="button">▶ MULAI MAIN</button>
          <button class="bigbtn ghost" id="gridBtn2" type="button">▦ PILIH ADEGAN</button>
          <button class="bigbtn ghost" id="cardsBtn2" type="button">🃏 KARTU POS ${Object.keys(state.done).length}/105</button>
        </div>
        <div class="cover-modes">${MODES.map((m) => `<button class="modechip ${m.id === state.mode ? 'on' : ''}" data-mode="${m.id}" type="button">${m.icon} ${m.name}</button>`).join('')}</div>
        <p class="cover-how">Klik perbedaan di gambar mana pun — lingkaran emas muncul di keduanya. Salah klik −10 detik. <button class="linkbtn" id="howBtn" type="button">Cara bermain →</button></p>
        <div class="cover-preview">
          <div class="preview-cell"><div class="preview-svg">${renderScene(scenes[8], 'A')}</div><span>Pantai Senja — Istana Pasir</span></div>
          <div class="preview-cell"><div class="preview-svg">${renderScene(scenes[50], 'A')}</div><span>Kebun Binatang — Parade Gajah</span></div>
        </div>
      </div>
      <div class="cover-right">
        ${mascotSVG('idle', 190)}
        <div class="cover-bubble">Halo! Aku Si Lensa.<br/>Ada <b>${TOTAL_DIFFS} selisih</b> tersembunyi<br/>di 105 adegan. Berani cari?</div>
        <div class="cover-worlds">${WORLDS.map((w) => `<span class="worldchip">${w.name}</span>`).join('')}</div>
      </div>
    </div>`;
  $('playBtn').onclick = () => startScene(state.sceneIdx, state.mode);
  $('gridBtn2').onclick = showGrid;
  $('cardsBtn2').onclick = showGallery;
  $('howBtn').onclick = showHow;
  document.querySelectorAll('.modechip').forEach((b) => {
    b.onclick = () => {
      state.mode = b.dataset.mode;
      showCover();
    };
  });
}

function showHow() {
  show('coverScreen');
  $('coverScreen').innerHTML = `
    <div class="howto">
      <h2>Cara Bermain</h2>
      <p>🔍 <b>Temukan perbedaan</b> — klik di gambar kiri atau kanan. Lingkaran emas muncul di kedua gambar.</p>
      <p>⭐ <b>Skor</b> — +250 per temuan, dikali streak (sampai ×3). Temuan beruntun tanpa salah menaikkan streak.</p>
      <p>💡 <b>Hint</b> — 3 per adegan. Hint menunjukkan satu perbedaan yang belum ketemu.</p>
      <p>❌ <b>Salah klik</b> — −10 detik (atau −1 hati di Mode Hati) dan streak kembali ke ×1.</p>
      <p>⌨️ <b>Keyboard</b> — panah menggerakkan bidikan, Enter/Space klik, H hint, G kartu pos, Esc kembali.</p>
      <p>🃏 <b>Kartu pos</b> — selesaikan adegan untuk membuka kartu posnya. Kumpulkan 105 kartu pos!</p>
      <p>🎮 <b>8 mode</b> — Normal, Lentera, Kilat, Cermin, Hati, Malam, Timed Rush, Zoom.</p>
      <button class="bigbtn" id="backBtn" type="button">← KEMBALI</button>
    </div>`;
  $('backBtn').onclick = showCover;
}

function showGrid() {
  stopTimer();
  show('gridScreen');
  let out = '<h2 class="gridtitle">Pilih Adegan — 15 Dunia × 7 Adegan</h2>';
  let currentWorld = '';
  for (let i = 0; i < scenes.length; i++) {
    const sc = scenes[i];
    if (sc.worldName !== currentWorld) {
      if (currentWorld !== '') out += '</div>';
      currentWorld = sc.worldName;
      out += `<h3 class="galworld">${currentWorld}</h3><div class="gridcells">`;
    }
    const done = state.done[sc.key];
    out += `<button class="cell" data-idx="${i}" type="button">`
      + `<span class="cellthumb">${renderScene(sc, 'A')}</span>`
      + `<span class="cellname">${sc.name}</span>`
      + `<span class="cellsub">${sc.diffs.length} selisih ${done ? '· ' + '★'.repeat(done.stars) : ''}</span></button>`;
  }
  out += '</div><button class="bigbtn ghost" id="gridBack" type="button">← KEMBALI</button>';
  $('gridScreen').innerHTML = out;
  $('gridBack').onclick = showCover;
  document.querySelectorAll('.cell').forEach((c) => {
    c.onclick = () => startScene(Number(c.dataset.idx), state.mode);
  });
}

function showGallery() {
  stopTimer();
  show('galleryScreen');
  const doneCount = Object.keys(state.done).length;
  $('galleryScreen').innerHTML = `
    <h2 class="gridtitle">🃏 Kartu Pos — ${doneCount}/105 terbuka</h2>
    <p class="galsub">Selesaikan adegan untuk membuka kartu posnya. ${mascotSVG('idle', 54)}</p>
    ${galleryHTML(scenes, state.done)}
    <button class="bigbtn" id="galBack" type="button">← KEMBALI</button>`;
  $('galBack').onclick = showCover;
}

// ---------------------------------------------------------------- HUD

function renderHUD() {
  const m = mode();
  $('hudRow1').innerHTML = hudRow1({
    sceneNo: state.sceneIdx,
    score: state.score,
    streak: state.streak,
    streakMul: state.streakMul,
    hearts: state.hearts,
    remaining: remaining(),
    timeLeft: m.time > 0 ? state.timeLeft : 0,
  });
  $('hudRow2').innerHTML = hudRow2({
    modeName: m.name,
    hints: state.hints,
    postcards: Object.keys(state.done).length,
  });
  $('timerWrap').innerHTML = m.time > 0 ? timerBar(state.timeLeft / (m.rush ? 60 : m.time)) : '';
  const dots = scene().diffs.map((d, i) => `<span class="dot ${state.found.has(i) ? 'found' : ''}"></span>`).join('');
  if ($('dotsA')) $('dotsA').innerHTML = dots;
  if ($('dotsB')) $('dotsB').innerHTML = dots;
  $('modeBtn').onclick = toggleModeMenu;
  $('hintBtn').onclick = useHint;
  $('cardsBtn').onclick = showGallery;
  $('gridBtn').onclick = showGrid;
  $('menuBtn').onclick = toggleOverflowMenu;
}

function toggleModeMenu() {
  const menu = $('modeMenu');
  menu.innerHTML = MODES.map((m) => `<button class="menuitem ${m.id === state.mode ? 'on' : ''}" data-mode="${m.id}" type="button">${m.icon} <b>${m.name}</b><span>${m.desc}</span></button>`).join('');
  menu.classList.toggle('hidden');
  menu.querySelectorAll('.menuitem').forEach((b) => {
    b.onclick = () => {
      menu.classList.add('hidden');
      state.mode = b.dataset.mode;
      startScene(state.sceneIdx, state.mode);
    };
  });
}

function toggleOverflowMenu() {
  const menu = $('overflowMenu');
  menu.innerHTML = `<button class="menuitem" id="ovRestart" type="button">↻ Ulangi Adegan</button>`
    + `<button class="menuitem" id="ovRandom" type="button">🎲 Adegan Acak</button>`
    + `<button class="menuitem" id="ovHow" type="button">❓ Cara Bermain</button>`
    + `<button class="menuitem" id="ovCover" type="button">🏠 Menu Utama</button>`;
  menu.classList.toggle('hidden');
  $('ovRestart').onclick = () => { menu.classList.add('hidden'); startScene(state.sceneIdx, state.mode); };
  $('ovRandom').onclick = () => { menu.classList.add('hidden'); startScene(Math.floor(Math.random() * scenes.length), state.mode); };
  $('ovHow').onclick = () => { menu.classList.add('hidden'); showHow(); };
  $('ovCover').onclick = () => { menu.classList.add('hidden'); showCover(); };
}

// ---------------------------------------------------------------- play

function startScene(idx, modeId) {
  state.sceneIdx = idx;
  state.mode = modeId || state.mode;
  const m = mode();
  state.found = new Set();
  state.streak = 0;
  state.streakMul = 1;
  state.wrong = 0;
  state.hints = 3;
  state.hintsUsed = 0;
  state.hearts = m.hearts || 0;
  state.timeLeft = m.rush ? 60 : m.time;
  state.rushTime = 0;
  stopTimer();
  // Cancel any end screen a previous scene scheduled: it belongs to
  // that scene, never to the one starting now.
  if (state.completeTimer !== null) { clearTimeout(state.completeTimer); state.completeTimer = null; }
  if (state.overTimer !== null) { clearTimeout(state.overTimer); state.overTimer = null; }
  show('playScreen');
  const sc = scene();
  $('wrapA').innerHTML = renderScene(sc, 'A');
  $('wrapB').innerHTML = renderScene(sc, 'B');
  $('panelB').classList.toggle('mirrored', !!m.mirror);
  $('sceneTitle').textContent = `${sc.worldName} — ${sc.name}`;
  $('lanternOverlay').classList.toggle('hidden', m.dark !== 'lantern');
  $('nightOverlay').classList.toggle('hidden', m.dark !== 'night');
  $('zoomLens').classList.toggle('hidden', !m.zoom);
  $('playScreen').classList.toggle('mode-cermin', !!m.mirror);
  renderHUD();
  positionReticle();
  if (m.time > 0) {
    state.timerId = setInterval(tick, 500);
  }
  if (m.zoom) buildZoomClone();
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function tick() {
  if (state.freezeTimer) return;
  const m = mode();
  if (m.rush) {
    state.timeLeft -= 0.5;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      renderHUD();
      rushOver();
      return;
    }
  } else if (m.time > 0) {
    state.timeLeft -= 0.5;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      renderHUD();
      timeUp();
      return;
    }
  }
  renderHUD();
}

function svgCoords(panel, clientX, clientY) {
  const wrap = panel === 'A' ? $('wrapA') : $('wrapB');
  const svg = wrap.querySelector('svg');
  const r = svg.getBoundingClientRect();
  let x = ((clientX - r.left) / r.width) * 640;
  const y = ((clientY - r.top) / r.height) * 420;
  if (panel === 'B' && mode().mirror) x = 640 - x;
  return { x, y };
}

function findAt(panel, x, y) {
  const sc = scene();
  for (let i = 0; i < sc.diffs.length; i++) {
    if (state.found.has(i)) continue;
    const d = sc.diffs[i];
    const dx = panel === 'A' ? d.x : d.xB;
    const dy = panel === 'A' ? d.y : d.yB;
    const dist = Math.hypot(x - dx, y - dy);
    if (dist <= d.r + 14) return i;
  }
  return -1;
}

function drawRing(panel, x, y, temp) {
  const wrap = panel === 'A' ? $('wrapA') : $('wrapB');
  const svg = wrap.querySelector('svg');
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', temp ? 'ring temp' : 'ring');
  g.innerHTML = `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="#ffd43b" stroke-width="5"/>`
    + `<circle cx="${x}" cy="${y}" r="32" fill="none" stroke="#ff922b" stroke-width="2" opacity="0.7"/>`
    + `<text x="${x + 20}" y="${y - 20}" font-size="22" fill="#ffd43b" stroke="#7d4f24" stroke-width="0.8">✓</text>`;
  svg.appendChild(g);
  if (temp) setTimeout(() => g.remove(), 1600);
  return g;
}

function applyFind(i) {
  const sc = scene();
  const d = sc.diffs[i];
  if (state.found.has(i)) return;
  state.found.add(i);
  state.streak += 1;
  const { points, mul } = findPoints(state.streak);
  state.streakMul = mul;
  state.score += points;
  if (mode().rush) state.timeLeft = Math.min(99, state.timeLeft + 5);
  drawRing('A', d.x, d.y, false);
  drawRing('B', d.xB, d.yB, false);
  toast(`+${fmtScore(points)} — ${d.label}`);
  if (remaining() === 0) {
    state.completeTimer = setTimeout(sceneComplete, 500);
  }
  renderHUD();
}

function wrongClick(panel, x, y) {
  state.wrong += 1;
  state.streak = 0;
  state.streakMul = 1;
  const m = mode();
  if (m.hearts > 0) {
    state.hearts -= 1;
    toast('Salah! −1 ❤️');
  } else if (m.time > 0) {
    state.timeLeft = Math.max(0, state.timeLeft - 10);
    toast('Salah! −10 detik');
  } else {
    toast('Bukan di situ!');
  }
  const el = $('panels');
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
  const wrap = panel === 'A' ? $('wrapA') : $('wrapB');
  const svg = wrap.querySelector('svg');
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'miss');
  g.innerHTML = `<text x="${x}" y="${y}" font-size="26" fill="#e03131" stroke="#fff" stroke-width="0.6" text-anchor="middle">✕</text>`;
  svg.appendChild(g);
  setTimeout(() => g.remove(), 700);
  renderHUD();
  if (state.hearts === 0 && m.hearts > 0) {
    state.overTimer = setTimeout(heartsOver, 600);
  }
}

function handlePanelClick(panel, clientX, clientY) {
  if (state.screen !== 'play') return;
  const { x, y } = svgCoords(panel, clientX, clientY);
  if (x < 0 || x > 640 || y < 0 || y > 420) return;
  const i = findAt(panel, x, y);
  if (i >= 0) applyFind(i);
  else wrongClick(panel, x, y);
}

function useHint() {
  if (state.screen !== 'play') return;
  if (state.hints <= 0) {
    toast('Hint habis!');
    return;
  }
  const sc = scene();
  for (let i = 0; i < sc.diffs.length; i++) {
    if (state.found.has(i)) continue;
    const d = sc.diffs[i];
    state.hints -= 1;
    state.hintsUsed += 1;
    drawRing('A', d.x, d.y, true);
    drawRing('B', d.xB, d.yB, true);
    toast(`Hint: ${d.label}`);
    renderHUD();
    return;
  }
}

function sceneComplete() {
  stopTimer();
  const sc = scene();
  const stars = starsFor(state.hintsUsed, state.wrong);
  state.done[sc.key] = { stars };
  const m = mode();
  if (m.rush) {
    toast(`Adegan selesai! +${fmtScore(state.score)} — lanjut!`);
    setTimeout(() => {
      if (state.timeLeft > 0) startScene((state.sceneIdx + 1) % scenes.length, state.mode);
    }, 900);
    return;
  }
  show('endScreen');
  $('endScreen').innerHTML = `
    <div class="end">
      ${mascotSVG('celebrate', 130)}
      <h2>ADEGAN SELESAI!</h2>
      <p class="end-scene">${sc.worldName} — ${sc.name}</p>
      <div class="end-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <p class="end-score">SKOR ${fmtScore(state.score)}</p>
      <p class="end-sub">${sc.diffs.length} selisih ditemukan · ${state.wrong} salah klik · ${state.hintsUsed} hint</p>
      <p class="end-sub">🃏 Kartu pos <b>${sc.name}</b> terbuka! (${Object.keys(state.done).length}/105)</p>
      <div class="cover-actions">
        <button class="bigbtn" id="nextBtn" type="button">ADEGAN BERIKUTNYA ▶</button>
        <button class="bigbtn ghost" id="againBtn" type="button">↻ ULANGI</button>
        <button class="bigbtn ghost" id="endCardsBtn" type="button">🃏 KARTU POS</button>
      </div>
    </div>`;
  $('nextBtn').onclick = () => startScene((state.sceneIdx + 1) % scenes.length, state.mode);
  $('againBtn').onclick = () => startScene(state.sceneIdx, state.mode);
  $('endCardsBtn').onclick = showGallery;
}

function timeUp() {
  stopTimer();
  show('endScreen');
  $('endScreen').innerHTML = `
    <div class="end">
      ${mascotSVG('hint', 130)}
      <h2>WAKTU HABIS!</h2>
      <p class="end-sub">Kamu menemukan ${state.found.size} dari ${scene().diffs.length} selisih di ${scene().name}.</p>
      <p class="end-score">SKOR ${fmtScore(state.score)}</p>
      <div class="cover-actions">
        <button class="bigbtn" id="retryBtn" type="button">↻ COBA LAGI</button>
        <button class="bigbtn ghost" id="menuBtn2" type="button">🏠 MENU UTAMA</button>
      </div>
    </div>`;
  $('retryBtn').onclick = () => startScene(state.sceneIdx, state.mode);
  $('menuBtn2').onclick = showCover;
}

function heartsOver() {
  stopTimer();
  show('endScreen');
  $('endScreen').innerHTML = `
    <div class="end">
      ${mascotSVG('hint', 130)}
      <h2>NYAWA HABIS!</h2>
      <p class="end-sub">Tiga hati habis di ${scene().name}. Si Lensa percaya kamu bisa!</p>
      <p class="end-score">SKOR ${fmtScore(state.score)}</p>
      <div class="cover-actions">
        <button class="bigbtn" id="retryBtn" type="button">↻ COBA LAGI</button>
        <button class="bigbtn ghost" id="menuBtn2" type="button">🏠 MENU UTAMA</button>
      </div>
    </div>`;
  $('retryBtn').onclick = () => startScene(state.sceneIdx, state.mode);
  $('menuBtn2').onclick = showCover;
}

function rushOver() {
  stopTimer();
  show('endScreen');
  $('endScreen').innerHTML = `
    <div class="end">
      ${mascotSVG('celebrate', 130)}
      <h2>RUSH SELESAI!</h2>
      <p class="end-sub">Kamu menemukan ${state.found.size} selisih sebelum waktu habis.</p>
      <p class="end-score">SKOR ${fmtScore(state.score)}</p>
      <div class="cover-actions">
        <button class="bigbtn" id="retryBtn" type="button">↻ MAIN LAGI</button>
        <button class="bigbtn ghost" id="menuBtn2" type="button">🏠 MENU UTAMA</button>
      </div>
    </div>`;
  $('retryBtn').onclick = () => startScene(0, state.mode);
  $('menuBtn2').onclick = showCover;
}

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._id);
  t._id = setTimeout(() => t.classList.remove('show'), 1600);
}

// ---------------------------------------------------------------- overlays & keyboard

function positionReticle() {
  const r = $('reticle');
  const wrap = state.reticle.panel === 'A' ? $('wrapA') : $('wrapB');
  const rect = wrap.getBoundingClientRect();
  const stage = $('panels').getBoundingClientRect();
  const x = (state.reticle.x / 640) * rect.width;
  const y = (state.reticle.y / 420) * rect.height;
  r.style.left = `${rect.left - stage.left + x}px`;
  r.style.top = `${rect.top - stage.top + y}px`;
  r.classList.toggle('hidden', state.screen !== 'play');
}

function moveReticle(dx, dy) {
  state.reticle.x = Math.max(10, Math.min(630, state.reticle.x + dx));
  state.reticle.y = Math.max(10, Math.min(410, state.reticle.y + dy));
  positionReticle();
}

function switchReticlePanel() {
  state.reticle.panel = state.reticle.panel === 'A' ? 'B' : 'A';
  positionReticle();
}

function buildZoomClone() {
  const sc = scene();
  $('zoomInner').innerHTML = `<div class="zoompanels">${renderScene(sc, 'A')}${renderScene(sc, 'B')}</div>`;
}

function updateZoom(clientX, clientY, panel) {
  const lens = $('zoomLens');
  const stage = $('panels').getBoundingClientRect();
  const wrap = panel === 'A' ? $('wrapA') : $('wrapB');
  const rect = wrap.getBoundingClientRect();
  const px = ((clientX - rect.left) / rect.width) * 640;
  const py = ((clientY - rect.top) / rect.height) * 420;
  const contentX = (panel === 'B' ? 640 : 0) + (mode().mirror && panel === 'B' ? 640 - px : px);
  const contentY = py;
  const inner = $('zoomInner');
  inner.style.left = `${110 - contentX * 2}px`;
  inner.style.top = `${110 - contentY * 2}px`;
  lens.style.left = `${clientX - stage.left - 110}px`;
  lens.style.top = `${clientY - stage.top - 110}px`;
  lens.classList.remove('hidden');
}

function updateLantern(clientX, clientY) {
  const ov = $('lanternOverlay');
  const rect = $('panels').getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  ov.style.background = `radial-gradient(circle 130px at ${x}px ${y}px, transparent 0px, transparent 70px, rgba(5,5,20,0.96) 130px)`;
}

// ---------------------------------------------------------------- wiring

function wire() {
  $('panelA').addEventListener('click', (e) => handlePanelClick('A', e.clientX, e.clientY));
  $('panelB').addEventListener('click', (e) => handlePanelClick('B', e.clientX, e.clientY));
  $('playScreen').addEventListener('mousemove', (e) => {
    if (state.screen !== 'play') return;
    const m = mode();
    if (m.dark === 'lantern') updateLantern(e.clientX, e.clientY);
    if (m.zoom) {
      const target = e.target.closest('.panel');
      if (target) updateZoom(e.clientX, e.clientY, target.id === 'panelA' ? 'A' : 'B');
    }
  });
  $('playScreen').addEventListener('mouseleave', () => {
    if (mode().zoom) $('zoomLens').classList.add('hidden');
  });
  window.addEventListener('resize', positionReticle);
  document.addEventListener('keydown', (e) => {
    if (state.screen !== 'play') {
      if (e.key === 'Escape') showCover();
      return;
    }
    const step = e.shiftKey ? 40 : 14;
    if (e.key === 'ArrowLeft') { moveReticle(-step, 0); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { moveReticle(step, 0); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { moveReticle(0, -step); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { moveReticle(0, step); e.preventDefault(); }
    else if (e.key === 'Tab') { switchReticlePanel(); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') {
      const wrap = state.reticle.panel === 'A' ? $('wrapA') : $('wrapB');
      const rect = wrap.querySelector('svg').getBoundingClientRect();
      const cx = rect.left + (state.reticle.x / 640) * rect.width;
      const cy = rect.top + (state.reticle.y / 420) * rect.height;
      handlePanelClick(state.reticle.panel, cx, cy);
      e.preventDefault();
    } else if (e.key === 'h' || e.key === 'H') useHint();
    else if (e.key === 'g' || e.key === 'G') showGallery();
    else if (e.key === 'Escape') showCover();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#modeBtn') && !e.target.closest('#modeMenu')) $('modeMenu').classList.add('hidden');
    if (!e.target.closest('#menuBtn') && !e.target.closest('#overflowMenu')) $('overflowMenu').classList.add('hidden');
  });
}

// Test & screenshot API: the same functions the UI calls, exposed so a
// headless browser can play the game end to end.
window.__selisih = {
  state,
  scenes,
  startScene,
  applyFind,
  useHint,
  showCover,
  showGrid,
  showGallery,
  handlePanelClick,
  svgCoords,
  findAt,
  totalDiffs: TOTAL_DIFFS,
  ready: true,
};

wire();
showCover();
const params = new URLSearchParams(location.search);
if (params.has('shot')) {
  stageShot(params.get('shot'), params);
}
