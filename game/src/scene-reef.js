// Postcard 4 — The Reef Post Office (10 differences, hardest hunt).
import { circle, ring, ellipse, rr, poly, line, curve, star, heart, text, vgrad, seededDots } from './paint-kit.js';

export const reefScene = {
  id: 'reef',
  title: 'The Reef Post Office',
  subtitle: 'Postcard 4 of 4 · last delivery of the day',
  timeLimit: 210,
  differences: [
    { id: 'fish', x: 128, y: 110, r: 36, label: 'the big fish lost a stripe' },
    { id: 'shell', x: 448, y: 386, r: 30, label: 'a shell was collected' },
    { id: 'turtle', x: 402, y: 128, r: 38, label: 'the turtle gained a spot' },
    { id: 'bubbles', x: 262, y: 84, r: 32, label: 'extra bubbles rose up' },
    { id: 'sign', x: 282, y: 226, r: 34, label: 'the post sign flipped' },
    { id: 'starfish', x: 92, y: 356, r: 32, label: 'the starfish changed colour' },
    { id: 'pearl', x: 196, y: 368, r: 30, label: 'the clam opened on a pearl' },
    { id: 'crab', x: 500, y: 292, r: 34, label: 'the crab raised its other claw' },
    { id: 'seahorse', x: 66, y: 224, r: 32, label: 'the seahorse turned to face you' },
    { id: 'letter', x: 356, y: 320, r: 32, label: 'a letter slipped out of the box' },
  ],
  paint(ctx, v) {
    vgrad(ctx, 0, 0, 560, 430, [[0, '#0b4f6c'], [0.55, '#12809c'], [1, '#3db6c9']]);
    // god rays
    for (let i = 0; i < 5; i++) {
      poly(ctx, [[40 + i * 118, 0], [86 + i * 118, 0], [40 + i * 118, 300], [-6 + i * 118, 300]], 'rgba(255,255,255,0.07)');
    }
    seededDots(ctx, 1234, 60, 6, 10, 548, 330, 1.8, 'rgba(255,255,255,0.35)');
    // sandy floor
    ctx.beginPath(); ctx.moveTo(0, 386);
    ctx.quadraticCurveTo(140, 362, 300, 382);
    ctx.quadraticCurveTo(440, 400, 560, 378);
    ctx.lineTo(560, 430); ctx.lineTo(0, 430); ctx.closePath();
    ctx.fillStyle = '#f2d492'; ctx.fill();
    seededDots(ctx, 55, 40, 8, 388, 544, 36, 2, 'rgba(180,140,80,0.5)');
    // coral castle post office
    rr(ctx, 232, 252, 104, 122, 12, '#ff8fa3');
    rr(ctx, 218, 238, 132, 24, 10, '#e75480');
    poly(ctx, [[218, 240], [284, 196], [350, 240]], '#c9184a');
    circle(ctx, 284, 192, 10, '#ffd93d');
    line(ctx, 284, 192, 284, 168, '#8a5a30', 4);
    poly(ctx, [[284, 168], [314, 176], [284, 186]], '#ffd93d');
    rr(ctx, 262, 316, 44, 58, 16, '#7a3b2e');
    circle(ctx, 298, 348, 4, '#ffd93d');
    circle(ctx, 284, 282, 17, '#ffe9b8'); ring(ctx, 284, 282, 17, '#c9184a', 5);
    line(ctx, 284, 265, 284, 299, '#c9184a', 4); line(ctx, 267, 282, 301, 282, '#c9184a', 4);
    // post sign (difference: arrow flips)
    rr(ctx, 240, 208, 88, 34, 8, '#fdf6e3');
    const dir = v.has('sign') ? -1 : 1;
    text(ctx, 'POST', 284 - dir * 14, 226, '700 16px Georgia, serif', '#0b4f6c');
    line(ctx, 284 + dir * 16, 226, 284 + dir * 34, 226, '#e75480', 5);
    poly(ctx, [[284 + dir * 42, 226], [284 + dir * 30, 219], [284 + dir * 30, 233]], '#e75480');
    // letter box (difference: letter poking out)
    rr(ctx, 332, 300, 50, 66, 8, '#e63946');
    rr(ctx, 340, 312, 34, 8, 4, '#7a1020');
    text(ctx, 'MAIL', 357, 344, '700 12px Georgia, serif', '#fff');
    if (v.has('letter')) {
      ctx.save(); ctx.translate(357, 306); ctx.rotate(-0.22);
      rr(ctx, -17, -16, 34, 22, 3, '#fffdf4');
      poly(ctx, [[-17, -16], [17, -16], [0, -2]], '#f1e4c3');
      heart(ctx, 0, -8, 5, '#ef476f');
      ctx.restore();
    }
    // big striped fish (difference: stripe count)
    fish(ctx, 128, 110, 52, '#ff9f1c', v.has('fish') ? 2 : 3);
    fish(ctx, 470, 210, 30, '#4dc3ff', 2);
    fish(ctx, 150, 196, 24, '#c77dff', 2);
    // turtle (difference: extra shell spot)
    ellipse(ctx, 402, 132, 46, 30, '#5a9367');
    ctx.beginPath(); ctx.arc(402, 132, 40, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#74c69d'; ctx.fill();
    circle(ctx, 384, 112, 9, '#40916c'); circle(ctx, 410, 104, 8, '#40916c'); circle(ctx, 424, 124, 7, '#40916c');
    if (v.has('turtle')) circle(ctx, 396, 128, 10, '#1b4332');
    circle(ctx, 452, 124, 14, '#95d5b2');
    circle(ctx, 456, 121, 2.6, '#123524');
    curve(ctx, 458, 130, 462, 134, 458, 137, '#40916c', 2.5);
    ellipse(ctx, 372, 152, 16, 8, '#95d5b2', 0.6); ellipse(ctx, 430, 152, 16, 8, '#95d5b2', -0.6);
    // bubbles column (difference: more bubbles)
    const bubbleCount = v.has('bubbles') ? 7 : 4;
    for (let i = 0; i < bubbleCount; i++) {
      const bx = 262 + Math.sin(i * 1.7) * 14, by = 118 - i * 17;
      ring(ctx, bx, by, 6 + (i % 3) * 2.5, 'rgba(255,255,255,0.85)', 2.2);
      circle(ctx, bx - 2, by - 2, 1.8, 'rgba(255,255,255,0.9)');
    }
    // seahorse (difference: facing)
    seahorse(ctx, 66, 224, v.has('seahorse') ? -1 : 1);
    // seaweed + coral
    for (const [x, h, c] of [[36, 92, '#2d9d78'], [52, 66, '#38b98a'], [516, 84, '#2d9d78'], [534, 60, '#38b98a'], [150, 54, '#38b98a']]) {
      curve(ctx, x, 398, x - 14, 398 - h * 0.55, x + 6, 398 - h, c, 9);
    }
    coral(ctx, 108, 392, '#ff6b6b'); coral(ctx, 442, 396, '#c77dff');
    // starfish (difference: colour)
    star(ctx, 92, 356, 24, v.has('starfish') ? '#4dc3ff' : '#ff9f1c');
    circle(ctx, 92, 356, 4, 'rgba(255,255,255,0.7)');
    // clam (difference: pearl appears)
    ctx.beginPath(); ctx.arc(196, 380, 30, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#c77dff'; ctx.fill();
    ctx.beginPath(); ctx.arc(196, 382, 30, 0, Math.PI); ctx.closePath();
    ctx.fillStyle = '#9b5de5'; ctx.fill();
    if (v.has('pearl')) { circle(ctx, 196, 368, 11, '#fff8e7'); circle(ctx, 192, 364, 3.5, '#ffffff'); }
    // shells (difference: one collected)
    shell(ctx, 416, 390, '#ffd6e0');
    if (!v.has('shell')) shell(ctx, 448, 386, '#ffe9b8');
    shell(ctx, 480, 394, '#c8f4e8');
    // crab (difference: raised claw side)
    crab(ctx, 500, 300, v.has('crab') ? -1 : 1);
    // small fry school
    for (let i = 0; i < 5; i++) fish(ctx, 330 + i * 30, 66 + (i % 2) * 16, 13, '#ffe9b8', 0);
  },
};
function fish(ctx, x, y, s, colour, stripes) {
  ellipse(ctx, x, y, s, s * 0.55, colour);
  poly(ctx, [[x - s * 0.85, y], [x - s * 1.45, y - s * 0.55], [x - s * 1.45, y + s * 0.55]], colour);
  poly(ctx, [[x - s * 0.1, y - s * 0.5], [x + s * 0.25, y - s * 0.85], [x + s * 0.4, y - s * 0.45]], colour);
  for (let i = 0; i < stripes; i++) {
    const sx = x - s * 0.35 + i * s * 0.38;
    curve(ctx, sx, y - s * 0.48, sx + s * 0.16, y, sx, y + s * 0.48, 'rgba(255,255,255,0.85)', s * 0.14);
  }
  circle(ctx, x + s * 0.62, y - s * 0.12, s * 0.11, '#fff');
  circle(ctx, x + s * 0.66, y - s * 0.12, s * 0.055, '#123524');
  curve(ctx, x + s * 0.78, y + s * 0.16, x + s * 0.9, y + s * 0.22, x + s * 0.96, y + s * 0.12, 'rgba(18,53,36,0.6)', 2.5);
}
function coral(ctx, x, y, colour) {
  line(ctx, x, y, x, y - 34, colour, 10);
  line(ctx, x, y - 20, x - 18, y - 40, colour, 8);
  line(ctx, x, y - 26, x + 18, y - 48, colour, 8);
  circle(ctx, x, y - 36, 7, colour); circle(ctx, x - 19, y - 42, 6, colour); circle(ctx, x + 19, y - 50, 6, colour);
}
function shell(ctx, x, y, colour) {
  ctx.beginPath(); ctx.arc(x, y, 16, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = colour; ctx.fill();
  for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 7, y - 14 + Math.abs(i) * 3, 'rgba(160,110,60,0.55)', 2.5);
}
function crab(ctx, x, y, raised) {
  ellipse(ctx, x, y, 26, 17, '#e63946');
  circle(ctx, x - 9, y - 18, 6, '#e63946'); circle(ctx, x + 9, y - 18, 6, '#e63946');
  circle(ctx, x - 9, y - 19, 2.4, '#fff'); circle(ctx, x + 9, y - 19, 2.4, '#fff');
  for (const s of [-1, 1]) {
    const up = s === raised;
    const cx = x + s * 36, cy = up ? y - 34 : y - 8;
    line(ctx, x + s * 22, y - 6, cx, cy + 8, '#e63946', 8);
    circle(ctx, cx, cy, 13, '#e63946');
    poly(ctx, [[cx, cy], [cx + s * 16, cy - 12], [cx + s * 6, cy + 2]], '#c9184a');
    for (let i = 0; i < 3; i++) line(ctx, x + s * 20, y + 10 + i * 4, x + s * (36 + i * 5), y + 22 + i * 3, '#c9184a', 5);
  }
  curve(ctx, x - 8, y + 4, x, y + 9, x + 8, y + 4, '#7a1020', 3);
}
function seahorse(ctx, x, y, facing) {
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1);
  curve(ctx, 0, -34, 20, -20, 12, 6, '#ffb84d', 15);
  curve(ctx, 12, 6, 4, 30, -12, 34, '#ffb84d', 12);
  curve(ctx, -12, 34, -26, 30, -22, 16, '#ff9f1c', 8);
  circle(ctx, 2, -38, 13, '#ffb84d');
  poly(ctx, [[12, -42], [30, -36], [12, -30]], '#ff9f1c');
  star(ctx, -4, -52, 8, '#ff9f1c', 4);
  circle(ctx, 6, -40, 2.6, '#5b3413');
  ellipse(ctx, -12, -6, 12, 7, 'rgba(255,159,28,0.75)', 0.7);
  for (let i = 0; i < 3; i++) curve(ctx, -2 + i * 2, -18 + i * 14, 10, -14 + i * 14, 14, -6 + i * 14, 'rgba(180,100,20,0.6)', 3);
  ctx.restore();
}
