// Postcard 2 — Kite Festival over the Rooftops (8 differences, dusk colours).
import { circle, ellipse, rr, poly, line, curve, star, bird, text, vgrad, seededDots, cloud } from './paint-kit.js';

export const kitesScene = {
  id: 'kites',
  title: 'Kite Festival over the Rooftops',
  subtitle: 'Postcard 2 of 4 · the light is fading',
  timeLimit: 170,
  differences: [
    { id: 'bigkite', x: 150, y: 104, r: 40, label: 'the big kite swapped its colours' },
    { id: 'moon', x: 478, y: 66, r: 34, label: 'the moon changed phase' },
    { id: 'birds', x: 330, y: 78, r: 34, label: 'one bird left the flock' },
    { id: 'window', x: 108, y: 330, r: 30, label: 'a window went dark' },
    { id: 'flag', x: 300, y: 296, r: 30, label: 'a bunting flag is missing' },
    { id: 'smoke', x: 452, y: 214, r: 34, label: 'the chimney smoke curled the other way' },
    { id: 'balloon', x: 514, y: 150, r: 30, label: 'a balloon drifted in' },
    { id: 'cat', x: 392, y: 322, r: 32, label: 'the rooftop cat turned around' },
  ],
  paint(ctx, v) {
    vgrad(ctx, 0, 0, 560, 430, [[0, '#2b2a5e'], [0.45, '#7b4a8c'], [0.75, '#e76f7a'], [1, '#ffb84d']]);
    seededDots(ctx, 7, 46, 6, 6, 548, 150, 1.7, 'rgba(255,255,255,0.8)');
    // moon (difference: full vs crescent)
    circle(ctx, 478, 66, 27, '#ffe9b8');
    if (v.has('moon')) circle(ctx, 492, 58, 23, '#38306b');
    else { circle(ctx, 468, 58, 5, '#f2d492'); circle(ctx, 486, 76, 4, '#f2d492'); }
    cloud(ctx, 96, 52, 26, 'rgba(70,50,110,0.55)');
    cloud(ctx, 372, 128, 30, 'rgba(90,55,120,0.45)');
    // birds (difference: three vs two)
    bird(ctx, 306, 84, 13, '#241a33'); bird(ctx, 338, 66, 11, '#241a33');
    if (!v.has('birds')) bird(ctx, 364, 92, 10, '#241a33');
    // big diamond kite (difference: colour swap)
    const kiteA = v.has('bigkite') ? '#2ec4b6' : '#ff6b6b';
    const kiteB = v.has('bigkite') ? '#ff6b6b' : '#ffd93d';
    poly(ctx, [[150, 48], [196, 104], [150, 104]], kiteA);
    poly(ctx, [[150, 48], [104, 104], [150, 104]], kiteB);
    poly(ctx, [[104, 104], [196, 104], [150, 168]], kiteA);
    line(ctx, 150, 48, 150, 168, 'rgba(36,26,51,0.5)', 2);
    line(ctx, 104, 104, 196, 104, 'rgba(36,26,51,0.5)', 2);
    star(ctx, 150, 104, 13, '#fff8e7');
    curve(ctx, 150, 168, 132, 210, 158, 246, '#fff8e7', 2);
    for (let i = 0; i < 4; i++) {
      const bx = 146 + (i % 2 ? 10 : -10), by = 186 + i * 18;
      poly(ctx, [[bx, by], [bx + (i % 2 ? 14 : -14), by + 6], [bx, by + 12]], i % 2 ? '#ffd93d' : '#2ec4b6');
    }
    // small kites
    smallKite(ctx, 268, 150, 30, '#4dc3ff', '#fff8e7');
    smallKite(ctx, 420, 168, 24, '#06d6a0', '#ffd93d');
    smallKite(ctx, 66, 196, 20, '#c77dff', '#fff8e7');
    // balloon (difference: only on the right)
    if (v.has('balloon')) {
      ellipse(ctx, 514, 140, 19, 24, '#ef476f');
      poly(ctx, [[508, 162], [520, 162], [514, 170]], '#c9184a');
      curve(ctx, 514, 170, 506, 190, 514, 206, '#fff8e7', 2);
      ellipse(ctx, 507, 130, 6, 10, 'rgba(255,255,255,0.45)', -0.4);
    }
    // rooftops
    poly(ctx, [[0, 430], [0, 300], [90, 262], [190, 300], [190, 430]], '#3a2b52');
    poly(ctx, [[180, 430], [180, 322], [300, 282], [420, 322], [420, 430]], '#2e2145');
    poly(ctx, [[410, 430], [410, 306], [492, 272], [560, 300], [560, 430]], '#3a2b52');
    line(ctx, 0, 300, 90, 262, '#241a33', 7); line(ctx, 90, 262, 190, 300, '#241a33', 7);
    line(ctx, 180, 322, 300, 282, '#241a33', 7); line(ctx, 300, 282, 420, 322, '#241a33', 7);
    line(ctx, 410, 306, 492, 272, '#241a33', 7); line(ctx, 492, 272, 560, 300, '#241a33', 7);
    // lit windows (difference: one goes dark)
    const windows = [[42, 330], [108, 330], [56, 384], [128, 384], [232, 352], [300, 352], [366, 352], [262, 398], [336, 398], [452, 340], [512, 356], [478, 396]];
    for (const [x, y] of windows) {
      const dark = v.has('window') && x === 108 && y === 330;
      rr(ctx, x - 13, y - 17, 26, 34, 3, dark ? '#1d1533' : '#ffd93d');
      line(ctx, x, y - 17, x, y + 17, '#8a5a30', 3);
      line(ctx, x - 13, y, x + 13, y, '#8a5a30', 3);
    }
    // chimney + smoke (difference: curl direction)
    rr(ctx, 438, 238, 30, 52, 3, '#241a33');
    rr(ctx, 434, 232, 38, 10, 3, '#17102a');
    const dir = v.has('smoke') ? -1 : 1;
    for (let i = 0; i < 4; i++) {
      circle(ctx, 453 + dir * i * 13, 218 - i * 15, 9 + i * 3.5, 'rgba(240,235,255,0.75)');
    }
    // bunting between roofs (difference: middle flag missing)
    curve(ctx, 168, 262, 300, 306, 432, 268, '#fff8e7', 2.5);
    const flagColours = ['#ff6b6b', '#ffd93d', '#2ec4b6', '#4dc3ff', '#c77dff', '#06d6a0', '#ff9f1c'];
    for (let i = 0; i < 7; i++) {
      if (v.has('flag') && i === 3) continue;
      const t = (i + 0.5) / 7;
      const x = 168 + t * 264;
      const y = 262 + Math.sin(t * Math.PI) * 30 + t * 6;
      poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 22]], flagColours[i]);
    }
    // rooftop cat silhouette (difference: facing)
    const facing = v.has('cat') ? -1 : 1;
    ellipse(ctx, 392, 330, 24, 15, '#17102a');
    circle(ctx, 392 + facing * 20, 318, 12, '#17102a');
    poly(ctx, [[392 + facing * 12, 310], [392 + facing * 15, 298], [392 + facing * 21, 308]], '#17102a');
    poly(ctx, [[392 + facing * 22, 308], [392 + facing * 28, 298], [392 + facing * 30, 311]], '#17102a');
    curve(ctx, 392 - facing * 22, 330, 392 - facing * 40, 318, 392 - facing * 36, 300, '#17102a', 7);
    circle(ctx, 392 + facing * 24, 317, 2.2, '#ffd93d');
    curve(ctx, 392 + facing * 12, 326, 392 + facing * 20, 331, 392 + facing * 28, 326, '#ff6b6b', 4);
    // string lights along the middle roof edge
    for (let i = 0; i < 9; i++) {
      circle(ctx, 196 + i * 26, 336 + Math.sin(i / 8 * Math.PI) * 7, 3.4, i % 2 ? '#ffd93d' : '#ff9f1c');
    }
  },
};
function smallKite(ctx, x, y, s, a, b) {
  poly(ctx, [[x, y - s], [x + s * 0.72, y], [x, y]], a);
  poly(ctx, [[x, y - s], [x - s * 0.72, y], [x, y]], b);
  poly(ctx, [[x - s * 0.72, y], [x + s * 0.72, y], [x, y + s * 1.15]], a);
  curve(ctx, x, y + s * 1.15, x - 8, y + s * 1.7, x + 6, y + s * 2.2, 'rgba(255,248,231,0.8)', 1.6);
}
