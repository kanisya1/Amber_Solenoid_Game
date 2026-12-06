# G0708 - AMBER SOLENOID

**Phase 1: Game Engine & Ancient Amber Cavern Foundation**

A 2D puzzle adventure built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas**, set deep within an ancient subterranean resonance facility of glowing amber crystals, carved basalt platforms, and brass solenoid machinery.

---

## Project Structure

- `index.html` — Semantic HTML5 shell, HUD, state overlays, 10-chamber registry modal, and responsive mobile touch controls.
- `style.css` — Responsive 16:9 stage scaling (`100dvh`), ornate brass/amber UI styling, and desktop/mobile breakpoints.
- `game.js` — Responsive DPR-aware Canvas engine, offscreen static cavern baking, smooth `requestAnimationFrame` loop, `GameStateManager`, Web Audio procedural sound synthesizer, `PlayerAutomaton` controller, and `LEVEL_CONFIGS` for 10 chambers.
- `README.md` — Phase 1 architecture, controls, and level registry overview.

---

## Phase 1 Implemented Features

1. **Responsive Canvas Engine**: Logical `1280x720` coordinate space with automatic `devicePixelRatio` scaling and `ResizeObserver` viewport fitting for desktop and mobile screens.
2. **Ancient Amber Cavern Environment**: Multi-layered cavern depths, carved subterranean arches, stalactites, stalagmites, volumetric amber light beams, and drifting dust motes.
3. **Glowing Amber Crystals**: Multi-shard faceted crystals with pulsing additive glow halos, resonance spark orbits, and interactive attunement shockwaves.
4. **Detailed Stone Platforms**: Beveled basalt slabs, carved capstones, ashlar block seams, inlaid amber mineral veins, brass-riveted bridge decks, and supporting stone pillars.
5. **Mechanical Decorations**: Interlocking rotating brass/copper gears, oscillating solenoid coils, reciprocating pistons with pressure gauges, swaying lanterns, and energized energy conduits.
6. **Game State Management**: Clean transitions across `TITLE`, `LEVEL_SELECT`, `CONTROLS`, `PLAYING`, `PAUSED`, and `CHAMBER_COMPLETE`.
7. **10-Level Configuration Registry**: Structured configurations (`G0708-01` through `G0708-10`) inspectable in the Chamber Registry, with Chamber 01 (`The Awakening Conduit`) active as the Phase 1 foundation and Chambers 02–10 prepared for upcoming phases.

---

## Controls

### Desktop Keyboard
- **`A` / `D`** or **`←` / `→`** — Move left / right
- **`W` / `Space` / `↑`** — Jump
- **`E`** or **`Enter`** — Attune nearby amber crystal / enter energized solenoid gate
- **`R`** — Reset current chamber
- **`P`** or **`Esc`** — Pause / resume

### Mobile & Touch
- On-screen directional pads (`◀` `▶`), Jump (`▲`), and Resonance (`⚡`) controls automatically appear on touch devices and can also be toggled via the HUD **`PAD`** button.

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the directory with any static HTTP server.
