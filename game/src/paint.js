// paint.js — small canvas drawing helpers every scene painter shares.
// Coordinates are always panel-local: a scene picture is 560 x 470 units.

export const PANEL_W = 560;
export const PANEL_H = 470;

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function sun(ctx, x, y, r, color, glow) {
  if (glow) circle(ctx, x, y, r * 1.9, glow);
  circle(ctx, x, y, r, color);
}

export function star(ctx, x, y, r, color, rot = -Math.PI / 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function heart(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + 10 * s);
  ctx.bezierCurveTo(x - 16 * s, y - 4 * s, x - 8 * s, y - 16 * s, x, y - 6 * s);
  ctx.bezierCurveTo(x + 8 * s, y - 16 * s, x + 16 * s, y - 4 * s, x, y + 10 * s);
  ctx.fill();
}

export function tree(ctx, x, y, s, trunk, leaf, leafDark) {
  fillRR(ctx, x - 5 * s, y - 46 * s, 10 * s, 46 * s, 4 * s, trunk);
  circle(ctx, x, y - 78 * s, 34 * s, leaf);
  circle(ctx, x - 26 * s, y - 58 * s, 24 * s, leafDark);
  circle(ctx, x + 26 * s, y - 58 * s, 24 * s, leaf);
  circle(ctx, x - 8 * s, y - 92 * s, 20 * s, leafDark);
}

export function pine(ctx, x, y, s, trunk, leaf, snow) {
  fillRR(ctx, x - 4 * s, y - 18 * s, 8 * s, 18 * s, 3 * s, trunk);
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * s;
    const top = y - (96 - i * 26) * s;
    poly(ctx, [[x - w / 2, top + 34 * s], [x + w / 2, top + 34 * s], [x, top]], leaf);
    if (snow) poly(ctx, [[x - w / 4, top + 17 * s], [x + w / 4, top + 17 * s], [x, top]], snow);
  }
}

export function house(ctx, x, y, w, h, wall, roof, door, windowColor) {
  fillRR(ctx, x, y, w, h, 4, wall);
  poly(ctx, [[x - 10, y + 4], [x + w + 10, y + 4], [x + w / 2, y - h * 0.52]], roof);
  fillRR(ctx, x + w / 2 - 13, y + h - 46, 26, 46, 10, door);
  circle(ctx, x + w / 2 + 7, y + h - 23, 2.6, '#ffd166');
  fillRR(ctx, x + 14, y + 22, 30, 30, 4, windowColor);
  fillRR(ctx, x + w - 44, y + 22, 30, 30, 4, windowColor);
  line(ctx, x + 29, y + 22, x + 29, y + 52, 'rgba(0,0,0,0.18)', 3);
  line(ctx, x + w - 29, y + 22, x + w - 29, y + 52, 'rgba(0,0,0,0.18)', 3);
}

export function lampPost(ctx, x, y, s, pole, bulb, glow) {
  if (glow) circle(ctx, x, y - 92 * s, 30 * s, glow);
  line(ctx, x, y, x, y - 86 * s, pole, 5 * s);
  circle(ctx, x, y - 94 * s, 10 * s, bulb);
  poly(ctx, [[x - 14 * s, y - 100 * s], [x + 14 * s, y - 100 * s], [x, y - 116 * s]], pole);
}

export function flower(ctx, x, y, s, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 7 * s, y + Math.sin(a) * 7 * s, 6 * s, petal);
  }
  circle(ctx, x, y, 4.5 * s, center);
}

export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// Deterministic scatter so both panels share identical decoration.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
