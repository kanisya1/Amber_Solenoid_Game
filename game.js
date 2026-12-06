/* ==========================================================================
   G0708: AMBER SOLENOID
   Phase 1 & 2: Canvas Engine, Ancient Amber Cavern, Main Menu & Navigation
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ENGINE & PHYSICS CONFIGURATION
     ------------------------------------------------------------------------ */
  const CONFIG = Object.freeze({
    TITLE: 'G0708: AMBER SOLENOID',
    LOGICAL_WIDTH: 1280,
    LOGICAL_HEIGHT: 720,
    MAX_DT: 0.05,
    MAX_DPR: 2,
    GRAVITY: 1500,
    MAX_FALL_SPEED: 860,
    MOVE_SPEED: 315,
    GROUND_ACCEL: 2400,
    GROUND_FRICTION: 2100,
    AIR_ACCEL: 1700,
    AIR_FRICTION: 750,
    JUMP_VELOCITY: -640,
    JUMP_CUT_MULTIPLIER: 0.48,
    COYOTE_TIME: 0.11,
    JUMP_BUFFER: 0.12,
    CRYSTAL_INTERACT_RADIUS: 68,
    GATE_INTERACT_RADIUS: 64,
    STORAGE_SETTINGS_KEY: 'g0708_amber_solenoid_settings_v1',
    STORAGE_PROGRESS_KEY: 'g0708_amber_solenoid_progress_v1'
  });

  const GAME_STATES = Object.freeze({
    TITLE: 'TITLE',
    LEVEL_SELECT: 'LEVEL_SELECT',
    HOW_TO_PLAY: 'HOW_TO_PLAY',
    SETTINGS: 'SETTINGS',
    CREDITS: 'CREDITS',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    CHAMBER_COMPLETE: 'CHAMBER_COMPLETE'
  });

  /* ------------------------------------------------------------------------
     2. 10-LEVEL CONFIGURATION REGISTRY
     Chamber 01 is fully playable in Phase 1; Chambers 02-10 are prepared
     configurations ready for upcoming expansion phases.
     ------------------------------------------------------------------------ */
  const LEVEL_CONFIGS = [
    {
      id: 1,
      code: 'G0708-01',
      name: 'The Awakening Conduit',
      sector: 'Upper Entry Cavern',
      difficulty: 'Initiation',
      depthMeters: 120,
      crystalTarget: 3,
      solenoidCount: 1,
      parTimeSeconds: 45,
      accentColor: '#f59e0b',
      mechanics: ['Stone Ledge Traversal', 'Crystal Attunement', 'Solenoid Gate Activation'],
      description:
        'Re-establish power along the entry cavern. Attune three dormant amber crystals to energize the primary brass solenoid gate.',
      implemented: true,
      spawn: { x: 112, y: 620 },
      gate: { x: 1155, y: 620 },
      platforms: [
        { x: 0, y: 620, w: 460, h: 100, style: 'bedrock' },
        { x: 450, y: 648, w: 110, h: 72, style: 'trench' },
        { x: 550, y: 620, w: 730, h: 100, style: 'bedrock' },
        { x: 230, y: 525, w: 175, h: 28, style: 'ledge', pillar: true },
        { x: 55, y: 432, w: 155, h: 28, style: 'ledge', pillar: false },
        { x: 455, y: 450, w: 245, h: 30, style: 'bridge', pillar: true },
        { x: 755, y: 530, w: 170, h: 28, style: 'ledge', pillar: true },
        { x: 965, y: 438, w: 205, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 132, y: 432, scale: 1.0, phase: 0.2 },
        { id: 'C2', x: 578, y: 450, scale: 1.1, phase: 2.1 },
        { id: 'C3', x: 1068, y: 438, scale: 1.05, phase: 4.0 }
      ],
      gears: [
        { x: 350, y: 240, radius: 58, teeth: 14, speed: 0.38, hue: 'brass' },
        { x: 436, y: 274, radius: 34, teeth: 8, speed: -0.665, hue: 'copper' },
        { x: 895, y: 215, radius: 70, teeth: 16, speed: -0.28, hue: 'brass' },
        { x: 992, y: 256, radius: 36, teeth: 9, speed: 0.498, hue: 'bronze' },
        { x: 1216, y: 392, radius: 32, teeth: 10, speed: 0.48, hue: 'copper' }
      ],
      solenoids: [
        { x: 578, y: 315, width: 144, height: 42, orientation: 'horizontal', coils: 8, phase: 0 },
        { x: 1155, y: 390, width: 40, height: 116, orientation: 'vertical', coils: 7, phase: 1.4 }
      ],
      pistons: [
        { x: 265, y: 620, height: 54, phase: 0.4 },
        { x: 790, y: 620, height: 58, phase: 2.3 }
      ],
      lanterns: [
        { x: 195, y: 120, length: 95, phase: 0.5 },
        { x: 710, y: 95, length: 115, phase: 2.0 },
        { x: 1055, y: 115, length: 92, phase: 3.6 }
      ],
      conduits: [
        [[132, 432], [132, 345], [350, 345], [350, 315], [505, 315]],
        [[578, 450], [578, 336]],
        [[1068, 438], [1068, 345], [1155, 345], [1155, 530]],
        [[650, 315], [1155, 315], [1155, 530]]
      ]
    },
    {
      id: 2,
      code: 'G0708-02',
      name: 'Resonant Pillars',
      sector: 'Upper Geode',
      difficulty: 'Apprentice',
      depthMeters: 185,
      crystalTarget: 4,
      solenoidCount: 2,
      parTimeSeconds: 60,
      accentColor: '#fbbf24',
      mechanics: ['Coupled Stone Lifts', 'Dual Solenoid Relays', 'Phase Timing'],
      description: 'Vertical basalt columns suspended by magnetic amber coils respond in alternating lift cycles.',
      implemented: false,
      blueprint: { layoutSeed: 204, verticality: 'medium', polarityRule: 'alternating' }
    },
    {
      id: 3,
      code: 'G0708-03',
      name: 'Copper Coil Descent',
      sector: 'Induction Shaft',
      difficulty: 'Apprentice',
      depthMeters: 260,
      crystalTarget: 4,
      solenoidCount: 2,
      parTimeSeconds: 70,
      accentColor: '#f97316',
      mechanics: ['Vertical Shaft Traversal', 'Inductive Bridges', 'Coil Overcharge'],
      description: 'Descend a spiral shaft lined with heavy copper windings that temporarily materialize stone walkways.',
      implemented: false,
      blueprint: { layoutSeed: 318, verticality: 'high', polarityRule: 'timed-pulse' }
    },
    {
      id: 4,
      code: 'G0708-04',
      name: 'Shattered Aqueduct',
      sector: 'Subterranean Reservoir',
      difficulty: 'Standard',
      depthMeters: 340,
      crystalTarget: 5,
      solenoidCount: 3,
      parTimeSeconds: 85,
      accentColor: '#f59e0b',
      mechanics: ['Pressurized Valves', 'Floodgate Locks', 'Sequential Conduits'],
      description: 'An ancient subterranean aqueduct where pressure gauges govern brass floodgates and crystal shrines.',
      implemented: false,
      blueprint: { layoutSeed: 412, verticality: 'medium', polarityRule: 'valve-sequence' }
    },
    {
      id: 5,
      code: 'G0708-05',
      name: 'Harmonic Pendulum',
      sector: 'Clockwork Vault',
      difficulty: 'Standard',
      depthMeters: 425,
      crystalTarget: 5,
      solenoidCount: 3,
      parTimeSeconds: 95,
      accentColor: '#eab308',
      mechanics: ['Swinging Counterweights', 'Gear-Driven Platforms', 'Harmonic Sync'],
      description: 'Massive bronze pendulums regulate the rhythm of interlocking gear bridges across a hollow vault.',
      implemented: false,
      blueprint: { layoutSeed: 527, verticality: 'medium', polarityRule: 'harmonic-sync' }
    },
    {
      id: 6,
      code: 'G0708-06',
      name: 'Obsidian Crucible',
      sector: 'Deep Basalt',
      difficulty: 'Challenging',
      depthMeters: 510,
      crystalTarget: 6,
      solenoidCount: 3,
      parTimeSeconds: 105,
      accentColor: '#ea580c',
      mechanics: ['Thermal Vents', 'Insulated Slabs', 'Overload Routing'],
      description: 'Geothermal fissures heat the lower basalt strata, demanding careful routing through insulated stone tiers.',
      implemented: false,
      blueprint: { layoutSeed: 639, verticality: 'high', polarityRule: 'thermal-cycle' }
    },
    {
      id: 7,
      code: 'G0708-07',
      name: 'Bifrost Prism Array',
      sector: 'Crystal Sanctum',
      difficulty: 'Challenging',
      depthMeters: 615,
      crystalTarget: 6,
      solenoidCount: 4,
      parTimeSeconds: 115,
      accentColor: '#fcd34d',
      mechanics: ['Refracting Amber Beams', 'Rotating Mirrors', 'Split Resonance'],
      description: 'Enormous amber monoliths split coherent light beams onto distant optical solenoid receivers.',
      implemented: false,
      blueprint: { layoutSeed: 744, verticality: 'medium', polarityRule: 'beam-refraction' }
    },
    {
      id: 8,
      code: 'G0708-08',
      name: 'The Twin Solenoids',
      sector: 'Core Substation',
      difficulty: 'Advanced',
      depthMeters: 730,
      crystalTarget: 7,
      solenoidCount: 4,
      parTimeSeconds: 130,
      accentColor: '#d97706',
      mechanics: ['Coupled Polarity', 'Symmetric Chambers', 'Cross-Conduit Logic'],
      description: 'Two mirrored induction cores linked in inverse polarity—energizing one drains its counterpart.',
      implemented: false,
      blueprint: { layoutSeed: 851, verticality: 'high', polarityRule: 'inverse-coupled' }
    },
    {
      id: 9,
      code: 'G0708-09',
      name: 'Chrono-Gear Abyss',
      sector: 'Ancient Foundry',
      difficulty: 'Expert',
      depthMeters: 860,
      crystalTarget: 8,
      solenoidCount: 5,
      parTimeSeconds: 150,
      accentColor: '#fb923c',
      mechanics: ['Giant Gear Climbing', 'Gear-Direction Inversion', 'Precision Timing'],
      description: 'Ascend a monumental abyss of rotating brass cogs where reversing a master lever inverts the entire foundry.',
      implemented: false,
      blueprint: { layoutSeed: 963, verticality: 'extreme', polarityRule: 'reversible-drive' }
    },
    {
      id: 10,
      code: 'G0708-10',
      name: 'Heart of G0708',
      sector: 'Prime Solenoid Core',
      difficulty: 'Master',
      depthMeters: 1000,
      crystalTarget: 9,
      solenoidCount: 6,
      parTimeSeconds: 180,
      accentColor: '#ffe066',
      mechanics: ['Multi-Stage Core', 'Full Harmonic Array', 'Prime Gate Convergence'],
      description: 'The deepest sanctum of Sector G0708. Synchronize every crystal array to awaken the Prime Solenoid Core.',
      implemented: false,
      blueprint: { layoutSeed: 1078, verticality: 'extreme', polarityRule: 'prime-convergence' }
    }
  ];

  /* ------------------------------------------------------------------------
     3. UTILITY HELPERS & DETERMINISTIC PRNG
     ------------------------------------------------------------------------ */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function formatTime(seconds) {
    const whole = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(whole / 60);
    const secs = whole % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  /* ------------------------------------------------------------------------
     4. PROCEDURAL WEB AUDIO ENGINE (SFX + Subterranean Ambient Music)
     ------------------------------------------------------------------------ */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.soundEnabled = true;
      this.musicEnabled = true;
      this.musicNodes = null;
      this.musicTimer = null;
      this.loadPreferences();
    }

    loadPreferences() {
      try {
        const raw = localStorage.getItem(CONFIG.STORAGE_SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.soundEnabled === 'boolean') this.soundEnabled = parsed.soundEnabled;
          if (typeof parsed.musicEnabled === 'boolean') this.musicEnabled = parsed.musicEnabled;
        }
      } catch (_) {
        // Ignore storage errors in restricted environments
      }
    }

    savePreferences() {
      try {
        localStorage.setItem(
          CONFIG.STORAGE_SETTINGS_KEY,
          JSON.stringify({
            soundEnabled: this.soundEnabled,
            musicEnabled: this.musicEnabled
          })
        );
      } catch (_) {
        // Ignore storage errors
      }
    }

    unlock() {
      if (!this.soundEnabled && !this.musicEnabled) return;
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            this.ctx = new AudioCtx();
          }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().then(() => this.syncMusic()).catch(() => {});
        } else {
          this.syncMusic();
        }
      } catch (_) {
        // Ignore audio restrictions in headless/restricted environments
      }
    }

    toggleSound() {
      this.soundEnabled = !this.soundEnabled;
      this.savePreferences();
      if (this.soundEnabled) this.unlock();
      return this.soundEnabled;
    }

    toggleMusic() {
      this.musicEnabled = !this.musicEnabled;
      this.savePreferences();
      if (this.musicEnabled) {
        this.unlock();
      }
      this.syncMusic();
      return this.musicEnabled;
    }

    syncMusic() {
      if (!this.ctx) return;
      if (this.musicEnabled && this.ctx.state === 'running') {
        this.startMusicLoop();
      } else {
        this.stopMusicLoop();
      }
    }

    startMusicLoop() {
      if (this.musicNodes || !this.ctx || this.ctx.state !== 'running') return;
      try {
        const now = this.ctx.currentTime;
        const master = this.ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(0.032, now + 1.4);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(420, now);

        const oscA = this.ctx.createOscillator();
        oscA.type = 'sine';
        oscA.frequency.setValueAtTime(110, now); // A2 warm cavern drone

        const oscB = this.ctx.createOscillator();
        oscB.type = 'triangle';
        oscB.frequency.setValueAtTime(164.81, now); // E3 fifth harmonic

        const padGainB = this.ctx.createGain();
        padGainB.gain.setValueAtTime(0.45, now);

        oscA.connect(filter);
        oscB.connect(padGainB);
        padGainB.connect(filter);
        filter.connect(master);
        master.connect(this.ctx.destination);

        oscA.start(now);
        oscB.start(now);

        this.musicNodes = { master, oscA, oscB };

        // Subtle periodic cavern harmonic chime while music is active
        const chimeScale = [220, 277.18, 329.63, 440, 329.63, 277.18];
        let step = 0;
        this.musicTimer = setInterval(() => {
          if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
          const freq = chimeScale[step % chimeScale.length];
          step++;
          this.playToneRaw(freq, 0.9, 'sine', 0.018, null);
        }, 2600);
      } catch (_) {
        // Safe audio fallback
      }
    }

    stopMusicLoop() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      if (!this.musicNodes || !this.ctx) return;
      try {
        const { master, oscA, oscB } = this.musicNodes;
        const now = this.ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        setTimeout(() => {
          try {
            oscA.stop();
            oscB.stop();
            oscA.disconnect();
            oscB.disconnect();
            master.disconnect();
          } catch (_) {}
        }, 400);
      } catch (_) {}
      this.musicNodes = null;
    }

    playToneRaw(freq, duration, type = 'sine', gainVal = 0.08, slideTo = null) {
      if (!this.ctx || this.ctx.state !== 'running') return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) {
          osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
        }
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {
        // Safe audio fallback
      }
    }

    playTone(freq, duration, type = 'sine', gainVal = 0.08, slideTo = null) {
      if (!this.soundEnabled) return;
      this.playToneRaw(freq, duration, type, gainVal, slideTo);
    }

    playClick() {
      this.playTone(540, 0.065, 'triangle', 0.045, 390);
    }

    playLocked() {
      this.playTone(145, 0.12, 'sawtooth', 0.035, 110);
    }

    playJump() {
      this.playTone(170, 0.14, 'triangle', 0.06, 330);
    }

    playLand() {
      this.playTone(95, 0.08, 'sine', 0.05, 58);
    }

    playCrystalResonate(index = 0) {
      const notes = [440, 554.37, 659.25, 880];
      const base = notes[index % notes.length];
      this.playTone(base, 0.36, 'sine', 0.08, base * 1.02);
      setTimeout(() => this.playTone(base * 1.5, 0.42, 'triangle', 0.05), 55);
    }

    playGateActivate() {
      [220, 329.63, 440, 659.25].forEach((freq, idx) => {
        setTimeout(() => this.playTone(freq, 0.45, 'triangle', 0.07), idx * 75);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4B. PROGRESSION & FUTURE LEVEL UNLOCK MANAGER
     Level 1 is unlocked initially; Levels 2-10 start locked and can be
     unlocked sequentially in Phase 3+.
     ------------------------------------------------------------------------ */
  class ProgressionManager {
    constructor() {
      this.unlockedLevels = new Set([1]);
      this.completedLevels = new Set();
      this.load();
    }

    load() {
      try {
        const raw = localStorage.getItem(CONFIG.STORAGE_PROGRESS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.unlocked) && parsed.unlocked.length > 0) {
            this.unlockedLevels = new Set(parsed.unlocked.map(Number));
          }
          if (Array.isArray(parsed.completed)) {
            this.completedLevels = new Set(parsed.completed.map(Number));
          }
        }
      } catch (_) {
        // Fallback to default Level 1 unlocked
      }
      this.unlockedLevels.add(1);
    }

    save() {
      try {
        localStorage.setItem(
          CONFIG.STORAGE_PROGRESS_KEY,
          JSON.stringify({
            unlocked: Array.from(this.unlockedLevels).sort((a, b) => a - b),
            completed: Array.from(this.completedLevels).sort((a, b) => a - b)
          })
        );
      } catch (_) {}
    }

    isUnlocked(levelId) {
      return this.unlockedLevels.has(levelId);
    }

    isCompleted(levelId) {
      return this.completedLevels.has(levelId);
    }

    unlockLevel(levelId) {
      if (levelId >= 1 && levelId <= LEVEL_CONFIGS.length) {
        this.unlockedLevels.add(levelId);
        this.save();
      }
    }

    markCompleted(levelId) {
      this.completedLevels.add(levelId);
      // Future Phase 3+: unlock next chamber when implemented
      const next = LEVEL_CONFIGS.find((l) => l.id === levelId + 1);
      if (next && next.implemented) {
        this.unlockedLevels.add(next.id);
      }
      this.save();
    }
  }

  /* ------------------------------------------------------------------------
     5. UNIFIED INPUT MANAGER (Keyboard + Responsive Touch)
     ------------------------------------------------------------------------ */
  class InputManager {
    constructor() {
      this.keys = new Set();
      this.touch = { left: false, right: false, jump: false, interact: false };
      this.prev = { jump: false, interact: false, pause: false, reset: false };
      this.justPressed = { jump: false, interact: false, pause: false, reset: false };
      this.bindEvents();
    }

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        const code = e.code;
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
          e.preventDefault();
        }
        this.keys.add(code);
      });

      window.addEventListener('keyup', (e) => {
        this.keys.delete(e.code);
      });

      window.addEventListener('blur', () => {
        this.keys.clear();
        this.clearTouch();
      });
    }

    clearTouch() {
      this.touch.left = false;
      this.touch.right = false;
      this.touch.jump = false;
      this.touch.interact = false;
    }

    setTouchAction(action, active) {
      if (Object.prototype.hasOwnProperty.call(this.touch, action)) {
        this.touch[action] = active;
      }
    }

    get left() {
      return this.keys.has('ArrowLeft') || this.keys.has('KeyA') || this.touch.left;
    }

    get right() {
      return this.keys.has('ArrowRight') || this.keys.has('KeyD') || this.touch.right;
    }

    get jumpHeld() {
      return (
        this.keys.has('ArrowUp') ||
        this.keys.has('KeyW') ||
        this.keys.has('Space') ||
        this.touch.jump
      );
    }

    get interactHeld() {
      return this.keys.has('KeyE') || this.keys.has('Enter') || this.touch.interact;
    }

    get pauseHeld() {
      return this.keys.has('Escape') || this.keys.has('KeyP');
    }

    get resetHeld() {
      return this.keys.has('KeyR');
    }

    update() {
      const j = this.jumpHeld;
      const i = this.interactHeld;
      const p = this.pauseHeld;
      const r = this.resetHeld;

      this.justPressed.jump = j && !this.prev.jump;
      this.justPressed.interact = i && !this.prev.interact;
      this.justPressed.pause = p && !this.prev.pause;
      this.justPressed.reset = r && !this.prev.reset;

      this.prev.jump = j;
      this.prev.interact = i;
      this.prev.pause = p;
      this.prev.reset = r;
    }
  }

  /* ------------------------------------------------------------------------
     6. ANCIENT AMBER CAVERN ENVIRONMENT & ASSET RENDERER
     Pre-renders static cavern rock, strata, arches, conduits, and stone
     platforms onto an offscreen canvas for smooth 60fps rendering.
     ------------------------------------------------------------------------ */
  class CavernRenderer {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.staticCanvas = document.createElement('canvas');
      this.staticCanvas.width = width;
      this.staticCanvas.height = height;
      this.staticCtx = this.staticCanvas.getContext('2d');

      this.motes = this.createMotes(92);
      this.lightShafts = [
        { x: 190, w: 120, tilt: 140, alpha: 0.08, speed: 0.45 },
        { x: 540, w: 165, tilt: 160, alpha: 0.095, speed: 0.35 },
        { x: 950, w: 135, tilt: 130, alpha: 0.075, speed: 0.52 }
      ];
    }

    createMotes(count) {
      const rand = mulberry32(70801);
      const motes = [];
      for (let i = 0; i < count; i++) {
        motes.push({
          x: rand() * this.width,
          y: rand() * this.height,
          r: 1.0 + rand() * 2.4,
          vy: -8 - rand() * 16,
          vx: (rand() - 0.5) * 10,
          phase: rand() * Math.PI * 2,
          alpha: 0.25 + rand() * 0.55,
          warm: rand() > 0.25
        });
      }
      return motes;
    }

    bakeChamberStatic(level) {
      const ctx = this.staticCtx;
      const W = this.width;
      const H = this.height;
      const rand = mulberry32(708 + level.id * 97);

      ctx.clearRect(0, 0, W, H);

      // 1. Deep Subterranean Cavern Backdrop
      const bgGrad = ctx.createRadialGradient(W * 0.52, H * 0.36, 40, W * 0.5, H * 0.5, W * 0.78);
      bgGrad.addColorStop(0, '#2b180b');
      bgGrad.addColorStop(0.42, '#180f09');
      bgGrad.addColorStop(0.82, '#0d0907');
      bgGrad.addColorStop(1, '#060403');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Distant Cavern Rock Silhouettes & Carved Arches
      this.drawDistantCavernLayers(ctx, W, H, rand);

      // 3. Ceiling Stalactites & Cavern Rim Framing
      this.drawCavernFraming(ctx, W, H, rand);

      // 4. Static Brass Pipe Conduits Mounted to Cavern Walls
      if (level.conduits) {
        for (const path of level.conduits) {
          this.drawStaticConduit(ctx, path);
        }
      }

      // 5. Supporting Stone Pillars & Corbels Behind Platforms
      for (const plat of level.platforms) {
        if (plat.pillar) {
          this.drawSupportPillar(ctx, plat, H);
        }
      }

      // 6. Detailed Stone Platforms
      for (const plat of level.platforms) {
        this.drawStonePlatform(ctx, plat, rand);
      }
    }

    drawDistantCavernLayers(ctx, W, H, rand) {
      // Far basalt ridge
      ctx.fillStyle = '#120b07';
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 64) {
        const y = 340 + Math.sin(x * 0.008) * 48 + (rand() - 0.5) * 36;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Ancient carved subterranean arches in background
      const archPositions = [250, 640, 1020];
      for (const ax of archPositions) {
        ctx.save();
        ctx.strokeStyle = 'rgba(72, 47, 27, 0.36)';
        ctx.lineWidth = 24;
        ctx.beginPath();
        ctx.arc(ax, 380, 130, Math.PI, 0);
        ctx.lineTo(ax + 130, 650);
        ctx.moveTo(ax - 130, 380);
        ctx.lineTo(ax - 130, 650);
        ctx.stroke();

        // Carved inner rib
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.07)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ax, 380, 114, Math.PI, 0);
        ctx.stroke();
        ctx.restore();
      }

      // Midground jagged stalagmites
      ctx.fillStyle = '#140d09';
      for (let i = 0; i < 16; i++) {
        const sx = i * 88 + rand() * 35;
        const sw = 28 + rand() * 36;
        const sh = 70 + rand() * 110;
        ctx.beginPath();
        ctx.moveTo(sx - sw * 0.5, H);
        ctx.lineTo(sx - sw * 0.14, H - sh * 0.68);
        ctx.lineTo(sx, H - sh);
        ctx.lineTo(sx + sw * 0.18, H - sh * 0.62);
        ctx.lineTo(sx + sw * 0.5, H);
        ctx.closePath();
        ctx.fill();
      }
    }

    drawCavernFraming(ctx, W, H, rand) {
      // Ceiling rock mass + hanging stalactites
      ctx.fillStyle = '#0a0705';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, 72);
      for (let x = W; x >= 0; x -= 42) {
        const drop = 36 + (rand() > 0.62 ? 42 + rand() * 58 : rand() * 24);
        ctx.lineTo(x, drop);
      }
      ctx.closePath();
      ctx.fill();

      // Subtle rim highlight along ceiling rock edges
      ctx.strokeStyle = 'rgba(180, 110, 44, 0.14)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Left & right rough cavern boundary walls
      ctx.fillStyle = '#090604';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(28, 0);
      for (let y = 0; y <= H; y += 54) {
        ctx.lineTo(14 + rand() * 24, y);
      }
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(W - 28, 0);
      for (let y = 0; y <= H; y += 54) {
        ctx.lineTo(W - (14 + rand() * 24), y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }

    drawStaticConduit(ctx, points) {
      if (!points || points.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Outer dark pipe casing
      ctx.strokeStyle = '#251a12';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.stroke();

      // Inner bronze pipe body
      ctx.strokeStyle = '#5c3f24';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Brass joint collars at vertices
      for (const [px, py] of points) {
        ctx.fillStyle = '#8b5e34';
        ctx.strokeStyle = '#22160d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    drawSupportPillar(ctx, plat, canvasHeight) {
      const px = plat.x + plat.w * 0.5;
      const pw = Math.min(44, plat.w * 0.24);
      const topY = plat.y + plat.h;
      const botY = canvasHeight;

      const pGrad = ctx.createLinearGradient(px - pw / 2, topY, px + pw / 2, topY);
      pGrad.addColorStop(0, '#140f0c');
      pGrad.addColorStop(0.35, '#2b2019');
      pGrad.addColorStop(0.7, '#1d1510');
      pGrad.addColorStop(1, '#100b08');

      ctx.fillStyle = pGrad;
      ctx.fillRect(px - pw / 2, topY, pw, botY - topY);

      // Decorative horizontal stone bands
      ctx.fillStyle = 'rgba(214, 162, 94, 0.16)';
      for (let y = topY + 26; y < botY - 40; y += 52) {
        ctx.fillRect(px - pw / 2 - 4, y, pw + 8, 6);
      }

      // Angled stone corbel brackets under platform
      ctx.fillStyle = '#241b15';
      ctx.beginPath();
      ctx.moveTo(px - pw / 2 - 22, topY);
      ctx.lineTo(px - pw / 2, topY);
      ctx.lineTo(px - pw / 2, topY + 24);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(px + pw / 2 + 22, topY);
      ctx.lineTo(px + pw / 2, topY);
      ctx.lineTo(px + pw / 2, topY + 24);
      ctx.closePath();
      ctx.fill();
    }

    drawStonePlatform(ctx, plat, rand) {
      const { x, y, w, h, style } = plat;
      ctx.save();

      // Drop shadow beneath suspended slabs
      if (style !== 'bedrock' && style !== 'trench') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(x + 4, y + 6, w, h + 6);
      }

      // Main carved stone gradient
      const stoneGrad = ctx.createLinearGradient(x, y, x, y + h);
      if (style === 'trench') {
        stoneGrad.addColorStop(0, '#1c1511');
        stoneGrad.addColorStop(1, '#0d0907');
      } else {
        stoneGrad.addColorStop(0, '#46382d');
        stoneGrad.addColorStop(0.24, '#30251e');
        stoneGrad.addColorStop(0.85, '#1d1612');
        stoneGrad.addColorStop(1, '#120d0a');
      }
      ctx.fillStyle = stoneGrad;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 4);
      ctx.fill();

      // Top carved capstone trim
      const capH = Math.min(9, h * 0.36);
      const capGrad = ctx.createLinearGradient(x, y, x, y + capH);
      capGrad.addColorStop(0, '#6a5442');
      capGrad.addColorStop(1, '#3d2f24');
      ctx.fillStyle = capGrad;
      ctx.beginPath();
      ctx.roundRect(x, y, w, capH, [4, 4, 1, 1]);
      ctx.fill();

      // Warm rim catch-light along top edge
      ctx.fillStyle = 'rgba(255, 200, 112, 0.24)';
      ctx.fillRect(x + 2, y + 1, w - 4, 1.5);

      // Ashlar stone block seams
      ctx.strokeStyle = 'rgba(10, 7, 5, 0.55)';
      ctx.lineWidth = 1.5;
      const blockW = 58;
      for (let bx = x + blockW; bx < x + w - 12; bx += blockW) {
        ctx.beginPath();
        ctx.moveTo(bx, y + 2);
        ctx.lineTo(bx + (rand() - 0.5) * 3, y + Math.min(h - 4, 28));
        ctx.stroke();
      }

      // Subtle glowing amber mineral veins inlaid into rock
      if (style !== 'trench') {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.28)';
        ctx.lineWidth = 1.4;
        const veinCount = Math.max(1, Math.floor(w / 140));
        for (let v = 0; v < veinCount; v++) {
          const vx = x + 28 + v * 130 + rand() * 40;
          if (vx + 28 < x + w) {
            const vy = y + capH + 5 + rand() * Math.max(4, h - capH - 12);
            ctx.beginPath();
            ctx.moveTo(vx, vy);
            ctx.lineTo(vx + 12, vy + 3);
            ctx.lineTo(vx + 24, vy - 2);
            ctx.stroke();
          }
        }
      }

      // Brass bridge rivets on mechanical bridge platforms
      if (style === 'bridge') {
        ctx.fillStyle = '#b98341';
        for (let rx = x + 16; rx < x + w - 12; rx += 36) {
          ctx.beginPath();
          ctx.arc(rx, y + h * 0.56, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Stone border outline
      ctx.strokeStyle = 'rgba(18, 12, 9, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

      ctx.restore();
    }

    updateMotes(dt, time) {
      for (const m of this.motes) {
        m.y += m.vy * dt;
        m.x += (m.vx + Math.sin(time * 0.9 + m.phase) * 9) * dt;
        if (m.y < -10) {
          m.y = this.height + 8;
          m.x = (m.x + 173) % this.width;
        }
        if (m.x < 0) m.x += this.width;
        if (m.x > this.width) m.x -= this.width;
      }
    }

    renderStatic(ctx) {
      ctx.drawImage(this.staticCanvas, 0, 0);
    }

    renderLightShafts(ctx, time) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const shaft of this.lightShafts) {
        const shimmer = 0.78 + 0.22 * Math.sin(time * shaft.speed + shaft.x * 0.01);
        const grad = ctx.createLinearGradient(shaft.x, 0, shaft.x + shaft.tilt, this.height * 0.9);
        grad.addColorStop(0, `rgba(255, 198, 92, ${shaft.alpha * shimmer})`);
        grad.addColorStop(0.55, `rgba(245, 158, 11, ${shaft.alpha * 0.45 * shimmer})`);
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(shaft.x, 0);
        ctx.lineTo(shaft.x + shaft.w, 0);
        ctx.lineTo(shaft.x + shaft.w + shaft.tilt * 1.35, this.height * 0.92);
        ctx.lineTo(shaft.x + shaft.tilt * 0.75, this.height * 0.92);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    renderConduitPulses(ctx, level, time, resonatedCount) {
      if (!level.conduits) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      level.conduits.forEach((path, idx) => {
        const active = idx < resonatedCount || (idx === 3 && resonatedCount >= level.crystalTarget);
        if (!active) return;

        // Soft glowing line
        ctx.strokeStyle = 'rgba(255, 183, 3, 0.48)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(path[0][0], path[0][1]);
        for (let i = 1; i < path.length; i++) {
          ctx.lineTo(path[i][0], path[i][1]);
        }
        ctx.stroke();

        // Traveling energy orb along segments
        const segIdx = Math.floor((time * 1.4 + idx * 0.35) % (path.length - 1));
        const segT = (time * 1.4 + idx * 0.35) % 1;
        const p0 = path[segIdx];
        const p1 = path[segIdx + 1];
        const ox = lerp(p0[0], p1[0], segT);
        const oy = lerp(p0[1], p1[1], segT);

        const orbGrad = ctx.createRadialGradient(ox, oy, 0, ox, oy, 11);
        orbGrad.addColorStop(0, 'rgba(255, 244, 194, 0.95)');
        orbGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.55)');
        orbGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(ox, oy, 11, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    renderMechanicalDecorations(ctx, level, time, powerRatio) {
      const speedBoost = 1 + powerRatio * 0.65;

      // 1. Interlocking Brass & Copper Gears
      if (level.gears) {
        for (const g of level.gears) {
          this.drawGear(ctx, g, time * speedBoost);
        }
      }

      // 2. Oscillating Copper Solenoids
      if (level.solenoids) {
        for (const s of level.solenoids) {
          this.drawSolenoid(ctx, s, time, powerRatio);
        }
      }

      // 3. Reciprocating Brass Pistons
      if (level.pistons) {
        for (const p of level.pistons) {
          this.drawPiston(ctx, p, time * speedBoost);
        }
      }

      // 4. Hanging Swaying Amber Lanterns
      if (level.lanterns) {
        for (const l of level.lanterns) {
          this.drawLantern(ctx, l, time);
        }
      }
    }

    drawGear(ctx, gear, time) {
      const { x, y, radius, teeth, speed, hue } = gear;
      const angle = time * speed;
      const outerR = radius;
      const innerR = radius * 0.82;
      const hubR = radius * 0.28;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Metallic palette by gear alloy
      const colors =
        hue === 'copper'
          ? ['#a86438', '#6e3d1e', '#d6905e']
          : hue === 'bronze'
            ? ['#8a6a42', '#523c22', '#bd955e']
            : ['#b88946', '#694a1f', '#e5bd77'];

      ctx.fillStyle = colors[1];
      ctx.strokeStyle = colors[0];
      ctx.lineWidth = 2;

      // Gear tooth silhouette
      ctx.beginPath();
      const step = (Math.PI * 2) / teeth;
      for (let i = 0; i < teeth; i++) {
        const a0 = i * step;
        const a1 = a0 + step * 0.22;
        const a2 = a0 + step * 0.34;
        const a3 = a0 + step * 0.66;
        const a4 = a0 + step * 0.78;

        if (i === 0) ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
        ctx.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
        ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
        ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
        ctx.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cutout spokes
      ctx.fillStyle = '#130c08';
      const spokes = 5;
      for (let s = 0; s < spokes; s++) {
        const sa = (s * Math.PI * 2) / spokes;
        ctx.beginPath();
        ctx.arc(
          Math.cos(sa) * radius * 0.52,
          Math.sin(sa) * radius * 0.52,
          radius * 0.14,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Center brass hub & axle bolt
      ctx.fillStyle = colors[0];
      ctx.beginPath();
      ctx.arc(0, 0, hubR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = colors[2];
      ctx.beginPath();
      ctx.arc(0, 0, hubR * 0.42, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    drawSolenoid(ctx, sol, time, powerRatio) {
      ctx.save();
      ctx.translate(sol.x, sol.y);
      if (sol.orientation === 'vertical') {
        ctx.rotate(Math.PI / 2);
      }

      const w = sol.orientation === 'vertical' ? sol.height : sol.width;
      const h = sol.orientation === 'vertical' ? sol.width : sol.height;
      const halfW = w / 2;
      const halfH = h / 2;

      // Iron core bar
      ctx.fillStyle = '#2b2420';
      ctx.fillRect(-halfW - 10, -halfH * 0.45, w + 20, h * 0.9);

      // Brass end flanges
      ctx.fillStyle = '#9a6b36';
      ctx.strokeStyle = '#d49d56';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-halfW - 6, -halfH - 4, 12, h + 8);
      ctx.strokeRect(-halfW - 6, -halfH - 4, 12, h + 8);
      ctx.fillRect(halfW - 6, -halfH - 4, 12, h + 8);
      ctx.strokeRect(halfW - 6, -halfH - 4, 12, h + 8);

      // Copper coil windings
      const coilSpan = w - 16;
      const coilW = coilSpan / sol.coils;
      for (let i = 0; i < sol.coils; i++) {
        const cx = -coilSpan / 2 + i * coilW;
        const grad = ctx.createLinearGradient(cx, -halfH, cx, halfH);
        grad.addColorStop(0, '#783c17');
        grad.addColorStop(0.35, '#d97b38');
        grad.addColorStop(0.7, '#994b1d');
        grad.addColorStop(1, '#4f240c');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(cx + 1, -halfH, coilW - 2, h, 4);
        ctx.fill();
      }

      // Oscillating amber electromagnetic ring
      const pulsePos = Math.sin(time * (2.2 + powerRatio * 2.0) + sol.phase) * (coilSpan * 0.44);
      const glowAlpha = 0.45 + 0.35 * powerRatio;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const ringGrad = ctx.createRadialGradient(pulsePos, 0, 2, pulsePos, 0, h * 0.85);
      ringGrad.addColorStop(0, `rgba(255, 232, 163, ${glowAlpha})`);
      ringGrad.addColorStop(0.45, `rgba(245, 158, 11, ${glowAlpha * 0.65})`);
      ringGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(pulsePos, 0, h * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    drawPiston(ctx, piston, time) {
      const lift = (Math.sin(time * 2.1 + piston.phase) * 0.5 + 0.5) * 18;
      const baseX = piston.x;
      const baseY = piston.y;

      ctx.save();
      // Cylinder housing
      ctx.fillStyle = '#38291d';
      ctx.strokeStyle = '#8b6236';
      ctx.lineWidth = 1.5;
      ctx.fillRect(baseX - 13, baseY - piston.height, 26, piston.height);
      ctx.strokeRect(baseX - 13, baseY - piston.height, 26, piston.height);

      // Moving brass rod
      ctx.fillStyle = '#c5924f';
      ctx.fillRect(baseX - 5, baseY - piston.height - 14 - lift, 10, 20 + lift);

      // Piston cap
      ctx.fillStyle = '#704d28';
      ctx.fillRect(baseX - 16, baseY - piston.height - 18 - lift, 32, 8);

      // Pressure dial indicator
      const dialY = baseY - piston.height * 0.52;
      ctx.fillStyle = '#18110c';
      ctx.beginPath();
      ctx.arc(baseX, dialY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d49d56';
      ctx.stroke();

      const needleA = -Math.PI * 0.75 + (lift / 18) * Math.PI * 1.1;
      ctx.strokeStyle = '#ffb703';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(baseX, dialY);
      ctx.lineTo(baseX + Math.cos(needleA) * 5, dialY + Math.sin(needleA) * 5);
      ctx.stroke();
      ctx.restore();
    }

    drawLantern(ctx, lantern, time) {
      const sway = Math.sin(time * 1.3 + lantern.phase) * 0.08;
      ctx.save();
      ctx.translate(lantern.x, lantern.y);
      ctx.rotate(sway);

      // Hanging chain
      ctx.strokeStyle = '#5c4532';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -lantern.length);
      ctx.lineTo(0, 0);
      ctx.stroke();

      // Warm radial glow
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const flicker = 0.88 + 0.12 * Math.sin(time * 7 + lantern.phase);
      const glow = ctx.createRadialGradient(0, 12, 2, 0, 12, 68);
      glow.addColorStop(0, `rgba(255, 224, 130, ${0.42 * flicker})`);
      glow.addColorStop(0.5, `rgba(245, 158, 11, ${0.14 * flicker})`);
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 12, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Brass lantern cage
      ctx.fillStyle = '#8b5e34';
      ctx.fillRect(-8, 0, 16, 4);
      ctx.fillRect(-7, 20, 14, 4);
      ctx.fillStyle = '#ffcf5c';
      ctx.fillRect(-5, 4, 10, 16);
      ctx.strokeStyle = '#4a311a';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-5, 4, 10, 16);

      ctx.restore();
    }

    renderAmberCrystal(ctx, crystal, time, isNearby) {
      const { x, y, scale, phase, resonated } = crystal;
      const pulse = 0.86 + 0.14 * Math.sin(time * 3.0 + phase);
      const glowRadius = (resonated ? 84 : 62) * scale * pulse;

      ctx.save();
      ctx.translate(x, y);

      // Additive ambient aura
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const aura = ctx.createRadialGradient(0, -24 * scale, 4, 0, -24 * scale, glowRadius);
      if (resonated) {
        aura.addColorStop(0, 'rgba(255, 245, 196, 0.72)');
        aura.addColorStop(0.4, 'rgba(255, 183, 3, 0.34)');
        aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      } else {
        aura.addColorStop(0, 'rgba(255, 200, 92, 0.42)');
        aura.addColorStop(0.5, 'rgba(217, 119, 6, 0.16)');
        aura.addColorStop(1, 'rgba(217, 119, 6, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -24 * scale, glowRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Stone mineral collar at base
      ctx.fillStyle = '#2d231c';
      ctx.beginPath();
      ctx.moveTo(-20 * scale, 0);
      ctx.lineTo(-14 * scale, -10 * scale);
      ctx.lineTo(14 * scale, -10 * scale);
      ctx.lineTo(20 * scale, 0);
      ctx.closePath();
      ctx.fill();

      // Side crystal shards + central spire
      const shards = [
        { ox: -10, h: 30, w: 9, tilt: -0.28 },
        { ox: 10, h: 27, w: 9, tilt: 0.26 },
        { ox: 0, h: 46, w: 13, tilt: 0 }
      ];

      for (const s of shards) {
        ctx.save();
        ctx.translate(s.ox * scale, -6 * scale);
        ctx.rotate(s.tilt);

        const h = s.h * scale;
        const w = s.w * scale;
        const grad = ctx.createLinearGradient(-w, -h, w, 0);
        if (resonated) {
          grad.addColorStop(0, '#fff7cc');
          grad.addColorStop(0.45, '#ffb703');
          grad.addColorStop(1, '#c96408');
        } else {
          grad.addColorStop(0, '#ffd670');
          grad.addColorStop(0.5, '#d97706');
          grad.addColorStop(1, '#7c2d12');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-w * 0.7, 0);
        ctx.lineTo(-w * 0.55, -h * 0.72);
        ctx.lineTo(0, -h);
        ctx.lineTo(w * 0.55, -h * 0.72);
        ctx.lineTo(w * 0.7, 0);
        ctx.closePath();
        ctx.fill();

        // Crisp crystal facet highlight
        ctx.strokeStyle = resonated ? 'rgba(255, 250, 220, 0.85)' : 'rgba(255, 214, 128, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -h);
        ctx.lineTo(0, -h * 0.15);
        ctx.strokeStyle = 'rgba(255, 248, 220, 0.5)';
        ctx.stroke();

        ctx.restore();
      }

      // Orbiting resonance sparks when resonated
      if (resonated) {
        for (let k = 0; k < 3; k++) {
          const a = time * 2.6 + k * ((Math.PI * 2) / 3) + phase;
          const sx = Math.cos(a) * 24 * scale;
          const sy = -24 * scale + Math.sin(a * 1.3) * 12 * scale;
          ctx.fillStyle = '#fff3b0';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (isNearby) {
        // Subtle interaction ring indicator
        const ringY = -62 * scale + Math.sin(time * 5) * 3;
        ctx.fillStyle = 'rgba(18, 12, 8, 0.88)';
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-14, ringY - 11, 28, 22, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 12px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', 0, ringY + 0.5);
      }

      ctx.restore();
    }

    renderSolenoidGate(ctx, gate, time, energized, isNearby) {
      const { x, y } = gate;
      ctx.save();
      ctx.translate(x, y);

      // Stone plinth
      ctx.fillStyle = '#2d231b';
      ctx.fillRect(-46, -12, 92, 12);

      // Outer brass solenoid arch
      ctx.strokeStyle = energized ? '#e8b35e' : '#7b5831';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, -56, 38, Math.PI, 0);
      ctx.lineTo(38, -12);
      ctx.moveTo(-38, -56);
      ctx.lineTo(-38, -12);
      ctx.stroke();

      // Inner portal core
      if (energized) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const portalGrad = ctx.createRadialGradient(0, -48, 4, 0, -48, 46);
        portalGrad.addColorStop(0, 'rgba(255, 248, 214, 0.92)');
        portalGrad.addColorStop(0.55, 'rgba(245, 158, 11, 0.52)');
        portalGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.arc(0, -48, 46, 0, Math.PI * 2);
        ctx.fill();

        // Spinning solenoid rings inside portal
        ctx.strokeStyle = 'rgba(255, 226, 138, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -48, 24, 10, time * 1.8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, -48, 24, 10, -time * 1.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(10, 7, 5, 0.72)';
        ctx.beginPath();
        ctx.arc(0, -56, 31, Math.PI, 0);
        ctx.lineTo(31, -12);
        ctx.lineTo(-31, -12);
        ctx.closePath();
        ctx.fill();
      }

      // Status indicator crown at top of arch
      ctx.fillStyle = energized ? '#52d18a' : '#a14820';
      ctx.beginPath();
      ctx.arc(0, -96, 6, 0, Math.PI * 2);
      ctx.fill();

      if (energized && isNearby) {
        const badgeY = -118 + Math.sin(time * 5) * 3;
        ctx.fillStyle = 'rgba(18, 12, 8, 0.9)';
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-26, badgeY - 11, 52, 22, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E / ENTER', 0, badgeY + 0.5);
      }

      ctx.restore();
    }

    renderMotesAndVignette(ctx, time) {
      // Floating amber motes
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const m of this.motes) {
        const twinkle = 0.65 + 0.35 * Math.sin(time * 2.2 + m.phase);
        ctx.fillStyle = m.warm
          ? `rgba(255, 196, 78, ${m.alpha * twinkle})`
          : `rgba(255, 236, 179, ${m.alpha * 0.7 * twinkle})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Atmospheric cavern edge vignette
      const vig = ctx.createRadialGradient(
        this.width * 0.5,
        this.height * 0.48,
        this.width * 0.28,
        this.width * 0.5,
        this.height * 0.5,
        this.width * 0.7
      );
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(4, 2, 1, 0.54)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, this.width, this.height);
    }
  }

  /* ------------------------------------------------------------------------
     7. PLAYER AUTOMATON & PARTICLE SYSTEM
     ------------------------------------------------------------------------ */
  class PlayerAutomaton {
    constructor(spawn) {
      this.w = 28;
      this.h = 44;
      this.reset(spawn);
    }

    reset(spawn) {
      this.x = spawn.x - this.w / 2;
      this.y = spawn.y - this.h;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.walkCycle = 0;
      this.pulseTimer = 0;
    }

    get centerX() {
      return this.x + this.w / 2;
    }

    get centerY() {
      return this.y + this.h / 2;
    }

    get feetY() {
      return this.y + this.h;
    }

    update(dt, input, platforms, particles, sound) {
      const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (moveDir !== 0) this.facing = moveDir;

      const accel = this.onGround ? CONFIG.GROUND_ACCEL : CONFIG.AIR_ACCEL;
      const friction = this.onGround ? CONFIG.GROUND_FRICTION : CONFIG.AIR_FRICTION;

      if (moveDir !== 0) {
        this.vx += moveDir * accel * dt;
        this.vx = clamp(this.vx, -CONFIG.MOVE_SPEED, CONFIG.MOVE_SPEED);
      } else {
        const drop = friction * dt;
        if (Math.abs(this.vx) <= drop) {
          this.vx = 0;
        } else {
          this.vx -= Math.sign(this.vx) * drop;
        }
      }

      // Coyote time & jump buffering for crisp platforming feel
      if (this.onGround) {
        this.coyoteTimer = CONFIG.COYOTE_TIME;
      } else {
        this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
      }

      if (input.justPressed.jump) {
        this.jumpBufferTimer = CONFIG.JUMP_BUFFER;
      } else {
        this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
      }

      if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
        this.vy = CONFIG.JUMP_VELOCITY;
        this.onGround = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        sound.playJump();
        this.spawnDust(particles, 6, -40);
      }

      // Variable jump height
      if (!input.jumpHeld && this.vy < -120) {
        this.vy *= Math.pow(CONFIG.JUMP_CUT_MULTIPLIER, dt * 12);
      }

      this.vy = Math.min(CONFIG.MAX_FALL_SPEED, this.vy + CONFIG.GRAVITY * dt);

      // Horizontal movement + AABB resolution
      this.x += this.vx * dt;
      this.x = clamp(this.x, 18, CONFIG.LOGICAL_WIDTH - 18 - this.w);
      for (const p of platforms) {
        if (this.overlaps(p)) {
          if (this.vx > 0) {
            this.x = p.x - this.w;
          } else if (this.vx < 0) {
            this.x = p.x + p.w;
          }
          this.vx = 0;
        }
      }

      // Vertical movement + AABB resolution
      const wasOnGround = this.onGround;
      this.onGround = false;
      this.y += this.vy * dt;

      for (const p of platforms) {
        if (this.overlaps(p)) {
          if (this.vy > 0) {
            this.y = p.y - this.h;
            if (!wasOnGround && this.vy > 220) {
              sound.playLand();
              this.spawnDust(particles, 7, -25);
            }
            this.vy = 0;
            this.onGround = true;
          } else if (this.vy < 0) {
            this.y = p.y + p.h;
            this.vy = 0;
          }
        }
      }

      if (this.y < 24) {
        this.y = 24;
        if (this.vy < 0) this.vy = 0;
      }

      if (this.onGround && Math.abs(this.vx) > 25) {
        this.walkCycle += dt * (Math.abs(this.vx) / 36);
      } else {
        this.walkCycle = 0;
      }

      if (this.pulseTimer > 0) {
        this.pulseTimer = Math.max(0, this.pulseTimer - dt);
      }
    }

    overlaps(rect) {
      return (
        this.x < rect.x + rect.w &&
        this.x + this.w > rect.x &&
        this.y < rect.y + rect.h &&
        this.y + this.h > rect.y
      );
    }

    spawnDust(particles, count, upwardBias) {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: this.centerX + (Math.random() - 0.5) * 18,
          y: this.feetY - 2,
          vx: (Math.random() - 0.5) * 90,
          vy: upwardBias - Math.random() * 45,
          life: 0.35 + Math.random() * 0.25,
          maxLife: 0.5,
          size: 2 + Math.random() * 2.5,
          color: '#d4b48c'
        });
      }
    }

    triggerResonancePulse() {
      this.pulseTimer = 0.45;
    }

    render(ctx, time) {
      const cx = this.centerX;
      const cy = this.centerY;
      const bob = this.onGround ? Math.abs(Math.sin(this.walkCycle)) * 2.5 : 0;

      ctx.save();

      // Player lantern aura
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const aura = ctx.createRadialGradient(cx, cy - 4, 2, cx, cy - 4, 72);
      aura.addColorStop(0, 'rgba(255, 214, 102, 0.26)');
      aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 72, 0, Math.PI * 2);
      ctx.fill();

      // Expanding resonance shockwave ring when pressing interact
      if (this.pulseTimer > 0) {
        const progress = 1 - this.pulseTimer / 0.45;
        const r = 16 + progress * 68;
        ctx.strokeStyle = `rgba(255, 209, 102, ${(1 - progress) * 0.85})`;
        ctx.lineWidth = 3 * (1 - progress) + 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Ground contact shadow
      if (this.onGround) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.beginPath();
        ctx.ellipse(cx, this.feetY + 1, 13, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.translate(cx, this.feetY - bob);
      ctx.scale(this.facing, 1);

      // Articulated brass legs
      const stride = this.onGround ? Math.sin(this.walkCycle) * 6 : 4;
      ctx.strokeStyle = '#7b552d';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -14);
      ctx.lineTo(-4 - stride, -2);
      ctx.moveTo(4, -14);
      ctx.lineTo(4 + stride, -2);
      ctx.stroke();

      // Brass chassis torso
      const bodyGrad = ctx.createLinearGradient(-11, -32, 11, -12);
      bodyGrad.addColorStop(0, '#c8924b');
      bodyGrad.addColorStop(1, '#6f4922');
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = '#24160b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-10, -31, 20, 19, 5);
      ctx.fill();
      ctx.stroke();

      // Glowing amber core chest window
      const corePulse = 0.85 + 0.15 * Math.sin(time * 5);
      ctx.fillStyle = `rgba(255, 196, 61, ${corePulse})`;
      ctx.beginPath();
      ctx.arc(2, -21, 4, 0, Math.PI * 2);
      ctx.fill();

      // Explorer hood / helmet
      ctx.fillStyle = '#4e3726';
      ctx.beginPath();
      ctx.roundRect(-10, -44, 20, 15, [8, 8, 4, 4]);
      ctx.fill();
      ctx.stroke();

      // Glowing visor eye
      ctx.fillStyle = '#ffe599';
      ctx.beginPath();
      ctx.roundRect(1, -39, 7, 4.5, 2);
      ctx.fill();

      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     8. MAIN GAME ENGINE & STATE MANAGEMENT SYSTEM
     ------------------------------------------------------------------------ */
  const SVG_LOCK_CLOSED =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  const SVG_LOCK_OPEN =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.8"/></svg>';

  class AmberSolenoidEngine {
    constructor() {
      this.canvasStage = document.getElementById('canvas-stage');
      this.canvas = document.getElementById('game-canvas');
      this.ctx = this.canvas.getContext('2d');

      this.sound = new SoundEngine();
      this.progression = new ProgressionManager();
      this.input = new InputManager();
      this.cavern = new CavernRenderer(CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);
      this.player = new PlayerAutomaton(LEVEL_CONFIGS[0].spawn);

      this.state = GAME_STATES.TITLE;
      this.activeLevel = LEVEL_CONFIGS[0];
      this.selectedLevelId = 1;

      this.crystals = [];
      this.particles = [];
      this.elapsedTime = 0;
      this.globalTime = 0;
      this.lastFrameTime = performance.now();
      this.touchForced = false;
      this.isTouchDevice =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;

      this.cacheDOM();
      this.bindUIEvents();
      this.syncSettingsUI();
      this.buildLevelRegistry();
      this.loadChamber(LEVEL_CONFIGS[0]);
      this.handleResize();
      this.observeResize();
      this.setState(GAME_STATES.TITLE);

      requestAnimationFrame((ts) => this.loop(ts));
    }

    cacheDOM() {
      this.dom = {
        hud: document.getElementById('hud'),
        hudCode: document.getElementById('hud-chamber-code'),
        hudName: document.getElementById('hud-chamber-name'),
        hudCrystals: document.getElementById('hud-crystals'),
        hudTimer: document.getElementById('hud-timer'),
        promptBanner: document.getElementById('prompt-banner'),
        btnSound: document.getElementById('btn-sound'),
        soundIcon: document.getElementById('sound-icon'),
        btnTouchToggle: document.getElementById('btn-touch-toggle'),
        btnRestart: document.getElementById('btn-restart'),
        btnPause: document.getElementById('btn-pause'),
        screenTitle: document.getElementById('screen-title'),
        screenLevels: document.getElementById('screen-levels'),
        screenHowToPlay: document.getElementById('screen-how-to-play'),
        screenSettings: document.getElementById('screen-settings'),
        screenCredits: document.getElementById('screen-credits'),
        screenPause: document.getElementById('screen-pause'),
        screenComplete: document.getElementById('screen-complete'),
        toggleSound: document.getElementById('toggle-sound'),
        toggleMusic: document.getElementById('toggle-music'),
        toggleTouchSetting: document.getElementById('toggle-touch-setting'),
        levelsGrid: document.getElementById('levels-grid'),
        inspCode: document.getElementById('insp-code'),
        inspStatus: document.getElementById('insp-status'),
        inspName: document.getElementById('insp-name'),
        inspDesc: document.getElementById('insp-desc'),
        inspMeta: document.getElementById('insp-meta'),
        btnLaunchSelected: document.getElementById('btn-launch-selected'),
        completeTime: document.getElementById('complete-time'),
        completeCrystals: document.getElementById('complete-crystals'),
        completeCode: document.getElementById('complete-code'),
        touchControls: document.getElementById('touch-controls')
      };
    }

    triggerButtonFeedback(el, isLocked = false) {
      this.sound.unlock();
      if (isLocked) {
        this.sound.playLocked();
      } else {
        this.sound.playClick();
      }
      if (el && el.classList) {
        el.classList.remove('btn-clicked');
        void el.offsetWidth;
        el.classList.add('btn-clicked');
      }
    }

    bindUIEvents() {
      // Main Menu Navigation Buttons
      const btnPlay = document.getElementById('btn-play');
      btnPlay.addEventListener('click', () => {
        this.triggerButtonFeedback(btnPlay);
        this.setState(GAME_STATES.LEVEL_SELECT);
      });

      const btnLevels = document.getElementById('btn-levels');
      btnLevels.addEventListener('click', () => {
        this.triggerButtonFeedback(btnLevels);
        this.setState(GAME_STATES.LEVEL_SELECT);
      });

      const btnHowToPlay = document.getElementById('btn-how-to-play');
      btnHowToPlay.addEventListener('click', () => {
        this.triggerButtonFeedback(btnHowToPlay);
        this.setState(GAME_STATES.HOW_TO_PLAY);
      });

      const btnSettings = document.getElementById('btn-settings');
      btnSettings.addEventListener('click', () => {
        this.triggerButtonFeedback(btnSettings);
        this.syncSettingsUI();
        this.setState(GAME_STATES.SETTINGS);
      });

      const btnCredits = document.getElementById('btn-credits');
      btnCredits.addEventListener('click', () => {
        this.triggerButtonFeedback(btnCredits);
        this.setState(GAME_STATES.CREDITS);
      });

      // Back to Main Menu Buttons
      const backBindings = [
        ['btn-levels-back', GAME_STATES.TITLE],
        ['btn-how-to-play-back', GAME_STATES.TITLE],
        ['btn-settings-back', GAME_STATES.TITLE],
        ['btn-credits-back', GAME_STATES.TITLE]
      ];
      for (const [id, targetState] of backBindings) {
        const el = document.getElementById(id);
        el.addEventListener('click', () => {
          this.triggerButtonFeedback(el);
          this.setState(targetState);
        });
      }

      // Level Launch
      this.dom.btnLaunchSelected.addEventListener('click', () => {
        const cfg = LEVEL_CONFIGS.find((l) => l.id === this.selectedLevelId);
        const unlocked = cfg && this.progression.isUnlocked(cfg.id);
        if (cfg && unlocked && cfg.implemented) {
          this.triggerButtonFeedback(this.dom.btnLaunchSelected);
          this.startChamber(cfg.id);
        } else {
          this.triggerButtonFeedback(this.dom.btnLaunchSelected, true);
        }
      });

      // Settings Screen Switches
      this.dom.toggleSound.addEventListener('click', () => {
        this.sound.toggleSound();
        this.syncSettingsUI();
        this.triggerButtonFeedback(this.dom.toggleSound);
      });

      this.dom.toggleMusic.addEventListener('click', () => {
        this.sound.toggleMusic();
        this.syncSettingsUI();
        this.triggerButtonFeedback(this.dom.toggleMusic);
      });

      this.dom.toggleTouchSetting.addEventListener('click', () => {
        this.touchForced = !this.touchForced;
        this.syncSettingsUI();
        this.syncTouchVisibility();
        this.triggerButtonFeedback(this.dom.toggleTouchSetting);
      });

      // HUD Buttons
      this.dom.btnSound.addEventListener('click', () => {
        this.sound.toggleSound();
        this.syncSettingsUI();
        this.triggerButtonFeedback(this.dom.btnSound);
      });

      this.dom.btnTouchToggle.addEventListener('click', () => {
        this.touchForced = !this.touchForced;
        this.syncSettingsUI();
        this.syncTouchVisibility();
        this.triggerButtonFeedback(this.dom.btnTouchToggle);
      });

      this.dom.btnRestart.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.btnRestart);
        this.startChamber(this.activeLevel.id);
      });

      this.dom.btnPause.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.btnPause);
        this.togglePause();
      });

      // Pause & Complete Modals
      const btnResume = document.getElementById('btn-resume');
      btnResume.addEventListener('click', () => {
        this.triggerButtonFeedback(btnResume);
        this.setState(GAME_STATES.PLAYING);
      });

      const btnPauseRestart = document.getElementById('btn-pause-restart');
      btnPauseRestart.addEventListener('click', () => {
        this.triggerButtonFeedback(btnPauseRestart);
        this.startChamber(this.activeLevel.id);
      });

      const btnPauseLevels = document.getElementById('btn-pause-levels');
      btnPauseLevels.addEventListener('click', () => {
        this.triggerButtonFeedback(btnPauseLevels);
        this.setState(GAME_STATES.LEVEL_SELECT);
      });

      const btnPauseTitle = document.getElementById('btn-pause-title');
      btnPauseTitle.addEventListener('click', () => {
        this.triggerButtonFeedback(btnPauseTitle);
        this.setState(GAME_STATES.TITLE);
      });

      const btnReplay = document.getElementById('btn-replay');
      btnReplay.addEventListener('click', () => {
        this.triggerButtonFeedback(btnReplay);
        this.startChamber(this.activeLevel.id);
      });

      const btnCompleteLevels = document.getElementById('btn-complete-levels');
      btnCompleteLevels.addEventListener('click', () => {
        this.triggerButtonFeedback(btnCompleteLevels);
        this.setState(GAME_STATES.LEVEL_SELECT);
      });

      const btnCompleteTitle = document.getElementById('btn-complete-title');
      btnCompleteTitle.addEventListener('click', () => {
        this.triggerButtonFeedback(btnCompleteTitle);
        this.setState(GAME_STATES.TITLE);
      });

      // Multi-touch pointer bindings for responsive mobile pad
      const touchButtons = this.dom.touchControls.querySelectorAll('.touch-btn');
      touchButtons.forEach((btn) => {
        const action = btn.dataset.action;
        const setActive = (active, ev) => {
          if (ev) ev.preventDefault();
          this.sound.unlock();
          this.input.setTouchAction(action, active);
          btn.classList.toggle('pressed', active);
        };
        btn.addEventListener('pointerdown', (e) => setActive(true, e));
        btn.addEventListener('pointerup', (e) => setActive(false, e));
        btn.addEventListener('pointercancel', (e) => setActive(false, e));
        btn.addEventListener('pointerleave', (e) => setActive(false, e));
      });
    }

    syncSettingsUI() {
      const soundOn = this.sound.soundEnabled;
      const musicOn = this.sound.musicEnabled;

      // Sync HUD sound button
      this.dom.soundIcon.textContent = soundOn ? '♪' : '✕';
      this.dom.btnSound.classList.toggle('active', soundOn);

      // Sync Settings switches
      const updateSwitch = (el, active) => {
        el.classList.toggle('active', active);
        el.setAttribute('aria-checked', String(active));
        const label = el.querySelector('.toggle-label');
        if (label) label.textContent = active ? 'ON' : 'OFF';
      };

      updateSwitch(this.dom.toggleSound, soundOn);
      updateSwitch(this.dom.toggleMusic, musicOn);
      updateSwitch(this.dom.toggleTouchSetting, this.touchForced);
    }

    observeResize() {
      window.addEventListener('resize', () => this.handleResize());
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => this.handleResize());
        ro.observe(this.canvasStage);
      }
    }

    handleResize() {
      const rect = this.canvasStage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.MAX_DPR);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
        this.canvas.width = targetW;
        this.canvas.height = targetH;
      }
    }

    buildLevelRegistry() {
      this.dom.levelsGrid.innerHTML = '';
      for (const lvl of LEVEL_CONFIGS) {
        const unlocked = this.progression.isUnlocked(lvl.id);
        const completed = this.progression.isCompleted(lvl.id);
        const diffClass = `diff-${lvl.difficulty.toLowerCase()}`;

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `level-card${unlocked ? '' : ' locked'}${lvl.id === this.selectedLevelId ? ' selected' : ''}`;
        card.dataset.levelId = String(lvl.id);
        card.setAttribute('role', 'listitem');
        card.setAttribute('aria-label', `${lvl.code}: ${lvl.name}, ${lvl.difficulty}, ${unlocked ? 'Unlocked' : 'Locked'}`);

        card.innerHTML = `
          <div class="level-card-top">
            <span class="level-card-code">${lvl.code}</span>
            <span class="level-lock-icon ${unlocked ? 'unlocked' : ''}" title="${unlocked ? 'Unlocked' : 'Locked'}">
              ${unlocked ? SVG_LOCK_OPEN : SVG_LOCK_CLOSED}
            </span>
          </div>
          <span class="level-card-name">${lvl.name}</span>
          <div class="level-card-bottom">
            <span class="difficulty-badge ${diffClass}">${lvl.difficulty}</span>
            <span class="level-state-label">${completed ? 'CLEARED' : unlocked ? 'OPEN' : 'LOCKED'}</span>
          </div>
        `;

        card.addEventListener('click', () => {
          this.triggerButtonFeedback(card, !unlocked);
          this.selectLevelCard(lvl.id);
        });

        this.dom.levelsGrid.appendChild(card);
      }
      this.selectLevelCard(this.selectedLevelId);
    }

    selectLevelCard(levelId) {
      this.selectedLevelId = levelId;
      const cfg = LEVEL_CONFIGS.find((l) => l.id === levelId) || LEVEL_CONFIGS[0];
      const unlocked = this.progression.isUnlocked(cfg.id);
      const completed = this.progression.isCompleted(cfg.id);

      const cards = this.dom.levelsGrid.querySelectorAll('.level-card');
      cards.forEach((c) => {
        c.classList.toggle('selected', Number(c.dataset.levelId) === levelId);
      });

      this.dom.inspCode.textContent = cfg.code;
      if (!unlocked) {
        this.dom.inspStatus.textContent = 'LOCKED // COMPLETE PRIOR CHAMBER';
      } else if (!cfg.implemented) {
        this.dom.inspStatus.textContent = 'UNLOCKED // UPCOMING PHASE';
      } else {
        this.dom.inspStatus.textContent = completed ? 'CLEARED // REPLAYABLE' : 'UNLOCKED // READY TO ENTER';
      }

      this.dom.inspName.textContent = cfg.name;
      this.dom.inspDesc.textContent = cfg.description;

      this.dom.inspMeta.innerHTML = [
        `SECTOR: ${cfg.sector}`,
        `DIFFICULTY: ${cfg.difficulty.toUpperCase()}`,
        `DEPTH: -${cfg.depthMeters}m`,
        `CRYSTALS: ${cfg.crystalTarget}`,
        `SOLENOIDS: ${cfg.solenoidCount}`
      ]
        .map((txt) => `<span class="meta-chip">${txt}</span>`)
        .join('');

      const canLaunch = unlocked && cfg.implemented;
      this.dom.btnLaunchSelected.disabled = !canLaunch;
      if (!unlocked) {
        this.dom.btnLaunchSelected.textContent = `LOCKED (${cfg.code})`;
      } else if (!cfg.implemented) {
        this.dom.btnLaunchSelected.textContent = `${cfg.code} (PHASE 3+)`;
      } else {
        this.dom.btnLaunchSelected.textContent = `ENTER LEVEL ${String(cfg.id).padStart(2, '0')}`;
      }
    }

    loadChamber(levelConfig) {
      this.activeLevel = levelConfig;
      this.cavern.bakeChamberStatic(levelConfig);
      this.crystals = levelConfig.crystals.map((c) => ({
        ...c,
        resonated: false
      }));
      this.player.reset(levelConfig.spawn);
      this.particles = [];
      this.elapsedTime = 0;
      this.updateHUD();
    }

    startChamber(levelId) {
      const cfg = LEVEL_CONFIGS.find((l) => l.id === levelId && l.implemented);
      if (!cfg || !this.progression.isUnlocked(cfg.id)) return;
      this.loadChamber(cfg);
      this.setState(GAME_STATES.PLAYING);
    }

    setState(newState) {
      this.state = newState;

      this.dom.screenTitle.classList.toggle('hidden', newState !== GAME_STATES.TITLE);
      this.dom.screenLevels.classList.toggle('hidden', newState !== GAME_STATES.LEVEL_SELECT);
      this.dom.screenHowToPlay.classList.toggle('hidden', newState !== GAME_STATES.HOW_TO_PLAY);
      this.dom.screenSettings.classList.toggle('hidden', newState !== GAME_STATES.SETTINGS);
      this.dom.screenCredits.classList.toggle('hidden', newState !== GAME_STATES.CREDITS);
      this.dom.screenPause.classList.toggle('hidden', newState !== GAME_STATES.PAUSED);
      this.dom.screenComplete.classList.toggle('hidden', newState !== GAME_STATES.CHAMBER_COMPLETE);

      const inGameplay = newState === GAME_STATES.PLAYING || newState === GAME_STATES.PAUSED;
      this.dom.hud.classList.toggle('hidden', !inGameplay);

      if (newState !== GAME_STATES.PLAYING) {
        this.dom.promptBanner.classList.add('hidden');
        this.input.clearTouch();
      }

      if (newState === GAME_STATES.LEVEL_SELECT) {
        this.buildLevelRegistry();
      }

      this.syncTouchVisibility();
    }

    syncTouchVisibility() {
      const showTouch =
        this.state === GAME_STATES.PLAYING && (this.isTouchDevice || this.touchForced);
      this.dom.touchControls.classList.toggle('hidden', !showTouch);
      this.dom.btnTouchToggle.classList.toggle('active', this.touchForced || this.isTouchDevice);
    }

    togglePause() {
      if (this.state === GAME_STATES.PLAYING) {
        this.setState(GAME_STATES.PAUSED);
      } else if (this.state === GAME_STATES.PAUSED) {
        this.setState(GAME_STATES.PLAYING);
      }
    }

    get resonatedCount() {
      return this.crystals.filter((c) => c.resonated).length;
    }

    get gateEnergized() {
      return this.resonatedCount >= this.activeLevel.crystalTarget;
    }

    updateHUD() {
      this.dom.hudCode.textContent = this.activeLevel.code;
      this.dom.hudName.textContent = this.activeLevel.name;
      this.dom.hudCrystals.textContent = `${this.resonatedCount} / ${this.activeLevel.crystalTarget}`;
      this.dom.hudTimer.textContent = formatTime(this.elapsedTime);
    }

    spawnBurstParticles(x, y, color, count = 18) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 45 + Math.random() * 140;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 35,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.8,
          size: 2.2 + Math.random() * 2.8,
          color
        });
      }
    }

    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 180 * dt;
        pt.life -= dt;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
        }
      }
    }

    renderParticles(ctx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const pt of this.particles) {
        const alpha = clamp(pt.life / pt.maxLife, 0, 1);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    updateGameplay(dt) {
      if (this.input.justPressed.pause) {
        this.togglePause();
        return;
      }

      if (this.input.justPressed.reset) {
        this.startChamber(this.activeLevel.id);
        return;
      }

      this.elapsedTime += dt;
      this.player.update(dt, this.input, this.activeLevel.platforms, this.particles, this.sound);

      // Find nearest un-resonated crystal & check gate proximity
      let nearCrystal = null;
      let minCrystalDist = Infinity;
      for (const c of this.crystals) {
        if (c.resonated) continue;
        const dx = this.player.centerX - c.x;
        const dy = this.player.centerY - (c.y - 22);
        const dist = Math.hypot(dx, dy);
        if (dist <= CONFIG.CRYSTAL_INTERACT_RADIUS && dist < minCrystalDist) {
          minCrystalDist = dist;
          nearCrystal = c;
        }
      }

      const gate = this.activeLevel.gate;
      const nearGate =
        Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45)) <=
        CONFIG.GATE_INTERACT_RADIUS;

      if (this.input.justPressed.interact) {
        this.player.triggerResonancePulse();
        if (nearCrystal) {
          nearCrystal.resonated = true;
          this.sound.playCrystalResonate(this.resonatedCount - 1);
          this.spawnBurstParticles(nearCrystal.x, nearCrystal.y - 24, '#ffd166', 24);
          if (this.gateEnergized) {
            this.sound.playGateActivate();
          }
        } else if (nearGate && this.gateEnergized) {
          this.completeChamber();
          return;
        }
      }

      // Contextual guidance banner
      if (nearCrystal) {
        this.showPrompt('PRESS [E] OR ⚡ TO ATTUNE AMBER CRYSTAL');
      } else if (nearGate && this.gateEnergized) {
        this.showPrompt('SOLENOID GATE ENERGIZED — PRESS [E] OR ⚡ TO ENTER');
      } else if (nearGate && !this.gateEnergized) {
        const rem = this.activeLevel.crystalTarget - this.resonatedCount;
        this.showPrompt(`GATE DORMANT — ATTUNE ${rem} MORE CRYSTAL${rem > 1 ? 'S' : ''}`);
      } else {
        this.dom.promptBanner.classList.add('hidden');
      }

      this.updateHUD();
    }

    showPrompt(text) {
      this.dom.promptBanner.textContent = text;
      this.dom.promptBanner.classList.remove('hidden');
    }

    completeChamber() {
      this.progression.markCompleted(this.activeLevel.id);
      this.dom.completeTime.textContent = formatTime(this.elapsedTime);
      this.dom.completeCrystals.textContent = `${this.resonatedCount} / ${this.activeLevel.crystalTarget}`;
      this.dom.completeCode.textContent = this.activeLevel.code;
      this.setState(GAME_STATES.CHAMBER_COMPLETE);
    }

    loop(now) {
      const dt = Math.max(0, Math.min((now - this.lastFrameTime) / 1000, CONFIG.MAX_DT));
      this.lastFrameTime = now;
      this.globalTime += dt;

      this.input.update();

      if (this.state === GAME_STATES.PLAYING) {
        this.updateGameplay(dt);
      } else if (this.state === GAME_STATES.PAUSED && this.input.justPressed.pause) {
        this.togglePause();
      } else if (
        this.input.justPressed.pause &&
        (this.state === GAME_STATES.LEVEL_SELECT ||
          this.state === GAME_STATES.HOW_TO_PLAY ||
          this.state === GAME_STATES.SETTINGS ||
          this.state === GAME_STATES.CREDITS)
      ) {
        this.sound.playClick();
        this.setState(GAME_STATES.TITLE);
      }

      // Always animate ambient cavern environment (even behind title & menus)
      this.cavern.updateMotes(dt, this.globalTime);
      this.updateParticles(dt);

      this.render();
      requestAnimationFrame((ts) => this.loop(ts));
    }

    render() {
      const ctx = this.ctx;
      const scaleX = this.canvas.width / CONFIG.LOGICAL_WIDTH;
      const scaleY = this.canvas.height / CONFIG.LOGICAL_HEIGHT;
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

      // 1. Pre-rendered ancient cavern rock, arches, and stone platforms
      this.cavern.renderStatic(ctx);

      // 2. Volumetric cavern light beams
      this.cavern.renderLightShafts(ctx, this.globalTime);

      // 3. Conduit energy pulses
      this.cavern.renderConduitPulses(ctx, this.activeLevel, this.globalTime, this.resonatedCount);

      // 4. Mechanical brass gears, solenoids, pistons, lanterns
      const powerRatio = this.resonatedCount / Math.max(1, this.activeLevel.crystalTarget);
      this.cavern.renderMechanicalDecorations(ctx, this.activeLevel, this.globalTime, powerRatio);

      // 5. Solenoid exit gate
      const gate = this.activeLevel.gate;
      const nearGate =
        this.state === GAME_STATES.PLAYING &&
        Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45)) <=
          CONFIG.GATE_INTERACT_RADIUS;
      this.cavern.renderSolenoidGate(ctx, gate, this.globalTime, this.gateEnergized, nearGate);

      // 6. Glowing amber crystals
      for (const crystal of this.crystals) {
        const near =
          this.state === GAME_STATES.PLAYING &&
          !crystal.resonated &&
          Math.hypot(this.player.centerX - crystal.x, this.player.centerY - (crystal.y - 22)) <=
            CONFIG.CRYSTAL_INTERACT_RADIUS;
        this.cavern.renderAmberCrystal(ctx, crystal, this.globalTime, near);
      }

      // 7. Player automaton (active during gameplay, pause, or completion)
      if (
        this.state === GAME_STATES.PLAYING ||
        this.state === GAME_STATES.PAUSED ||
        this.state === GAME_STATES.CHAMBER_COMPLETE
      ) {
        this.player.render(ctx, this.globalTime);
      }

      // 8. Foreground particles, floating amber motes, and atmospheric vignette
      this.renderParticles(ctx);
      this.cavern.renderMotesAndVignette(ctx, this.globalTime);
    }
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP ENGINE ON DOM READY
     ------------------------------------------------------------------------ */
  window.addEventListener('DOMContentLoaded', () => {
    window.AmberSolenoidGame = new AmberSolenoidEngine();
  });
})();
