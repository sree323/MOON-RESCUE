# Moon Rescue

Moon Rescue is a dependency-free, browser-based 2D lunar rescue game. Pilot Rin across a hazardous moon surface, locate stranded astronauts, and get the crew to safety before the suit-oxygen countdown reaches zero.

## Play locally

The game is a static site; there is no build step or package installation.

1. Open `index.html` in a current desktop browser, or serve this folder with any static HTTP server.
2. Choose **Level 1** or **Level 2**.
3. Use the keyboard controls below. Audio is optional and starts only after selecting **Sound: On**.

## Levels and objectives

- **Level 1 — First Rescue:** Locate and rescue Leena Park. Navigate around rocks and a crater; one oxygen tank is available.
- **Level 2 — Crater Field:** Locate and rescue Leena Park, Nia Velez, and Omar Chen. Jump the marked chasm, use the ramp to reach the elevated ridge, avoid the patrol boulder, and time the moving dust front. One oxygen tank is available.

Each level starts with 180 seconds of suit oxygen. A collected tank adds 45 seconds, up to the original maximum. The oxygen countdown is also the mission timer. Each completed rescue awards 1,000 points; completing all required rescues awards 10 points for each displayed oxygen second remaining.

## Controls

| Action | Control |
| --- | --- |
| Walk | **W/A/S/D** or arrow keys |
| Jump | **Space** |
| Locate the next distress signal | **F** |
| Open or close the survey map | **M** |
| Rescue a located astronaut or collect nearby oxygen | **E** |
| Pause or resume | **Escape** |
| Restart the current level | **R** while paused or on a result screen |

Use the **Level 1** and **Level 2** buttons to start a fresh run of the selected level. Pausing freezes the countdown and moving hazards. Victory and oxygen-depletion screens offer a level restart.

## Browser and performance

- Requires a modern desktop browser with the Canvas 2D API. Web Audio is optional.
- Uses a 1280 × 720 logical game surface, responsive 16:9 layout, and local SVG art.
- No remote runtime libraries, network requests, or third-party game assets are required.
- Canvas backing resolution is capped at 2× device pixel ratio. Canvas rendering is skipped while paused and after a mission result.

## Project files

- `index.html` — accessible page structure, controls, telemetry, and result dialog.
- `game.js` — level data, simulation, rendering, input, scoring, and locally generated audio.
- `styles.css` — responsive layout and overlays.
- `assets/` — lunar background and character/object SVG sprite sheets.
- `GAME_CONCEPT.md` — the complete game concept, design requirements, and implementation history.

## Smoke-test checklist

1. Start Level 1, scan with **F**, approach Leena, and rescue with **E**. Confirm the victory screen, final score, frozen oxygen, and **Play Again** reset.
2. Start Level 2 and jump the marked gap; walking into it without a jump should trigger the fall recovery.
3. Locate and rescue Leena on the lowland, take the ramp to Nia on the ridge, then descend the ramp. Step clear of the patrol boulder's route and go around the lowland rock before approaching Omar.
4. Confirm the boulder blocks movement, the dust front slows movement, and the oxygen pickup refills the countdown once.
5. Pause and resume with **Escape**; confirm oxygen and hazards freeze while paused. Restart with **R**.
6. Confirm oxygen depletion opens the failure screen and **Retry Level** resets oxygen, score, hazards, and rescue progress.
7. Switch levels and confirm the selected level's briefing, target count, terrain, and fresh mission state.
8. Enable and disable sound after a user gesture; confirm the toggle state and that sound is optional.

## Deploy with GitHub Pages

The `.github/workflows/pages.yml` workflow publishes the static game on pushes to `main` and on manual workflow dispatch. On a repository's first Pages deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow stages only the playable HTML, JavaScript, CSS, and `assets/` directory.

For this repository, the expected site address is:

`https://sree323.github.io/MOON-RESCUE/`

GitHub Pages may take a few minutes to publish a successful workflow run. Check the **Actions** tab for deployment status.
