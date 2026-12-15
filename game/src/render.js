// Rendering: postcard panels, found rings, HUD counter, overlays.
import { W, H, PANEL, INK, PAPER, GOLD, TEAL, CORAL, FONT_DISPLAY, FONT_UI, formatClock, rankFor } from './config.js';
import { circle, ring, rr, line, text, star, heart } from './paint-kit.js';
import { SCENES, currentScene, remaining, accuracy, TOTAL_DIFFERENCES } from './game-state.js';

export function drawGame(ctx, game, view) {
  drawBackdrop(ctx);
  drawHeader(ctx, game);
  drawPanels(ctx, game, view);
  drawFooter(ctx, game);
  if (game.screen === 'title') drawTitle(ctx, game);
  if (game.screen === 'sceneClear') drawSceneClear(ctx, game);
  if (game.screen === 'results') drawResults(ctx, game);
  if (game.paused && game.screen === 'play') drawPaused(ctx);
}

function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241a3d'); g.addColorStop(1, '#17102a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // postage-stamp perforation dots along the top edge
  for (let x = 14; x < W; x += 28) circle(ctx, x, 8, 3, 'rgba(253,246,227,0.16)');
}

function drawHeader(ctx, game) {
  const scene = currentScene(game);
  text(ctx, 'SECOND LOOK', 48, 44, '700 34px ' + FONT_DISPLAY, PAPER, 'left');
  text(ctx, 'four mismatched postcards', 50, 74, 'italic 16px ' + FONT_DISPLAY, '#c9b8e8', 'left');
  text(ctx, scene.title, 548, 42, '700 25px ' + FONT_DISPLAY, GOLD);
  text(ctx, scene.subtitle, 548, 70, '15px ' + FONT_UI, '#e8ddff');
  // scene progress stamps
  SCENES.forEach((s, i) => {
    const x = 548 - 66 + i * 44, y = 102;
    const done = game.clearedScenes.some(c => c.sceneId === s.id);
    const active = i === game.sceneIndex && game.screen !== 'title';
    rr(ctx, x - 17, y - 15, 34, 30, 5, done ? TEAL : active ? GOLD : 'rgba(253,246,227,0.14)');
    text(ctx, done ? '✓' : String(i + 1), x, y + 1, '700 16px ' + FONT_UI, done || active ? INK : '#c9b8e8');
  });
  // remaining counter — the number the whole game turns on
  const left = remaining(game);
  rr(ctx, 952, 24, 280, 66, 12, 'rgba(253,246,227,0.10)');
  text(ctx, left === 0 ? 'ALL FOUND!' : left + ' TO FIND', 1092, 50, '700 30px ' + FONT_UI, left === 0 ? TEAL : PAPER);
  const total = scene.differences.length;
  for (let i = 0; i < total; i++) {
    circle(ctx, 1092 - (total - 1) * 13 + i * 26, 78, 8, i < game.found.size ? TEAL : 'rgba(253,246,227,0.22)');
    if (i < game.found.size) text(ctx, '✓', 1092 - (total - 1) * 13 + i * 26, 79, '700 11px ' + FONT_UI, INK);
  }
  // timer + score + hints, left of the counter
  const urgent = game.timeLeft <= 20 && game.screen === 'play';
  text(ctx, '⏱ ' + formatClock(game.timeLeft), 866, 42, '700 24px ' + FONT_UI, urgent ? CORAL : PAPER);
  text(ctx, 'SCORE ' + game.score, 866, 72, '700 16px ' + FONT_UI, GOLD);
  text(ctx, '💡 × ' + game.hintsLeft + (game.combo > 1 ? '   🔥 combo ×' + game.combo : ''), 866, 98, '15px ' + FONT_UI, '#e8ddff');
}

function drawPanels(ctx, game, view) {
  const scene = currentScene(game);
  const variant = new Set(scene.differences.map(d => d.id));
  drawPanel(ctx, PANEL.leftX, scene, new Set(), 'ORIGINAL');
  drawPanel(ctx, PANEL.rightX, scene, variant, 'THE COPY — spot what changed');
  // found rings on BOTH panels, numbered in find order
  const foundList = scene.differences.filter(d => game.found.has(d.id));
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    foundList.forEach((diff, i) => {
      const x = panelX + diff.x, y = PANEL.y + diff.y;
      ring(ctx, x, y, diff.r, TEAL, 5);
      ring(ctx, x, y, diff.r + 5, 'rgba(255,255,255,0.85)', 2);
      circle(ctx, x + diff.r * 0.72, y - diff.r * 0.72, 12, TEAL);
      text(ctx, String(i + 1), x + diff.r * 0.72, y - diff.r * 0.72 + 1, '700 13px ' + FONT_UI, INK);
    });
    // hint pulse
    if (game.hintPulse && view.now < game.hintPulse.until) {
      const pulse = 30 + Math.sin(view.now / 90) * 9;
      ring(ctx, panelX + game.hintPulse.x, PANEL.y + game.hintPulse.y, pulse, GOLD, 5);
      ring(ctx, panelX + game.hintPulse.x, PANEL.y + game.hintPulse.y, pulse + 12, 'rgba(255,184,77,0.45)', 3);
    }
    // mistake X flash
    if (game.lastMistake && view.now - game.lastMistake.at < 650) {
      const x = panelX + game.lastMistake.x, y = PANEL.y + game.lastMistake.y;
      line(ctx, x - 14, y - 14, x + 14, y + 14, CORAL, 6);
      line(ctx, x + 14, y - 14, x - 14, y + 14, CORAL, 6);
    }
    // mirrored keyboard crosshair on both panels
    if (view.cursor.visible && game.screen === 'play' && !game.paused) {
      const x = panelX + view.cursor.x, y = PANEL.y + view.cursor.y;
      ring(ctx, x, y, 17, 'rgba(255,255,255,0.95)', 3);
      ring(ctx, x, y, 17, 'rgba(36,26,51,0.55)', 1);
      line(ctx, x - 24, y, x - 9, y, '#fff', 3); line(ctx, x + 9, y, x + 24, y, '#fff', 3);
      line(ctx, x, y - 24, x, y - 9, '#fff', 3); line(ctx, x, y + 9, x, y + 24, '#fff', 3);
      circle(ctx, x, y, 2.6, GOLD);
    }
  }
  // find toast
  if (game.lastFind && view.now - game.lastFind.at < 2400 && game.screen === 'play') {
    rr(ctx, W / 2 - 300, PANEL.y + PANEL.h + 12, 600, 36, 18, 'rgba(46,196,182,0.92)');
    text(ctx, '✓ ' + game.lastFind.label + '  +' + game.lastFind.gained, W / 2, PANEL.y + PANEL.h + 31, '700 17px ' + FONT_UI, INK);
  }
}

function drawPanel(ctx, x, scene, variant, caption) {
  // postcard frame with stamp corner
  rr(ctx, x - 10, PANEL.y - 34, PANEL.w + 20, PANEL.h + 48, 14, PAPER);
  text(ctx, caption, x + 6, PANEL.y - 17, '700 14px ' + FONT_UI, '#7a5a2e', 'left');
  rr(ctx, x + PANEL.w - 44, PANEL.y - 30, 38, 26, 3, '#ffe9b8');
  star(ctx, x + PANEL.w - 25, PANEL.y - 17, 8, '#e76f51');
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, PANEL.y, PANEL.w, PANEL.h, 8); ctx.clip();
  ctx.translate(x, PANEL.y);
  scene.paint(ctx, variant);
  ctx.restore();
  ctx.strokeStyle = 'rgba(36,26,51,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, PANEL.y, PANEL.w, PANEL.h, 8); ctx.stroke();
}

function drawFooter(ctx, game) {
  const y = H - 26;
  if (game.message && game.screen === 'play' && !game.lastFind) {
    text(ctx, game.message, W / 2, y - 22, 'italic 16px ' + FONT_DISPLAY, '#e8ddff');
  }
  text(ctx, 'Click either picture  ·  Arrow keys / WASD move the twin crosshair, Enter marks  ·  H hint  ·  P pause  ·  M mute  ·  R restart postcard',
    W / 2, y, '14px ' + FONT_UI, 'rgba(232,221,255,0.75)');
}

function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(16,10,30,0.62)'; ctx.fillRect(0, 0, W, H);
  rr(ctx, W / 2 - w / 2, H / 2 - h / 2, w, h, 20, PAPER);
  rr(ctx, W / 2 - w / 2, H / 2 - h / 2, w, 12, 6, GOLD);
}

function drawTitle(ctx, game) {
  overlayCard(ctx, 680, 440);
  const cx = W / 2;
  text(ctx, 'SECOND LOOK', cx, 208, '700 52px ' + FONT_DISPLAY, INK);
  text(ctx, 'four mismatched postcards', cx, 248, 'italic 21px ' + FONT_DISPLAY, '#7a5a2e');
  heart(ctx, cx - 190, 244, 10, CORAL); heart(ctx, cx + 190, 244, 10, TEAL);
  const lines = [
    'Each postcard was copied by a careless printer.',
    'Find every difference between the original and the copy:',
    '7 + 8 + 9 + 10 = ' + TOTAL_DIFFERENCES + ' in all, against the clock.',
    'Wrong clicks cost 5 seconds. Hints pulse a ring (3 per postcard).',
    'Chain finds without a mistake to build your combo.',
  ];
  lines.forEach((s, i) => text(ctx, s, cx, 296 + i * 30, '17px ' + FONT_UI, '#3d2f52'));
  SCENES.forEach((s, i) => {
    text(ctx, (i + 1) + '. ' + s.title + '  (' + s.differences.length + ')',
      cx, 462 + i * 26, '15px ' + FONT_UI, '#5a4a75');
  });
  rr(ctx, cx - 170, 576, 340, 48, 24, TEAL);
  text(ctx, '▶  Press ENTER or click to play', cx, 601, '700 19px ' + FONT_UI, INK);
}

function drawSceneClear(ctx, game) {
  const cleared = game.clearedScenes[game.clearedScenes.length - 1];
  const scene = currentScene(game);
  overlayCard(ctx, 620, 330);
  const cx = W / 2;
  text(ctx, cleared && cleared.timedOut ? 'OUT OF TIME' : 'POSTCARD COMPLETE!', cx, 268, '700 38px ' + FONT_DISPLAY, INK);
  text(ctx, scene.title, cx, 308, 'italic 19px ' + FONT_DISPLAY, '#7a5a2e');
  text(ctx, 'Found ' + (cleared ? cleared.found : 0) + ' of ' + scene.differences.length +
    (cleared && cleared.bonus ? '   ·   time bonus +' + cleared.bonus : ''), cx, 352, '18px ' + FONT_UI, '#3d2f52');
  text(ctx, 'Score ' + game.score + '   ·   mistakes ' + game.mistakes + '   ·   best combo ×' + Math.max(1, game.bestCombo),
    cx, 388, '17px ' + FONT_UI, '#3d2f52');
  rr(ctx, cx - 190, 428, 380, 50, 25, TEAL);
  text(ctx, '▶  ENTER — next postcard: ' + SCENES[game.sceneIndex + 1].title, cx, 454, '700 17px ' + FONT_UI, INK);
}

function drawResults(ctx, game) {
  overlayCard(ctx, 680, 470);
  const cx = W / 2;
  text(ctx, 'ALL POSTCARDS DELIVERED', cx, 196, '700 36px ' + FONT_DISPLAY, INK);
  text(ctx, rankFor(game.score, accuracy(game)), cx, 240, 'italic 22px ' + FONT_DISPLAY, '#b5651d');
  SCENES.forEach((s, i) => {
    const c = game.clearedScenes.find(x => x.sceneId === s.id);
    text(ctx, s.title, cx - 250, 292 + i * 34, '16px ' + FONT_UI, '#3d2f52', 'left');
    text(ctx, c ? c.found + '/' + s.differences.length + (c.timedOut ? '  (time up)' : '  ✓ +' + c.bonus + ' bonus') : '—',
      cx + 250, 292 + i * 34, '16px ' + FONT_UI, '#3d2f52', 'right');
  });
  line(ctx, cx - 250, 432, cx + 250, 432, '#d9c9a8', 2);
  text(ctx, 'FINAL SCORE  ' + game.score, cx, 462, '700 30px ' + FONT_UI, INK);
  text(ctx, 'accuracy ' + Math.round(accuracy(game) * 100) + '%   ·   mistakes ' + game.mistakes +
    '   ·   hints used ' + game.hintsUsed + '   ·   best combo ×' + Math.max(1, game.bestCombo),
    cx, 500, '16px ' + FONT_UI, '#3d2f52');
  rr(ctx, cx - 160, 532, 320, 48, 24, GOLD);
  text(ctx, '↻  ENTER — play again', cx, 557, '700 18px ' + FONT_UI, INK);
}

function drawPaused(ctx) {
  ctx.fillStyle = 'rgba(16,10,30,0.55)'; ctx.fillRect(0, 0, W, H);
  text(ctx, 'PAUSED', W / 2, H / 2 - 16, '700 44px ' + FONT_DISPLAY, PAPER);
  text(ctx, 'press P to keep hunting', W / 2, H / 2 + 26, '17px ' + FONT_UI, '#e8ddff');
}
