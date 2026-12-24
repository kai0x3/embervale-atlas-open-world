# EMBERVALE ATLAS — 12 Regions, 48 Landmarks, 36 Quests, 24 Routes, 18 Mounts & Vehicles, 144 Discoveries

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/kai0x3/embervale-atlas-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/kai0x3/embervale-atlas-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

An original open world game for the [make.fun best open world game bounty](https://make.fun/bounty/best-open-world-game-20261224-0000).
Cross the lantern-lit valley of Embervale on foot or by sail-cart: follow the
gold route line through **36 quests** across **12 named regions**, discover
**48 landmarks** and **144 discoveries**, travel **24 named routes**, and earn
medals from First Lantern to Keeper of the Atlas.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and visit
http://localhost:8080. No build step, no network: every file is in `game/`.

- **WASD / arrows** walk, **Shift** sprint, **click** set a waypoint
- **F** mount / dismount the Emberfall sail-cart (18 mounts & vehicles in the atlas)
- **E** talk, **M** full atlas map, **Q** quest log, **wheel** zoom
- Swim Glass Lake, ride the Salt Coast road, climb the Cinder Peaks, and light
  the Last Lighthouse to finish the atlas.

## Structure

- `game/src/world-data.js` — 12 regions, 48 landmarks, 36 quests, 24 routes, 144 discoveries
- `game/src/terrain.js` — forests, towns, mountains, river, lake and sea
- `game/src/render-world.js` — ground, roads, landmarks, character, vehicle, route line
- `game/src/render-ui.js` — quest tracker, minimap, atlas, HUD, progression
- `game/src/player.js` / `quests.js` / `audio.js` — movement, quest chain, chimes
- `main.ts` — hands `game/` + `screenshots/` in and writes `dossier.json`

MIT licensed. All names, art and music are original to this entry.
Light every lantern from the First to the Last Lighthouse to complete the atlas.
