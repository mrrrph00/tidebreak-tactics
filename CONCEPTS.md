# Tidebreak Tactics — design notes (ccgs brainstorm / balance / playtest)

## Brainstorm, scored against the judge criteria
1. **Tidebreak Tactics (picked)** — 4 heroes hold a drowned causeway: grid,
   terrain that changes the plan, abilities that combine, exact damage
   preview. Complete tactics loop, positioning depth, readable screenshots.
2. Mech salvage tactics — fun theme, but a salvage economy adds UI the
   screenshots cannot explain at a glance. Rejected: scope.
3. Chess-like duel — readable, but no terrain, no ranges, no enemy force.
   Rejected: fails depth.

## Core loop
Select hero → blue move range (terrain costs) → move → red attack rings →
hover a foe for exact damage/hit/counter preview → strike → End Turn →
enemy AI phase → next round. Clear both maps to win; all heroes down =
defeat.

## Balance check
- Knight 32 HP/10 dmg, Archer 21/8 (range 3), Mage 19/8 + Tempest AoE 6
  (cooldown 3), Cleric 22, heal 11. Enemies 15–38 HP, 6–11 dmg.
  Time-to-kill is 2–3 hits both ways: one mistake hurts, none deletes.
- Forest +2 move cost, defender −20% to be hit. Hill +2 cost, +1 range,
  +2 damage. River blocks. Fort heals 4 at round start.
- Degenerate check: hill-turtling is answered by Hexer range 3 and
  Skirmisher speed 5; kiting by Brute/Warden bulk; heal-stall loses because
  Mend 11 < focused enemy damage and the AI hunts the Cleric; Tempest
  cooldown stops AoE spam. Hit chance is previewed and every miss is
  explained with its roll, so variance never feels unfair.

## Playtest / UX notes
- Move range blue, attack rings red, AoE amber — translucent overlays keep
  the board readable in screenshots.
- Turn order strip (acted = dimmed), round + phase banner, HP bars with
  exact numbers, selected-unit card, battle log.
- Keyboard: arrows/WASD, Enter, Tab, 1, E, Esc. Mouse: click everything.
