# G0708: AMBER SOLENOID

**Phase 1 – Phase 8: Complete Game Interface, Progression, Audio Controls & 10 Unique Chambers**

A 2D puzzle adventure built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas**, set deep within an ancient subterranean resonance facility of glowing amber crystals, carved stone platforms, magnetic blocks, electromagnetic solenoids, reflective optical mirrors, and brass machinery.

---

## Project Structure

- `index.html` — Semantic HTML5 shell, Main Menu, 10-level registry, HUD (crystal/laser counter, 1-second timer, Best Time readout, **INTERACT (E)** and **EXIT** buttons), instruction banner, unified Exit confirmation dialog (`Return to Main Menu?`), Settings Reset Confirmation, Level Complete / Game Completed modals with Best Time stats, and responsive mobile touch controls.
- `style.css` — Responsive 16:9 stage scaling (`100dvh`), ornate brass/amber styling, hover shimmer & click pulse animations, instruction & puzzle banners, confirmation modals, and desktop/mobile breakpoints.
- `game.js` — Responsive DPR-aware Canvas engine, static offscreen cavern rendering, `SoundEngine`, `ProgressionManager` (`localStorage` persistence for unlocked levels, completed levels, crystal counts, and best times), `PlayerAutomaton` explorer & block/mirror pushing physics, `solenoidDevice` + `powerSwitch` magnetic field attraction, touch-collect amber crystals, Level 2 laser emitter / 3-mirror raytracer / target receiver, `setInterval` 1-second timer, and all 10 playable level configurations (`LEVEL_CONFIGS`).
- `README.md` — Architecture, implemented phases, controls, and progression documentation.

---

## Implemented Phases

### Phase 1: Foundation & Ancient Amber Cavern
- Responsive `1280x720` logical Canvas engine with `devicePixelRatio` scaling and `ResizeObserver`.
- Static ancient amber cavern environment with subterranean arches, stalactites, glowing amber crystals, beveled stone platforms, and brass/copper mechanical decorations.

### Phase 2: Main Menu & Navigation System
- Functional Main Menu (`PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, `CREDITS`) with hover and click animations.
- Level Selection displaying all 10 levels with individual names, difficulty badges, best times, and lock/unlock icons.
- Settings with persistent Sound Effects (`ON`/`OFF`), Ambient Music (`ON`/`OFF`), On-Screen Touch Pad (`ON`/`OFF`), and Credits dossier.

### Phase 3: Player Character & Movement
- Small 2D cavern explorer character with smooth keyboard movement (`ArrowLeft`/`ArrowRight` or `A`/`D`), `Space` jump, gravity, platform collision, boundary clamping, and movement-only walking animation.

### Phase 4: Puzzle Progression & Persistence
- Interactive magnetic puzzle blocks, locked amber doors, and sequential 10-level unlock progression (`Level Completed!`, `NEXT LEVEL`, final Level 10 `Congratulations! Game Completed!`, and `PLAY AGAIN`), persisted in `localStorage` with Settings Reset Progress confirmation.

### Phase 5: Magnetic Solenoid Power System & Safe Exit
- **Solenoid Power Mechanic**: Level 1 features a mounted Solenoid Power Device and nearby interactive Power Switch (`"Press E to activate the Solenoid."`). Pressing `E` or clicking **INTERACT (E)** toggles the solenoid ON/OFF, generating a visible magnetic field that attracts nearby magnetic blocks.
- **Unified Safe Exit**: Clicking **EXIT** from any level (1–10) opens `"Return to Main Menu?"` (`Yes, Return` / `Cancel`), pauses gameplay and timer while open, saves progress on confirmation, clears temporary level state, and returns cleanly to the Main Menu.

### Phase 6: Laser & Mirror Puzzle, Crystal Energy Challenge & Timer
- **Level 1 Crystal Energy Collection**: Pressure switches are completely replaced by 5 collectible amber crystals touched to collect (`Crystals: 0/5` -> `5/5`). Displays `"Crystal Collected!"` on each pickup and `"All Crystals Collected! Energy Door Unlocked!"` when all 5 are gathered to open the door.
- **Level 2 Laser & Mirror Challenge**: Left-wall laser emitter, 3 horizontally pushable & rotatable mirrors (`|` / `/` / `\`, rotated via `E` or **INTERACT (E)**), optical crystal bridges allowing vertical laser transmission, and target receiver (`"Laser Puzzle Solved!"`) opening the amber door.
- **1-Second Gameplay Timer & Best Times**: `setInterval`-driven `MM:SS` timer that pauses cleanly on Pause/Exit modals, stops on completion or exit, resets on restart, and saves faster completion times per level in `localStorage`.

### Phase 8: Complete Interface, Progression & Player Experience
- **Main Menu & Level Selection Previews**: Main Menu displays cleared-chamber progression (`0 / 10 CLEARED`), Level Selection distinguishes **Cleared**, **Unlocked**, and **Locked** cards visually, and renders a live schematic miniature preview (`#insp-preview`) for every chamber alongside replay support.
- **Clean Gameplay HUD**: Displays level code/name, live chamber objective (`#hud-objective`), challenge progress, 1-second timer, Best Time, and compact **INTERACT (E)**, **SOUND**, **PAD**, **RESET**, **PAUSE**, and **HOME** buttons without obscuring gameplay.
- **Audio, Volume & Fullscreen Settings**: Persistent `soundEnabled`, `musicEnabled`, **Sound Volume (`0%–100%`)**, **Music Volume (`0%–100%`)**, **Fullscreen Mode** toggle (`document.fullscreenEnabled` aware), **On-Screen Touch Pad**, and two-step **Reset Progress** confirmation.
- **Responsive Desktop & Mobile Layout**: Verified clean non-overlapping layouts across both desktop (`1280×800`) and mobile (`375×667`) viewports.

### Phase 7: 10 Unique Playable Chamber Challenges
- **Levels 1 & 2 Preserved**: Level 1 (Crystal Energy + Solenoid Power Switch) and Level 2 (Laser & 3-Mirror Reflection) remain completely intact.
- **Level 3 — Laser Gauntlet Vault**: Evade steady and cycling hazard laser beams across elevated catwalks and activate the Override Terminal (`E`).
- **Level 4 — Prismatic Mirror Relay**: 4-mirror, dual-elevation optical relay routing a laser beneath a central stone bastion wall.
- **Level 5 — Suspended Lift Chasm**: Ride horizontal and vertical moving brass platforms over an abyss trench to gather 3 Sky Crystals.
- **Level 6 — Crystal Energy Reactor**: Gather 4 High-Energy Crystals and channel them into the Central Energy Core Pedestal (`E`).
- **Level 7 — Harmonic Memory Vault**: Watch and repeat 2 escalating Rune Pillar chime sequences (`E`), with a Replay Cue pedestal.
- **Level 8 — Labyrinth of the Ancients**: Navigate multi-tiered stone maze walls to claim 2 Brass Keys and reach the eastern exit courtyard.
- **Level 9 — Polarity Gravity Sanctum**: Invert gravity (`E` or `G`) between floor and ceiling platforms to bypass hazard abysses and gather 3 Polarity Cores.
- **Level 10 — Ancient Castle Citadel**: Evade a patrolling Clockwork Sentinel & Sentry Laser, ride the Castle Drawbridge, activate the Citadel Solenoid & Mirror Deflector, and claim all 3 Royal Seals to complete the game.

---

## Controls

### Desktop Keyboard
- **`A` / `D`** or **`←` / `→`** — Walk left / right & push magnetic blocks / laser mirrors
- **`Space`** (or **`W` / `↑`**) — Jump (respects inverted gravity in Level 9)
- **`E`** or **`Enter`** — Interact (solenoid switch, override terminal, core pedestal, memory runes, mirror rotation, gravity flip, open exit gate)
- **`G`** — Flip gravity direction in Level 9
- **`R`** — Reset current chamber
- **`P`** or **`Esc`** — Pause / resume (or close confirmation / return to Main Menu)

### On-Screen & Touch
- HUD **`INTERACT (E)`** button triggers solenoid switches, mirror rotations, and open gates on desktop or mobile.
- HUD **`EXIT`** button safely opens the `"Return to Main Menu?"` confirmation modal from any level (1–10).

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the directory with any static HTTP server.
