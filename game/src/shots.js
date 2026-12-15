// shots.js — screenshot staging for SELISIH.
// ?shot=cover | play | lentera | gallery stages the game with the same
// functions the UI calls, then marks the page ready for capture.
// The play shot is a game already being played: score above zero, four
// differences found with gold rings on both panels, and some still left.

function markReady() {
  document.body.dataset.shotReady = '1';
}

function findSome(n) {
  const api = window.__selisih;
  const sc = api.scenes[api.state.sceneIdx];
  for (let i = 0; i < n && i < sc.diffs.length; i++) {
    api.applyFind(i);
  }
}

function markDone(indices, stars) {
  const api = window.__selisih;
  indices.forEach((idx, k) => {
    api.state.done[api.scenes[idx].key] = { stars: stars[k % stars.length] };
  });
}

export function stageShot(shot, params) {
  const api = window.__selisih;
  if (shot === 'play') {
    // Pantai Senja, scene 2: already played, 4 found, 6 left.
    api.startScene(8, 'normal');
    api.state.timeLeft = 78;
    api.state.freezeTimer = true;
    findSome(4);
    markReady();
    return;
  }
  if (shot === 'lentera') {
    // Hutan Hujan, scene 3, Lentera mode, 2 found, lamp centred on a find.
    api.startScene(23, 'lentera');
    api.state.timeLeft = 103;
    api.state.freezeTimer = true;
    findSome(2);
    const panels = document.getElementById('panels');
    const rect = panels.getBoundingClientRect();
    const ov = document.getElementById('lanternOverlay');
    ov.style.background = `radial-gradient(circle 130px at ${rect.width * 0.32}px ${rect.height * 0.45}px, transparent 0px, transparent 70px, rgba(5,5,20,0.96) 130px)`;
    markReady();
    return;
  }
  if (shot === 'gallery') {
    // Twelve postcards open across the worlds, the rest locked.
    markDone([0, 1, 2, 8, 9, 15, 16, 23, 30, 37, 44, 52], [3, 3, 2, 3, 2, 3, 3, 2, 3, 3, 2, 3]);
    api.showGallery();
    markReady();
    return;
  }
  // cover (default): the title screen with the mascot and the big numbers.
  api.showCover();
  markReady();
}
