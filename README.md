# Second Look — Four Mismatched Postcards

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Aldy1993/second-look-spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Aldy1993/second-look-spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game in four hand-painted (in code) postcards:
The Clockwork Greenhouse (7 differences), Kite Festival over the Rooftops (8),
The Night Train Dining Car (9) and The Reef Post Office (10) — 34 differences
in all, against the clock.

- Click either picture to mark a difference; found ones are ringed and
  numbered on **both** panels, with a big "N TO FIND" counter up top.
- Keyboard play: arrow keys / WASD move a twin crosshair mirrored on both
  pictures, Enter marks, H spends a hint (a pulsing ring, 3 per postcard),
  P pauses, M mutes, R restarts the postcard.
- Wrong clicks cost 5 seconds and break your combo; chained finds score more.
  Clearing a postcard banks a time bonus; the run ends with a rank.
- Every scene is drawn deterministically from code — no images, no network,
  no libraries. Static files under `game/`; open `game/index.html` in a
  desktop browser, or serve locally with `node serve.ts`.

Built for make.fun's "Make the best spot the difference game" bounty
(best-spot-the-difference-game-20261215-0400). MIT licensed.
