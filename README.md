# G0708: AMBER SOLENOID

**Phase 1, Phase 2 & Phase 3: Cavern Engine, Main Menu & Explorer Character Movement**

A 2D puzzle adventure built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas**, set deep within an ancient subterranean resonance facility of glowing amber crystals, carved basalt platforms, and brass solenoid machinery.

---

## Project Structure

- `index.html` — Semantic HTML5 shell, Main Menu (`PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, `CREDITS`), Level Selection registry, HUD, Pause/Complete modals, and responsive mobile touch controls.
- `style.css` — Responsive 16:9 stage scaling (`100dvh`), ornate brass/amber menu styling, hover shimmer & click pulse animations, difficulty/lock badges, Settings switches, and desktop/mobile breakpoints.
- `game.js` — Responsive DPR-aware Canvas engine, static offscreen cavern rendering, `SoundEngine` (Sound FX + ambient music synth), `ProgressionManager` (Level 1 unlocked, Levels 2–10 locked with future unlock persistence), `PlayerAutomaton` small explorer controller, and `LEVEL_CONFIGS` for 10 chambers.
- `README.md` — Architecture, implemented phases, controls, and navigation documentation.

---

## Implemented Phases

### Phase 1: Foundation & Ancient Amber Cavern
- Responsive `1280x720` logical Canvas engine with `devicePixelRatio` scaling and `ResizeObserver`.
- Ancient amber cavern environment with subterranean arches, stalactites, volumetric light beams, glowing amber crystals, beveled stone platforms, and brass/copper mechanical decorations.

### Phase 2: Main Menu & Navigation System
- **Main Menu (`G0708: AMBER SOLENOID`)**: Functional navigation for `PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, and `CREDITS` with hover shimmer and click pulse animations.
- **Level Selection (10 Chambers)**: All 10 level cards with individual names, difficulty indicators, lock/unlock icons, and Chamber Inspector. Level 1 is unlocked initially; Levels 2–10 are locked initially with `ProgressionManager` ready for future unlocking.
- **Settings & Credits**: Persistent Sound Effects (`ON`/`OFF`), Ambient Music (`ON`/`OFF`), On-Screen Touch Pad (`ON`/`OFF`), and Credits dossier.

### Phase 3: Player Character & Movement
- **Small Cavern Explorer Character**: Custom 2D explorer with leather satchel, brass-belted tunic, hooded cap, amber goggles, and articulated boots.
- **Smooth Desktop Controls**: `ArrowLeft`/`ArrowRight` or `A`/`D` for horizontal movement; `Space` (plus `W`/`ArrowUp`) to jump with coyote time and jump buffering.
- **Gravity, Ground Collision & Boundaries**: Gravity and AABB ground/platform collision with strict cavern wall and vertical screen boundary clamping.
- **Movement-Only Animation & Static Cavern**: Standing pose when idle and walking stride animation strictly while moving; cavern background, gears, solenoids, and lanterns remain completely static with no endless particle or background animation loops.

---

## Controls

### Desktop Keyboard
- **`A` / `D`** or **`←` / `→`** — Move left / right
- **`Space`** (or **`W` / `↑`**) — Jump
- **`E`** or **`Enter`** — Attune nearby amber crystal / enter energized solenoid gate
- **`R`** — Reset current chamber
- **`P`** or **`Esc`** — Pause / resume (or return to Main Menu from menu screens)

### Mobile & Touch
- On-screen directional pads (`◀` `▶`), Jump (`▲`), and Resonance (`⚡`) controls automatically appear on touch devices and can also be toggled via Settings or the HUD **`PAD`** button.

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the directory with any static HTTP server.
