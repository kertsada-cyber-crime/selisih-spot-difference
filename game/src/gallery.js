// gallery.js — the visual postcard collection: one postcard per scene.
// A finished scene shows a mini render of its own scene with a
// SELESAI stamp and its stars; an unfinished one is a locked silhouette.

import { renderScene } from './worlds.js';

/** One postcard cell. `done` is {stars} when the scene is finished. */
export function postcardCell(scene, done) {
  if (!done) {
    return `<div class="card locked" data-scene="${scene.key}">`
      + `<div class="cardthumb">🔒</div>`
      + `<div class="cardname">${scene.worldName}</div>`
      + `<div class="cardsub">${scene.name}</div></div>`;
  }
  return `<div class="card open" data-scene="${scene.key}">`
    + `<div class="cardthumb">${renderScene(scene, 'A')}</div>`
    + `<div class="cardstamp">✓ SELESAI</div>`
    + `<div class="cardstars">${'★'.repeat(done.stars)}${'☆'.repeat(3 - done.stars)}</div>`
    + `<div class="cardname">${scene.worldName}</div>`
    + `<div class="cardsub">${scene.name} · ${scene.diffs.length} selisih</div></div>`;
}

/** The whole gallery panel, grouped by world. */
export function galleryHTML(scenes, doneMap) {
  let out = '';
  let currentWorld = '';
  for (const sc of scenes) {
    if (sc.worldName !== currentWorld) {
      if (currentWorld !== '') out += '</div>';
      currentWorld = sc.worldName;
      out += `<h3 class="galworld">${currentWorld}</h3><div class="galgrid">`;
    }
    out += postcardCell(sc, doneMap[sc.key]);
  }
  out += '</div>';
  return out;
}
