// Second Look — boot, fixed-step timer, render loop, test hooks.
import { createGame, tick } from './game-state.js';
import { drawGame } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = createGame();
const view = { cursor: { x: 280, y: 215, visible: false }, now: performance.now() };

const params = new URLSearchParams(location.search);
const shotCursor = applyShot(game, params.get('shot'), performance.now());
if (shotCursor) view.cursor = shotCursor;
const frozen = params.has('shot'); // screenshots hold the clock still

attachInput(canvas, game, view);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  view.now = now;
  if (!frozen) tick(game, dt);
  drawGame(ctx, game, view);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Hooks for the maker's play-test harness (not used by the game itself).
window.__secondLook = { game, view };
