# G0708: AMBER SOLENOID

**Phase 1 – Phase 4: Cavern Engine, Main Menu, Explorer Movement, Puzzle Mechanics & 10-Level Progression**

A 2D puzzle adventure built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas**, set deep within an ancient subterranean resonance facility of glowing amber crystals, carved basalt platforms, magnetic blocks, pressure switches, and brass solenoid machinery.

---

## Project Structure

- `index.html` — Semantic HTML5 shell, Main Menu (`PLAY GAME`, `LEVEL SELECTION`, `HOW TO PLAY`, `SETTINGS`, `CREDITS`), 10-level registry, HUD, Settings Reset Confirmation, Level Complete / Game Completed modals, and responsive mobile touch controls.
- `style.css` — Responsive 16:9 stage scaling (`100dvh`), ornate brass/amber styling, hover shimmer & click pulse animations, puzzle status banners, Settings switches, and desktop/mobile breakpoints.
- `game.js` — Responsive DPR-aware Canvas engine, static offscreen cavern rendering, `SoundEngine`, `ProgressionManager` (`localStorage` save/load/reset), `PlayerAutomaton` explorer & block-pushing physics, puzzle switches/doors, and all 10 playable level configurations (`LEVEL_CONFIGS`).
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
- **Puzzle Objects**: Pushable magnetic blocks, ground pressure switches with active visual indicators, and locked amber doors that open only when all required pressure switches are activated (displaying `"Puzzle Solved!"`).
- **10-Level Progression System**: Level 1 starts unlocked while Levels 2–10 start locked; completing Level $N$ unlocks Level $N+1$ and displays `"Level Completed!"` with a `"Next Level"` button.
- **Persistent Progress & Reset**: Progress saves automatically in `localStorage`, survives browser refresh, and includes a **Reset Progress** option with confirmation in Settings.
- **Final Victory (Level 10)**: Completing Level 10 displays `"Congratulations! Game Completed!"` with `"Play Again"` and full replay access to unlocked levels.

---

## Controls

### Desktop Keyboard
- **`A` / `D`** or **`←` / `→`** — Walk left / right & push magnetic blocks
- **`Space`** (or **`W` / `↑`**) — Jump
- **`E`** or **`Enter`** — Attune nearby amber crystal / enter open exit gate
- **`R`** — Reset current chamber
- **`P`** or **`Esc`** — Pause / resume (or return to Main Menu from menu screens)

### Mobile & Touch
- On-screen directional pads (`◀` `▶`), Jump (`▲`), and Resonance (`⚡`) controls automatically appear on touch devices and can also be toggled via Settings or the HUD **`PAD`** button.

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the directory with any static HTTP server.
