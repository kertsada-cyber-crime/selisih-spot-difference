// mascot.js — Si Lensa, the detective owl mascot of SELISIH.
// Procedural SVG, one function used on the cover, in the HUD and on the
// end screen. Poses: idle, hint (raises the magnifier), celebrate.

export function mascotSVG(pose, size) {
  const s = size || 120;
  const jump = pose === 'celebrate' ? -8 : 0;
  const mag = pose === 'hint'
    ? `<g transform="translate(52 -18) rotate(-18)"><circle cx="0" cy="0" r="17" fill="rgba(165,216,255,0.35)" stroke="#8d5a2b" stroke-width="4"/><path d="M 12 12 L 26 26" stroke="#8d5a2b" stroke-width="5" stroke-linecap="round"/></g>`
    : `<g transform="translate(44 6) rotate(-24)"><circle cx="0" cy="0" r="14" fill="rgba(165,216,255,0.35)" stroke="#8d5a2b" stroke-width="3.6"/><path d="M 10 10 L 22 22" stroke="#8d5a2b" stroke-width="4.4" stroke-linecap="round"/></g>`;
  const wingL = pose === 'celebrate'
    ? `<path d="M -34 -6 Q -52 -26 -40 -38" stroke="#7d4f24" stroke-width="7" fill="none" stroke-linecap="round"/>`
    : `<path d="M -32 -2 Q -44 8 -32 18 Q -24 10 -32 -2 Z" fill="#7d4f24"/>`;
  const wingR = pose === 'celebrate'
    ? `<path d="M 34 -6 Q 52 -26 40 -38" stroke="#7d4f24" stroke-width="7" fill="none" stroke-linecap="round"/>`
    : `<path d="M 32 -2 Q 44 8 32 18 Q 24 10 32 -2 Z" fill="#7d4f24"/>`;
  return `<svg viewBox="-60 -70 120 130" width="${s}" height="${(s * 130) / 120}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Si Lensa, maskot detektif">`
    + `<g transform="translate(0 ${jump})">`
    + `<ellipse cx="0" cy="52" rx="30" ry="6" fill="rgba(20,30,20,0.18)"/>`
    + `<path d="M -26 -34 L -32 -58 L -12 -44 Z M 26 -34 L 32 -58 L 12 -44 Z" fill="#a9713f"/>`
    + `<ellipse cx="0" cy="0" rx="36" ry="42" fill="#a9713f"/>`
    + `<ellipse cx="0" cy="14" rx="22" ry="22" fill="#e9c46a"/>`
    + wingL + wingR
    + `<circle cx="-14" cy="-12" r="13" fill="#fff"/><circle cx="14" cy="-12" r="13" fill="#fff"/>`
    + `<circle cx="-14" cy="-12" r="6" fill="#212529"/><circle cx="14" cy="-12" r="6" fill="#212529"/>`
    + `<circle cx="-12" cy="-14" r="2.2" fill="#fff"/><circle cx="16" cy="-14" r="2.2" fill="#fff"/>`
    + `<path d="M -4 -2 L 4 -2 L 0 4 Z" fill="#f08c00"/>`
    + `<path d="M -8 8 Q 0 14 8 8" stroke="#5c4000" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-26" cy="2" r="4" fill="#ff9d9d" opacity="0.7"/><circle cx="26" cy="2" r="4" fill="#ff9d9d" opacity="0.7"/>`
    + `<path d="M -16 44 L -16 52 M 16 44 L 16 52" stroke="#f08c00" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M -26 -52 L -20 -44 M 26 -52 L 20 -44" stroke="#8d5a2b" stroke-width="2.4" stroke-linecap="round"/>`
    + mag
    + `</g></svg>`;
}
