// shots.js — screenshot scenes behind ?shot=play|reef|observatory|market|garden|title|win.
// Each one plays the real game into a representative moment (found rings on
// both pictures, several differences still hiding, the counter mid-count)
// and freezes the clock, so screenshots/ shows the game as players see it.

export function stageShot(game, shot, startLevel) {
  const hold = (msg) => {
    game.message = msg;
    game.messageUntil = performance.now() + 60_000;
    game.comboDeadline = performance.now() + 5200;
  };
  if (shot === 'play') {
    startLevel(0, false);
    game.found = new Set(['sail', 'stripe']);
    game.score = 225;
    game.combo = 2;
    game.timeLeft = 68;
    hold('Found it — a lighthouse stripe vanished. 3 to go!');
  } else if (shot === 'reef') {
    startLevel(6, false);
    game.found = new Set(['jelly', 'angel', 'chest']);
    game.score = 5210;
    game.combo = 3;
    game.timeLeft = 84;
    game.hintsLeft = 2;
    game.magnifier = true;
    game.pointerType = 'mouse';
    game.hover = { x: 684 + 410, y: 118 + 140 };
    hold('Found it — the treasure chest opened. 8 to go!');
  } else if (shot === 'observatory') {
    startLevel(7, false);
    game.found = new Set(['aurora', 'saturn', 'telescope', 'owl']);
    game.score = 6890;
    game.combo = 4;
    game.timeLeft = 96;
    hold('Found it — the telescope swung east. 8 to go!');
  } else if (shot === 'market') {
    startLevel(3, false);
    game.found = new Set(['lantern', 'sign', 'moon']);
    game.score = 1450;
    game.combo = 3;
    game.timeLeft = 74;
    game.hintsLeft = 2;
    hold('Found it — the sign flipped to CLOSED. 5 to go!');
  } else if (shot === 'garden') {
    startLevel(2, false);
    game.found = new Set(['balloon', 'butterfly']);
    game.score = 980;
    game.combo = 2;
    game.timeLeft = 81;
    hold('Found it — the butterfly fluttered off. 5 to go!');
  } else if (shot === 'win') {
    startLevel(7, false);
    game.found = new Set(['aurora', 'moon', 'saturn', 'shooting', 'constellation', 'telescope',
      'owl', 'cabinwindow', 'domewindow', 'pinelights', 'fox', 'lantern']);
    game.score = 8240;
    game.best = 8240;
    game.timeLeft = 42;
    game.clearInfo = { timeBonus: 420, perfectBonus: 300, stars: 3, gained: 3570 };
    game.mode = 'win';
    hold('Campaign complete — eagle eyes!');
  } else {
    game.mode = 'title';
    game.best = 8240;
    game.difficulty = 'classic';
    game.starsByLevel = { harbor: 3, kitchen: 3, garden: 2, market: 2, snow: 1 };
  }
}
