# G0708: AMBER SOLENOID

**Phase 1 – Phase 5: Cavern Engine, Main Menu, Explorer Movement, Puzzle Progression & Magnetic Solenoid Power**

A 2D puzzle adventure built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas**, set deep within an ancient subterranean resonance facility of glowing amber crystals, carved stone platforms, magnetic blocks, electromagnetic solenoids, and brass machinery.

---

## Project Structure

- `index.html` — Semantic HTML5 shell, Main Menu, 10-level registry, HUD (with **INTERACT (E)** and **EXIT** buttons), Solenoid instruction banner, Exit confirmation dialog (`Return to Main Menu?`), Settings Reset Confirmation, Level Complete / Game Completed modals, and responsive mobile touch controls.
- `style.css` — Responsive 16:9 stage scaling (`100dvh`), ornate brass/amber styling, hover shimmer & click pulse animations, solenoid instruction styling, confirmation modals, and desktop/mobile breakpoints.
- `game.js` — Responsive DPR-aware Canvas engine, static offscreen cavern rendering, `SoundEngine`, `ProgressionManager` (`localStorage` save/load/reset), `PlayerAutomaton` explorer & block-pushing physics, `solenoidDevice` + `powerSwitch` magnetic field attraction, pressure switches, amber doors, and all 10 playable level configurations (`LEVEL_CONFIGS`).
- `README.md` — Architecture, implemented phases, controls, and progression documentation.

---

## Implemented Phases

### Phase 1: Foundation & Ancient Amber Cavern
- Responsive `1280x720` logical Canvas engine with `devicePixelRatio` scaling and `ResizeObserver`.
- Static ancient amber cavern environment with subterranean arches, stalactites, volumetric light beams, glowing amber crystals, beveled stone platforms, and brass/copper mechanical decorations.

### Phase 2: Main Menu & Navigation System
- Functional Main Menu (`PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, `CREDITS`) with hover and click animations.
- Level Selection displaying all 10 levels with individual names, difficulty badges, and lock/unlock icons.
- Settings with persistent Sound Effects (`ON`/`OFF`), Ambient Music (`ON`/`OFF`), On-Screen Touch Pad (`ON`/`OFF`), and Credits dossier.

### Phase 3: Player Character & Movement
- Small 2D cavern explorer character with smooth keyboard movement (`ArrowLeft`/`ArrowRight` or `A`/`D`), `Space` jump, gravity, platform collision, boundary clamping, and movement-only walking animation.

### Phase 4: Puzzle Objects, Interaction & Level Progression
- Pushable magnetic blocks, ground pressure switches with active indicators, and locked amber doors (`Puzzle Solved!`).
- Sequential 10-level unlock progression (`Level Completed!`, `NEXT LEVEL`, final Level 10 `Congratulations! Game Completed!`, and `PLAY AGAIN`), persisted in `localStorage` with Settings Reset Progress confirmation.

### Phase 5: Magnetic Solenoid Power System & Safe Exit
- **Solenoid Power Mechanic**: Level 1 includes a mounted Solenoid Power Device and nearby interactive Power Switch (`"Press E to activate the Solenoid."`). Pressing `E` or clicking the on-screen **INTERACT (E)** button toggles the solenoid ON/OFF, generating a visible magnetic field that smoothly attracts nearby magnetic blocks onto the pressure switch and stops immediately when powered OFF.
- **Safe Exit to Main Menu**: The **EXIT** button works cleanly from every level without attempting to close the browser tab/window. Clicking **EXIT** opens the `"Return to Main Menu?"` confirmation dialog (`Yes, Return` / `Cancel`); confirming saves progress, stops gameplay, clears temporary level state without deleting saved unlocks, and returns to the Main Menu.

---

## Controls

### Desktop Keyboard
- **`A` / `D`** or **`←` / `→`** — Walk left / right & push magnetic blocks
- **`Space`** (or **`W` / `↑`**) — Jump
- **`E`** or **`Enter`** — Toggle Solenoid Power Switch / attune crystal / enter open exit gate
- **`R`** — Reset current chamber
- **`P`** or **`Esc`** — Pause / resume (or close confirmation / return to Main Menu)

### On-Screen & Touch
- HUD **`INTERACT (E)`** button triggers solenoid switches, crystals, and open gates directly on desktop or mobile.
- HUD **`EXIT`** button safely opens the `"Return to Main Menu?"` confirmation modal from any level.

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the directory with any static HTTP server.
