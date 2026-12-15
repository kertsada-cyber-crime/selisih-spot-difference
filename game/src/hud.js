// hud.js — the two-row HUD of SELISIH. Row 1 is info (at most 6 pills),
// row 2 is actions (at most 5 pills). Nothing may overflow at 1280px.

export function fmtScore(n) {
  return n.toLocaleString('en-US');
}

export function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Row 1 pills: brand, scene counter, score, streak, hearts, remaining. */
export function hudRow1(state) {
  const pills = [];
  pills.push(`<span class="pill brand">🔍 SELISIH</span>`);
  pills.push(`<span class="pill">ADEGAN ${state.sceneNo + 1}/105</span>`);
  pills.push(`<span class="pill score">⭐ ${fmtScore(state.score)}</span>`);
  if (state.streak > 1) pills.push(`<span class="pill streak">🔥 ×${state.streakMul.toFixed(2)}</span>`);
  if (state.hearts > 0) pills.push(`<span class="pill hearts">${'❤️'.repeat(state.hearts)}${'🖤'.repeat(3 - state.hearts)}</span>`);
  pills.push(`<span class="pill remain">SISA ${state.remaining}</span>`);
  if (state.timeLeft > 0) pills.push(`<span class="pill timer ${state.timeLeft <= 15 ? 'urgent' : ''}">⏱ ${fmtTime(state.timeLeft)}</span>`);
  return pills.join('');
}

/** Row 2 pills: mode dropdown, hint, postcards, grid, overflow menu. */
export function hudRow2(state) {
  return `<button class="pill btn" id="modeBtn" type="button">🎮 ${state.modeName} ▾</button>`
    + `<button class="pill btn" id="hintBtn" type="button">💡 HINT ${state.hints}</button>`
    + `<button class="pill btn" id="cardsBtn" type="button">🃏 KARTU POS ${state.postcards}/105</button>`
    + `<button class="pill btn" id="gridBtn" type="button">▦ ADEGAN</button>`
    + `<button class="pill btn" id="menuBtn" type="button">⋯</button>`;
}

/** A thin timer bar under the HUD (0..1 fraction left). */
export function timerBar(frac) {
  const pct = Math.max(0, Math.min(100, Math.round(frac * 100)));
  const cls = pct <= 20 ? 'timerbar low' : 'timerbar';
  return `<div class="${cls}"><div class="timerfill" style="width:${pct}%"></div></div>`;
}
