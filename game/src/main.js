// main.js — Twinlight, a spot-the-difference campaign.
// Two near-identical pictures side by side; click every difference before
// the clock runs out. Eight scenes, rising difference counts, three
// difficulty modes, decaying combos, a real hover magnifier, hints, miss
// penalties, keyboard play and touch support.

import { SCENES } from './scenes.js';
import { PANEL_W, PANEL_H, rr, fillRR, circle, ellipse, ring, line, star, text, seeded } from './paint.js';
import { sfxFound, sfxMiss, sfxHint, sfxTick, sfxLevelClear, sfxGameOver, sfxClick, setMuted, isMuted } from './audio.js';
import { stageShot } from './shots.js';

const W = 1280;
const H = 720;
const LEFT = { x: 36, y: 118 };
const RIGHT = { x: 684, y: 118 };
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

export const MODES = {
  cozy: { label: 'Cozy', timeMul: 1.5, missPenalty: 3, scoreMul: 0.8 },
  classic: { label: 'Classic', timeMul: 1, missPenalty: 5, scoreMul: 1 },
  expert: { label: 'Expert', timeMul: 0.75, missPenalty: 8, scoreMul: 1.5 },
};
const COMBO_WINDOW_MS = 8000;

function loadStars() {
  try { return JSON.parse(localStorage.getItem('twinlight-stars') || '{}'); } catch { return {}; }
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const game = {
  mode: 'title', // title | play | clear | over | win
  paused: false,
  levelIndex: 0,
  found: new Set(),
  score: 0,
  levelStartScore: 0,
  combo: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 0,
  message: '',
  messageUntil: 0,
  hintId: null,
  hintUntil: 0,
  shakeUntil: 0,
  lastTickSecond: -1,
  cursor: { x: LEFT.x + 280, y: LEFT.y + 235, active: false },
  hover: null,
  particles: [],
  floaters: [],
  misses: [],
  clearInfo: null,
  best: Number(localStorage.getItem('twinlight-best') || 0),
  startedAt: 0,
  difficulty: MODES[localStorage.getItem('twinlight-mode')] ? localStorage.getItem('twinlight-mode') : 'classic',
  levelDuration: 1,
  comboDeadline: 0,
  magnifier: localStorage.getItem('twinlight-zoom') !== 'off',
  pointerType: 'mouse',
  starsByLevel: loadStars(),
};

function mode() {
  return MODES[game.difficulty];
}

function scene() {
  return SCENES[game.levelIndex];
}

function announce(msg) {
  statusEl.textContent = msg;
}

function say(msg, seconds = 3.2) {
  game.message = msg;
  game.messageUntil = performance.now() + seconds * 1000;
  announce(msg);
}

export function startLevel(index, keepScore) {
  game.levelIndex = index;
  game.found = new Set();
  game.combo = 0;
  game.mistakes = 0;
  game.hintsLeft = 3;
  game.hintsUsed = 0;
  game.hintId = null;
  game.misses = [];
  game.particles = [];
  game.floaters = [];
  game.paused = false;
  game.mode = 'play';
  if (!keepScore) game.score = 0;
  game.levelStartScore = game.score;
  game.levelDuration = Math.round(scene().time * mode().timeMul);
  game.timeLeft = game.levelDuration;
  game.comboDeadline = 0;
  game.lastTickSecond = -1;
  game.startedAt = performance.now();
  say(`${scene().name} · ${scene().sub.split('· ')[1] || ''} — find ${scene().diffs.length} differences!`, 3.6);
}

function burst(x, y, color) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * 150;
    game.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
      life: 0.7 + Math.random() * 0.4, age: 0, color, r: 2 + Math.random() * 3.4,
    });
  }
}

function floater(x, y, str, color) {
  game.floaters.push({ x, y, str, color, age: 0, life: 1.15 });
}

function hitDiff(px, py) {
  for (const d of scene().diffs) {
    if (game.found.has(d.id)) continue;
    const zones = [{ x: d.x, y: d.y, r: d.r }, ...(d.also || [])];
    for (const z of zones) {
      if (Math.hypot(px - z.x, py - z.y) <= z.r + 8) return d;
    }
  }
  return null;
}

function guess(panelX, panelY, screenX, screenY) {
  if (game.mode !== 'play' || game.paused) return;
  const d = hitDiff(panelX, panelY);
  if (d) {
    game.found.add(d.id);
    game.combo += 1;
    game.comboDeadline = performance.now() + COMBO_WINDOW_MS;
    const points = Math.round((100 + (game.combo - 1) * 25) * mode().scoreMul);
    game.score += points;
    if (game.hintId === d.id) game.hintId = null;
    burst(screenX, screenY, '#7bf1a8');
    burst(LEFT.x + d.x, LEFT.y + d.y, '#ffd166');
    burst(RIGHT.x + d.x, RIGHT.y + d.y, '#ffd166');
    floater(screenX, screenY - 26, `+${points}`, '#7bf1a8');
    sfxFound(game.combo);
    const left = scene().diffs.length - game.found.size;
    if (left > 0) say(`Found it — ${d.label}. ${left} to go!`);
    if (left === 0) levelClear();
  } else {
    game.combo = 0;
    game.comboDeadline = 0;
    game.mistakes += 1;
    const penalty = mode().missPenalty;
    game.timeLeft = Math.max(0, game.timeLeft - penalty);
    game.shakeUntil = performance.now() + 320;
    game.misses.push({ x: screenX, y: screenY, age: 0 });
    floater(screenX, screenY - 22, `-${penalty}s`, '#ff7b7b');
    sfxMiss();
    say(`Not a difference — minus ${penalty} seconds.`);
    if (game.timeLeft <= 0) gameOver();
  }
}

function levelClear() {
  const timeBonus = Math.round(Math.round(game.timeLeft) * 10 * mode().scoreMul);
  const perfectBonus = game.mistakes === 0 && game.hintsUsed === 0 ? 300 : 0;
  game.score += timeBonus + perfectBonus;
  const stars = perfectBonus ? 3
    : game.mistakes <= 2 && game.hintsUsed <= 1 ? 2 : 1;
  if ((game.starsByLevel[scene().id] || 0) < stars) {
    game.starsByLevel[scene().id] = stars;
    localStorage.setItem('twinlight-stars', JSON.stringify(game.starsByLevel));
  }
  game.clearInfo = { timeBonus, perfectBonus, stars, gained: game.score - game.levelStartScore };
  game.mode = game.levelIndex === SCENES.length - 1 ? 'win' : 'clear';
  if (game.score > game.best) {
    game.best = game.score;
    localStorage.setItem('twinlight-best', String(game.best));
  }
  sfxLevelClear();
  say(game.mode === 'win' ? 'Campaign complete — eagle eyes!' : `${scene().name} cleared!`);
  for (let i = 0; i < 5; i++) {
    burst(240 + i * 200, 200 + (i % 2) * 90, ['#ffd166', '#7bf1a8', '#ef6f9c', '#6ec6ff', '#ffb703'][i]);
  }
}

function gameOver() {
  game.mode = 'over';
  sfxGameOver();
  say(`Time! ${scene().diffs.length - game.found.size} differences were still hiding.`);
}

function useHint() {
  if (game.mode !== 'play' || game.paused) return;
  if (game.hintsLeft <= 0) {
    say('No hints left this level.');
    return;
  }
  const remaining = scene().diffs.filter((d) => !game.found.has(d.id));
  if (!remaining.length) return;
  const d = remaining[Math.floor(Math.random() * remaining.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(game.levelStartScore, game.score - 150);
  game.hintId = d.id;
  game.hintUntil = performance.now() + 2400;
  sfxHint();
  say('A hint glows on both pictures… (-150)');
}

// ---- buttons -------------------------------------------------------------
const buttons = [];
function button(id, x, y, w, h, label, opts = {}) {
  buttons.push({ id, x, y, w, h, label, ...opts });
  const hovered = game.hover && game.hover.x >= x && game.hover.x <= x + w
    && game.hover.y >= y && game.hover.y <= y + h;
  fillRR(ctx, x, y, w, h, 14, opts.primary || opts.selected ? (hovered ? '#ffb703' : '#f59e0b')
    : hovered ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)');
  ctx.strokeStyle = opts.primary || opts.selected ? 'rgba(255,220,150,0.95)' : 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 14);
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1 + (opts.labelDy || 0), opts.size || 21,
    opts.primary || opts.selected ? '#3d2b1f' : '#ffffff');
}

function restartLevel() {
  const keep = game.levelStartScore;
  startLevel(game.levelIndex, false);
  game.score = keep;
  game.levelStartScore = keep;
}

function pressButton(id) {
  sfxClick();
  if (id === 'start') startLevel(0, false);
  else if (id.startsWith('mode-')) {
    game.difficulty = id.slice(5);
    localStorage.setItem('twinlight-mode', game.difficulty);
    announce(`${mode().label} mode selected.`);
  }
  else if (id.startsWith('level-')) startLevel(Number(id.slice(6)), false);
  else if (id === 'next') startLevel(game.levelIndex + 1, true);
  else if (id === 'retry') restartLevel();
  else if (id === 'again') startLevel(0, false);
  else if (id === 'title') { game.mode = 'title'; game.paused = false; }
  else if (id === 'hint') useHint();
  else if (id === 'pause') game.paused = !game.paused;
  else if (id === 'resume') game.paused = false;
  else if (id === 'restart') restartLevel();
  else if (id === 'zoom') {
    game.magnifier = !game.magnifier;
    localStorage.setItem('twinlight-zoom', game.magnifier ? 'on' : 'off');
  }
  else if (id === 'mute') setMuted(!isMuted());
}

// ---- drawing -------------------------------------------------------------
function drawBackdrop(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241b4d');
  g.addColorStop(0.55, '#1b1440');
  g.addColorStop(1, '#120e2e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rnd = seeded(99);
  for (let i = 0; i < 110; i++) {
    const sx = rnd() * W;
    const sy = rnd() * H;
    const tw = 0.25 + 0.55 * Math.abs(Math.sin(now / 1400 + i));
    circle(ctx, sx, sy, 1.1 + rnd() * 1.7, `rgba(255,240,200,${tw * 0.5})`);
  }
}

function drawPanel(origin, alt, tag, now) {
  const shake = now < game.shakeUntil ? Math.sin(now / 18) * 4 : 0;
  const x = origin.x + shake;
  const y = origin.y;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  fillRR(ctx, x - 6, y - 6, PANEL_W + 12, PANEL_H + 12, 22, '#f7ead1');
  ctx.restore();
  ctx.save();
  rr(ctx, x, y, PANEL_W, PANEL_H, 16);
  ctx.clip();
  ctx.translate(x, y);
  scene().paint(ctx, alt);
  ctx.restore();
  // found rings + hint pulse, in panel space
  ctx.save();
  ctx.translate(x, y);
  for (const d of scene().diffs) {
    if (game.found.has(d.id)) {
      const pulse = 1 + Math.sin(now / 300) * 0.04;
      ring(ctx, d.x, d.y, (d.r + 6) * pulse, '#2ee66b', 5);
      ring(ctx, d.x, d.y, (d.r + 6) * pulse, 'rgba(255,255,255,0.85)', 1.8);
      circle(ctx, d.x + d.r + 2, d.y - d.r - 2, 13, '#2ee66b');
      text(ctx, '✓', d.x + d.r + 2, d.y - d.r - 1, 17, '#ffffff');
    } else if (game.mode === 'over') {
      const pulse = 1 + Math.sin(now / 220) * 0.1;
      ring(ctx, d.x, d.y, (d.r + 4) * pulse, '#ffd166', 4);
    }
  }
  if (game.hintId && now < game.hintUntil) {
    const d = scene().diffs.find((v) => v.id === game.hintId);
    if (d) {
      const p = (now % 800) / 800;
      ring(ctx, d.x, d.y, d.r + 10 + p * 26, `rgba(255,209,102,${1 - p})`, 5);
      ring(ctx, d.x, d.y, d.r + 4, '#ffd166', 4);
    }
  }
  ctx.restore();
  fillRR(ctx, x + 14, y + 12, 118, 30, 15, 'rgba(18,14,46,0.72)');
  text(ctx, tag, x + 73, y + 28, 16, '#ffe9b8');
}

function drawHud(now) {
  text(ctx, 'TWINLIGHT', 40, 34, 30, '#ffd166', 'left', 900);
  text(ctx, `${scene().name} · Level ${game.levelIndex + 1} · ${mode().label}`, 40, 66, 19, 'rgba(255,255,255,0.78)', 'left', 600);
  // remaining counter, centre — the number the whole game hangs on
  const total = scene().diffs.length;
  const left = total - game.found.size;
  fillRR(ctx, W / 2 - 190, 14, 380, 62, 31, 'rgba(255,255,255,0.10)');
  ctx.strokeStyle = 'rgba(255,209,102,0.55)';
  ctx.lineWidth = 2;
  rr(ctx, W / 2 - 190, 14, 380, 62, 31);
  ctx.stroke();
  const pipStep = Math.min(30, 230 / total);
  const pipR = Math.min(11, pipStep / 2 - 1.5);
  for (let i = 0; i < total; i++) {
    const px = W / 2 - 158 + i * pipStep;
    if (i < game.found.size) {
      circle(ctx, px, 45, pipR, '#2ee66b');
      text(ctx, '✓', px, 46, pipR + 3, '#ffffff');
    } else {
      ring(ctx, px, 45, pipR, 'rgba(255,255,255,0.65)', 3);
    }
  }
  text(ctx, left === 1 ? '1 LEFT' : `${left} LEFT`, W / 2 + 118, 46, 30, '#ffffff', 'center', 900);
  text(ctx, `SCORE ${game.score}`, W - 40, 34, 26, '#ffffff', 'right', 900);
  if (game.combo >= 2) {
    text(ctx, `COMBO ×${game.combo}`, W - 40, 62, 20, '#7bf1a8', 'right', 800);
    const remain = Math.max(0, Math.min(1, (game.comboDeadline - now) / COMBO_WINDOW_MS));
    fillRR(ctx, W - 180, 76, 140, 8, 4, 'rgba(255,255,255,0.18)');
    fillRR(ctx, W - 180, 76, 140 * remain, 8, 4, remain > 0.35 ? '#7bf1a8' : '#ff8a80');
  } else {
    text(ctx, game.best ? `BEST ${game.best}` : 'find them all!', W - 40, 66, 18, 'rgba(255,255,255,0.6)', 'right', 600);
  }
  // timer bar
  const frac = Math.max(0, game.timeLeft / game.levelDuration);
  fillRR(ctx, 36, 92, W - 72, 14, 7, 'rgba(255,255,255,0.14)');
  const urgent = game.timeLeft <= 10 && game.mode === 'play';
  fillRR(ctx, 36, 92, (W - 72) * frac, 14, 7,
    urgent ? (Math.sin(now / 140) > 0 ? '#ff5252' : '#ff8a80') : '#ffd166');
  text(ctx, `${Math.ceil(game.timeLeft)}s`, W / 2, 99, 15, '#241b4d', 'center', 900);
}

function drawBottomBar(now) {
  if (game.message && now < game.messageUntil) {
    text(ctx, game.message, 40, 652, 22, '#ffe9b8', 'left', 700);
  } else {
    text(ctx, 'Click a difference · H hint · Z zoom lens · P pause · arrows + Enter',
      40, 652, 18, 'rgba(255,255,255,0.55)', 'left', 600);
  }
  button('hint', 636, 624, 126, 54, `💡 Hint ×${game.hintsLeft}`, { size: 19 });
  button('zoom', 770, 624, 118, 54, game.magnifier ? '🔍 1.8×' : '🔍 Off', { size: 19 });
  button('pause', 896, 624, 118, 54, game.paused ? '▶ Resume' : '❚❚ Pause', { size: 19 });
  button('restart', 1022, 624, 118, 54, '↺ Restart', { size: 19 });
  button('mute', 1148, 624, 96, 54, isMuted() ? '🔇 Off' : '🔊 On', { size: 19 });
}

function overlayPanel(w, h) {
  ctx.fillStyle = 'rgba(10,8,32,0.62)';
  ctx.fillRect(0, 0, W, H);
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 40;
  fillRR(ctx, x, y, w, h, 28, '#2a2160');
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,209,102,0.6)';
  ctx.lineWidth = 2.5;
  rr(ctx, x, y, w, h, 28);
  ctx.stroke();
  return { x, y };
}

function drawTitle(now) {
  const { x, y } = overlayPanel(820, 592);
  text(ctx, 'TWINLIGHT', W / 2, y + 62, 68, '#ffd166', 'center', 900);
  text(ctx, 'S P O T   T H E   D I F F E R E N C E', W / 2, y + 112, 24, '#ffffff', 'center', 800);
  text(ctx, 'Two pictures, almost twins. Click every difference before time runs out —', W / 2, y + 152, 20, 'rgba(255,255,255,0.85)', 'center', 600);
  text(ctx, 'hover for the 1.8× zoom lens, chain combos before they fade, clear a scene', W / 2, y + 180, 20, 'rgba(255,255,255,0.85)', 'center', 600);
  text(ctx, 'perfectly for +300. Eight scenes, 5 to 12 differences each.', W / 2, y + 208, 20, 'rgba(255,255,255,0.85)', 'center', 600);
  const row1 = SCENES.slice(0, 4).map((sc) => `${sc.name} · ${sc.diffs.length}`).join('    ');
  const row2 = SCENES.slice(4).map((sc) => `${sc.name} · ${sc.diffs.length}`).join('    ');
  text(ctx, row1, W / 2, y + 244, 16, '#7bf1a8', 'center', 700);
  text(ctx, row2, W / 2, y + 268, 16, '#7bf1a8', 'center', 700);
  // difficulty selector
  const modeInfo = {
    cozy: 'Cozy · 1.5× time · −3s · 0.8× pts',
    classic: 'Classic · −5s · 1× pts',
    expert: 'Expert · 0.75× time · −8s · 1.5× pts',
  };
  Object.keys(MODES).forEach((key, i) => {
    button(`mode-${key}`, x + 36 + i * 252, y + 292, 244, 46, modeInfo[key],
      { size: 14, selected: game.difficulty === key });
  });
  button('start', W / 2 - 170, y + 356, 340, 64, '▶  START CAMPAIGN', { primary: true, size: 27 });
  text(ctx, 'or jump into a scene:', W / 2, y + 448, 18, 'rgba(255,255,255,0.65)', 'center', 600);
  SCENES.forEach((sc, i) => {
    const bx = x + 46 + i * 93;
    const by = y + 468;
    button(`level-${i}`, bx, by, 85, 60, `${i + 1}`, { size: 25, labelDy: -9 });
    const earned = game.starsByLevel[sc.id] || 0;
    for (let k = 0; k < 3; k++) {
      star(ctx, bx + 24 + k * 19, by + 45, 8, k < earned ? '#ffd166' : 'rgba(255,255,255,0.22)');
    }
  });
  if (game.best) text(ctx, `Best campaign score: ${game.best}`, W / 2, y + 556, 18, '#ffd166', 'center', 700);
  void now;
}

function drawClear() {
  const info = game.clearInfo || { stars: 1, timeBonus: 0, perfectBonus: 0, gained: 0 };
  const { y } = overlayPanel(640, 460);
  text(ctx, `${scene().name} cleared!`, W / 2, y + 66, 44, '#ffd166', 'center', 900);
  for (let i = 0; i < 3; i++) {
    star(ctx, W / 2 - 84 + i * 84, y + 140, 36, i < info.stars ? '#ffd166' : 'rgba(255,255,255,0.18)');
  }
  text(ctx, `Differences found   ${scene().diffs.length} / ${scene().diffs.length}`, W / 2, y + 212, 23, '#ffffff', 'center', 700);
  const perfect = info.perfectBonus ? ` · Perfect +${info.perfectBonus}` : '';
  text(ctx, `Time bonus +${info.timeBonus}${perfect} · Mistakes ${game.mistakes} · Hints ${game.hintsUsed}`, W / 2, y + 250, 20, info.perfectBonus ? '#ffd166' : 'rgba(255,255,255,0.85)', 'center', 700);
  text(ctx, `Score ${game.score}`, W / 2, y + 296, 32, '#7bf1a8', 'center', 900);
  button('next', W / 2 - 150, y + 336, 300, 64, `▶  ${SCENES[game.levelIndex + 1].name}`, { primary: true, size: 24 });
  button('title', W / 2 - 90, y + 412, 180, 40, 'Menu', { size: 18 });
}

function drawOver(now) {
  const { y } = overlayPanel(640, 420);
  text(ctx, '⏰ Time’s up!', W / 2, y + 70, 48, '#ff8a80', 'center', 900);
  const left = scene().diffs.length - game.found.size;
  text(ctx, `${left} difference${left === 1 ? '' : 's'} still hiding — they glow gold behind this panel.`, W / 2, y + 130, 21, '#ffffff', 'center', 600);
  text(ctx, `Found ${game.found.size} of ${scene().diffs.length} · Score ${game.score}`, W / 2, y + 176, 24, '#ffe9b8', 'center', 800);
  button('retry', W / 2 - 150, y + 224, 300, 64, '↺  TRY AGAIN', { primary: true, size: 26 });
  button('title', W / 2 - 90, y + 308, 180, 44, 'Menu', { size: 19 });
  void now;
}

function drawWin() {
  const { y } = overlayPanel(700, 500);
  text(ctx, '🏆 Eagle Eyes!', W / 2, y + 72, 54, '#ffd166', 'center', 900);
  text(ctx, `All eight scenes cleared on ${mode().label} — every twin told apart.`, W / 2, y + 128, 23, '#ffffff', 'center', 700);
  const effective = game.score / mode().scoreMul;
  const grade = effective >= 7800 ? 'S' : effective >= 6500 ? 'A' : effective >= 5100 ? 'B' : 'C';
  circle(ctx, W / 2, y + 222, 52, 'rgba(255,209,102,0.16)');
  ring(ctx, W / 2, y + 222, 52, '#ffd166', 4);
  text(ctx, grade, W / 2, y + 224, 62, '#ffd166', 'center', 900);
  text(ctx, `Final score ${game.score}${game.score >= game.best ? ' · new best!' : ` · best ${game.best}`}`, W / 2, y + 306, 28, '#7bf1a8', 'center', 900);
  if (game.clearInfo && game.clearInfo.perfectBonus) {
    text(ctx, `Final scene perfect clear   +${game.clearInfo.perfectBonus}`, W / 2, y + 334, 18, '#ffd166', 'center', 800);
  }
  button('again', W / 2 - 170, y + 352, 340, 64, '▶  PLAY AGAIN', { primary: true, size: 26 });
  button('title', W / 2 - 90, y + 430, 180, 44, 'Menu', { size: 19 });
}

function drawPaused() {
  const { y } = overlayPanel(520, 380);
  text(ctx, 'Paused', W / 2, y + 70, 46, '#ffd166', 'center', 900);
  text(ctx, `${scene().name} · ${scene().diffs.length - game.found.size} left · ${Math.ceil(game.timeLeft)}s on the clock`, W / 2, y + 122, 20, '#ffffff', 'center', 600);
  button('resume', W / 2 - 140, y + 164, 280, 60, '▶  RESUME', { primary: true, size: 25 });
  button('restart', W / 2 - 140, y + 240, 280, 52, '↺ Restart level', { size: 21 });
  button('title', W / 2 - 140, y + 306, 280, 52, 'Menu', { size: 21 });
}

function drawMagnifier(now) {
  if (!game.magnifier || game.mode !== 'play' || game.paused) return;
  if (!game.hover || game.pointerType !== 'mouse') return;
  const panels = [
    { origin: LEFT, alt: new Set() },
    { origin: RIGHT, alt: new Set(scene().diffs.map((d) => d.id)) },
  ];
  const hit = panels.find(({ origin }) => game.hover.x >= origin.x && game.hover.x <= origin.x + PANEL_W
    && game.hover.y >= origin.y && game.hover.y <= origin.y + PANEL_H);
  if (!hit) return;
  const R = 92;
  const zoom = 1.8;
  const hx = game.hover.x;
  const hy = game.hover.y;
  const px = hx - hit.origin.x;
  const py = hy - hit.origin.y;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 22;
  circle(ctx, hx, hy, R, '#1b1440');
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(hx, hy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(hx, hy);
  ctx.scale(zoom, zoom);
  ctx.translate(-px, -py);
  scene().paint(ctx, hit.alt);
  for (const d of scene().diffs) {
    if (game.found.has(d.id)) {
      ring(ctx, d.x, d.y, d.r + 6, '#2ee66b', 4);
      ring(ctx, d.x, d.y, d.r + 6, 'rgba(255,255,255,0.85)', 1.4);
    }
  }
  if (game.hintId && now < game.hintUntil) {
    const d = scene().diffs.find((v) => v.id === game.hintId);
    if (d) ring(ctx, d.x, d.y, d.r + 4, '#ffd166', 3.4);
  }
  ctx.restore();
  ring(ctx, hx, hy, R, '#ffd166', 6);
  ring(ctx, hx, hy, R - 5, 'rgba(255,255,255,0.9)', 2);
  line(ctx, hx + R * 0.72, hy + R * 0.72, hx + R * 0.72 + 42, hy + R * 0.72 + 42, '#8a5a3b', 15);
  line(ctx, hx + R * 0.72, hy + R * 0.72, hx + R * 0.72 + 42, hy + R * 0.72 + 42, '#c98d5a', 7);
  fillRR(ctx, hx - 30, hy + R - 15, 60, 26, 13, 'rgba(18,14,46,0.85)');
  text(ctx, '1.8×', hx, hy + R - 1, 16, '#ffd166', 'center', 900);
  circle(ctx, hx, hy, 3, 'rgba(255,209,102,0.9)');
}

function drawEffects(dt, now) {
  game.particles = game.particles.filter((p) => (p.age += dt) < p.life);
  for (const p of game.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    circle(ctx, p.x, p.y, p.r, p.color);
  }
  game.floaters = game.floaters.filter((f) => (f.age += dt) < f.life);
  for (const f of game.floaters) {
    const a = 1 - f.age / f.life;
    ctx.globalAlpha = a;
    text(ctx, f.str, f.x, f.y - f.age * 46, 27, f.color, 'center', 900);
    ctx.globalAlpha = 1;
  }
  game.misses = game.misses.filter((m) => (m.age += dt) < 0.65);
  for (const m of game.misses) {
    const s = 13;
    line(ctx, m.x - s, m.y - s, m.x + s, m.y + s, '#ff5252', 6);
    line(ctx, m.x + s, m.y - s, m.x - s, m.y + s, '#ff5252', 6);
  }
  if (game.cursor.active && game.mode === 'play' && !game.paused) {
    ring(ctx, game.cursor.x, game.cursor.y, 26, '#ffd166', 4);
    ring(ctx, game.cursor.x, game.cursor.y, 26, 'rgba(255,255,255,0.8)', 1.6);
    line(ctx, game.cursor.x + 18, game.cursor.y + 18, game.cursor.x + 38, game.cursor.y + 38, '#ffd166', 7);
    circle(ctx, game.cursor.x, game.cursor.y, 3, '#ffd166');
  }
  void now;
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  buttons.length = 0;
  if (game.mode === 'play' && !game.paused && !shot) {
    game.timeLeft -= dt;
    const sec = Math.ceil(game.timeLeft);
    if (sec <= 10 && sec >= 1 && sec !== game.lastTickSecond) {
      game.lastTickSecond = sec;
      sfxTick();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      gameOver();
    }
    if (game.combo > 0 && now > game.comboDeadline) {
      game.combo = 0;
      say('Combo faded — find the next one faster!', 2.2);
    }
  }
  drawBackdrop(now);
  const alt = new Set(scene().diffs.map((d) => d.id));
  drawPanel(LEFT, new Set(), 'ORIGINAL', now);
  drawPanel(RIGHT, alt, 'THE TWIN', now);
  // centre divider badge
  circle(ctx, W / 2, LEFT.y + PANEL_H / 2, 30, '#ffd166');
  ring(ctx, W / 2, LEFT.y + PANEL_H / 2, 30, '#ffffff', 3);
  text(ctx, '≠', W / 2, LEFT.y + PANEL_H / 2 + 2, 36, '#241b4d', 'center', 900);
  drawHud(now);
  drawBottomBar(now);
  drawEffects(dt, now);
  drawMagnifier(now);
  if (game.mode === 'title') drawTitle(now);
  else if (game.mode === 'clear') drawClear();
  else if (game.mode === 'over') drawOver(now);
  else if (game.mode === 'win') drawWin();
  else if (game.paused) drawPaused();
  requestAnimationFrame(frame);
}

// ---- input ---------------------------------------------------------------
function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const ox = (rect.width - W * scale) / 2;
  const oy = (rect.height - H * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

canvas.addEventListener('pointermove', (event) => {
  game.hover = toLogical(event);
  game.pointerType = event.pointerType || 'mouse';
});

canvas.addEventListener('pointerleave', () => {
  game.hover = null;
});

canvas.addEventListener('pointerdown', (event) => {
  const p = toLogical(event);
  game.hover = p;
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  if (game.mode !== 'play' || game.paused) return;
  for (const origin of [LEFT, RIGHT]) {
    if (p.x >= origin.x && p.x <= origin.x + PANEL_W && p.y >= origin.y && p.y <= origin.y + PANEL_H) {
      guess(p.x - origin.x, p.y - origin.y, p.x, p.y);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 42 : 16;
  const k = event.key;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(k)) event.preventDefault();
  if (k === 'ArrowLeft') { game.cursor.x -= step; game.cursor.active = true; }
  else if (k === 'ArrowRight') { game.cursor.x += step; game.cursor.active = true; }
  else if (k === 'ArrowUp') { game.cursor.y -= step; game.cursor.active = true; }
  else if (k === 'ArrowDown') { game.cursor.y += step; game.cursor.active = true; }
  else if (k === 'Enter' || k === ' ') {
    if (game.mode === 'title') startLevel(0, false);
    else if (game.mode === 'clear') startLevel(game.levelIndex + 1, true);
    else if (game.mode === 'over') restartLevel();
    else if (game.mode === 'win') startLevel(0, false);
    else if (game.paused) game.paused = false;
    else {
      for (const origin of [LEFT, RIGHT]) {
        const px = game.cursor.x - origin.x;
        const py = game.cursor.y - origin.y;
        if (px >= 0 && px <= PANEL_W && py >= 0 && py <= PANEL_H) {
          guess(px, py, game.cursor.x, game.cursor.y);
          break;
        }
      }
    }
  } else if (k === 'h' || k === 'H') useHint();
  else if (k === 'z' || k === 'Z') {
    game.magnifier = !game.magnifier;
    localStorage.setItem('twinlight-zoom', game.magnifier ? 'on' : 'off');
    say(game.magnifier ? 'Zoom lens on — hover a picture.' : 'Zoom lens off.', 2);
  }
  else if (k === 'p' || k === 'P' || k === 'Escape') {
    if (game.mode === 'play') game.paused = !game.paused;
  } else if (k === 'm' || k === 'M') setMuted(!isMuted());
  else if (k === 'r' || k === 'R') {
    if (game.mode === 'play' || game.mode === 'over') restartLevel();
  }
  game.cursor.x = Math.max(LEFT.x, Math.min(RIGHT.x + PANEL_W, game.cursor.x));
  game.cursor.y = Math.max(LEFT.y, Math.min(LEFT.y + PANEL_H, game.cursor.y));
});

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
}
window.addEventListener('resize', resize);
resize();

if (shot) {
  stageShot(game, shot, startLevel);
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
}
announce('Twinlight. Press Enter or click Start Campaign to play.');
requestAnimationFrame(frame);
