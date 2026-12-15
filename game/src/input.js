// Input: mouse clicks on either panel + a mirrored keyboard crosshair.
import { PANEL } from './config.js';
import { markAt, useHint, startRun, startScene, nextScene } from './game-state.js';
import { playSound } from './audio.js';

export function panelLocalPoint(canvasX, canvasY) {
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    const x = canvasX - panelX, y = canvasY - PANEL.y;
    if (x >= 0 && x <= PANEL.w && y >= 0 && y <= PANEL.h) return { x, y };
  }
  return null;
}

export function attachInput(canvas, game, view) {
  const toCanvas = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  };
  canvas.addEventListener('pointermove', (event) => {
    const p = toCanvas(event);
    const local = panelLocalPoint(p.x, p.y);
    if (local) { view.cursor.x = local.x; view.cursor.y = local.y; view.cursor.visible = true; }
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = toCanvas(event);
    if (game.screen === 'title') { startRun(game); playSound(game, 'click'); return; }
    if (game.screen === 'sceneClear') { nextScene(game); playSound(game, 'click'); return; }
    if (game.screen === 'results') { startRun(game); playSound(game, 'click'); return; }
    const local = panelLocalPoint(p.x, p.y);
    if (!local) return;
    view.cursor.x = local.x; view.cursor.y = local.y; view.cursor.visible = true;
    applyMark(game, local.x, local.y);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 16;
    const move = (dx, dy) => {
      view.cursor.x = Math.min(PANEL.w, Math.max(0, view.cursor.x + dx));
      view.cursor.y = Math.min(PANEL.h, Math.max(0, view.cursor.y + dy));
      view.cursor.visible = true;
      event.preventDefault();
    };
    if (key === 'arrowleft' || key === 'a') move(-step, 0);
    else if (key === 'arrowright' || key === 'd') move(step, 0);
    else if (key === 'arrowup' || key === 'w') move(0, -step);
    else if (key === 'arrowdown' || key === 's') move(0, step);
    else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (game.screen === 'title' || game.screen === 'results') { startRun(game); playSound(game, 'click'); }
      else if (game.screen === 'sceneClear') { nextScene(game); playSound(game, 'click'); }
      else if (view.cursor.visible) applyMark(game, view.cursor.x, view.cursor.y);
    }
    else if (key === 'h') { if (useHint(game, performance.now())) playSound(game, 'hint'); }
    else if (key === 'p') { if (game.screen === 'play') game.paused = !game.paused; }
    else if (key === 'm') game.muted = !game.muted;
    else if (key === 'r') { if (game.screen === 'play') startScene(game, game.sceneIndex); }
  });
}

function applyMark(game, x, y) {
  const result = markAt(game, x, y, performance.now());
  if (result === 'found') playSound(game, game.screen === 'play' ? 'find' : 'clear', game.combo);
  else if (result === 'mistake') playSound(game, 'mistake');
}
