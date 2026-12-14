# Tidebreak Tactics — turn-based tactics on a drowned causeway

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/mrrrph00/tidebreak-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/mrrrph00/tidebreak-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A complete turn-based tactics game in static files. No network, no build.
Four heroes — Tide Knight, Reef Archer, Storm Mage, Lantern Cleric — hold an
11×8 grid against an AI enemy force across **2 campaign maps** (The Drowned
Causeway, Lantern Reef). Clear a map to advance; lose every hero and the tide
takes the road.

- **Terrain that changes the plan** — forest is cover (−20% to be hit, move
  cost 2), hills give +1 range and +2 damage, rivers block, forts heal 4 HP
  a round. Blue tiles are moves, red rings are targets, amber is Tempest's
  3×3 — overlays stay translucent, board readable.
- **Damage preview before you commit** — hover an enemy for exact damage,
  hit chance, lethal check, and the counterattack you would take. Every
  miss is explained in the battle log ("forest cover, 70% hit, rolled 84").
- **Flanking and danger zone** — strike from opposite an ally for +3 damage and +10% hit; every tile the enemy can reach and hit next phase is tinted red, so positioning is a visible decision.
- **Hand-drawn unit sprites** — hooded heroes and foes with class weapons (shield, bow, staff orb, lantern), pine forests, animated river waves, lantern-lit forts, name plates and HP bars.
- **Abilities that combine** — Knight Bulwark (half damage), Archer Piercing
  Shot (ignores cover), Mage Tempest (6 dmg AoE, cooldown 3), Cleric Mend
  (heal 11).
- **Enemy AI with habits** — foes pathfind over terrain costs, finish
  wounded heroes, hunt the Cleric first, and prefer cover and high ground.
  Their phase resolves unit by unit with floating damage and a log line for
  every action.
- **Turn order strip, HP bars with exact numbers, selected-unit card,
  round/phase banner** — the whole battle state at a glance.
- **Keyboard + mouse** — click everything, or arrows/WASD cursor, Enter
  confirm, Tab next hero, 1 ability, E end turn, Esc cancel.

Play: open `game/index.html` in a desktop browser. Entry: `node main.ts`
copies game + screenshots to `out/` and writes the judge's dossier.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
