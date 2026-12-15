// Postcard 1 — The Clockwork Greenhouse (7 differences, gentle opener).
import { circle, ring, ellipse, rr, poly, line, curve, leaf, flower, text, vgrad, seededDots } from './paint-kit.js';

export const greenhouseScene = {
  id: 'greenhouse',
  title: 'The Clockwork Greenhouse',
  subtitle: 'Postcard 1 of 4 · warm up your eyes',
  timeLimit: 150,
  differences: [
    { id: 'bloom', x: 96, y: 292, r: 34, label: 'the big bloom changed colour' },
    { id: 'butterfly', x: 436, y: 104, r: 30, label: 'a butterfly flew away' },
    { id: 'clock', x: 282, y: 84, r: 34, label: 'the clock tells another time' },
    { id: 'can', x: 478, y: 356, r: 36, label: 'the watering can was repainted' },
    { id: 'bell', x: 188, y: 398, r: 27, label: 'the cat lost its bell' },
    { id: 'hanger', x: 118, y: 118, r: 34, label: 'the hanging pot gained stripes' },
    { id: 'mushrooms', x: 392, y: 330, r: 34, label: 'a third mushroom popped up' },
  ],
  paint(ctx, v) {
    vgrad(ctx, 0, 0, 560, 430, [[0, '#bfe8d8'], [0.55, '#e8f6df'], [1, '#f7ecc8']]);
    // glass roof panes
    ctx.strokeStyle = 'rgba(70,130,110,0.35)'; ctx.lineWidth = 3;
    for (let i = 0; i <= 7; i++) line(ctx, i * 80, 0, i * 80 - 60, 210, 'rgba(70,130,110,0.30)', 3);
    line(ctx, 0, 70, 560, 70, 'rgba(70,130,110,0.30)', 3);
    line(ctx, 0, 140, 560, 140, 'rgba(70,130,110,0.22)', 3);
    // sun through glass
    circle(ctx, 492, 56, 30, '#ffd93d'); circle(ctx, 492, 56, 40, 'rgba(255,217,61,0.25)');
    seededDots(ctx, 41, 26, 10, 8, 540, 150, 2.2, 'rgba(255,255,255,0.55)');
    // floor boards
    ctx.fillStyle = '#c98d5e'; ctx.fillRect(0, 372, 560, 58);
    for (let i = 0; i < 8; i++) line(ctx, i * 80, 372, i * 80 - 24, 430, '#a9713f', 3);
    line(ctx, 0, 372, 560, 372, '#8a5a30', 4);
    // back shelf with small pots
    rr(ctx, 210, 196, 300, 10, 4, '#8a5a30');
    const shelfPots = [[238, '#e76f51', '#f4a261'], [300, '#2a9d8f', '#e9c46a'], [362, '#e76f51', '#ef476f'], [424, '#457b9d', '#ffd166'], [478, '#e76f51', '#06d6a0']];
    for (const [x, pot, bloom] of shelfPots) {
      poly(ctx, [[x - 16, 196], [x + 16, 196], [x + 11, 168], [x - 11, 168]], pot);
      leaf(ctx, x - 4, 168, 30, -2.2, '#3d9970'); leaf(ctx, x + 4, 168, 30, -0.9, '#2fbf71');
      flower(ctx, x, 150, 11, bloom, '#fff3b0');
    }
    // clock (difference: hands)
    circle(ctx, 282, 84, 34, '#fff8e7'); ring(ctx, 282, 84, 34, '#8a5a30', 6);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circle(ctx, 282 + Math.cos(a) * 26, 84 + Math.sin(a) * 26, i % 3 === 0 ? 3 : 1.6, '#8a5a30');
    }
    if (v.has('clock')) { line(ctx, 282, 84, 282 + 15, 84 + 9, INK_DARK, 5); line(ctx, 282, 84, 282 - 6, 84 + 22, INK_DARK, 4); }
    else { line(ctx, 282, 84, 282 - 14, 84 - 12, INK_DARK, 5); line(ctx, 282, 84, 282 + 13, 84 - 18, INK_DARK, 4); }
    circle(ctx, 282, 84, 4, '#e76f51');
    // hanging plant (difference: pot stripes)
    line(ctx, 118, 0, 118, 84, '#8a5a30', 3);
    poly(ctx, [[92, 84], [144, 84], [134, 124], [102, 124]], '#e76f51');
    if (v.has('hanger')) { line(ctx, 97, 96, 139, 96, '#fff3b0', 6); line(ctx, 100, 110, 136, 110, '#fff3b0', 6); }
    for (let i = 0; i < 7; i++) leaf(ctx, 118, 84, 44, -2.6 + i * 0.42, i % 2 ? '#2fbf71' : '#3d9970');
    curve(ctx, 104, 110, 88, 150, 96, 178, '#3d9970', 4);
    curve(ctx, 132, 110, 148, 146, 140, 172, '#2fbf71', 4);
    flower(ctx, 96, 182, 9, '#ef476f', '#fff3b0'); flower(ctx, 140, 176, 9, '#ffd166', '#e76f51');
    // big bloom plant (difference: petal colour)
    poly(ctx, [[58, 372], [134, 372], [122, 322], [70, 322]], '#b5651d');
    rr(ctx, 62, 314, 68, 14, 5, '#8a5a30');
    line(ctx, 96, 322, 96, 292, '#2f7d4f', 6);
    leaf(ctx, 96, 316, 42, -2.7, '#3d9970'); leaf(ctx, 96, 308, 42, -0.45, '#2fbf71');
    flower(ctx, 96, 292, 30, v.has('bloom') ? '#9b5de5' : '#ef476f', '#ffd93d');
    flower(ctx, 56, 330, 13, '#f4a261', '#fff3b0'); flower(ctx, 138, 336, 13, '#ffd166', '#e76f51');
    // mushroom pot (difference: third mushroom)
    poly(ctx, [[356, 372], [428, 372], [416, 330], [368, 330]], '#457b9d');
    rr(ctx, 362, 322, 60, 13, 5, '#1d3557');
    mushroom(ctx, 378, 318, 17); mushroom(ctx, 408, 318, 14);
    if (v.has('mushrooms')) mushroom(ctx, 393, 312, 19);
    leaf(ctx, 368, 330, 34, -2.4, '#3d9970'); leaf(ctx, 416, 330, 34, -0.7, '#2fbf71');
    // watering can (difference: colour)
    const canColour = v.has('can') ? '#ef476f' : '#2a9d8f';
    rr(ctx, 452, 336, 52, 38, 9, canColour);
    poly(ctx, [[452, 348], [428, 330], [436, 322], [458, 338]], canColour);
    circle(ctx, 430, 326, 8, canColour);
    curve(ctx, 504, 340, 528, 330, 522, 362, canColour, 7);
    circle(ctx, 478, 355, 10, 'rgba(255,255,255,0.35)');
    // sleeping cat (difference: collar bell)
    ellipse(ctx, 196, 392, 52, 24, '#f4a261');
    circle(ctx, 160, 380, 22, '#f4a261');
    poly(ctx, [[144, 366], [150, 348], [160, 364]], '#f4a261');
    poly(ctx, [[162, 362], [176, 348], [178, 368]], '#f4a261');
    curve(ctx, 244, 388, 276, 372, 268, 348, '#f4a261', 11);
    line(ctx, 150, 380, 158, 380, INK_DARK, 3); line(ctx, 166, 380, 174, 380, INK_DARK, 3);
    circle(ctx, 162, 388, 3, '#e76f51');
    curve(ctx, 176, 392, 188, 400, 200, 392, '#e76f51', 6);
    if (!v.has('bell')) { circle(ctx, 188, 402, 7, '#ffd93d'); ring(ctx, 188, 402, 7, '#b8860b', 2); }
    text(ctx, 'z z', 216, 338, 'italic 700 17px Georgia, serif', '#5a7d6a');
    // butterfly (difference: present only on the left)
    if (!v.has('butterfly')) {
      ellipse(ctx, 420, 94, 19, 11, '#9b5de5', -0.55); ellipse(ctx, 452, 94, 19, 11, '#c77dff', 0.55);
      ellipse(ctx, 426, 112, 12, 8, '#c77dff', 0.5); ellipse(ctx, 446, 112, 12, 8, '#9b5de5', -0.5);
      ellipse(ctx, 436, 104, 4, 13, INK_DARK);
      curve(ctx, 436, 92, 428, 80, 420, 78, INK_DARK, 2); curve(ctx, 436, 92, 444, 80, 452, 78, INK_DARK, 2);
    }
    // tools + seed packets on the floor
    line(ctx, 300, 404, 330, 378, '#8a5a30', 6); poly(ctx, [[330, 378], [344, 366], [350, 378], [338, 388]], '#adb5bd');
    rr(ctx, 516, 384, 30, 40, 3, '#ffd166'); flower(ctx, 531, 400, 9, '#ef476f', '#fff3b0');
    text(ctx, 'SEEDS', 531, 418, '700 8px Verdana, sans-serif', '#8a5a30');
  },
};
const INK_DARK = '#33241a';
function mushroom(ctx, x, y, s) {
  rr(ctx, x - s * 0.28, y - s * 0.7, s * 0.56, s * 0.75, 4, '#fff3e0');
  ctx.beginPath(); ctx.arc(x, y - s * 0.62, s * 0.72, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#e63946'; ctx.fill();
  circle(ctx, x - s * 0.3, y - s * 0.95, s * 0.14, '#fff');
  circle(ctx, x + s * 0.28, y - s * 0.8, s * 0.11, '#fff');
}
