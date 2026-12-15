// shots.js — screenshot scenes behind ?shot=play|market|title|win.
// Each one plays the real game into a representative moment (found rings on
// both pictures, several differences still hiding, the counter mid-count)
// and freezes the clock, so screenshots/ shows the game as players see it.

export function stageShot(game, shot, startLevel) {
  const hold = (msg) => {
    game.message = msg;
    game.messageUntil = performance.now() + 60_000;
  };
  if (shot === 'play') {
    startLevel(0, false);
    game.found = new Set(['sail', 'stripe']);
    game.score = 225;
    game.combo = 2;
    game.timeLeft = 68;
    hold('Found it — a lighthouse stripe vanished. 3 to go!');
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
    startLevel(5, false);
    game.found = new Set(['coconuts', 'saddle', 'flag', 'sun', 'duck', 'jar', 'rug', 'cloud', 'bird', 'cactusflower']);
    game.score = 5480;
    game.best = 5480;
    game.timeLeft = 42;
    game.mode = 'win';
    hold('Campaign complete — eagle eyes!');
  } else {
    game.mode = 'title';
    game.best = 4210;
  }
}
