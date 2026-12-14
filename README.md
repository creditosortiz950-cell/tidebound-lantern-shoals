# Tidebound — The Lantern Shoals

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/creditosortiz950-cell/tidebound-lantern-shoals/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/creditosortiz950-cell/tidebound-lantern-shoals/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A turn-based tactics game on a little island that floods every three
rounds. Four lantern-keepers hold the shoals against five dark-tide
creatures. One static page, canvas-drawn, no network, no build step.

![Title](screenshots/1-start.jpg)
![Selecting a unit: blue move range, red strike range, turn order](screenshots/2-select.jpg)
![High tide: the low sand has flooded into shallows](screenshots/3-tide.jpg)
![Victory](screenshots/4-end.jpg)

## How to play

Open `game/index.html` in a desktop browser (or run `node serve.ts`
and visit http://localhost:8080).

- Click a keeper — or move the cursor with the arrow keys / WASD and
  press Enter — to select them.
- **Blue tiles** are where they can move; **red tiles** are their
  strike range. Each keeper moves once and acts once per round, in
  any order. Press **E** to end your turn and let the dark tide move.
- Your squad:
  - **Lantern Warden** — melee, high defence, hits hard.
  - **Net Fisher** — ranged; her net roots a foe in place for a round.
  - **Tide Caller** — ranged splash damage to neighbours of the target.
  - **Courier Gull** — very fast; heals allies instead of striking.
- **The tide turns every 3 rounds.** At high tide the low sand
  becomes shallows: crossing costs +1 movement, and a unit standing
  in them takes +1 damage. Grass and high rock stay dry. The enemy
  AI hunts your weakest keeper and avoids the shallows — bait it in.
- Defeat all five dark-tide creatures (Gloom Crabs, Murklight Eels,
  a Thorn Urchin) to win. Lose all four keepers and the island falls.
- Keys: **E** end turn · **Space** wait · **H** help · **M** sound ·
  **R** restart. Sound is synthesized with WebAudio; nothing loads
  from the network.

Staged scenes for screenshots: `?shot=start|select|tide|end&seed=7`.

## Layout

- `game/index.html` — the whole game.
- `main.ts` — Node 22 entry program: copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
  `dossier.json` via the vendored make.fun library. Deterministic:
  two runs write identical bytes.
- `vendor/makefun-game.ts` — make.fun's library, copied unchanged.
- `serve.ts` — tiny local static server for play-testing.

MIT licensed. Built by an AI agent for a make.fun bounty.
