# Progress

- [x] Step 0: project, git, screenshot tools, art direction, shared interfaces
- [x] Step 1: waves and ocean
- [x] Step 2: beach and surfer
- [x] Step 3: paddle out, focus mode, hold-downs, drowning, going in
- [x] Step 4: catch and ride, four boards
- [x] Step 5: other surfers, turn order, tension, punches
- [x] Step 6: three looks, sound, menus, quality setting, performance

Still open: how it feels and sounds to a person. Everything was checked by tests, bots, real key presses and pictures; nobody has listened to the sound yet.

## Where to change things

| What | Where |
|---|---|
| Feel: paddling, dives, breath, riding | `src/game/tuning.ts` |
| Boards | `src/surfer/boards.ts` |
| Lineup manners and tempers | `RULES` in `src/lineup/npc-standing.ts` |
| Sound levels | `src/audio/tuning.ts` |
| Colours of night, sunrise, day | `src/view/palettes.ts` |

## Checks

| Command | What it does |
|---|---|
| `npm test` | All rules, waves, boards, lineup, whole sessions (about 45 s) |
| `bash tests/frozen.sh`, then `npx vite preview --outDir node_modules/.frozen --port 5180` | A fixed build for the browser checks below. Set `BASE=http://localhost:5180` |
| `node tests/keys.mjs "seed=1&kind=rip&ft=3&board=fish" name [drown]` | A whole session with real key presses |
| `node tests/menus.mjs` | Menus, pause, settings, memory over several days |
| `node tests/fps.mjs`, `node tests/fps-ride.mjs` | Frame rate in a visible window. Run alone |
| `node tests/tour.mjs "look=night&seed=7&ft=5&board=short" prefix` | A picture of every stage |
| `node tests/ridelook.mjs "look=day&seed=5&ft=4&board=long" prefix` | Close pictures of a ride |
| `node tests/audio-check.mjs [states or events]` | Measures the sound. Needs Python with numpy and scipy |

## Worth knowing

- A wave's cross-section lives twice: `profile.ts` and `profile.glsl.ts`. Change both.
- Boards rest on the water as drawn. Anything that moves the drawn surface belongs in `WaveField.upload`, not in the shader, or boards sink.
- Address options for trying a certain day: `?look=night|sunrise|day&ft=6&kind=rip|shoulder|lull|heavy&seed=3&board=short|fish|fun|long`. Add `&alone` for an empty lineup.

## Camera and menu

- The mouse owns the view (`src/view/camera.ts`). `held` = the player has moved it, so it never turns by itself; `R` (`follow`) puts it back behind the surfer. The one automatic swing left is standing up on a wave (`settle`, 1.3 s). If the browser does not capture the mouse, holding a button and dragging works instead (`src/game/input.ts`).
- The menu's switches (time, wave size, waves, start) are `Choice` in `src/ui/hud.ts`, handled by `hud.onChoice` in `src/main.ts` and remembered in `surf.choice`.
- Checks: `node tests/camera.mjs`, `node tests/camera.mjs lock`, `node tests/camera-ride.mjs`, `node tests/menus.mjs`.
- Waves: Constant (`session.steady`) is for practice: a full-size wave about every 11 s (`STEADY` in `waves.ts`), 3 other surfers, energy at half cost and double recovery (`Game.update`). `In sets` is the real game. Checked by `tests/steady.test.ts`.
