// Postcard 3 — The Night Train Dining Car (9 differences, warm lamplight).
import { circle, ring, ellipse, rr, poly, line, curve, star, heart, text, vgrad, seededDots } from './paint-kit.js';

export const trainScene = {
  id: 'train',
  title: 'The Night Train Dining Car',
  subtitle: 'Postcard 3 of 4 · supper is served',
  timeLimit: 190,
  differences: [
    { id: 'menu', x: 452, y: 92, r: 36, label: 'the menu price changed' },
    { id: 'cherries', x: 282, y: 268, r: 32, label: 'a cherry vanished from the cake' },
    { id: 'cup', x: 176, y: 292, r: 30, label: 'the teacup changed colour' },
    { id: 'hat', x: 96, y: 196, r: 34, label: 'the passenger swapped hats' },
    { id: 'mountain', x: 282, y: 108, r: 38, label: 'the mountain outside grew' },
    { id: 'lamp', x: 150, y: 66, r: 32, label: 'the lamp shade changed colour' },
    { id: 'curtain', x: 386, y: 130, r: 30, label: 'a curtain tie came undone' },
    { id: 'spoon', x: 368, y: 300, r: 30, label: 'a spoon is missing' },
    { id: 'sign', x: 64, y: 78, r: 32, label: 'the carriage sign flipped its arrow' },
  ],
  paint(ctx, v) {
    vgrad(ctx, 0, 0, 560, 430, [[0, '#5b2a3a'], [0.6, '#7a3b4a'], [1, '#4a2230']]);
    // wall panels
    for (let i = 0; i < 7; i++) line(ctx, i * 84, 0, i * 84, 430, 'rgba(0,0,0,0.16)', 4);
    rr(ctx, 0, 348, 560, 82, 0, '#3a1a26');
    line(ctx, 0, 348, 560, 348, '#d9a05b', 4);
    // big window with night landscape (difference: mountain height)
    rr(ctx, 196, 36, 176, 148, 14, '#1b2a52');
    ctx.save(); ctx.beginPath(); ctx.roundRect(196, 36, 176, 148, 14); ctx.clip();
    seededDots(ctx, 99, 30, 200, 40, 168, 80, 1.6, 'rgba(255,255,255,0.9)');
    circle(ctx, 340, 66, 15, '#ffe9b8');
    const peak = v.has('mountain') ? 58 : 92;
    poly(ctx, [[196, 184], [252, peak], [316, 184]], '#2e4370');
    poly(ctx, [[252, peak], [238, peak + 24], [252, peak + 16], [266, peak + 24]], '#eaf2ff');
    poly(ctx, [[282, 184], [338, 116], [372, 184]], '#24365e');
    for (let i = 0; i < 6; i++) pine(ctx, 212 + i * 27, 184, 22 + (i % 3) * 6);
    ctx.restore();
    rr(ctx, 196, 36, 176, 148, 14, null);
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.roundRect(196, 36, 176, 148, 14); ctx.stroke();
    line(ctx, 284, 36, 284, 184, '#d9a05b', 5);
    // curtains (difference: right tie undone -> hangs straight)
    curtain(ctx, 182, 30, 1, true);
    curtain(ctx, 386, 30, -1, !v.has('curtain'));
    // carriage sign (difference: arrow direction)
    rr(ctx, 24, 52, 82, 52, 8, '#fdf6e3');
    ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(24, 52, 82, 52, 8); ctx.stroke();
    text(ctx, 'CAR 7', 65, 68, '700 15px Georgia, serif', '#5b2a3a');
    const dir = v.has('sign') ? -1 : 1;
    line(ctx, 65 - dir * 18, 90, 65 + dir * 18, 90, '#b5651d', 5);
    poly(ctx, [[65 + dir * 26, 90], [65 + dir * 12, 82], [65 + dir * 12, 98]], '#b5651d');
    // hanging lamp (difference: shade colour)
    line(ctx, 150, 0, 150, 44, '#2b1a20', 4);
    poly(ctx, [[122, 78], [178, 78], [162, 44], [138, 44]], v.has('lamp') ? '#2ec4b6' : '#e76f51');
    circle(ctx, 150, 84, 10, '#ffd93d');
    circle(ctx, 150, 84, 30, 'rgba(255,217,61,0.20)');
    line(ctx, 470, 0, 470, 30, '#2b1a20', 4);
    poly(ctx, [[448, 58], [492, 58], [480, 30], [460, 30]], '#e76f51');
    circle(ctx, 470, 63, 8, '#ffd93d');
    // menu board (difference: price)
    rr(ctx, 408, 66, 92, 56, 6, '#243b2e');
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(408, 66, 92, 56, 6); ctx.stroke();
    text(ctx, 'MENU', 454, 80, '700 13px Georgia, serif', '#fdf6e3');
    text(ctx, 'soup .... ' + (v.has('menu') ? '9' : '6'), 454, 98, '12px Georgia, serif', '#cfe8d8');
    text(ctx, 'cake .... 4', 454, 112, '12px Georgia, serif', '#cfe8d8');
    // passenger (difference: hat)
    ellipse(ctx, 96, 292, 46, 62, '#2a6f77');
    circle(ctx, 96, 208, 27, '#f2c29b');
    if (v.has('hat')) {
      rr(ctx, 74, 158, 44, 34, 4, '#241a33'); rr(ctx, 62, 190, 68, 8, 4, '#241a33');
      rr(ctx, 74, 182, 44, 8, 2, '#e76f51');
    } else {
      ellipse(ctx, 96, 188, 40, 10, '#e9c46a');
      ctx.beginPath(); ctx.arc(96, 188, 24, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = '#f4d35e'; ctx.fill();
      rr(ctx, 72, 180, 48, 8, 3, '#e76f51');
    }
    circle(ctx, 87, 206, 3, '#241a33'); circle(ctx, 105, 206, 3, '#241a33');
    curve(ctx, 88, 218, 96, 224, 104, 218, '#b5651d', 3);
    circle(ctx, 78, 216, 6, 'rgba(239,71,111,0.4)'); circle(ctx, 114, 216, 6, 'rgba(239,71,111,0.4)');
    curve(ctx, 122, 268, 152, 282, 168, 276, '#2a6f77', 17);
    // table
    ellipse(ctx, 282, 322, 168, 30, '#fdf6e3');
    ellipse(ctx, 282, 314, 168, 30, '#fffdf4');
    rr(ctx, 268, 336, 28, 62, 6, '#8a5a30');
    ellipse(ctx, 282, 402, 52, 10, '#6b4423');
    // cake stand (difference: cherry count)
    line(ctx, 282, 300, 282, 314, '#adb5bd', 6);
    ellipse(ctx, 282, 302, 58, 10, '#e9ecef');
    rr(ctx, 240, 264, 84, 36, 8, '#f7a8b8');
    rr(ctx, 240, 264, 84, 12, 6, '#fff0f3');
    for (let i = 0; i < 5; i++) circle(ctx, 252 + i * 15, 284, 4, '#fff0f3');
    cherry(ctx, 252, 254); cherry(ctx, 282, 248);
    if (!v.has('cherries')) cherry(ctx, 312, 254);
    // teacup (difference: colour) + steam
    const cupColour = v.has('cup') ? '#9b5de5' : '#4dc3ff';
    poly(ctx, [[156, 282], [198, 282], [190, 306], [164, 306]], cupColour);
    curve(ctx, 198, 288, 214, 292, 196, 302, cupColour, 5);
    ellipse(ctx, 177, 308, 28, 6, '#e9ecef');
    curve(ctx, 168, 272, 162, 258, 170, 246, 'rgba(255,255,255,0.75)', 3);
    curve(ctx, 186, 272, 192, 258, 184, 246, 'rgba(255,255,255,0.75)', 3);
    // teapot, plates, spoon (difference: spoon present only left)
    ellipse(ctx, 392, 288, 30, 24, '#e76f51');
    poly(ctx, [[364, 284], [342, 270], [350, 262], [370, 276]], '#e76f51');
    curve(ctx, 420, 278, 440, 286, 420, 300, '#e76f51', 6);
    circle(ctx, 392, 262, 7, '#b5651d');
    ellipse(ctx, 338, 314, 34, 9, '#e9ecef'); ellipse(ctx, 338, 312, 24, 6, '#ced4da');
    if (!v.has('spoon')) {
      line(ctx, 356, 306, 380, 292, '#adb5bd', 5);
      ellipse(ctx, 384, 290, 9, 6, '#ced4da', -0.7);
    }
    // second passenger silhouette + book
    ellipse(ctx, 478, 300, 42, 58, '#5e548e');
    circle(ctx, 478, 222, 25, '#c68b59');
    ctx.beginPath(); ctx.arc(478, 216, 26, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#241a33'; ctx.fill();
    circle(ctx, 478, 192, 10, '#241a33');
    circle(ctx, 469, 222, 3, '#241a33'); circle(ctx, 487, 222, 3, '#241a33');
    curve(ctx, 470, 233, 478, 238, 486, 233, '#7a4a2b', 3);
    poly(ctx, [[440, 300], [478, 288], [478, 322], [440, 332]], '#fdf6e3');
    poly(ctx, [[516, 300], [478, 288], [478, 322], [516, 332]], '#f1e4c3');
    line(ctx, 478, 288, 478, 322, '#b5651d', 3);
    heart(ctx, 458, 308, 7, '#ef476f');
    star(ctx, 496, 308, 8, '#ffb84d');
    // luggage rack
    rr(ctx, 36, 356, 74, 44, 8, '#8a5a30'); rr(ctx, 36, 374, 74, 8, 3, '#6b4423');
    line(ctx, 66, 356, 66, 400, '#6b4423', 5); line(ctx, 82, 356, 82, 400, '#6b4423', 5);
    rr(ctx, 440, 364, 62, 36, 8, '#2a6f77'); line(ctx, 440, 382, 502, 382, '#1d4e54', 6);
  },
};
function pine(ctx, x, base, h) {
  poly(ctx, [[x, base - h], [x - h * 0.36, base], [x + h * 0.36, base]], '#17301f');
}
function curtain(ctx, x, y, dir, tied) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  if (tied) {
    ctx.quadraticCurveTo(x + dir * 34, y + 60, x + dir * 16, y + 104);
    ctx.quadraticCurveTo(x + dir * 30, y + 140, x + dir * 24, y + 162);
    ctx.lineTo(x - dir * 4, y + 162);
  } else {
    ctx.quadraticCurveTo(x + dir * 30, y + 80, x + dir * 26, y + 162);
    ctx.lineTo(x - dir * 4, y + 162);
  }
  ctx.closePath(); ctx.fillStyle = '#9d2c4a'; ctx.fill();
  if (tied) { circle(ctx, x + dir * 15, y + 104, 7, '#ffd93d'); }
}
function cherry(ctx, x, y) {
  curve(ctx, x, y - 4, x + 6, y - 14, x + 12, y - 16, '#2f7d4f', 2.5);
  circle(ctx, x, y, 9, '#d90429');
  circle(ctx, x - 3, y - 3, 3, 'rgba(255,255,255,0.7)');
}
