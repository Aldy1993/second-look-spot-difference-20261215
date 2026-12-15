// Paint kit: small deterministic canvas helpers every postcard scene shares.
// No randomness at draw time — the same scene always renders pixel-identical,
// so a difference is a difference by design, never by dice.

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width || 3; ctx.stroke();
}
export function ellipse(ctx, x, y, rx, ry, fill, rot) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function rr(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width || 3; ctx.lineCap = 'round'; ctx.stroke();
}
export function curve(ctx, x1, y1, cx, cy, x2, y2, stroke, width) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width || 3; ctx.lineCap = 'round'; ctx.stroke();
}
export function star(ctx, x, y, r, fill, points) {
  const n = points || 5;
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y, x, y + s * 0.9);
  ctx.fillStyle = fill; ctx.fill();
}
export function leaf(ctx, x, y, len, angle, fill) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fillStyle = fill; ctx.fill();
  ctx.restore();
}
export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86, r * 0.47, petal);
  }
  circle(ctx, x, y, r * 0.45, centre);
}
export function cloud(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, s * 1.5, s * 0.55, fill);
  circle(ctx, x - s * 0.7, y - s * 0.25, s * 0.55, fill);
  circle(ctx, x + s * 0.15, y - s * 0.45, s * 0.7, fill);
  circle(ctx, x + s * 0.85, y - s * 0.2, s * 0.5, fill);
}
export function bird(ctx, x, y, s, stroke) {
  curve(ctx, x - s, y, x - s * 0.4, y - s * 0.8, x, y, stroke, 2.5);
  curve(ctx, x, y, x + s * 0.4, y - s * 0.8, x + s, y, stroke, 2.5);
}
export function text(ctx, str, x, y, font, fill, align) {
  ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
}
export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
export function seededDots(ctx, seed, count, x, y, w, h, r, fill) {
  // Fixed pseudo-scatter (stars, bubbles, speckles) from a tiny LCG.
  let s = seed >>> 0;
  const next = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < count; i++) {
    circle(ctx, x + next() * w, y + next() * h, r * (0.5 + next()), fill);
  }
}
