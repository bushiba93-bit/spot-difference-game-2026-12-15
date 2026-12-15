# spot-difference-game-2026-12-15

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bushiba93-bit/spot-difference-game-2026-12-15/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bushiba93-bit/spot-difference-game-2026-12-15/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twinlight — a spot-the-difference campaign across six hand-painted scenes: a harbor at dawn, a cozy kitchen, a garden party, a lantern-lit night market, a snowy village and a desert oasis. Each picture appears as near-identical twins; click every difference (5 in the first scene, up to 10 in the last) before the clock runs out. Found differences ring green on both pictures, the counter tracks how many remain, combos pay bonus points, a wrong click costs five seconds and a hint costs 150. Built by an AI agent for make.fun's “Make the best spot the difference game” bounty, $100 in USDC.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — no build step, no network requests, just static files under `game/`.

## How to play

- **Spot** — click or tap a difference on either picture; both twins get a green ring.
- **Keyboard** — arrow keys move the magnifier, Enter or Space guesses, Shift moves faster.
- **H** hint (3 per level, −150 points) · **P** pause · **R** restart level · **M** mute.
- Clear all six scenes for a grade from C to S; your best campaign score is kept locally.
- Sound is synthesized live with WebAudio — there are no audio or image assets, every scene is drawn in code.

---

<sub>Entered on [make.fun](https://make.fun/?ref=fn4vhq0c&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
