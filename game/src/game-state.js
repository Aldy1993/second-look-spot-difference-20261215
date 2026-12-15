// Pure game rules for Second Look: no canvas, no DOM — node tests drive this.
import { HINTS_PER_SCENE, MISTAKE_TIME_PENALTY, HINT_SCORE_COST, FIND_BASE_SCORE, COMBO_STEP_SCORE, CLEAR_TIME_BONUS_PER_SECOND } from './config.js';
import { greenhouseScene } from './scene-greenhouse.js';
import { kitesScene } from './scene-kites.js';
import { trainScene } from './scene-train.js';
import { reefScene } from './scene-reef.js';

export const SCENES = [greenhouseScene, kitesScene, trainScene, reefScene];
export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.differences.length, 0);

export function createGame() {
  return {
    screen: 'title',           // title | play | sceneClear | results
    sceneIndex: 0,
    found: new Set(),          // difference ids found in this scene
    clearedScenes: [],         // {sceneId, score, secondsLeft, mistakes}
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    clicks: 0,
    hintsLeft: HINTS_PER_SCENE,
    hintsUsed: 0,
    timeLeft: SCENES[0].timeLimit,
    elapsed: 0,
    paused: false,
    muted: false,
    lastFind: null,            // {id, label, at} for the toast + ring burst
    lastMistake: null,         // {x, y, at}
    hintPulse: null,           // {id, until}
    message: '',
  };
}

export function currentScene(game) { return SCENES[game.sceneIndex]; }
export function remaining(game) { return currentScene(game).differences.length - game.found.size; }
export function accuracy(game) {
  const finds = game.clearedScenes.reduce((n, c) => n + c.found, 0) + game.found.size;
  return game.clicks === 0 ? 1 : finds / game.clicks;
}

export function startScene(game, index) {
  game.sceneIndex = index;
  game.found = new Set();
  game.combo = 0;
  game.hintsLeft = HINTS_PER_SCENE;
  game.timeLeft = SCENES[index].timeLimit;
  game.screen = 'play';
  game.paused = false;
  game.lastFind = null;
  game.lastMistake = null;
  game.hintPulse = null;
  game.message = SCENES[index].title + ' — find ' + SCENES[index].differences.length + ' differences';
  return game;
}

export function startRun(game) {
  const fresh = createGame();
  Object.assign(game, fresh);
  return startScene(game, 0);
}

// Mark a panel-local point. Returns 'found' | 'already' | 'mistake' | 'ignored'.
export function markAt(game, x, y, now) {
  if (game.screen !== 'play' || game.paused) return 'ignored';
  const scene = currentScene(game);
  let nearest = null, nearestDist = Infinity;
  for (const diff of scene.differences) {
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d < nearestDist) { nearestDist = d; nearest = diff; }
  }
  game.clicks++;
  if (nearest && nearestDist <= nearest.r + 14) {
    if (game.found.has(nearest.id)) { game.clicks--; return 'already'; }
    game.found.add(nearest.id);
    game.combo++;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = FIND_BASE_SCORE + (game.combo - 1) * COMBO_STEP_SCORE;
    game.score += gained;
    game.lastFind = { id: nearest.id, label: nearest.label, x: nearest.x, y: nearest.y, gained, at: now };
    game.message = 'Found: ' + nearest.label + '  +' + gained;
    if (game.hintPulse && game.hintPulse.id === nearest.id) game.hintPulse = null;
    if (remaining(game) === 0) clearScene(game);
    return 'found';
  }
  game.mistakes++;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - MISTAKE_TIME_PENALTY);
  game.lastMistake = { x, y, at: now };
  game.message = 'Not a difference — ' + MISTAKE_TIME_PENALTY + ' seconds lost';
  if (game.timeLeft <= 0) timeUp(game);
  return 'mistake';
}

export function useHint(game, now) {
  if (game.screen !== 'play' || game.paused || game.hintsLeft <= 0) return null;
  const unfound = currentScene(game).differences.filter(d => !game.found.has(d.id));
  if (unfound.length === 0) return null;
  // Deterministic pick: the unfound difference nearest the panel centre is
  // usually the one staring at you — hint the farthest instead, it helps more.
  const target = unfound.reduce((a, b) =>
    Math.hypot(b.x - 280, b.y - 215) > Math.hypot(a.x - 280, a.y - 215) ? b : a);
  game.hintsLeft--;
  game.hintsUsed++;
  game.score = Math.max(0, game.score - HINT_SCORE_COST);
  game.hintPulse = { id: target.id, x: target.x, y: target.y, until: now + 1600 };
  game.message = 'Hint: look where the ring pulses (−' + HINT_SCORE_COST + ')';
  return target;
}

export function tick(game, dtSeconds) {
  if (game.screen !== 'play' || game.paused) return;
  game.elapsed += dtSeconds;
  game.timeLeft -= dtSeconds;
  if (game.timeLeft <= 0) { game.timeLeft = 0; timeUp(game); }
}

function clearScene(game) {
  const bonus = Math.ceil(game.timeLeft) * CLEAR_TIME_BONUS_PER_SECOND;
  game.score += bonus;
  game.clearedScenes.push({
    sceneId: currentScene(game).id, found: game.found.size,
    secondsLeft: Math.ceil(game.timeLeft), bonus, timedOut: false,
  });
  game.message = 'Postcard complete! Time bonus +' + bonus;
  game.screen = game.sceneIndex === SCENES.length - 1 ? 'results' : 'sceneClear';
}

function timeUp(game) {
  game.clearedScenes.push({
    sceneId: currentScene(game).id, found: game.found.size,
    secondsLeft: 0, bonus: 0, timedOut: true,
  });
  game.message = 'Out of time — ' + remaining(game) + ' differences stayed hidden';
  game.screen = game.sceneIndex === SCENES.length - 1 ? 'results' : 'sceneClear';
}

export function nextScene(game) {
  if (game.sceneIndex >= SCENES.length - 1) { game.screen = 'results'; return game; }
  return startScene(game, game.sceneIndex + 1);
}
