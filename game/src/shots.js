// Deterministic screenshot states (?shot=cover|greenhouse|train|reef).
// Each is a moment reachable in real play: some differences ringed on both
// panels, several still hidden, the TO FIND counter mid-hunt.
import { SCENES } from './game-state.js';

const SHOTS = {
  cover:      { scene: 1, found: ['bigkite', 'moon', 'window', 'flag'], score: 1450, combo: 4, timeLeft: 96, cursor: [330, 92], toast: 'flag' },
  greenhouse: { scene: 0, found: ['bloom', 'clock', 'can'], score: 375, combo: 3, timeLeft: 104, cursor: [436, 104], toast: 'can' },
  train:      { scene: 2, found: ['menu', 'cherries', 'hat', 'lamp', 'sign'], score: 2980, combo: 5, timeLeft: 88, cursor: [282, 108], toast: 'menu' },
  reef:       { scene: 3, found: ['fish', 'turtle', 'sign', 'starfish', 'pearl', 'crab'], score: 4310, combo: 6, timeLeft: 121, cursor: [66, 224], toast: 'crab' },
};

export function applyShot(game, name, now) {
  const shot = SHOTS[name];
  if (!shot) return null;
  const scene = SCENES[shot.scene];
  game.screen = 'play';
  game.sceneIndex = shot.scene;
  game.found = new Set(shot.found);
  game.clearedScenes = SCENES.slice(0, shot.scene).map(s => ({
    sceneId: s.id, found: s.differences.length, secondsLeft: 40, bonus: 80, timedOut: false,
  }));
  game.score = shot.score;
  game.combo = shot.combo;
  game.bestCombo = shot.combo;
  game.mistakes = 1;
  game.clicks = shot.found.length + 1;
  game.hintsLeft = 2;
  game.hintsUsed = 1;
  game.timeLeft = shot.timeLeft;
  game.paused = false;
  const toastDiff = scene.differences.find(d => d.id === shot.toast);
  game.lastFind = { id: toastDiff.id, label: toastDiff.label, x: toastDiff.x, y: toastDiff.y, gained: 200, at: now };
  game.message = scene.title;
  return { x: shot.cursor[0], y: shot.cursor[1], visible: true };
}
export const SHOT_NAMES = Object.keys(SHOTS);
