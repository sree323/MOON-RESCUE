# Moon Rescue — Phase 1: Game Concept and Planning

## 1. Game at a glance

- **Genre:** 2D top-down exploration and rescue adventure
- **Setting:** A lunar research region after a catastrophic dust storm
- **Player:** The pilot of a small search-and-rescue rover
- **Audience:** Players who enjoy exploration, light resource management, and mission-based challenges
- **Core experience:** Search dangerous lunar terrain, help stranded crew members, and bring everyone safely back to base
- **Mode:** Single-player

## 2. High concept

In **Moon Rescue**, the player pilots a rescue rover across the Moon after a dust storm disables several research outposts. The storm has cut communications, damaged equipment, and scattered the crew. Players follow distress signals, navigate hazardous terrain, stabilize survivors, and make difficult decisions about limited oxygen, battery power, and cargo space.

The focus is on thoughtful preparation and safe, satisfying rescues rather than combat. Every trip away from base is a balance between how many people and supplies the rover can carry and how much time and power remain.

## 3. Storyline

The year is 2089. During a crewed expedition near the Moon's south pole, the *Asteria* mission lander suffers a catastrophic engine failure while transporting astronauts between the Selene Research Station and a nearby survey site. The lander crashes, its emergency ascent vehicle is damaged, and the impact scatters the crew across the surrounding terrain. A dust storm then disrupts communications and damages the station's surface systems.

The player is **Rin Okafor**, Selene Station's rescue rover pilot. Rin takes the compact *Wayfinder* out from the station to locate the survivors. Each astronaut has a limited oxygen reserve in their suit, and some are sheltering in damaged equipment that cannot keep them safe indefinitely. The station AI, **MIRA**, can relay partial coordinates, but the damaged network means Rin must search, choose routes, and decide who to reach first.

Rin's immediate goal is to find the stranded astronauts and bring them to a functioning safe habitat before their oxygen runs out. Along the way, Rin recovers the lander's emergency beacon and repairs communication relays to locate the remaining crew. The final rescue reaches the crash site as the last distress signals fade.

The ending reflects how many astronauts were rescued and whether Rin restored the beacon and station systems in time.

## 4. Player goals and objectives

### Main objective

Locate and rescue the stranded astronauts before their suit oxygen runs out; restore the emergency beacon to help find the remaining crew.

### Mission objectives

Each mission presents a clear primary objective and optional objectives:

- **Primary:** Locate and return the named survivor or survivors to a safe habitat.
- **Support:** Restore a relay, deliver medical supplies, or repair a route obstruction.
- **Optional:** Retrieve research samples or spare parts, rescue an additional crew member, or complete the mission with extra supplies remaining.

### Long-term progression

- Unlock new map areas as communications and routes are restored.
- Earn parts and supplies for completing missions and optional objectives.
- Improve the rover between missions, choosing upgrades such as a larger battery, stronger suspension, a better scanner, or an additional passenger seat.
- Keep track of rescued crew, recovered equipment, and station condition in the mission log.

## 5. Core gameplay loop

1. **Prepare at base:** Review the mission briefing, choose rover upgrades, and load supplies.
2. **Travel:** Drive to the search area while watching the map, terrain, battery, and oxygen reserves.
3. **Search:** Scan for distress signals, inspect landmarks, and choose a safe route.
4. **Assist:** Reach the survivor, clear hazards if needed, and provide medical or repair supplies.
5. **Rescue:** Escort the survivor to the rover or a nearby safe shelter.
6. **Return:** Bring rescued crew and recovered supplies back to base before resources run out.
7. **Review:** Receive a mission result, update the crew roster, and prepare for the next mission.

## 6. Gameplay rules

### Movement and terrain

- The rover moves in four directions on a top-down map.
- Open ground is easiest to cross. Craters, rocks, slopes, and damaged structures slow or block movement.
- The scanner locates the nearest unknown distress signal, reports its bearing and approximate distance, and reveals it on the survey map.
- A collision with a major obstacle stops the rover. Repeated impacts damage it and can force an early return.

### Resources

- **Battery:** Powers movement, scanning, and repairs. It recharges at base and at designated charging points.
- **Oxygen:** Represents the safe operating time available for the pilot and rescued passengers outside a habitat. It decreases while away from safety.
- **Medical supplies:** Needed to stabilize some survivors before they can travel.
- **Cargo space:** Limits how many passengers and supply crates the rover can carry at one time.
- Resources are replenished at base. Mission pickups are limited and should be used deliberately.

### Survivors

- A survivor must be located and approached before the player can interact with them.
- Injured survivors must be stabilized with a medical kit before boarding.
- Each stranded survivor has an oxygen reserve that continues to run down while they await rescue. The mission HUD and radio updates communicate urgency; reaching a survivor sooner preserves their chance of survival.
- Survivors can ride in the rover or wait at a marked safe shelter if the rover is full.
- A survivor left in an unsafe location remains at risk; the mission briefing identifies urgent cases.
- Mission success requires bringing every required survivor to the station or an explicitly designated safe habitat.

### Mission outcomes

- **Success:** Complete all primary objectives and return required survivors safely.
- **Partial success:** Return to base without completing every optional objective, or secure some survivors while others remain for a later attempt.
- **Failure:** The rover is disabled, the pilot's oxygen runs out, or a required survivor's oxygen reserve expires before rescue. The mission ends and can be retried; rescued crew are not permanently removed from the story.
- Optional objectives improve the mission rating and provide extra upgrade parts, but are not required to continue.

## 7. Player controls

The initial control scheme uses a keyboard and should be remappable if controller support is added later.

| Action | Keyboard |
| --- | --- |
| Walk up / down / left / right | **W / S / A / D** or **Arrow keys** |
| Assist or collect nearby oxygen tank | **E** |
| Jump | **Space** |
| Use scanner | **F** |
| Open map and objectives | **M** |
| Pause | **Esc** |

The rover stops when no movement key is held. Interaction prompts appear when the player is close enough to a survivor, console, supply crate, or charging point.

## 8. Rescue mission: “Shackleton Outpost”

### Briefing

A storm has damaged the Shackleton Outpost's power system. Technician **Leena Park** is sheltering nearby with a sprained leg, while two researchers are waiting at an emergency beacon farther along a crater ridge. The outpost's short-range relay is still transmitting, but its signal is fading.

### Primary objectives

1. Reach Shackleton Outpost.
2. Find Leena and stabilize her with a medical kit.
3. Rescue the two researchers at the crater-ridge beacon.
4. Return all three survivors to Selene Station.

### Optional objectives

- Repair the outpost relay to improve scanner range for later missions.
- Recover a spare battery pack from the outpost storage room.
- Return with the rover above half battery.

### Mission flow

1. **Load out:** The player chooses whether to bring an extra medical kit or cargo capacity for the spare battery.
2. **Navigate:** The scanner points toward the outpost, while crater edges and loose rocks create route choices.
3. **First rescue:** Leena needs treatment before boarding. The player can use a kit immediately or search the outpost for a replacement.
4. **Relay decision:** Repairing the relay costs time and battery but reveals the beacon route more clearly.
5. **Second pickup:** The two researchers share one beacon shelter. Their combined passenger count may require the player to use the rover's full capacity.
6. **Return:** The player chooses a direct, rough route or a longer, safer route back to the station.
7. **Debrief:** The station roster and available upgrade parts update according to completed objectives.

### Mission completion

The mission is complete when all three survivors reach Selene Station. Optional objectives affect the reward but do not change the primary success condition.

## 9. Initial content scope

The first playable version should include:

- One controllable rover and one lunar map area.
- A base, one damaged outpost, one safe shelter, and a return route.
- One scanner interaction, one repair interaction, and one survivor-assistance interaction.
- Battery and oxygen indicators, a simple map, objective markers, and mission success/failure screens.
- The “Shackleton Outpost” mission as a complete start-to-finish playable loop.

Additional missions, upgrades, story branches, and controller support can be planned after this core rescue loop is playable and tested.

## 10. Phase 1 planning decisions

- Keep the experience focused on rescue, navigation, and resource decisions; do not add combat to the initial scope.
- Make mission failure recoverable so players can retry without losing story progress permanently.
- Teach controls and resource use in the first mission before introducing more dangerous terrain.
- Ensure every required survivor can be rescued with the supplies and capacity available in the mission.
- Build the first mission as a small vertical slice to validate movement, scanning, interaction, rescue, and return-to-base gameplay before expanding the campaign.

## 11. Phase 2: Technical and production requirements

These are proposed targets for the first playable browser version. Confirm them against the selected browser versions and test hardware before release.

### Target platform and display

- **Initial platform:** Desktop/laptop web browsers on 64-bit Windows 10 or 11.
- **Supported browsers:** Current stable Chrome, Edge, and Firefox versions.
- **Display orientation:** Landscape, 16:9.
- **Design resolution:** 1280 × 720 logical pixels.
- **Reference resolution:** 1920 × 1080.
- **Scaling:** Size the game canvas responsively, preserve the 16:9 play area, and scale UI cleanly at larger resolutions without cropping objectives on smaller displays.
- **Input:** Keyboard; mouse may be used for menus. Gamepad support is a later milestone.
- **Presentation:** Run in a browser tab; provide an in-game fullscreen option where supported.

### Recommended software and programming tools

- **Core technology:** HTML for the page and accessible controls, CSS for menus and interface styling, and JavaScript ES modules for game logic.
- **Rendering:** HTML Canvas 2D API for the lunar world, rover, survivors, effects, and world-space markers. Use `requestAnimationFrame` for the render loop.
- **Code editor:** Visual Studio Code with built-in JavaScript and HTML/CSS support.
- **Testing and debugging:** Browser developer tools for console errors, performance profiling, responsive layout checks, and accessibility inspection.
- **Version control:** Git, with source assets and project files tracked and generated build files excluded where appropriate.
- **2D art:** Krita for painted/illustrated assets; Aseprite is an optional alternative if the art direction changes to pixel art.
- **Audio editing:** Audacity for trimming and preparing sound effects and music.
- **Asset pipeline:** Keep editable source art/audio separate from browser-ready exports. Use PNG for raster graphics, SVG for scalable interface art, and OGG for compressed audio.

### Development hardware

Recommended minimum workstation for building and testing the initial game:

- 64-bit, four-core processor.
- 8 GB RAM.
- Integrated graphics capable of hardware-accelerating a modern web browser.
- 5 GB of free storage for the project, editor, and imported assets.
- 1280 × 720 display.

An SSD and 16 GB RAM are recommended for a smoother editor and asset workflow.

### Player hardware requirements

**Minimum target**

- 64-bit dual-core processor.
- 4 GB RAM.
- Integrated graphics capable of hardware-accelerating a supported browser.
- 1 GB free storage.
- 1280 × 720 display.
- Windows 10 64-bit.

**Recommended target**

- 64-bit quad-core processor.
- 8 GB RAM.
- Integrated graphics or entry-level dedicated graphics capable of hardware-accelerating a supported browser.
- 1 GB free storage.
- 1920 × 1080 display.
- Windows 10 or 11 64-bit.

These targets are provisional and must be validated in supported browsers on representative minimum-spec hardware.

### Required game assets

- **Environment:** Lunar ground tiles, crater edges, rocks, slopes, outpost interiors/exteriors, station/base, shelters, beacon, and charging points.
- **Gameplay objects:** Rescue rover, scanner/relay consoles, medical kits, battery packs, repair parts, and mission markers.
- **Characters:** Pilot portrait or avatar, survivor sprites, and distinct visual states for waiting, injured, stabilized, and rescued crew.
- **Effects:** Scanner pulse, distress beacon signal, dust/storm visibility effect, repair feedback, and clear success/failure feedback.
- **Interface:** Main menu, mission briefing, map, objective tracker, battery and oxygen indicators, passenger/cargo status, interaction prompts, pause menu, and debrief screen.
- **Audio:** Rover movement, scanner, interaction, repair, alert cues, interface feedback, ambient lunar/outpost audio, and a restrained music track.
- **Text and fonts:** Readable interface font with a license permitting distribution; provide all required font license notices.

### Asset conventions

- Use a consistent, readable 2D illustrated style with strong contrast between traversable ground, hazards, interactable objects, and objective markers.
- Use a **64 × 64 pixel tile grid** as the initial map-authoring unit. Characters and the rover may span multiple tiles.
- Export sprites and tile art as transparent PNGs; group related images into atlases when supported by the engine.
- Export sound effects and music as OGG, keeping source recordings/projects in the editable asset folder.
- Use descriptive, lowercase names with underscores (for example, `rover_idle.png` and `scanner_ping.ogg`).
- Track the source, author, and usage license for every externally sourced asset. Do not ship unlicensed placeholder art or audio.

### Performance and quality targets

- Target **60 frames per second** at 1280 × 720 on recommended hardware.
- Maintain at least **30 frames per second** at 1280 × 720 on minimum target hardware during the busiest planned scene.
- Keep gameplay input responsive, with no sustained frame-time spikes during rover movement, scanning, or mission interactions.
- Keep the initial downloadable game below **100 MB** and load the first playable mission within **10 seconds** on minimum target hardware.
- Avoid unnecessary full-screen effects and continuously active processing; profile the production browser build, not only during development.
- Test windowed and fullscreen modes at 1280 × 720 and 1920 × 1080, including UI readability and aspect-ratio behavior.

### Phase 2 acceptance checks

- The game runs in current stable Chrome, Edge, and Firefox without requiring an engine runtime or browser extension.
- The game can be served as a static website and launches from a clean browser session.
- The first mission runs at the minimum frame-rate target on minimum-spec hardware.
- All required art, audio, and fonts have documented sources and distribution rights.
- Controls, HUD, map, and mission prompts remain readable at both target resolutions.

## 12. Phase 3: Storyline and narrative structure

### Story premise

After an accident destroys the *Asteria* lander's ability to return to the station, its astronauts are scattered across the Moon. Their suit oxygen is limited, the storm is weakening communications, and the player must pilot the *Wayfinder* to find and rescue them before their reserves run out.

### Main characters

- **Rin Okafor — Player character:** Selene Station's trained rescue rover pilot. Rin must make fast, careful decisions under pressure.
- **Commander Nia Velez — Mission commander:** Coordinates the crew after the crash and helps identify who is still alive.
- **Dr. Leena Park — Systems engineer:** Injured near the damaged outpost; can help restore the emergency beacon once rescued.
- **MIRA — Station AI:** Provides incomplete maps, suit telemetry, and radio guidance as station relays fail.

### Narrative progression

1. **The accident:** An opening sequence shows the *Asteria* lander's engine failure, crash, and crew separation. Rin receives the first fragmented distress call at Selene Station.
2. **First signal:** Rin launches in the *Wayfinder* and rescues the nearest astronaut, learning to scan, navigate hazards, and monitor oxygen warnings.
3. **Fading telemetry:** MIRA detects several weak suit signals. The player chooses routes and rescue order based on distance, terrain, and remaining oxygen.
4. **Beacon recovery:** Rin reaches the damaged outpost, rescues Leena, and repairs the emergency beacon. The repaired beacon reveals the crash site's remaining survivors.
5. **Final extraction:** Rin drives to the crash site through worsening conditions and brings the remaining astronauts to a safe habitat before their oxygen reserves expire.
6. **Resolution:** The crew reunites at Selene Station. The ending varies with the number of astronauts rescued and whether the beacon and station systems were restored.

### Narrative and gameplay rules

- Oxygen countdowns should create urgency without hiding information: show each known survivor's status and provide clear radio or HUD warnings as reserves become critical.
- Rescue order is a meaningful player choice. Short routes may be hazardous; safer routes may cost precious time.
- A survivor's oxygen timer pauses once they reach a functioning safe habitat. Boarding the rover alone does not stop the timer unless the rover's life-support system is active.
- The player receives enough information and resources to save all required astronauts on a successful run; optional rescues and repairs add challenge but do not make the main outcome unfair.
- If an astronaut's oxygen expires, record the consequence in the mission result and allow a retry, preserving the game's hopeful rescue focus.

## 13. Phase 4: Moon environment design

### Visual direction

Create a clear, stylized lunar landscape that feels isolated and dangerous while keeping rescue targets, routes, and hazards easy to read. The playable view remains top-down. Distant ridgelines and the blackness of space provide visual depth around the traversable surface without turning the level into a side-view platform.

### Environment layers

1. **Outer-space backdrop:** A near-black navy background with sparse, small stars. Keep stars subtle and mostly fixed so they do not compete with gameplay.
2. **Distant lunar mountains:** Broad, muted gray-blue ridges near the edges of the playable terrain. Use soft silhouettes and low contrast to suggest distance; these are background scenery and not collision geometry.
3. **Lunar surface:** A dark charcoal-gray base with restrained variation in tone, scattered dust texture, and patches of lighter regolith. Keep surface contrast low enough that characters and interactable objects stand out.
4. **Terrain and hazards:** Craters, crater rims, boulders, ridges, and broken ground drawn with consistent light direction. Clearly distinguish walkable slopes from impassable steep crater walls.
5. **Mission objects:** Station structures, shelters, the crashed lander, beacon, relay, and supply caches use recognizable shapes and brighter accent colors.
6. **Gameplay overlays:** Scanner pulses, distress indicators, route cues, interaction prompts, and oxygen warnings render above the world and remain legible during movement.

### Surface features and readability

- **Craters:** Use nested elliptical or irregular rings, a lighter raised rim, and a darker interior to communicate depth. Mark impassable rims consistently; reserve shallow crater paths for traversable routes.
- **Mountains and ridges:** Use layered, angular silhouettes with restrained highlights. Treat distant ranges as decoration and mark only nearby ridge sections as gameplay obstacles.
- **Rocks and dust:** Scatter small rocks and subtle regolith patches to break up empty ground, but keep the main route visually uncluttered.
- **Stars and space:** Use a dark backdrop with sparse points of light and occasional distant celestial features. Avoid bright nebulae or busy star fields that reduce contrast with the HUD.
- **Lighting:** Use a single consistent light direction for shadows. Avoid realistic atmospheric haze on the exposed surface; reserve dust visibility effects for storm events.
- **Color cues:** Keep the moon mostly neutral gray. Use a limited, consistent accent palette for friendly/safe locations, hazards, and urgent distress signals; never communicate critical state by color alone.

### Canvas implementation guidance

- Draw the space and distant mountain layers first, then the surface, terrain, structures, characters, and finally the HUD/interaction overlays.
- Use a world coordinate system and camera transform for rover movement; keep the HUD in screen coordinates so it stays fixed while the world scrolls.
- Build reusable Canvas drawing functions or sprite assets for craters, rocks, ridges, and structures so visual style and collision footprints remain consistent.
- Keep visual decoration separate from collision data: background mountains and stars never block movement, while crater rims and large boulders use explicit collision shapes.
- Scale the canvas for device pixel ratio while maintaining the 1280 × 720 logical design space; test text and HUD sharpness at both 720p and 1080p.
- Keep stars and distant scenery static or use restrained parallax. Do not animate every surface detail; prioritize smooth rover movement and readable rescue signals.

### Phase 4 acceptance checks

- The player can distinguish open ground, crater hazards, ridges, safe habitats, and rescue objectives at a glance.
- Background mountains and stars add depth without obscuring the rover, survivors, or mission markers.
- The lunar scene reads correctly at 1280 × 720 and 1920 × 1080, with the HUD fixed and legible.
- The scene maintains the Phase 2 frame-rate target in each supported browser on minimum target hardware.

## 14. Phase 5: 2D graphic design and starter assets

The first art pass uses a clean, vector-based illustrated style so assets remain sharp at different canvas sizes. A starter background and transparent sprite atlas are included in the project:

- [moon_rescue_background.svg](assets/moon_rescue_background.svg) — 1280 × 720 landscape backdrop with stars, distant ridges, and lunar ground.
- [moon_rescue_sprite_sheet.svg](assets/moon_rescue_sprite_sheet.svg) — transparent 1024 × 512 atlas, arranged as eight columns by four rows of 128 × 128 cells.

### Sprite atlas layout

Atlas coordinates are measured from the top-left in 128-pixel cells. The table uses one-based row and column numbers. For Canvas `drawImage`, crop a cell at `((column - 1) × 128, (row - 1) × 128)` with a source size of `128 × 128`. Empty cells are reserved for later assets.

| Row | Column | Sprite | Use |
| --- | ---: | --- | --- |
| 1 | 1 | Rover | Player vehicle |
| 1 | 2 | Astronaut | Standard crew member |
| 1 | 3 | Injured astronaut | Survivor needing medical assistance |
| 1 | 4 | Oxygen tank | Portable oxygen supply |
| 1 | 5 | Safe platform | Marked landing / shelter approach pad |
| 1 | 6 | Habitat | Safe shelter and mission destination |
| 1 | 7 | Distress beacon | Survivor signal and mission marker |
| 1 | 8 | Relay | Repairable communications equipment |
| 2 | 1 | Medical kit | Stabilize an injured survivor |
| 2 | 2 | Battery pack | Rover energy pickup |
| 2 | 3 | Supply crate | Recoverable mission cargo |
| 2 | 4 | Small rock | Surface decoration / minor obstacle |
| 2 | 5 | Boulder | Large movement obstacle |
| 2 | 6 | Crater | Terrain hazard |
| 2 | 7 | Crater crossing | Traversable route through rough ground |
| 2 | 8 | Oxygen warning | Urgent survivor status indicator |
| 3 | 1 | Scanner pulse | Search feedback effect |
| 3 | 2 | Repair sparks | Repair interaction feedback |
| 3 | 3 | Rescue marker | Objective waypoint |
| 3 | 4–8 | Reserved | Future rover, crew, terrain, or effect variants |
| 4 | 1–8 | Reserved | Future animation frames and additional objects |

### Asset design rules

- Keep object silhouettes recognizable at small display sizes; use a clear outline and limited highlights rather than fine surface detail.
- Use consistent top-left lighting and soft, short shadows to match the environment illustration.
- Keep sprites on transparent backgrounds. Do not bake labels, controls, or objective text into game art.
- Give astronauts distinct helmet, suit, and posture silhouettes. Injury and low-oxygen states must remain identifiable without color alone.
- Treat the safe platform as a visual marker, not automatically as a collision object. Define collision geometry separately in game data.
- Use the crater and crossing as distinct assets: the crater communicates danger, while the crossing shows the approved traversable path.
- Use accent colors consistently: cool cyan for safe/interactive equipment, warm amber for supplies and caution, and red for urgent oxygen warnings.
- Create additional animation frames as separate atlas cells, keeping the same 128 × 128 cell size and anchor point for each object.

### Canvas integration

- Load the SVG atlas and background as image resources, then draw them with the Canvas 2D `drawImage` source-rectangle form.
- Use the atlas table as the crop-coordinate reference; scale the 128 × 128 source art to the chosen world-space size.
- Keep sprite art, object position, interaction range, and collision shape as separate data so art changes do not silently alter gameplay.
- Render the background first, world objects next, and HUD/oxygen warnings last. Keep the oxygen warning visible above all world art.
- Verify that the vector assets render correctly in each supported browser and remain crisp at 1280 × 720 and 1920 × 1080.

### Phase 5 acceptance checks

- The background includes the requested lunar surface, mountain ridges, stars, and outer-space backdrop.
- The atlas contains recognizable rover, astronaut, oxygen, platform, obstacle, and mission-object sprites on transparent cells.
- Sprite crop coordinates match the documented 128 × 128 grid with no neighboring-cell artwork in a crop.
- Key objects and survivor states remain distinguishable at their in-game display size.
- Background and sprite assets load without external network dependencies.

## 15. Phase 6: Main astronaut character and animation

### Character design

The playable astronaut is **Rin Okafor**, the rescue pilot. Rin wears a light-gray EVA suit with dark joint panels, a teal-blue reflective visor, a compact oxygen backpack, gloves, and reinforced boots. A small amber station insignia and a cyan suit-status light distinguish Rin from rescued crew. Keep the suit silhouette readable at small sizes and avoid tiny details that disappear when scaled.

The initial character art is [rin_character_sheet.svg](assets/rin_character_sheet.svg), a transparent **640 × 512** SVG atlas with a **5 × 4** grid of **128 × 128** cells. Rows show facing down, left, right, and up; the first column is the idle pose and the next four columns contain the walk cycle. The suit shape and equipment remain consistent in every frame and direction.

### On-foot gameplay

Phase 6 adds short on-foot excursions to the existing rover gameplay. Rin can leave the rover to assist a survivor, use a relay, collect nearby supplies, or board a safe habitat. The rover remains the primary way to cross long distances.

- Use the existing movement keys for on-foot travel; normalize diagonal input so diagonal movement is not faster.
- Use **E** contextually to enter/exit the rover or interact with a nearby survivor, habitat, or mission object.
- Keep the last movement direction when Rin stops so the idle pose faces the direction of travel.
- Suit oxygen continues to decrease while Rin is outside a life-supporting rover or safe habitat. Display the reserve clearly and warn before it becomes critical.
- Prevent disembarking when the rover is moving or when there is no safe, reachable ground beside it.

### Movement and animation behavior

- Use four-direction movement: up, down, left, and right. Diagonal movement selects the closest facing direction while preserving normalized movement speed.
- Play the four-frame directional walk cycle only while movement input is active; use the first atlas column as a stable idle pose when stationary.
- Advance walk frames at approximately **8 frames per second**, using elapsed time rather than frame count so animation speed is consistent across performance levels.
- Keep Rin's body centered in every 128 × 128 cell so the sprite does not jump while the animation changes.
- Use a small, restrained vertical bob during walking; do not make idle breathing or suit lights distract from oxygen and rescue indicators.
- Flip or rotate art only if the result keeps the visor, backpack, insignia, and lighting visually coherent. Prefer the authored directional rows.
- Use the same movement and interaction behavior in all missions; animation must not change collision size or rescue timing.

### Canvas implementation

- Crop the character atlas with `((column - 1) × 128, (row - 1) × 128)` source coordinates and a `128 × 128` source size.
- Update position from elapsed time and input; choose animation row from facing direction and animation column from the walk-cycle timer.
- Keep the collision footprint smaller than the full sprite, centered around Rin's boots/body, so transparent padding does not catch on terrain.
- Draw Rin above ground and below HUD/oxygen warnings. Render the rover and other world objects according to their scene depth.
- Keep on-foot movement responsive and pause movement/animation consistently when the game is paused.

### Phase 6 acceptance checks

- Rin's silhouette clearly reads as an astronaut with a helmet, oxygen backpack, gloves, and boots.
- The sprite sheet has four directions, a stable idle pose, and four visibly distinct walk poses per direction, with consistent anchors and transparent padding.
- Movement works in all four directions; diagonal input is normalized and the idle pose matches the last facing direction.
- Entering/exiting the rover and interacting on foot use clear contextual prompts and do not bypass oxygen rules.
- The sprite remains crisp and readable at the game's 720p and 1080p design targets in supported browsers.

## 16. Phase 7: Keyboard controls and rescue interaction

The browser prototype is available from [index.html](index.html), with input and Canvas gameplay in [game.js](game.js) and presentation in [styles.css](styles.css). It uses the project SVG assets and needs no external libraries.

### Implemented controls

- **W / A / S / D** or **Arrow keys:** Walk Rin in four directions. Diagonal movement is normalized so it does not increase speed.
- **Space:** Jump. The hop is animated with a ground shadow and lets Rin clear small rocks and marked gaps; large boulders remain impassable.
- **F:** Scan to reveal the nearest unknown distress signal and get a bearing/distance report.
- **M:** Open the survey map to see Rin, terrain, and located survivors.
- **E:** Rescue the closest astronaut within interaction range, or collect a nearby oxygen tank when no survivor is in range.
- **Esc:** Pause and resume the field test.

### Rescue interaction behavior

- Level 1 has one required rescue: injured astronaut Leena Park. Scanning reveals her location and proximity marker.
- Rescuing a nearby target plays a short rescue animation, then marks them safe, updates the rescue counter, and announces the remaining crew count.
- Rescuing all targets displays the return-to-station objective.
- The Canvas and keyboard help text expose the controls; status messages are also announced through an accessible live region.

### Phase 7 acceptance checks

- Keyboard movement works in all four directions and does not scroll the page when using arrows or Space.
- Space triggers a jump once per key press; holding it does not repeatedly trigger jumps.
- Jumping clears small rocks but does not allow passage through large boulders.
- F locates the next signal; M shows discovered targets; E rescues only a nearby, located target or collects a nearby oxygen tank.
- Escape visibly pauses and resumes gameplay; all required SVG assets load without external network access.

## 17. Phase 8: Character and rescue animations

Phase 8 adds visible state changes for standing, walking, jumping, falling, and rescuing, using Rin's existing directional sprite sheet and Canvas effects.

### Animation states

- **Standing:** Show the directional idle pose with subtle breathing and a low-intensity suit-status light pulse.
- **Walking:** Cycle the four directional walk frames at the Phase 6 frame rate, with a small body bob that does not alter collision size.
- **Jumping:** Move Rin through a short low-gravity hop with a changing ground shadow. A jump can clear small rocks and marked gaps, but does not cross large boulders or make crater interiors safe.
- **Falling:** Enter the falling state when Rin steps into the marked inner crater area. Animate Rin sinking and fading while the shadow and fall indicator change; after the short fall, return Rin to the last safe position and show a route warning.
- **Rescuing:** On **E** near a survivor, pause Rin's movement, face the survivor, and show a cyan rescue tether and expanding ring while the survivor floats toward Rin. Mark the astronaut safe only when the animation finishes.

### Animation and state rules

- The states are mutually exclusive and updated from elapsed time, not render-frame count.
- Pause freezes movement and every animation timer. Resume continues from the same state and position.
- Animations are feedback only: they do not increase movement speed, enlarge the interaction radius, or change obstacle collision.
- Falling has a clear visible and text warning. A recovery returns Rin to the last safe location and does not erase rescues already completed.
- A survivor being rescued cannot be targeted a second time; the HUD count increments only after the rescue animation completes.

### Phase 8 acceptance checks

- Standing has visible but restrained idle motion; walking cycles through the directional walk frames.
- Jumping shows an arc and ground shadow, and remains distinct from the falling state.
- Entering the crater hazard plays the fall animation and returns Rin to the last safe position.
- A nearby rescue plays the full tether/float effect before the rescued count changes.
- Pause freezes and resume continues each animation without skipping directly to its completion.

## 18. Phase 9: Playable lunar surface and elevation

Level 1 uses a flat lowland route so new players can learn movement, scanning, and rescue before later levels introduce elevation and chasms.

### Surface layout

- **Lowland:** A single open route from the landing area to Leena's rescue site.
- **Static obstacles:** One jumpable rock, a large boulder to route around, and a few rocks/boulders away from the main path.
- **Crater:** One clearly marked hazard away from the direct route, reinforcing that terrain features have collision.
- **Main rescue:** Leena is the only required survivor in Level 1; her signal must be located before she can be rescued.
- **Optional supply:** One oxygen refill tank sits near the route without blocking the rescue.

### Traversal and fall rules

- Rin can jump over small rocks, but boulders remain solid and must be walked around.
- Walking into the marked crater triggers the existing fall-and-recovery behavior.
- Level 1 has no gaps or elevated platforms; these traversal mechanics are reserved for later levels.
- A fall does not remove rescued crew or reset mission progress.

### Phase 9 acceptance checks

- The Level 1 route is readable and stays on the lowland from start to rescue.
- The jumpable rock, impassable boulder, and marked crater are visible and match their collision behavior.
- Leena is reachable, and her rescue interaction works on the same flat elevation.
- The layout preserves scanning, oxygen collection, pause, and rescue behavior.

## 19. Phase 10: Static obstacles and dangerous areas

Level 1 uses a few fixed lunar hazards to teach route choice without turning the rescue mission into combat.

### Obstacle types

- **Small rocks:** Block ground movement but can be cleared with a timed jump. Their collision shapes stay separate from their artwork.
- **Boulders:** Larger, impassable obstacles that require the player to steer around them; jumping does not bypass them.
- **Craters:** One marked crater interior is a fall hazard in Level 1. Its visible rim matches the area that triggers the falling-and-recovery animation.
- **Loose regolith and dust plumes:** Reserved for later levels so Level 1 can focus on the core rescue loop.
- **Gaps and elevated terrain:** Reserved for later levels; Level 1 has no gap or platform traversal.

### Phase 10 acceptance checks

- Rocks and boulders are visible, collide consistently, and have distinguishable jumpable versus impassable behavior.
- The marked Level 1 crater triggers recovery, and its visible rim communicates the fall area.
- Static hazards do not cover Leena or cut off the route to her rescue site.
- The scanner and rescue interactions remain responsive around all added obstacles and danger zones.

## 20. Phase 11: Astronaut collision detection

The player uses a small circular collision footprint centered on Rin's ground position. Art bounds remain separate from collision shapes so changes to sprite size do not silently change traversal.

### Collision rules

- **Rocks and boulders:** Test Rin's collision circle against each obstacle's defined radius. Small-rock collision is ignored only while Rin is high enough in a jump; boulders remain solid in the air.
- **Rescue targets:** Unrescued astronauts have solid body circles, preventing Rin from walking through them. Rescuing or already rescued astronauts do not block movement.
- **Rescue interaction:** The **E** interaction remains available at the larger rescue radius, even though body collision stops Rin at a short distance. Interaction requires Rin and the target to be on the same elevation.
- **Platforms:** Platform tops are walkable surfaces. Abrupt platform edges block movement; only the defined ramp allows elevation changes.
- **Gaps and craters:** These are fall triggers rather than walls. Entering without valid support starts the fall-and-recovery sequence.
- **Movement resolution:** Check horizontal and vertical movement separately so Rin can slide along an obstacle rather than sticking on diagonal contact.

### Phase 11 acceptance checks

- Rin cannot pass through a rock, boulder, or unrescued astronaut; collision response remains stable while moving diagonally.
- A jump clears only jumpable small rocks and gaps. It never disables survivor or large-boulder collisions.
- E still works when Rin is stopped by an astronaut's body collider and within rescue range.
- The player cannot walk through a raised platform edge or rescue a target on a different elevation.
- Collision shapes stay independent from sprite art and do not obscure scanner, platform, crater, or rescue indicators.

## 21. Phase 12: Limited suit oxygen

Rin starts with **180 seconds** of suit oxygen. The reserve decreases in real time during active gameplay, including movement, jumping, falls, and rescue animations. Pausing freezes the countdown.

### Oxygen behavior

- Show remaining oxygen as a countdown and bar in the HUD; provide an accessible text readout.
- Issue a low-oxygen warning at 30 seconds and a critical warning at 10 seconds.
- Press **E** beside the marked oxygen tank to collect it and restore up to **45 seconds**, capped at the 180-second maximum. The tank can only be collected once per run.
- When oxygen reaches zero, end the run with a clear depletion screen. **R** restarts the rescue, restores oxygen, resets survivors and the refill tank, and returns Rin to the starting point.

### Phase 12 acceptance checks

- Oxygen decreases during unpaused gameplay and remains unchanged while paused.
- The HUD bar and timer update as oxygen is consumed, with distinct low and critical warnings.
- Collecting the refill tank restores oxygen without exceeding the maximum and removes the tank from the world.
- Oxygen depletion stops gameplay and offers a working restart; restarting resets the mission and oxygen to full.
- Oxygen state does not interrupt the rescue animation or cause asset/render errors.

## 22. Phase 13: Distress locating and rescue system

The scanner and rescue loop now supports discovering crew in the lunar field rather than showing every survivor from the start.

### Locate and rescue flow

1. Press **F** to scan for the nearest stranded astronaut whose signal has not yet been located.
2. MIRA reports the astronaut's name, approximate distance, and compass bearing. The scan reveals that survivor in the world and on the survey map.
3. Press **M** to open or close the survey map. It shows Rin, the level's terrain and obstacles, and only located survivor signals.
4. Travel to the located astronaut, using terrain and the oxygen reserve to choose a route.
5. Press **E** within rescue range on the same elevation to begin the rescue animation. Unlocated or already rescued astronauts cannot be selected.
6. Scan again to track a located survivor or find the next unknown signal; the HUD tracks located signals and completed rescues separately.

### Phase 13 acceptance checks

- Unlocated astronauts are hidden from the world, collision system, and map until detected by a scanner sweep.
- F reveals the nearest unknown survivor, reports a valid compass bearing/distance, and pulses the selected target.
- Repeated scans locate unknown survivors and reacquire located, unrescued targets; after all crew are rescued, scanning reports no unanswered distress signals.
- M toggles a survey map with Rin's location, level terrain, static obstacles, and discovered survivor markers.
- E starts a rescue only for a located, nearby survivor on Rin's elevation; rescued survivors leave the active target list.
- Scanner, map, rescue, oxygen drain, pause, and restart interactions work together without script or asset errors.

## 23. Phase 14: Level 1 first rescue

The first playable level is a short, readable rescue mission that teaches the core loop before the campaign adds more survivors or complex terrain.

- **Objective:** Scan for Leena Park, reach her rescue site, and use **E** to bring her aboard.
- **Layout:** Start at the western landing area and travel across a mostly open lowland to Leena in the east.
- **Obstacles:** Jump a small rock, route around a large boulder, and avoid one marked crater. Additional rocks and boulders decorate the route without blocking it.
- **Supply:** A single oxygen refill tank sits near the route as an optional safety resource.
- **Completion:** The level reports success after Leena's rescue animation finishes.

### Level 1 acceptance checks

- The HUD identifies Level 1 and shows exactly one signal and one required rescue.
- F locates Leena, M shows the route and her discovered marker, and E cannot rescue her before she is located.
- The jumpable rock, boulder collision, and crater recovery behave consistently with their visible placement.
- Leena can be reached and rescued without crossing a gap, climbing a ramp, or entering a raised platform.
- Oxygen management, restart, pause, and the optional refill tank continue to work.

## 24. Phase 15: Level 2 crater-field rescue

Level 2 builds on the first mission with three rescue targets, a chasm, an elevated ridge, and moving hazards that make crossing routes a timing challenge.

- **Objective:** Locate and rescue Leena Park, Nia Velez, and Omar Chen.
- **Traversal:** Jump the marked chasm, use the ramp to reach and return from Nia on the elevated ridge, and avoid marked crater interiors.
- **Obstacles:** Extra jumpable rocks and impassable boulders combine with loose-regolith slowdown and a periodic dust front.
- **Moving hazards:** A patrol boulder sweeps across the post-chasm lowland. Its marked route and amber ring telegraph its position; it pauses before hitting Rin, so the player must step out of its path and time the crossing.
- **Timing:** The dust front moves across Omar's approach and sharply slows movement while active. Wait for a clear window or cross with enough time left on the oxygen reserve.
- **Resource pressure:** The same oxygen limit applies, with one refill tank available along the route.
- **Completion:** Rescue all three astronauts; the HUD and scanner track each located and rescued target.

### Level 2 acceptance checks

- Selecting Level 2 resets the mission and loads its terrain, three survivors, obstacles, and oxygen tank without changing Level 1.
- The scanner reveals targets one at a time; the map only shows located, unrescued survivors.
- The gap requires a timed jump, boulders remain impassable, and the ramp is the only route onto and off the elevated ridge.
- The patrol boulder moves along its marked path, blocks player movement, and resumes when Rin steps clear of its path.
- The dust front moves on a repeating cycle and applies its slowdown only while Rin is inside the visible plume.
- Each survivor is rescuable only after being located and reached at the correct elevation.
- Level 2 completes only after all three rescue animations finish; switching levels resets progress and resources.

## 25. Phase 16: Performance score and countdown

The existing suit-oxygen countdown doubles as the mission performance clock, so a separate timer does not compete with the oxygen resource.

- Award **1,000 points** only when a survivor's rescue animation finishes.
- When every required survivor is safe, award a one-time time bonus of **10 points per displayed second of oxygen remaining**.
- Show the current score in both the HUD and mission telemetry; announce rescue points and final time bonus in the status message.
- Keep partial rescue points on the oxygen-depletion screen. Restarting or switching levels resets the score and oxygen countdown.
- The refill tank extends the oxygen countdown and can therefore improve the final time bonus.

### Phase 16 acceptance checks

- Each completed rescue adds exactly 1,000 points; starting or interrupting a rescue adds none.
- The final rescue adds one time bonus calculated from the displayed oxygen seconds remaining, with no duplicate award.
- The score display updates on rescue and shows the final score on mission completion or oxygen depletion.
- Pausing freezes the countdown; switching levels and restarting reset both score and countdown.

## 26. Phase 17: Mission telemetry and audio

Visible mission telemetry keeps oxygen/time, score, and rescue progress available outside the Canvas as well as in the in-game HUD. Sound is opt-in and generated locally with the Web Audio API, so no external audio assets are required.

- Display the oxygen countdown, current score, and rescued/required count in a readable telemetry strip.
- Provide a keyboard-accessible sound toggle that enables or mutes ambient music and effects.
- Play a soft repeating lunar-ambient melody while sound is enabled; keep it off until the player explicitly enables audio.
- Add short effects for scanning, jumping, starting/completing a rescue, collecting oxygen, falling, and oxygen warnings.
- Surface browser audio support or startup failures through an accessible status message.

### Phase 17 acceptance checks

- Oxygen, score, and rescue count are visible and update on countdown, level switch, and rescue completion.
- The sound toggle updates its pressed state and can turn background music and effects on and off.
- Gameplay effects respond to their matching actions, and muted/off audio produces no sound.
- Audio starts only after a user gesture and reports unsupported or failed startup instead of silently appearing enabled.

## 27. Phase 18: Victory, failure, and pause screens

Mission outcomes use an accessible overlay with controls appropriate to the current state.

- **Victory:** Show a mission-complete screen with the final score and a **Play Again** action after every required rescue finishes.
- **Failure:** Show a mission-failed screen with the current score and a **Retry Level** action when suit oxygen is depleted.
- **Pause:** **Esc** opens a pause screen with **Resume** and **Restart Level** actions. The oxygen countdown and moving hazards freeze until play resumes.
- **Restart:** The **R** key works from pause, victory, or failure; restarting resets the level, rescue state, score, hazards, and oxygen.
- **Accessibility and performance:** Move focus into each result or pause screen, keep Tab navigation inside its visible actions, and skip Canvas rendering while the world is paused or the mission is over.

### Phase 18 acceptance checks

- Completing the last rescue displays victory and freezes the mission timer; oxygen depletion displays failure and freezes gameplay.
- The pause overlay resumes or restarts the current level; Escape toggles pause and resume.
- Restart and level selection restore a playable state without leaving a stale overlay or score.
- Overlay headings, descriptions, and buttons are keyboard-accessible and announced appropriately.
- Tab and Shift+Tab remain within the visible overlay actions until the mission resumes or restarts.
