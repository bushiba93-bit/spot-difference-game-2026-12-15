// scenes.js — the six hand-painted pictures. Each scene paints itself twice:
// once plain (left) and once with a set of difference ids switched on (right).
// A difference is a small, fair, clickable change: a colour swapped, an object
// gone, a light lit. Coordinates are panel-local (560 x 470).

import {
  PANEL_W, PANEL_H, rr, fillRR, circle, ellipse, ring, line, poly,
  skyGradient, cloud, sun, star, heart, tree, pine, house, lampPost,
  flower, bird, text, seeded,
} from './paint.js';

function boat(ctx, x, y, s, hull, sail, flagColor) {
  poly(ctx, [[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 24 * s], [x - 36 * s, y + 24 * s]], hull);
  fillRR(ctx, x - 52 * s, y - 6 * s, 104 * s, 9 * s, 4 * s, '#5b3a29');
  line(ctx, x, y - 4 * s, x, y - 96 * s, '#4a3226', 4 * s);
  poly(ctx, [[x + 5 * s, y - 94 * s], [x + 5 * s, y - 12 * s], [x + 46 * s, y - 12 * s]], sail);
  poly(ctx, [[x - 5 * s, y - 82 * s], [x - 5 * s, y - 12 * s], [x - 36 * s, y - 12 * s]], '#fff6e8');
  if (flagColor) poly(ctx, [[x, y - 96 * s], [x + 24 * s, y - 89 * s], [x, y - 82 * s]], flagColor);
  circle(ctx, x - 22 * s, y + 10 * s, 5 * s, '#ffe9b8');
  circle(ctx, x, y + 12 * s, 5 * s, '#ffe9b8');
  circle(ctx, x + 22 * s, y + 10 * s, 5 * s, '#ffe9b8');
}

function paintHarbor(ctx, alt) {
  skyGradient(ctx, [[0, '#2e4a7a'], [0.42, '#e8845f'], [0.62, '#f7b267'], [1, '#f7b267']]);
  sun(ctx, 438, 118, 34, '#ffd98a', 'rgba(255,190,110,0.35)');
  cloud(ctx, 96, 62, 1, 'rgba(255,214,190,0.85)');
  cloud(ctx, 300, 44, 0.75, 'rgba(255,205,180,0.7)');
  if (!alt.has('cloud')) cloud(ctx, 505, 52, 0.8, 'rgba(255,220,200,0.8)');
  bird(ctx, 150, 108, 1, '#33415e');
  bird(ctx, 196, 88, 0.8, '#33415e');
  if (!alt.has('gull')) bird(ctx, 250, 122, 0.9, '#33415e');
  // distant headland + lighthouse
  poly(ctx, [[0, 268], [150, 218], [268, 268], [268, 300], [0, 300]], '#4a5d7e');
  poly(ctx, [[0, 292], [120, 252], [240, 292], [240, 312], [0, 312]], '#3b4c68');
  const lx = 108;
  poly(ctx, [[lx - 17, 232], [lx + 17, 232], [lx + 12, 148], [lx - 12, 148]], '#f4ede1');
  poly(ctx, [[lx - 15, 208], [lx + 15, 208], [lx + 13.6, 184], [lx - 13.6, 184]], '#d64541');
  if (!alt.has('stripe')) poly(ctx, [[lx - 13, 172], [lx + 13, 172], [lx + 12.4, 156], [lx - 12.4, 156]], '#d64541');
  fillRR(ctx, lx - 13, 132, 26, 18, 3, '#33415e');
  circle(ctx, lx, 141, 6, alt.has('lamp') ? '#ffe66d' : '#8fa3bf');
  if (alt.has('lamp')) circle(ctx, lx, 141, 20, 'rgba(255,230,109,0.35)');
  poly(ctx, [[lx - 16, 132], [lx + 16, 132], [lx, 116]], '#d64541');
  fillRR(ctx, lx - 6, 214, 12, 18, 5, '#33415e');
  // sea
  const sea = ctx.createLinearGradient(0, 292, 0, PANEL_H);
  sea.addColorStop(0, '#e8906a');
  sea.addColorStop(0.25, '#7a6a9e');
  sea.addColorStop(1, '#2e4a7a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 292, PANEL_W, PANEL_H - 292);
  const rnd = seeded(7);
  for (let i = 0; i < 46; i++) {
    const wx = rnd() * PANEL_W;
    const wy = 302 + rnd() * 156;
    const wl = 14 + rnd() * 34;
    line(ctx, wx, wy, wx + wl, wy, `rgba(255,205,160,${0.14 + rnd() * 0.3})`, 2.4);
  }
  ellipse(ctx, 438, 330, 30, 6, 'rgba(255,217,138,0.55)');
  ellipse(ctx, 438, 356, 22, 5, 'rgba(255,217,138,0.4)');
  ellipse(ctx, 438, 384, 15, 4, 'rgba(255,217,138,0.3)');
  boat(ctx, 352, 356, 1.05, '#8a4b38', alt.has('sail') ? '#2a9d8f' : '#e4572e', alt.has('flag') ? null : '#ffd166');
  boat(ctx, 140, 404, 0.62, '#5b6e8c', '#f4ede1', '#e4572e');
  // buoy + crates on the quay
  poly(ctx, [[492, 420], [518, 420], [505, 388]], alt.has('buoy') ? '#2a9d8f' : '#e4572e');
  fillRR(ctx, 490, 420, 30, 8, 3, '#5b3a29');
  ellipse(ctx, 505, 434, 24, 5, 'rgba(255,255,255,0.25)');
  ctx.fillStyle = '#6b4a35';
  ctx.fillRect(0, 440, PANEL_W, 30);
  for (let x = 8; x < PANEL_W; x += 46) line(ctx, x, 440, x, 470, 'rgba(0,0,0,0.25)', 3);
  fillRR(ctx, 30, 404, 40, 36, 3, '#a9714b');
  fillRR(ctx, 76, 414, 32, 26, 3, '#8a5a3b');
  line(ctx, 30, 404, 70, 440, 'rgba(0,0,0,0.2)', 3);
  line(ctx, 70, 404, 30, 440, 'rgba(0,0,0,0.2)', 3);
  circle(ctx, 50, 398, 11, '#e4572e');
  circle(ctx, 66, 400, 9, '#f2a65a');
}

function paintKitchen(ctx, alt) {
  skyGradient(ctx, [[0, '#f3e2c7'], [1, '#e8cba0']]);
  ctx.fillStyle = '#d9a066';
  ctx.fillRect(0, 372, PANEL_W, 98);
  for (let x = 0; x < PANEL_W; x += 70) line(ctx, x, 372, x - 26, 470, 'rgba(120,72,30,0.35)', 3);
  // window with morning view
  fillRR(ctx, 356, 44, 164, 196, 10, '#8a5a3b');
  const win = ctx.createLinearGradient(0, 54, 0, 230);
  win.addColorStop(0, '#aee2ff');
  win.addColorStop(1, '#e8f7ff');
  ctx.fillStyle = win;
  rr(ctx, 366, 54, 144, 176, 6);
  ctx.fill();
  sun(ctx, 472, 92, 17, '#ffd166', 'rgba(255,209,102,0.4)');
  cloud(ctx, 410, 86, 0.55, 'rgba(255,255,255,0.9)');
  poly(ctx, [[366, 230], [420, 176], [474, 230]], '#7fb069');
  poly(ctx, [[430, 230], [478, 188], [510, 230]], '#5d9153');
  line(ctx, 438, 54, 438, 230, '#8a5a3b', 7);
  line(ctx, 366, 142, 510, 142, '#8a5a3b', 7);
  // curtains
  poly(ctx, [[356, 44], [392, 44], [380, 240], [356, 240]], alt.has('curtain') ? '#2a9d8f' : '#e4572e');
  poly(ctx, [[520, 44], [484, 44], [496, 240], [520, 240]], alt.has('curtain') ? '#2a9d8f' : '#e4572e');
  for (let i = 0; i < 4; i++) {
    circle(ctx, 372, 76 + i * 44, 5, 'rgba(255,255,255,0.55)');
    circle(ctx, 504, 76 + i * 44, 5, 'rgba(255,255,255,0.55)');
  }
  // wall clock
  circle(ctx, 112, 96, 42, '#fffaf0');
  ring(ctx, 112, 96, 42, '#8a5a3b', 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 112 + Math.cos(a) * 33, 96 + Math.sin(a) * 33, i % 3 === 0 ? 3.4 : 1.8, '#8a5a3b');
  }
  const hourA = alt.has('clock') ? -0.5 : -2.2;
  line(ctx, 112, 96, 112 + Math.cos(hourA) * 20, 96 + Math.sin(hourA) * 20, '#3d2b1f', 5);
  line(ctx, 112, 96, 112 + Math.cos(-1.1) * 29, 96 + Math.sin(-1.1) * 29, '#3d2b1f', 3.4);
  circle(ctx, 112, 96, 4, '#e4572e');
  // picture frame
  fillRR(ctx, 196, 58, 104, 82, 6, '#8a5a3b');
  fillRR(ctx, 204, 66, 88, 66, 4, '#fdf3e0');
  if (alt.has('picture')) {
    heart(ctx, 248, 102, 1.5, '#e4572e');
  } else {
    sun(ctx, 228, 88, 11, '#f2a65a');
    poly(ctx, [[204, 132], [238, 100], [264, 132]], '#7fb069');
    poly(ctx, [[240, 132], [268, 108], [292, 132]], '#5d9153');
  }
  // shelf with jars
  fillRR(ctx, 44, 196, 196, 10, 4, '#8a5a3b');
  const jarCols = ['#e4572e', '#f2a65a', '#2a9d8f', '#e9c46a'];
  jarCols.forEach((c, i) => {
    fillRR(ctx, 58 + i * 46, 160, 32, 36, 7, c);
    fillRR(ctx, 62 + i * 46, 152, 24, 10, 4, '#6b4a35');
  });
  // stove + kettle
  fillRR(ctx, 36, 300, 150, 112, 8, '#4a4e69');
  fillRR(ctx, 50, 330, 122, 66, 6, '#2b2d42');
  fillRR(ctx, 60, 340, 102, 46, 4, '#f2a65a');
  circle(ctx, 66, 316, 8, '#22223b');
  circle(ctx, 96, 316, 8, '#22223b');
  circle(ctx, 126, 316, 8, '#22223b');
  circle(ctx, 156, 316, 8, '#22223b');
  ellipse(ctx, 111, 286, 34, 24, '#c9ced6');
  poly(ctx, [[140, 278], [164, 262], [146, 292]], '#aab2bf');
  ctx.strokeStyle = '#6b7280';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(111, 272, 20, Math.PI, Math.PI * 2);
  ctx.stroke();
  // table, mug, fruit bowl, plant
  fillRR(ctx, 250, 330, 270, 16, 6, '#a9714b');
  fillRR(ctx, 268, 346, 14, 74, 4, '#8a5a3b');
  fillRR(ctx, 488, 346, 14, 74, 4, '#8a5a3b');
  ellipse(ctx, 322, 326, 46, 13, '#2a9d8f');
  circle(ctx, 298, 314, 15, '#e4572e');
  circle(ctx, 324, 308, 16, '#f2a65a');
  circle(ctx, 348, 315, 14, '#e9c46a');
  if (!alt.has('apple')) circle(ctx, 324, 292, 13, '#d64541');
  line(ctx, 324, 280, 328, 270, '#5d9153', 3);
  fillRR(ctx, 404, 300, 34, 30, 6, alt.has('mug') ? '#4361ee' : '#e4572e');
  ctx.strokeStyle = alt.has('mug') ? '#4361ee' : '#e4572e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(444, 315, 11, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ellipse(ctx, 421, 302, 15, 4, '#6f4e37');
  poly(ctx, [[472, 330], [504, 330], [498, 302], [478, 302]], '#c1666b');
  line(ctx, 488, 302, 488, 272, '#5d9153', 4);
  ellipse(ctx, 472, 282, 13, 7, '#7fb069', -0.6);
  ellipse(ctx, 504, 282, 13, 7, '#7fb069', 0.6);
  ellipse(ctx, 488, 264, 8, 14, '#5d9153');
  if (alt.has('bloom')) flower(ctx, 488, 252, 1.1, '#ef6f9c', '#ffd166');
  // cat on the rug
  ellipse(ctx, 150, 438, 120, 22, '#c1666b');
  ellipse(ctx, 150, 438, 88, 15, '#d98a94');
  if (!alt.has('cat')) {
    ellipse(ctx, 150, 424, 34, 17, '#f2a65a');
    circle(ctx, 182, 414, 15, '#f2a65a');
    poly(ctx, [[172, 404], [176, 390], [184, 402]], '#f2a65a');
    poly(ctx, [[186, 402], [194, 390], [196, 404]], '#f2a65a');
    circle(ctx, 178, 413, 2.2, '#3d2b1f');
    circle(ctx, 189, 413, 2.2, '#3d2b1f');
    ctx.strokeStyle = '#f2a65a';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(118, 428);
    ctx.quadraticCurveTo(96, 420, 98, 402);
    ctx.stroke();
    line(ctx, 138, 412, 138, 424, '#d98a4b', 4);
    line(ctx, 154, 410, 154, 424, '#d98a4b', 4);
  }
}

function paintGarden(ctx, alt) {
  skyGradient(ctx, [[0, '#8fd3f4'], [0.55, '#c9ecff'], [1, '#eafaf1']]);
  sun(ctx, 70, 64, 28, '#ffd166', 'rgba(255,209,102,0.4)');
  cloud(ctx, 220, 56, 0.9, 'rgba(255,255,255,0.95)');
  cloud(ctx, 452, 84, 0.8, 'rgba(255,255,255,0.9)');
  bird(ctx, 330, 66, 0.9, '#3d5a80');
  if (!alt.has('bird')) bird(ctx, 376, 92, 0.75, '#3d5a80');
  // rolling lawn
  ellipse(ctx, 90, 520, 330, 150, '#7fb069');
  ellipse(ctx, 480, 530, 320, 160, '#6aa85c');
  ctx.fillStyle = '#5d9153';
  ctx.fillRect(0, 416, PANEL_W, 54);
  const rnd = seeded(21);
  for (let i = 0; i < 60; i++) {
    const gx = rnd() * PANEL_W;
    const gy = 380 + rnd() * 84;
    line(ctx, gx, gy, gx + 3, gy - 9, 'rgba(46,94,46,0.5)', 2);
  }
  tree(ctx, 64, 392, 1.25, '#6b4a35', '#4e9a51', '#3e7d44');
  tree(ctx, 508, 386, 1.05, '#6b4a35', '#57a773', '#47855e');
  // bunting between the trees
  ctx.strokeStyle = 'rgba(61,43,31,0.65)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(76, 268);
  ctx.quadraticCurveTo(286, 336, 496, 262);
  ctx.stroke();
  const flagCols = ['#e4572e', '#f2a65a', '#e9c46a', '#2a9d8f', '#4361ee', '#ef6f9c', '#e4572e', '#f2a65a', '#2a9d8f'];
  flagCols.forEach((c, i) => {
    const t = (i + 0.5) / flagCols.length;
    const bx = (1 - t) * (1 - t) * 76 + 2 * (1 - t) * t * 286 + t * t * 496;
    const by = (1 - t) * (1 - t) * 268 + 2 * (1 - t) * t * 336 + t * t * 262;
    const col = alt.has('bunting') && i === 4 ? '#9b5de5' : c;
    poly(ctx, [[bx - 13, by], [bx + 13, by], [bx, by + 26]], col);
  });
  // balloons
  const balloon = (x, y, c) => {
    ellipse(ctx, x, y, 21, 26, c);
    ellipse(ctx, x - 7, y - 9, 6, 10, 'rgba(255,255,255,0.45)', -0.4);
    poly(ctx, [[x - 5, y + 26], [x + 5, y + 26], [x, y + 34]], c);
    ctx.strokeStyle = 'rgba(61,43,31,0.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y + 34);
    ctx.quadraticCurveTo(x + 8, y + 58, x, y + 82);
    ctx.stroke();
  };
  balloon(150, 168, alt.has('balloon') ? '#4361ee' : '#e4572e');
  balloon(196, 142, '#ef6f9c');
  balloon(120, 128, '#e9c46a');
  // picnic blanket + cake
  poly(ctx, [[196, 446], [392, 446], [420, 404], [172, 404]], '#e4572e');
  poly(ctx, [[232, 446], [262, 446], [278, 404], [252, 404]], '#fff6e8');
  poly(ctx, [[312, 446], [342, 446], [352, 404], [326, 404]], '#fff6e8');
  fillRR(ctx, 262, 366, 76, 40, 8, '#fff1f2');
  fillRR(ctx, 262, 366, 76, 14, 7, '#ef6f9c');
  fillRR(ctx, 276, 338, 48, 30, 7, '#fff1f2');
  fillRR(ctx, 276, 338, 48, 11, 5, '#ef6f9c');
  const candleXs = alt.has('candles') ? [288, 300, 312] : [284, 300, 316];
  candleXs.forEach((cx) => {
    fillRR(ctx, cx - 3, 316, 6, 22, 2, '#4361ee');
    ellipse(ctx, cx, 310, 4, 7, '#ffb703');
  });
  circle(ctx, 222, 424, 15, '#f2a65a');
  circle(ctx, 368, 428, 13, '#2a9d8f');
  if (!alt.has('gift')) {
    fillRR(ctx, 404, 410, 40, 34, 4, '#4361ee');
    fillRR(ctx, 400, 402, 48, 12, 4, '#3550c8');
    fillRR(ctx, 419, 402, 10, 42, 3, '#ffd166');
  }
  // sunflowers + watering can
  const sunflower = (x, y, face) => {
    line(ctx, x, y + 58, x, y, '#3e7d44', 5);
    ellipse(ctx, x - 14, y + 34, 14, 7, '#57a773', -0.5);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 17, y + Math.sin(a) * 17, 9, 6, '#ffb703', a);
    }
    circle(ctx, x, y, 15, '#7a4a21');
    if (face) {
      circle(ctx, x - 5, y - 3, 2.2, '#3d2b1f');
      circle(ctx, x + 5, y - 3, 2.2, '#3d2b1f');
      ctx.strokeStyle = '#3d2b1f';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(x, y + 2, 7, 0.25, Math.PI - 0.25);
      ctx.stroke();
    }
  };
  sunflower(452, 352, alt.has('sunflower'));
  sunflower(96, 366, false);
  fillRR(ctx, 120, 414, 44, 32, 7, alt.has('can') ? '#e4572e' : '#2a9d8f');
  poly(ctx, [[164, 420], [192, 404], [196, 414], [166, 434]], alt.has('can') ? '#e4572e' : '#2a9d8f');
  ctx.strokeStyle = alt.has('can') ? '#c7431f' : '#21867a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(142, 412, 17, Math.PI, Math.PI * 2);
  ctx.stroke();
  // butterfly + flowers
  if (!alt.has('butterfly')) {
    ellipse(ctx, 402, 196, 13, 9, '#9b5de5', -0.6);
    ellipse(ctx, 428, 196, 13, 9, '#9b5de5', 0.6);
    ellipse(ctx, 415, 200, 4, 11, '#3d2b1f');
    circle(ctx, 415, 186, 4.5, '#3d2b1f');
  }
  const spots = [[40, 448], [84, 458], [470, 452], [520, 440], [300, 460], [180, 458]];
  const cols = ['#ef6f9c', '#e9c46a', '#ffffff', '#e4572e', '#ef6f9c', '#ffffff'];
  spots.forEach(([fx, fy], i) => flower(ctx, fx, fy, 0.9, cols[i], '#ffb703'));
}

function lantern(ctx, x, y, s, color) {
  circle(ctx, x, y, 30 * s, 'rgba(255,190,90,0.18)');
  ellipse(ctx, x, y, 17 * s, 21 * s, color);
  ctx.strokeStyle = 'rgba(90,30,20,0.35)';
  ctx.lineWidth = 1.6 * s;
  for (const k of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(17 * k) * s + 2, 21 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRR(ctx, x - 8 * s, y - 25 * s, 16 * s, 6 * s, 2 * s, '#8a5a2b');
  fillRR(ctx, x - 8 * s, y + 19 * s, 16 * s, 6 * s, 2 * s, '#8a5a2b');
  line(ctx, x, y + 25 * s, x, y + 38 * s, '#e9c46a', 2.4 * s);
}

function paintMarket(ctx, alt) {
  skyGradient(ctx, [[0, '#141433'], [0.6, '#2b2a5e'], [1, '#3d348b']]);
  const rnd = seeded(33);
  for (let i = 0; i < 70; i++) {
    const sx = rnd() * PANEL_W;
    const sy = rnd() * 200;
    circle(ctx, sx, sy, 0.8 + rnd() * 1.6, `rgba(255,255,255,${0.35 + rnd() * 0.6})`);
  }
  if (alt.has('star')) star(ctx, 120, 58, 11, '#ffe66d');
  // moon
  circle(ctx, 486, 66, 30, '#f7ead1');
  if (alt.has('moon')) circle(ctx, 500, 56, 26, '#1d1d47');
  circle(ctx, 476, 58, 5, 'rgba(190,170,140,0.5)');
  circle(ctx, 494, 78, 4, 'rgba(190,170,140,0.5)');
  // rooftops
  poly(ctx, [[0, 210], [90, 160], [190, 210]], '#23204d');
  poly(ctx, [[150, 216], [280, 150], [410, 216]], '#1d1a42');
  poly(ctx, [[380, 210], [478, 156], [560, 210]], '#23204d');
  ctx.fillStyle = '#2a2760';
  ctx.fillRect(0, 208, PANEL_W, 60);
  // cat on the roof
  if (!alt.has('roofcat')) {
    ellipse(ctx, 280, 146, 17, 10, '#0f0e2a');
    circle(ctx, 296, 140, 8.5, '#0f0e2a');
    poly(ctx, [[290, 134], [292, 124], [297, 132]], '#0f0e2a');
    poly(ctx, [[298, 132], [303, 124], [304, 134]], '#0f0e2a');
    ctx.strokeStyle = '#0f0e2a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(264, 148);
    ctx.quadraticCurveTo(250, 140, 252, 126);
    ctx.stroke();
  }
  // string lights
  const wire = (x1, y1, cx, cy, x2, y2, skip) => {
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    const cols = ['#ffd166', '#ef6f9c', '#7bf1a8', '#6ec6ff', '#ffb703'];
    for (let i = 0; i < 9; i++) {
      if (i === skip) continue;
      const t = (i + 0.5) / 9;
      const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
      const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
      circle(ctx, bx, by + 7, 9, 'rgba(255,205,110,0.22)');
      circle(ctx, bx, by + 7, 4.6, cols[i % cols.length]);
    }
  };
  wire(8, 96, 150, 150, 292, 92, alt.has('bulb') ? 4 : -1);
  wire(292, 92, 430, 148, 552, 96, -1);
  lantern(ctx, 70, 196, 1, alt.has('lantern') ? '#2a9d8f' : '#e63946');
  lantern(ctx, 492, 196, 1, '#e63946');
  lantern(ctx, 282, 176, 0.8, '#f4845f');
  // ground
  ctx.fillStyle = '#241f4e';
  ctx.fillRect(0, 398, PANEL_W, 72);
  for (let x = 20; x < PANEL_W; x += 64) ellipse(ctx, x, 436 + (x % 3) * 8, 26, 6, 'rgba(255,205,140,0.10)');
  // food stall
  fillRR(ctx, 56, 300, 200, 104, 6, '#6b4a35');
  fillRR(ctx, 48, 356, 216, 14, 5, '#8a5a3b');
  for (let i = 0; i < 6; i++) {
    const stripe = alt.has('awning') ? (i % 2 ? '#4361ee' : '#ffffff') : (i % 2 ? '#e63946' : '#ffffff');
    poly(ctx, [[44 + i * 38, 300], [82 + i * 38, 300], [74 + i * 38, 262], [56 + i * 38, 262]], stripe);
  }
  fillRR(ctx, 40, 296, 232, 10, 5, '#5b3a29');
  // steamer baskets + steam
  [92, 146, 200].forEach((bx, i) => {
    ellipse(ctx, bx, 350, 26, 9, '#c9a06c');
    fillRR(ctx, bx - 26, 330, 52, 20, 8, '#dcb57e');
    ellipse(ctx, bx, 330, 26, 8, '#e8c98f');
    circle(ctx, bx - 9, 326, 7, '#fff6e8');
    circle(ctx, bx + 8, 326, 7, '#fff6e8');
    if (!(alt.has('steam') && i === 1)) {
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, 314);
      ctx.quadraticCurveTo(bx - 7, 300, bx, 288);
      ctx.quadraticCurveTo(bx + 7, 276, bx, 264);
      ctx.stroke();
    }
  });
  // sign
  fillRR(ctx, 330, 252, 150, 48, 9, '#171433');
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3;
  rr(ctx, 330, 252, 150, 48, 9);
  ctx.stroke();
  text(ctx, alt.has('sign') ? 'CLOSED' : 'OPEN', 405, 277, 30, alt.has('sign') ? '#ef6f9c' : '#7bf1a8');
  // second stall: skewers + jars
  fillRR(ctx, 330, 356, 196, 48, 6, '#6b4a35');
  fillRR(ctx, 322, 344, 212, 14, 5, '#8a5a3b');
  for (let i = 0; i < 5; i++) {
    const sx = 352 + i * 38;
    line(ctx, sx, 344, sx + 8, 300, '#dcb57e', 3);
    circle(ctx, sx + 6, 312, 8, i % 2 ? '#e4572e' : '#f2a65a');
    circle(ctx, sx + 4, 326, 8, i % 2 ? '#7fb069' : '#e63946');
    circle(ctx, sx + 2, 338, 7, '#f2a65a');
  }
  fillRR(ctx, 486, 316, 30, 28, 6, '#2a9d8f');
  fillRR(ctx, 490, 308, 22, 9, 4, '#6b4a35');
  // stools in front of the stalls
  for (const sx of [110, 196, 380, 468]) {
    ellipse(ctx, sx, 430, 24, 8, '#c1666b');
    line(ctx, sx - 14, 434, sx - 17, 456, '#8a5a3b', 5);
    line(ctx, sx + 14, 434, sx + 17, 456, '#8a5a3b', 5);
  }
  ellipse(ctx, 420, 448, 66, 12, 'rgba(0,0,0,0.25)');
}

function paintSnow(ctx, alt) {
  skyGradient(ctx, [[0, '#274060'], [0.55, '#5b7fa6'], [1, '#a8c6e0']]);
  const rnd = seeded(55);
  for (let i = 0; i < 90; i++) {
    circle(ctx, rnd() * PANEL_W, rnd() * 330, 1 + rnd() * 2.4, `rgba(255,255,255,${0.35 + rnd() * 0.6})`);
  }
  circle(ctx, 78, 70, 27, '#f7ead1');
  circle(ctx, 90, 62, 23, '#2e4a6e');
  if (!alt.has('star')) star(ctx, 470, 56, 10, '#ffe66d');
  star(ctx, 392, 92, 7, '#fff3c4');
  star(ctx, 196, 48, 6, '#fff3c4');
  // hills
  ellipse(ctx, 80, 540, 360, 190, '#eaf4fb');
  ellipse(ctx, 500, 550, 340, 200, '#dceefb');
  ctx.fillStyle = '#f4faff';
  ctx.fillRect(0, 420, PANEL_W, 50);
  pine(ctx, 44, 398, 1.15, '#5b3a29', '#2d6a4f', '#ffffff');
  pine(ctx, 516, 392, 1.3, '#5b3a29', '#2d6a4f', alt.has('pinesnow') ? null : '#ffffff');
  pine(ctx, 462, 410, 0.85, '#5b3a29', '#40916c', '#ffffff');
  // cottage
  house(ctx, 150, 286, 170, 128, '#a9714b', '#7a3b2e', '#5b3a29', alt.has('window') ? '#3d4a63' : '#ffd166');
  poly(ctx, [[138, 292], [332, 292], [235, 220]], '#ffffff');
  fillRR(ctx, 282, 232, 26, 44, 3, '#8a5a3b');
  if (!alt.has('smoke')) {
    circle(ctx, 295, 214, 10, 'rgba(255,255,255,0.75)');
    circle(ctx, 306, 194, 13, 'rgba(255,255,255,0.6)');
    circle(ctx, 320, 170, 16, 'rgba(255,255,255,0.45)');
  }
  // wreath on the door
  ring(ctx, 235, 382, 13, '#2d6a4f', 7);
  circle(ctx, 235, 368, 4, '#e63946');
  circle(ctx, 224, 388, 3.4, '#e63946');
  circle(ctx, 246, 388, 3.4, '#ffd166');
  if (alt.has('wreath')) heart(ctx, 235, 384, 0.8, '#e63946');
  lampPost(ctx, 112, 424, 0.95, '#33415e', '#ffd166', 'rgba(255,209,102,0.28)');
  lampPost(ctx, 360, 424, 0.95, '#33415e', '#ffd166', 'rgba(255,209,102,0.28)');
  // snowman
  circle(ctx, 428, 404, 34, '#ffffff');
  circle(ctx, 428, 356, 25, '#ffffff');
  circle(ctx, 428, 322, 18, '#ffffff');
  circle(ctx, 421, 318, 2.6, '#22223b');
  circle(ctx, 435, 318, 2.6, '#22223b');
  poly(ctx, [[428, 324], [448, 328], [428, 331]], '#f4845f');
  ctx.strokeStyle = '#22223b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(428, 328, 8, 0.3, Math.PI - 0.3);
  ctx.stroke();
  fillRR(ctx, 408, 336, 40, 11, 5, alt.has('scarf') ? '#4361ee' : '#e63946');
  fillRR(ctx, 438, 344, 11, 30, 5, alt.has('scarf') ? '#4361ee' : '#e63946');
  circle(ctx, 428, 362, 3.4, '#22223b');
  circle(ctx, 428, 380, 3.4, '#22223b');
  line(ctx, 406, 352, 372, 330, '#7a4a21', 4);
  line(ctx, 450, 352, 482, 332, '#7a4a21', 4);
  fillRR(ctx, 410, 288, 36, 8, 3, '#22223b');
  fillRR(ctx, 417, 262, 22, 28, 3, '#22223b');
  fillRR(ctx, 417, 280, 22, 7, 2, '#e63946');
  // sled + gifts + icicles
  if (!alt.has('sled')) {
    fillRR(ctx, 56, 434, 84, 9, 4, '#c0392b');
    line(ctx, 64, 443, 64, 454, '#7a4a21', 4);
    line(ctx, 128, 443, 128, 454, '#7a4a21', 4);
    ctx.strokeStyle = '#7a4a21';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(48, 456);
    ctx.lineTo(140, 456);
    ctx.quadraticCurveTo(154, 456, 152, 442);
    ctx.stroke();
    fillRR(ctx, 84, 408, 34, 27, 4, '#2a9d8f');
    fillRR(ctx, 96, 408, 9, 27, 3, '#ffd166');
  }
  fillRR(ctx, 478, 428, 38, 32, 4, alt.has('gift') ? '#9b5de5' : '#e63946');
  fillRR(ctx, 493, 428, 9, 32, 3, '#ffd166');
  fillRR(ctx, 474, 420, 46, 11, 4, alt.has('gift') ? '#7d3fc4' : '#c0392b');
  const icicle = (x, y, len) => poly(ctx, [[x - 5, y], [x + 5, y], [x, y + len]], 'rgba(190,230,255,0.9)');
  icicle(168, 292, 26);
  icicle(206, 282, 18);
  if (!alt.has('icicle')) icicle(268, 282, 30);
  icicle(306, 292, 20);
  ellipse(ctx, 235, 428, 110, 12, 'rgba(160,195,230,0.35)');
}

function paintDesert(ctx, alt) {
  skyGradient(ctx, [[0, '#f7a65a'], [0.5, '#f9c784'], [1, '#fde8c8']]);
  sun(ctx, 84, 76, 32, alt.has('sun') ? '#e4572e' : '#ffd166', 'rgba(255,180,90,0.4)');
  cloud(ctx, 300, 56, 0.8, 'rgba(255,240,220,0.8)');
  if (!alt.has('cloud')) cloud(ctx, 478, 92, 0.65, 'rgba(255,240,220,0.75)');
  bird(ctx, 392, 66, 0.9, '#7a4a21');
  if (alt.has('bird')) bird(ctx, 440, 96, 0.75, '#7a4a21');
  // dunes
  ellipse(ctx, 60, 470, 340, 170, '#edbb7a');
  ellipse(ctx, 520, 480, 330, 180, '#e5a95e');
  ctx.fillStyle = '#f0c078';
  ctx.fillRect(0, 416, PANEL_W, 54);
  ctx.strokeStyle = 'rgba(180,110,50,0.35)';
  ctx.lineWidth = 3;
  for (const [dx, dy, dw] of [[60, 380, 150], [380, 396, 170], [150, 436, 200]]) {
    ctx.beginPath();
    ctx.moveTo(dx, dy);
    ctx.quadraticCurveTo(dx + dw / 2, dy - 18, dx + dw, dy);
    ctx.stroke();
  }
  // oasis pool
  ellipse(ctx, 300, 408, 132, 34, '#2a9d8f');
  ellipse(ctx, 300, 402, 118, 28, '#43c6b8');
  ellipse(ctx, 258, 398, 40, 8, 'rgba(255,255,255,0.4)');
  ellipse(ctx, 348, 412, 30, 6, 'rgba(255,255,255,0.3)');
  if (!alt.has('duck')) {
    ellipse(ctx, 336, 394, 17, 11, '#ffffff');
    circle(ctx, 350, 386, 8, '#ffffff');
    poly(ctx, [[356, 386], [366, 389], [356, 392]], '#ffb703');
    circle(ctx, 352, 384, 1.8, '#22223b');
    poly(ctx, [[320, 390], [308, 382], [322, 398]], '#e8e8e8');
  }
  // palms
  const palm = (x, y, s, lean, coconuts) => {
    ctx.strokeStyle = '#8a5a3b';
    ctx.lineWidth = 11 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.4, y - 70 * s, x + lean, y - 128 * s);
    ctx.stroke();
    const tx = x + lean;
    const ty = y - 128 * s;
    ctx.strokeStyle = '#3e9a51';
    ctx.lineWidth = 7 * s;
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.08 + i * 0.17);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * 46 * s, ty - Math.sin(a) * 40 * s - 8,
        tx + Math.cos(a) * 74 * s, ty - Math.sin(a) * 26 * s + 22 * s);
      ctx.stroke();
    }
    for (let i = 0; i < coconuts; i++) circle(ctx, tx - 10 + i * 13, ty + 12, 7.5 * s, '#7a4a21');
  };
  palm(150, 410, 1.1, 44, alt.has('coconuts') ? 2 : 3);
  palm(452, 404, 0.95, -38, 3);
  // tent
  poly(ctx, [[52, 404], [128, 404], [90, 322]], '#c1666b');
  poly(ctx, [[90, 322], [128, 404], [104, 404]], '#a94f58');
  poly(ctx, [[76, 404], [104, 404], [90, 356]], '#5b2a30');
  line(ctx, 90, 322, 90, 296, '#7a4a21', 4);
  poly(ctx, [[90, 296], [118, 304], [90, 314]], alt.has('flag') ? '#2a9d8f' : '#ffd166');
  // camel
  const cx = 448;
  const cy = 330;
  ellipse(ctx, cx, cy, 52, 30, '#d9a05b');
  ellipse(ctx, cx - 8, cy - 30, 24, 20, '#d9a05b');
  fillRR(ctx, cx - 30, cy - 52, 46, 24, 8, alt.has('saddle') ? '#4361ee' : '#e63946');
  fillRR(ctx, cx - 30, cy - 34, 46, 8, 4, '#ffd166');
  ctx.strokeStyle = '#d9a05b';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 44, cy - 14);
  ctx.quadraticCurveTo(cx + 66, cy - 44, cx + 62, cy - 72);
  ctx.stroke();
  ellipse(ctx, cx + 70, cy - 76, 17, 11, '#d9a05b', 0.25);
  circle(ctx, cx + 74, cy - 80, 2.4, '#3d2b1f');
  poly(ctx, [[cx + 56, cy - 86], [cx + 60, cy - 98], [cx + 64, cy - 86]], '#c98d45');
  for (const lx of [-38, -16, 26, 44]) {
    line(ctx, cx + lx, cy + 22, cx + lx, cy + 78, '#c98d45', 10);
    ellipse(ctx, cx + lx + 3, cy + 80, 9, 4.5, '#b57e3a');
  }
  ctx.strokeStyle = '#c98d45';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - 50, cy - 8);
  ctx.quadraticCurveTo(cx - 64, cy + 22, cx - 58, cy + 48);
  ctx.stroke();
  circle(ctx, cx - 58, cy + 52, 6, '#7a4a21');
  // cactus + jars + rug
  fillRR(ctx, 196, 330, 26, 84, 13, '#3e9a51');
  fillRR(ctx, 172, 352, 16, 40, 8, '#3e9a51');
  fillRR(ctx, 172, 382, 30, 14, 7, '#3e9a51');
  fillRR(ctx, 230, 344, 16, 44, 8, '#357f43');
  fillRR(ctx, 216, 374, 30, 14, 7, '#357f43');
  if (alt.has('cactusflower')) flower(ctx, 209, 324, 1.05, '#ef6f9c', '#ffd166');
  const jar = (x, y, s, c) => {
    ellipse(ctx, x, y, 17 * s, 22 * s, c);
    fillRR(ctx, x - 8 * s, y - 30 * s, 16 * s, 12 * s, 4 * s, c);
    ellipse(ctx, x, y - 30 * s, 9 * s, 4 * s, '#5b3a29');
  };
  jar(120, 438, 1, '#c1666b');
  if (!alt.has('jar')) jar(156, 446, 0.8, '#2a9d8f');
  poly(ctx, [[238, 458], [360, 458], [378, 434], [222, 434]], alt.has('rug') ? '#4361ee' : '#9b2226');
  poly(ctx, [[262, 458], [286, 458], [294, 434], [274, 434]], '#ffd166');
  poly(ctx, [[314, 458], [338, 458], [342, 434], [326, 434]], '#ffd166');
  // rocks + grass tufts
  ellipse(ctx, 64, 448, 26, 12, '#b08968');
  ellipse(ctx, 512, 452, 30, 13, '#b08968');
  for (const gx of [176, 424, 238, 386]) {
    line(ctx, gx, 428, gx - 6, 408, '#57a773', 3.4);
    line(ctx, gx + 6, 428, gx + 6, 406, '#57a773', 3.4);
    line(ctx, gx + 12, 428, gx + 18, 410, '#57a773', 3.4);
  }
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', sub: 'Level 1 · warm-up waters', time: 95,
    paint: paintHarbor,
    diffs: [
      { id: 'sail', x: 374, y: 310, r: 34, label: 'the big sail changed colour' },
      { id: 'flag', x: 364, y: 262, r: 26, label: 'the boat flag is gone' },
      { id: 'stripe', x: 108, y: 164, r: 26, label: 'a lighthouse stripe vanished' },
      { id: 'gull', x: 250, y: 122, r: 28, label: 'one gull flew away' },
      { id: 'buoy', x: 505, y: 404, r: 28, label: 'the buoy changed colour' },
    ],
  },
  {
    id: 'kitchen', name: 'Cozy Kitchen', sub: 'Level 2 · breakfast o’clock', time: 100,
    paint: paintKitchen,
    diffs: [
      { id: 'clock', x: 112, y: 96, r: 34, label: 'the clock tells a new time' },
      { id: 'cat', x: 162, y: 416, r: 38, label: 'the cat left the rug' },
      { id: 'mug', x: 424, y: 315, r: 30, label: 'the mug changed colour' },
      { id: 'apple', x: 324, y: 292, r: 26, label: 'an apple is missing' },
      { id: 'curtain', x: 374, y: 140, r: 34, label: 'the curtains changed colour', also: [{ x: 502, y: 140, r: 34 }] },
      { id: 'bloom', x: 488, y: 254, r: 28, label: 'the plant bloomed' },
    ],
  },
  {
    id: 'garden', name: 'Garden Party', sub: 'Level 3 · cake and balloons', time: 105,
    paint: paintGarden,
    diffs: [
      { id: 'balloon', x: 150, y: 168, r: 32, label: 'a balloon changed colour' },
      { id: 'bunting', x: 286, y: 316, r: 30, label: 'one bunting flag changed' },
      { id: 'candles', x: 300, y: 322, r: 30, label: 'the candles moved' },
      { id: 'butterfly', x: 415, y: 196, r: 30, label: 'the butterfly fluttered off' },
      { id: 'can', x: 146, y: 428, r: 32, label: 'the watering can changed colour' },
      { id: 'sunflower', x: 452, y: 352, r: 34, label: 'the sunflower grew a face' },
      { id: 'gift', x: 424, y: 424, r: 32, label: 'a gift box is missing' },
    ],
  },
  {
    id: 'market', name: 'Night Market', sub: 'Level 4 · lantern light', time: 110,
    paint: paintMarket,
    diffs: [
      { id: 'lantern', x: 70, y: 196, r: 32, label: 'a lantern changed colour' },
      { id: 'moon', x: 486, y: 66, r: 34, label: 'the moon waned' },
      { id: 'sign', x: 405, y: 276, r: 40, label: 'the sign flipped to CLOSED' },
      { id: 'bulb', x: 150, y: 128, r: 28, label: 'a string-light bulb went out' },
      { id: 'awning', x: 158, y: 282, r: 38, label: 'the awning changed colour' },
      { id: 'steam', x: 146, y: 292, r: 30, label: 'the steam stopped rising' },
      { id: 'roofcat', x: 282, y: 140, r: 32, label: 'the roof cat slipped away' },
      { id: 'star', x: 120, y: 58, r: 28, label: 'a bright star appeared' },
    ],
  },
  {
    id: 'snow', name: 'Snowy Village', sub: 'Level 5 · first snowfall', time: 115,
    paint: paintSnow,
    diffs: [
      { id: 'scarf', x: 428, y: 352, r: 32, label: 'the snowman’s scarf changed' },
      { id: 'smoke', x: 304, y: 192, r: 34, label: 'the chimney smoke is gone' },
      { id: 'window', x: 294, y: 322, r: 30, label: 'the cottage windows went dark', also: [{ x: 179, y: 322, r: 30 }] },
      { id: 'wreath', x: 235, y: 382, r: 28, label: 'a heart appeared in the wreath' },
      { id: 'sled', x: 100, y: 432, r: 40, label: 'the sled slid away' },
      { id: 'pinesnow', x: 516, y: 316, r: 36, label: 'snow fell off the pine' },
      { id: 'gift', x: 497, y: 440, r: 30, label: 'the gift wrap changed colour' },
      { id: 'icicle', x: 268, y: 296, r: 28, label: 'an icicle melted' },
      { id: 'star', x: 470, y: 56, r: 28, label: 'the brightest star is gone' },
    ],
  },
  {
    id: 'desert', name: 'Desert Oasis', sub: 'Level 6 · the final mirage', time: 120,
    paint: paintDesert,
    diffs: [
      { id: 'coconuts', x: 186, y: 294, r: 32, label: 'a coconut dropped' },
      { id: 'saddle', x: 440, y: 290, r: 34, label: 'the camel’s saddle changed' },
      { id: 'flag', x: 104, y: 305, r: 28, label: 'the tent flag changed colour' },
      { id: 'sun', x: 84, y: 76, r: 36, label: 'the sun deepened to orange' },
      { id: 'cactusflower', x: 209, y: 326, r: 28, label: 'the cactus bloomed' },
      { id: 'duck', x: 336, y: 392, r: 30, label: 'the duck paddled off' },
      { id: 'jar', x: 156, y: 440, r: 28, label: 'a clay jar is missing' },
      { id: 'rug', x: 300, y: 446, r: 36, label: 'the rug changed colour' },
      { id: 'cloud', x: 478, y: 92, r: 32, label: 'a cloud drifted away' },
      { id: 'bird', x: 440, y: 96, r: 28, label: 'a second bird arrived' },
    ],
  },
];
