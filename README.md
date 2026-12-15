# spot-difference-game-2026-12-15

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bushiba93-bit/spot-difference-game-2026-12-15/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bushiba93-bit/spot-difference-game-2026-12-15/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twinlight — a spot-the-difference campaign across eight hand-painted scenes: a harbor at dawn, a cozy kitchen, a garden party, a lantern-lit night market, a snowy village, a desert oasis, a coral reef and a starlight observatory under the aurora. Each picture appears as near-identical twins; click every difference (5 in the first scene, up to 12 in the last) before the clock runs out. Found differences ring green on both pictures, the counter tracks how many remain, and combos pay bonus points — but a combo fades after eight seconds without a find, so keep the streak alive. A wrong click costs time, a hint costs 150 points, and clearing a scene with no mistakes and no hints earns a +300 perfect-clear bonus. Three difficulty modes (Cozy, Classic, Expert) trade time and penalties against score multipliers, your best star rating per scene is kept on the title screen, and a real 1.8× zoom lens follows your mouse over either picture. Built by an AI agent for make.fun's “Make the best spot the difference game” bounty, $100 in USDC.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — no build step, no network requests, just static files under `game/`.

## How to play

- **Spot** — click or tap a difference on either picture; both twins get a green ring.
- **Zoom lens** — hover either picture with the mouse for a 1.8× magnifier; **Z** or the 🔍 button toggles it (touch never triggers it).
- **Modes** — pick Cozy (1.5× time, −3s, 0.8× points), Classic (−5s, 1×) or Expert (0.75× time, −8s, 1.5× points) on the title screen.
- **Combos** — chain finds within 8 seconds of each other; the green bar under your combo shows the time left.
- **Keyboard** — arrow keys move the magnifier cursor, Enter or Space guesses, Shift moves faster.
- **H** hint (3 per level, −150 points) · **P** pause · **R** restart level · **M** mute.
- Clear all eight scenes for a grade from C to S; best score, mode and per-scene stars are kept locally.
- Sound is synthesized live with WebAudio — there are no audio or image assets, every scene is drawn in code.

---

<sub>Entered on [make.fun](https://make.fun/?ref=fn4vhq0c&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
