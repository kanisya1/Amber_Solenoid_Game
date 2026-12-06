# G0708: AMBER SOLENOID

**Phase 1 & Phase 2: Cavern Engine, Main Menu & Navigation System**

A 2D puzzle adventure built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas**, set deep within an ancient subterranean resonance facility of glowing amber crystals, carved basalt platforms, and brass solenoid machinery.

---

## Project Structure

- `index.html` — Semantic HTML5 shell, Main Menu (`PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, `CREDITS`), Level Selection registry, HUD, Pause/Complete modals, and responsive mobile touch controls.
- `style.css` — Responsive 16:9 stage scaling (`100dvh`), ornate brass/amber menu styling, hover shimmer & click pulse animations, difficulty/lock badges, Settings switches, and desktop/mobile breakpoints.
- `game.js` — Responsive DPR-aware Canvas engine, offscreen static cavern baking, golden particle motes, `SoundEngine` (Sound FX + ambient music synth), `ProgressionManager` (Level 1 unlocked, Levels 2–10 locked with future unlock persistence), `PlayerAutomaton` controller, and `LEVEL_CONFIGS` for 10 chambers.
- `README.md` — Architecture, implemented phases, controls, and navigation documentation.

---

## Implemented Phases

### Phase 1: Foundation & Ancient Amber Cavern
- Responsive `1280x720` logical Canvas engine with `devicePixelRatio` scaling and `ResizeObserver`.
- Ancient amber cavern environment with subterranean arches, stalactites, volumetric light beams, and golden dust motes.
- Multi-shard glowing amber crystals, beveled stone platforms with mineral veins, and animated brass gears, copper solenoids, pistons, and lanterns.
- Playable Chamber 01 (`The Awakening Conduit`) with desktop keyboard & mobile touch controls.

### Phase 2: Main Menu & Navigation System
- **Main Menu (`G0708: AMBER SOLENOID`)**: Live animated cavern background with glowing crystals, rotating gears, and golden particles behind five functional menu actions (`PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, `CREDITS`) featuring hover shimmer and click pulse animations.
- **Level Selection (10 Chambers)**: Displays all 10 level cards with individual names, color-coded difficulty indicators, brass lock/unlock icons, and a Chamber Inspector. Level 1 is unlocked initially; Levels 2–10 are locked initially with `ProgressionManager` ready for Phase 3+ unlocking.
- **How To Play**: Desktop keyboard and mobile touch control manual + mission objective.
- **Settings**: Persistent Sound Effects (`ON`/`OFF`), Ambient Music (`ON`/`OFF`), and On-Screen Touch Pad (`ON`/`OFF`) switches synced with the in-game HUD.
- **Credits**: Game info, tech stack, and developer credits.

---

## Controls

### Desktop Keyboard
- **`A` / `D`** or **`←` / `→`** — Move left / right
- **`W` / `Space` / `↑`** — Jump
- **`E`** or **`Enter`** — Attune nearby amber crystal / enter energized solenoid gate
- **`R`** — Reset current chamber
- **`P`** or **`Esc`** — Pause / resume (or return to Main Menu from menu screens)

### Mobile & Touch
- On-screen directional pads (`◀` `▶`), Jump (`▲`), and Resonance (`⚡`) controls automatically appear on touch devices and can also be toggled via Settings or the HUD **`PAD`** button.

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the directory with any static HTTP server.
