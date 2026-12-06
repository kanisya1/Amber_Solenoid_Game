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
    PUSH_SPEED: 165,
    SOLENOID_ATTRACT_SPEED: 190,
    GROUND_ACCEL: 2400,
    GROUND_FRICTION: 2100,
    AIR_ACCEL: 1700,
    AIR_FRICTION: 750,
    JUMP_VELOCITY: -640,
    JUMP_CUT_MULTIPLIER: 0.48,
    COYOTE_TIME: 0.11,
    JUMP_BUFFER: 0.12,
    CRYSTAL_INTERACT_RADIUS: 68,
    POWER_SWITCH_RADIUS: 66,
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
    EXIT_CONFIRM: 'EXIT_CONFIRM',
    CHAMBER_COMPLETE: 'CHAMBER_COMPLETE'
  });

  /* ------------------------------------------------------------------------
     2. 10-LEVEL CONFIGURATION REGISTRY
     All 10 chambers are playable with distinct layouts, magnetic blocks,
     pressure switches, locked amber doors, and glowing crystals.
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
      description:
        'Push the magnetic block onto the ground pressure switch to unseal the locked amber door and enter the exit gate.',
      implemented: true,
      spawn: { x: 112, y: 620 },
      gate: { x: 1170, y: 620 },
      door: { x: 1055, y: 620, w: 28, h: 112 },
      solenoidDevice: { x: 913, y: 525, w: 84, h: 38, range: 360 },
      powerSwitch: { x: 978, y: 620, w: 30, h: 42 },
      blocks: [{ id: 'B1', x: 640, y: 620, w: 44, h: 44 }],
      switches: [{ id: 'S1', x: 880, y: 620, w: 66 }],
      platforms: [
        { x: 0, y: 620, w: 460, h: 100, style: 'bedrock' },
        { x: 450, y: 648, w: 110, h: 72, style: 'trench' },
        { x: 550, y: 620, w: 730, h: 100, style: 'bedrock' },
        { x: 230, y: 525, w: 175, h: 28, style: 'ledge', pillar: true },
        { x: 55, y: 432, w: 155, h: 28, style: 'ledge', pillar: false },
        { x: 455, y: 450, w: 245, h: 30, style: 'bridge', pillar: true },
        { x: 705, y: 525, w: 155, h: 28, style: 'ledge', pillar: true },
        { x: 965, y: 438, w: 205, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 132, y: 432, scale: 1.0 },
        { id: 'C2', x: 578, y: 450, scale: 1.1 },
        { id: 'C3', x: 1068, y: 438, scale: 1.05 }
      ],
      gears: [
        { x: 350, y: 240, radius: 58, teeth: 14, hue: 'brass' },
        { x: 436, y: 274, radius: 34, teeth: 8, hue: 'copper' },
        { x: 895, y: 215, radius: 70, teeth: 16, hue: 'brass' },
        { x: 992, y: 256, radius: 36, teeth: 9, hue: 'bronze' },
        { x: 1216, y: 392, radius: 32, teeth: 10, hue: 'copper' }
      ],
      solenoids: [
        { x: 578, y: 315, width: 144, height: 42, orientation: 'horizontal', coils: 8 },
        { x: 1170, y: 390, width: 40, height: 116, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 265, y: 620, height: 54 },
        { x: 790, y: 620, height: 58 }
      ],
      lanterns: [
        { x: 195, y: 120, length: 95 },
        { x: 710, y: 95, length: 115 },
        { x: 1055, y: 115, length: 92 }
      ],
      conduits: [
        [[132, 432], [132, 345], [350, 345], [350, 315], [505, 315]],
        [[578, 450], [578, 336]],
        [[1068, 438], [1068, 345], [1170, 345], [1170, 530]],
        [[650, 315], [1170, 315], [1170, 530]]
      ]
    },
    {
      id: 2,
      code: 'G0708-02',
      name: 'Resonant Pillars',
      sector: 'Upper Geode',
      difficulty: 'Apprentice',
      depthMeters: 185,
      crystalTarget: 3,
      solenoidCount: 2,
      parTimeSeconds: 55,
      accentColor: '#fbbf24',
      description:
        'Climb the left stone steps, drop the elevated magnetic block onto the cavern floor, and guide it onto the pressure switch.',
      implemented: true,
      spawn: { x: 96, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [{ id: 'B1', x: 350, y: 525, w: 44, h: 44 }],
      switches: [{ id: 'S1', x: 820, y: 620, w: 66 }],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 110, y: 560, w: 105, h: 24, style: 'ledge', pillar: false },
        { x: 245, y: 525, w: 245, h: 28, style: 'bridge', pillar: true },
        { x: 565, y: 460, w: 185, h: 28, style: 'ledge', pillar: true },
        { x: 830, y: 420, w: 180, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 295, y: 525, scale: 1.0 },
        { id: 'C2', x: 658, y: 460, scale: 1.05 },
        { id: 'C3', x: 920, y: 420, scale: 1.05 }
      ],
      gears: [
        { x: 260, y: 220, radius: 54, teeth: 13, hue: 'brass' },
        { x: 342, y: 252, radius: 32, teeth: 8, hue: 'copper' },
        { x: 960, y: 225, radius: 64, teeth: 15, hue: 'bronze' }
      ],
      solenoids: [
        { x: 658, y: 310, width: 138, height: 40, orientation: 'horizontal', coils: 8 }
      ],
      pistons: [
        { x: 510, y: 620, height: 52 },
        { x: 950, y: 620, height: 56 }
      ],
      lanterns: [
        { x: 220, y: 110, length: 92 },
        { x: 660, y: 100, length: 105 },
        { x: 1075, y: 115, length: 90 }
      ],
      conduits: [
        [[295, 525], [295, 340], [585, 340]],
        [[658, 460], [658, 330]],
        [[920, 420], [920, 310], [1175, 310], [1175, 530]]
      ]
    },
    {
      id: 3,
      code: 'G0708-03',
      name: 'Copper Coil Descent',
      sector: 'Induction Shaft',
      difficulty: 'Apprentice',
      depthMeters: 260,
      crystalTarget: 3,
      solenoidCount: 2,
      parTimeSeconds: 65,
      accentColor: '#f97316',
      description:
        'Coordinate two magnetic blocks across dual pressure switches to unseal the induction shaft amber door.',
      implemented: true,
      spawn: { x: 92, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 325, y: 450, w: 44, h: 44 },
        { id: 'B2', x: 715, y: 620, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 550, y: 620, w: 66 },
        { id: 'S2', x: 895, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 100, y: 535, w: 120, h: 26, style: 'ledge', pillar: false },
        { x: 245, y: 450, w: 225, h: 28, style: 'bridge', pillar: true },
        { x: 560, y: 470, w: 190, h: 28, style: 'ledge', pillar: true },
        { x: 850, y: 435, w: 175, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 290, y: 450, scale: 1.0 },
        { id: 'C2', x: 655, y: 470, scale: 1.05 },
        { id: 'C3', x: 938, y: 435, scale: 1.05 }
      ],
      gears: [
        { x: 470, y: 230, radius: 62, teeth: 14, hue: 'copper' },
        { x: 558, y: 268, radius: 35, teeth: 9, hue: 'brass' },
        { x: 1015, y: 230, radius: 52, teeth: 12, hue: 'bronze' }
      ],
      solenoids: [
        { x: 760, y: 300, width: 144, height: 42, orientation: 'horizontal', coils: 8 }
      ],
      pistons: [
        { x: 230, y: 620, height: 54 },
        { x: 990, y: 620, height: 54 }
      ],
      lanterns: [
        { x: 185, y: 110, length: 90 },
        { x: 620, y: 95, length: 112 },
        { x: 1085, y: 110, length: 95 }
      ],
      conduits: [
        [[290, 450], [290, 300], [685, 300]],
        [[655, 470], [655, 300]],
        [[938, 435], [938, 300], [1175, 300], [1175, 530]]
      ]
    },
    {
      id: 4,
      code: 'G0708-04',
      name: 'Shattered Aqueduct',
      sector: 'Subterranean Reservoir',
      difficulty: 'Standard',
      depthMeters: 340,
      crystalTarget: 3,
      solenoidCount: 3,
      parTimeSeconds: 75,
      accentColor: '#f59e0b',
      description:
        'Navigate the sunken aqueduct basin and align two magnetic blocks onto twin reservoir switches.',
      implemented: true,
      spawn: { x: 90, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 255, y: 528, w: 44, h: 44 },
        { id: 'B2', x: 840, y: 528, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 420, y: 620, w: 66 },
        { id: 'S2', x: 925, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 540, h: 100, style: 'bedrock' },
        { x: 530, y: 644, w: 180, h: 76, style: 'trench' },
        { x: 700, y: 620, w: 580, h: 100, style: 'bedrock' },
        { x: 165, y: 528, w: 215, h: 28, style: 'ledge', pillar: true },
        { x: 465, y: 445, w: 225, h: 28, style: 'bridge', pillar: true },
        { x: 775, y: 528, w: 215, h: 28, style: 'ledge', pillar: true }
      ],
      crystals: [
        { id: 'C1', x: 215, y: 528, scale: 1.0 },
        { id: 'C2', x: 578, y: 445, scale: 1.1 },
        { id: 'C3', x: 945, y: 528, scale: 1.0 }
      ],
      gears: [
        { x: 315, y: 230, radius: 56, teeth: 14, hue: 'brass' },
        { x: 880, y: 225, radius: 66, teeth: 15, hue: 'copper' },
        { x: 974, y: 260, radius: 34, teeth: 8, hue: 'bronze' }
      ],
      solenoids: [
        { x: 578, y: 310, width: 146, height: 42, orientation: 'horizontal', coils: 8 },
        { x: 1175, y: 385, width: 40, height: 112, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 350, y: 620, height: 50 },
        { x: 765, y: 620, height: 54 }
      ],
      lanterns: [
        { x: 190, y: 110, length: 90 },
        { x: 640, y: 100, length: 110 },
        { x: 1065, y: 110, length: 92 }
      ],
      conduits: [
        [[215, 528], [215, 310], [505, 310]],
        [[578, 445], [578, 330]],
        [[655, 310], [1175, 310], [1175, 530]]
      ]
    },
    {
      id: 5,
      code: 'G0708-05',
      name: 'Harmonic Pendulum',
      sector: 'Clockwork Vault',
      difficulty: 'Standard',
      depthMeters: 425,
      crystalTarget: 3,
      solenoidCount: 3,
      parTimeSeconds: 80,
      accentColor: '#eab308',
      description:
        'Drop two suspended magnetic blocks inward from twin vault terraces onto the central pressure switches.',
      implemented: true,
      spawn: { x: 92, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 245, y: 525, w: 44, h: 44 },
        { id: 'B2', x: 840, y: 525, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 470, y: 620, w: 66 },
        { id: 'S2', x: 675, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 155, y: 525, w: 215, h: 28, style: 'ledge', pillar: true },
        { x: 465, y: 445, w: 245, h: 30, style: 'bridge', pillar: true },
        { x: 760, y: 525, w: 185, h: 28, style: 'ledge', pillar: true },
        { x: 970, y: 445, w: 180, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 205, y: 525, scale: 1.0 },
        { id: 'C2', x: 588, y: 445, scale: 1.1 },
        { id: 'C3', x: 1060, y: 445, scale: 1.05 }
      ],
      gears: [
        { x: 380, y: 220, radius: 66, teeth: 16, hue: 'brass' },
        { x: 476, y: 256, radius: 36, teeth: 9, hue: 'copper' },
        { x: 890, y: 225, radius: 60, teeth: 14, hue: 'bronze' }
      ],
      solenoids: [
        { x: 640, y: 295, width: 150, height: 42, orientation: 'horizontal', coils: 9 }
      ],
      pistons: [
        { x: 295, y: 620, height: 52 },
        { x: 960, y: 620, height: 58 }
      ],
      lanterns: [
        { x: 210, y: 115, length: 95 },
        { x: 640, y: 95, length: 110 },
        { x: 1065, y: 115, length: 95 }
      ],
      conduits: [
        [[205, 525], [205, 295], [565, 295]],
        [[588, 445], [588, 315]],
        [[1060, 445], [1060, 295], [1175, 295], [1175, 530]]
      ]
    },
    {
      id: 6,
      code: 'G0708-06',
      name: 'Obsidian Crucible',
      sector: 'Deep Basalt',
      difficulty: 'Challenging',
      depthMeters: 510,
      crystalTarget: 3,
      solenoidCount: 3,
      parTimeSeconds: 90,
      accentColor: '#ea580c',
      description:
        'Scale the basalt bridge to engage the upper switch while positioning the lower block across the crucible floor.',
      implemented: true,
      spawn: { x: 92, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 350, y: 460, w: 44, h: 44 },
        { id: 'B2', x: 760, y: 620, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 645, y: 460, w: 66 },
        { id: 'S2', x: 925, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 115, y: 535, w: 130, h: 26, style: 'ledge', pillar: false },
        { x: 280, y: 460, w: 480, h: 28, style: 'bridge', pillar: true },
        { x: 840, y: 525, w: 165, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 175, y: 535, scale: 1.0 },
        { id: 'C2', x: 510, y: 460, scale: 1.05 },
        { id: 'C3', x: 922, y: 525, scale: 1.05 }
      ],
      gears: [
        { x: 290, y: 230, radius: 58, teeth: 14, hue: 'copper' },
        { x: 950, y: 215, radius: 68, teeth: 16, hue: 'brass' },
        { x: 1044, y: 255, radius: 34, teeth: 9, hue: 'bronze' }
      ],
      solenoids: [
        { x: 540, y: 310, width: 144, height: 40, orientation: 'horizontal', coils: 8 },
        { x: 1175, y: 385, width: 40, height: 112, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 460, y: 620, height: 54 },
        { x: 1005, y: 620, height: 54 }
      ],
      lanterns: [
        { x: 185, y: 110, length: 92 },
        { x: 640, y: 95, length: 108 },
        { x: 1090, y: 110, length: 92 }
      ],
      conduits: [
        [[175, 535], [175, 310], [468, 310]],
        [[510, 460], [510, 330]],
        [[612, 310], [1175, 310], [1175, 530]]
      ]
    },
    {
      id: 7,
      code: 'G0708-07',
      name: 'Bifrost Prism Array',
      sector: 'Crystal Sanctum',
      difficulty: 'Challenging',
      depthMeters: 615,
      crystalTarget: 3,
      solenoidCount: 4,
      parTimeSeconds: 95,
      accentColor: '#fcd34d',
      description:
        'Align the prism bridge block on the high sanctum deck and drop the secondary counterweight onto the lower switch.',
      implemented: true,
      spawn: { x: 88, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 300, y: 455, w: 44, h: 44 },
        { id: 'B2', x: 760, y: 530, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 555, y: 455, w: 66 },
        { id: 'S2', x: 895, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 105, y: 535, w: 120, h: 26, style: 'ledge', pillar: false },
        { x: 245, y: 455, w: 415, h: 28, style: 'bridge', pillar: true },
        { x: 710, y: 530, w: 170, h: 28, style: 'ledge', pillar: true },
        { x: 925, y: 440, w: 185, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 165, y: 535, scale: 1.0 },
        { id: 'C2', x: 435, y: 455, scale: 1.1 },
        { id: 'C3', x: 1018, y: 440, scale: 1.05 }
      ],
      gears: [
        { x: 390, y: 225, radius: 62, teeth: 14, hue: 'brass' },
        { x: 482, y: 260, radius: 32, teeth: 8, hue: 'copper' },
        { x: 960, y: 225, radius: 58, teeth: 14, hue: 'bronze' }
      ],
      solenoids: [
        { x: 700, y: 305, width: 150, height: 42, orientation: 'horizontal', coils: 9 }
      ],
      pistons: [
        { x: 350, y: 620, height: 54 },
        { x: 640, y: 620, height: 50 }
      ],
      lanterns: [
        { x: 195, y: 110, length: 95 },
        { x: 640, y: 95, length: 110 },
        { x: 1070, y: 115, length: 95 }
      ],
      conduits: [
        [[435, 455], [435, 305], [625, 305]],
        [[775, 305], [1175, 305], [1175, 530]]
      ]
    },
    {
      id: 8,
      code: 'G0708-08',
      name: 'The Twin Solenoids',
      sector: 'Core Substation',
      difficulty: 'Advanced',
      depthMeters: 730,
      crystalTarget: 3,
      solenoidCount: 4,
      parTimeSeconds: 105,
      accentColor: '#d97706',
      description:
        'Start from the central substation and retrieve both elevated magnetic blocks to energize the twin floor switches.',
      implemented: true,
      spawn: { x: 605, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 205, y: 450, w: 44, h: 44 },
        { id: 'B2', x: 960, y: 450, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 375, y: 620, w: 66 },
        { id: 'S2', x: 815, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 370, y: 535, w: 120, h: 26, style: 'ledge', pillar: false },
        { x: 115, y: 450, w: 230, h: 28, style: 'bridge', pillar: true },
        { x: 745, y: 535, w: 120, h: 26, style: 'ledge', pillar: false },
        { x: 890, y: 450, w: 215, h: 28, style: 'bridge', pillar: true },
        { x: 525, y: 425, w: 185, h: 28, style: 'ledge', pillar: true }
      ],
      crystals: [
        { id: 'C1', x: 155, y: 450, scale: 1.0 },
        { id: 'C2', x: 618, y: 425, scale: 1.1 },
        { id: 'C3', x: 1055, y: 450, scale: 1.0 }
      ],
      gears: [
        { x: 330, y: 220, radius: 58, teeth: 14, hue: 'brass' },
        { x: 910, y: 220, radius: 58, teeth: 14, hue: 'copper' }
      ],
      solenoids: [
        { x: 618, y: 290, width: 152, height: 42, orientation: 'horizontal', coils: 9 },
        { x: 1175, y: 385, width: 40, height: 112, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 255, y: 620, height: 54 },
        { x: 960, y: 620, height: 54 }
      ],
      lanterns: [
        { x: 215, y: 110, length: 92 },
        { x: 618, y: 95, length: 108 },
        { x: 1030, y: 110, length: 92 }
      ],
      conduits: [
        [[155, 450], [155, 290], [540, 290]],
        [[618, 425], [618, 310]],
        [[695, 290], [1175, 290], [1175, 530]]
      ]
    },
    {
      id: 9,
      code: 'G0708-09',
      name: 'Chrono-Gear Abyss',
      sector: 'Ancient Foundry',
      difficulty: 'Expert',
      depthMeters: 860,
      crystalTarget: 3,
      solenoidCount: 5,
      parTimeSeconds: 115,
      accentColor: '#fb923c',
      description:
        'Ascend the multi-tier foundry scaffolding to trigger the high vault switch before completing the lower lock.',
      implemented: true,
      spawn: { x: 90, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 485, y: 365, w: 44, h: 44 },
        { id: 'B2', x: 815, y: 525, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 705, y: 365, w: 66 },
        { id: 'S2', x: 920, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 110, y: 535, w: 125, h: 26, style: 'ledge', pillar: false },
        { x: 265, y: 450, w: 145, h: 26, style: 'ledge', pillar: true },
        { x: 440, y: 365, w: 355, h: 28, style: 'bridge', pillar: true },
        { x: 755, y: 525, w: 190, h: 28, style: 'ledge', pillar: true }
      ],
      crystals: [
        { id: 'C1', x: 172, y: 535, scale: 1.0 },
        { id: 'C2', x: 338, y: 450, scale: 1.05 },
        { id: 'C3', x: 605, y: 365, scale: 1.1 }
      ],
      gears: [
        { x: 295, y: 215, radius: 66, teeth: 16, hue: 'brass' },
        { x: 392, y: 252, radius: 36, teeth: 9, hue: 'copper' },
        { x: 960, y: 225, radius: 64, teeth: 15, hue: 'bronze' },
        { x: 1054, y: 260, radius: 34, teeth: 8, hue: 'brass' }
      ],
      solenoids: [
        { x: 630, y: 235, width: 150, height: 42, orientation: 'horizontal', coils: 9 },
        { x: 1175, y: 385, width: 40, height: 116, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 520, y: 620, height: 56 },
        { x: 1005, y: 620, height: 52 }
      ],
      lanterns: [
        { x: 195, y: 110, length: 92 },
        { x: 630, y: 90, length: 98 },
        { x: 1085, y: 110, length: 92 }
      ],
      conduits: [
        [[605, 365], [605, 255]],
        [[705, 235], [1175, 235], [1175, 530]]
      ]
    },
    {
      id: 10,
      code: 'G0708-10',
      name: 'Heart of G0708',
      sector: 'Prime Solenoid Core',
      difficulty: 'Master',
      depthMeters: 1000,
      crystalTarget: 3,
      solenoidCount: 6,
      parTimeSeconds: 125,
      accentColor: '#ffe066',
      description:
        'Master the Prime Solenoid Core by uniting the upper bridge block and eastern terrace counterweight.',
      implemented: true,
      spawn: { x: 86, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      blocks: [
        { id: 'B1', x: 285, y: 450, w: 44, h: 44 },
        { id: 'B2', x: 895, y: 445, w: 44, h: 44 }
      ],
      switches: [
        { id: 'S1', x: 555, y: 450, w: 66 },
        { id: 'S2', x: 775, y: 620, w: 66 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 95, y: 535, w: 115, h: 26, style: 'ledge', pillar: false },
        { x: 235, y: 450, w: 420, h: 28, style: 'bridge', pillar: true },
        { x: 710, y: 530, w: 115, h: 26, style: 'ledge', pillar: false },
        { x: 825, y: 445, w: 205, h: 28, style: 'bridge', pillar: true }
      ],
      crystals: [
        { id: 'C1', x: 152, y: 535, scale: 1.0 },
        { id: 'C2', x: 430, y: 450, scale: 1.15 },
        { id: 'C3', x: 985, y: 445, scale: 1.1 }
      ],
      gears: [
        { x: 350, y: 220, radius: 66, teeth: 16, hue: 'brass' },
        { x: 448, y: 256, radius: 36, teeth: 9, hue: 'copper' },
        { x: 890, y: 215, radius: 68, teeth: 16, hue: 'brass' },
        { x: 988, y: 252, radius: 36, teeth: 9, hue: 'bronze' }
      ],
      solenoids: [
        { x: 640, y: 285, width: 164, height: 44, orientation: 'horizontal', coils: 10 },
        { x: 1175, y: 385, width: 42, height: 118, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 325, y: 620, height: 56 },
        { x: 940, y: 620, height: 58 }
      ],
      lanterns: [
        { x: 185, y: 110, length: 92 },
        { x: 640, y: 92, length: 105 },
        { x: 1065, y: 110, length: 92 }
      ],
      conduits: [
        [[152, 535], [152, 285], [558, 285]],
        [[430, 450], [430, 285]],
        [[985, 445], [985, 285], [1175, 285], [1175, 530]]
      ]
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

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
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

    playSwitchActivate() {
      this.playTone(293.66, 0.14, 'triangle', 0.07, 440);
    }

    playDoorOpen() {
      this.playTone(196, 0.28, 'triangle', 0.07, 392);
    }

    playSolenoidToggle(active) {
      if (active) {
        this.playTone(185, 0.24, 'sine', 0.08, 370);
      } else {
        this.playTone(310, 0.18, 'sine', 0.06, 155);
      }
    }

    playGateActivate() {
      [220, 329.63, 440, 659.25].forEach((freq, idx) => {
        setTimeout(() => this.playTone(freq, 0.45, 'triangle', 0.07), idx * 75);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4B. PROGRESSION & SAVE MANAGER
     Initially only Level 1 is unlocked. Completing Level N unlocks Level N+1.
     Persists unlocked and completed levels in localStorage.
     ------------------------------------------------------------------------ */
  class ProgressionManager {
    constructor() {
      this.unlockedLevels = new Set([1]);
      this.completedLevels = new Set();
      this.load();
    }

    load() {
      this.unlockedLevels = new Set([1]);
      this.completedLevels = new Set();
      try {
        const raw = localStorage.getItem(CONFIG.STORAGE_PROGRESS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.unlocked)) {
            for (const id of parsed.unlocked) {
              const num = Number(id);
              if (num >= 1 && num <= LEVEL_CONFIGS.length) {
                this.unlockedLevels.add(num);
              }
            }
          }
          if (Array.isArray(parsed.completed)) {
            for (const id of parsed.completed) {
              const num = Number(id);
              if (num >= 1 && num <= LEVEL_CONFIGS.length) {
                this.completedLevels.add(num);
              }
            }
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

    markCompleted(levelId) {
      this.completedLevels.add(levelId);
      const next = LEVEL_CONFIGS.find((l) => l.id === levelId + 1);
      if (next && next.implemented) {
        this.unlockedLevels.add(next.id);
      }
      this.save();
    }

    resetProgress() {
      this.unlockedLevels = new Set([1]);
      this.completedLevels = new Set();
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
     Pre-renders the entire static cavern background (rock, arches, shafts,
     gears, solenoids, pistons, lanterns, conduits, and stone platforms)
     once onto an offscreen canvas—no continuous background animation loops.
     ------------------------------------------------------------------------ */
  class CavernRenderer {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.staticCanvas = document.createElement('canvas');
      this.staticCanvas.width = width;
      this.staticCanvas.height = height;
      this.staticCtx = this.staticCanvas.getContext('2d');

      this.lightShafts = [
        { x: 190, w: 120, tilt: 140, alpha: 0.08 },
        { x: 540, w: 165, tilt: 160, alpha: 0.09 },
        { x: 950, w: 135, tilt: 130, alpha: 0.075 }
      ];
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

      // 3. Static Volumetric Amber Light Shafts
      this.drawStaticLightShafts(ctx);

      // 4. Ceiling Stalactites & Cavern Rim Framing
      this.drawCavernFraming(ctx, W, H, rand);

      // 5. Static Brass Pipe Conduits Mounted to Cavern Walls
      if (level.conduits) {
        for (const path of level.conduits) {
          this.drawStaticConduit(ctx, path);
        }
      }

      // 6. Static Mechanical Decorations (Gears, Solenoids, Pistons, Lanterns)
      this.drawStaticMechanicalDecorations(ctx, level);

      // 7. Supporting Stone Pillars & Corbels Behind Platforms
      for (const plat of level.platforms) {
        if (plat.pillar) {
          this.drawSupportPillar(ctx, plat, H);
        }
      }

      // 8. Detailed Stone Platforms
      for (const plat of level.platforms) {
        this.drawStonePlatform(ctx, plat, rand);
      }

      // 9. Static Amber Dust Specks in Cavern Air
      this.drawStaticCavernSpecks(ctx, rand);
    }

    drawStaticLightShafts(ctx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const shaft of this.lightShafts) {
        const grad = ctx.createLinearGradient(shaft.x, 0, shaft.x + shaft.tilt, this.height * 0.9);
        grad.addColorStop(0, `rgba(255, 198, 92, ${shaft.alpha})`);
        grad.addColorStop(0.55, `rgba(245, 158, 11, ${shaft.alpha * 0.45})`);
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

    drawStaticMechanicalDecorations(ctx, level) {
      if (level.gears) {
        for (const g of level.gears) {
          this.drawGear(ctx, g, 0.25);
        }
      }
      if (level.solenoids) {
        for (const s of level.solenoids) {
          this.drawSolenoid(ctx, s);
        }
      }
      if (level.pistons) {
        for (const p of level.pistons) {
          this.drawPiston(ctx, p);
        }
      }
      if (level.lanterns) {
        for (const l of level.lanterns) {
          this.drawLantern(ctx, l);
        }
      }
    }

    drawStaticCavernSpecks(ctx, rand) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 42; i++) {
        const sx = rand() * this.width;
        const sy = rand() * this.height;
        const sr = 1.0 + rand() * 1.8;
        const alpha = 0.14 + rand() * 0.28;
        ctx.fillStyle = `rgba(255, 206, 102, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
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

    renderStatic(ctx) {
      ctx.drawImage(this.staticCanvas, 0, 0);
    }

    renderConduitPulses(ctx, level, resonatedCount) {
      if (!level.conduits) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      level.conduits.forEach((path, idx) => {
        const active = idx < resonatedCount || (idx === 3 && resonatedCount >= level.crystalTarget);
        if (!active) return;

        ctx.strokeStyle = 'rgba(255, 183, 3, 0.52)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(path[0][0], path[0][1]);
        for (let i = 1; i < path.length; i++) {
          ctx.lineTo(path[i][0], path[i][1]);
        }
        ctx.stroke();
      });
      ctx.restore();
    }

    drawGear(ctx, gear, fixedAngle) {
      const { x, y, radius, teeth, hue } = gear;
      const outerR = radius;
      const innerR = radius * 0.82;
      const hubR = radius * 0.28;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(fixedAngle);

      const colors =
        hue === 'copper'
          ? ['#a86438', '#6e3d1e', '#d6905e']
          : hue === 'bronze'
            ? ['#8a6a42', '#523c22', '#bd955e']
            : ['#b88946', '#694a1f', '#e5bd77'];

      ctx.fillStyle = colors[1];
      ctx.strokeStyle = colors[0];
      ctx.lineWidth = 2;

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

    drawSolenoid(ctx, sol) {
      ctx.save();
      ctx.translate(sol.x, sol.y);
      if (sol.orientation === 'vertical') {
        ctx.rotate(Math.PI / 2);
      }

      const w = sol.orientation === 'vertical' ? sol.height : sol.width;
      const h = sol.orientation === 'vertical' ? sol.width : sol.height;
      const halfW = w / 2;
      const halfH = h / 2;

      ctx.fillStyle = '#2b2420';
      ctx.fillRect(-halfW - 10, -halfH * 0.45, w + 20, h * 0.9);

      ctx.fillStyle = '#9a6b36';
      ctx.strokeStyle = '#d49d56';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-halfW - 6, -halfH - 4, 12, h + 8);
      ctx.strokeRect(-halfW - 6, -halfH - 4, 12, h + 8);
      ctx.fillRect(halfW - 6, -halfH - 4, 12, h + 8);
      ctx.strokeRect(halfW - 6, -halfH - 4, 12, h + 8);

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

      // Static warm induction glow at coil center
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const ringGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, h * 0.85);
      ringGrad.addColorStop(0, 'rgba(255, 232, 163, 0.45)');
      ringGrad.addColorStop(0.45, 'rgba(245, 158, 11, 0.25)');
      ringGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(0, 0, h * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    drawPiston(ctx, piston) {
      const lift = 9;
      const baseX = piston.x;
      const baseY = piston.y;

      ctx.save();
      ctx.fillStyle = '#38291d';
      ctx.strokeStyle = '#8b6236';
      ctx.lineWidth = 1.5;
      ctx.fillRect(baseX - 13, baseY - piston.height, 26, piston.height);
      ctx.strokeRect(baseX - 13, baseY - piston.height, 26, piston.height);

      ctx.fillStyle = '#c5924f';
      ctx.fillRect(baseX - 5, baseY - piston.height - 14 - lift, 10, 20 + lift);

      ctx.fillStyle = '#704d28';
      ctx.fillRect(baseX - 16, baseY - piston.height - 18 - lift, 32, 8);

      const dialY = baseY - piston.height * 0.52;
      ctx.fillStyle = '#18110c';
      ctx.beginPath();
      ctx.arc(baseX, dialY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d49d56';
      ctx.stroke();

      const needleA = -Math.PI * 0.25;
      ctx.strokeStyle = '#ffb703';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(baseX, dialY);
      ctx.lineTo(baseX + Math.cos(needleA) * 5, dialY + Math.sin(needleA) * 5);
      ctx.stroke();
      ctx.restore();
    }

    drawLantern(ctx, lantern) {
      ctx.save();
      ctx.translate(lantern.x, lantern.y);

      ctx.strokeStyle = '#5c4532';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -lantern.length);
      ctx.lineTo(0, 0);
      ctx.stroke();

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const glow = ctx.createRadialGradient(0, 12, 2, 0, 12, 68);
      glow.addColorStop(0, 'rgba(255, 224, 130, 0.38)');
      glow.addColorStop(0.5, 'rgba(245, 158, 11, 0.12)');
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 12, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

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

    renderAmberCrystal(ctx, crystal, isNearby) {
      const { x, y, scale, resonated } = crystal;
      const glowRadius = (resonated ? 84 : 62) * scale;

      ctx.save();
      ctx.translate(x, y);

      // Static ambient crystal aura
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

      if (!resonated && isNearby) {
        const ringY = -62 * scale;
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

    renderSolenoidGate(ctx, gate, energized, isNearby) {
      const { x, y } = gate;
      ctx.save();
      ctx.translate(x, y);

      ctx.fillStyle = '#2d231b';
      ctx.fillRect(-46, -12, 92, 12);

      ctx.strokeStyle = energized ? '#e8b35e' : '#7b5831';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, -56, 38, Math.PI, 0);
      ctx.lineTo(38, -12);
      ctx.moveTo(-38, -56);
      ctx.lineTo(-38, -12);
      ctx.stroke();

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

        ctx.strokeStyle = 'rgba(255, 226, 138, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -48, 24, 10, 0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, -48, 24, 10, -0.4, 0, Math.PI * 2);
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

      ctx.fillStyle = energized ? '#52d18a' : '#a14820';
      ctx.beginPath();
      ctx.arc(0, -96, 6, 0, Math.PI * 2);
      ctx.fill();

      if (energized && isNearby) {
        const badgeY = -118;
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

    renderVignette(ctx) {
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

    renderPressureSwitch(ctx, sw, door) {
      const x = sw.x;
      const y = sw.y;
      const w = sw.w;
      const plateDrop = sw.pressAnim * 5;

      ctx.save();

      // Ground wire trace from switch toward door
      if (door) {
        ctx.strokeStyle = sw.active ? 'rgba(82, 209, 138, 0.75)' : 'rgba(140, 92, 46, 0.35)';
        ctx.lineWidth = sw.active ? 3 : 2;
        ctx.beginPath();
        ctx.moveTo(x + w / 2, y - 3);
        ctx.lineTo(door.x, y - 3);
        ctx.stroke();
      }

      // Active radial indicator glow
      if (sw.active) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glow = ctx.createRadialGradient(x + w / 2, y - 8, 4, x + w / 2, y - 8, 52);
        glow.addColorStop(0, 'rgba(82, 209, 138, 0.55)');
        glow.addColorStop(1, 'rgba(82, 209, 138, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x + w / 2, y - 8, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Movable brass pressure plate
      const plateY = y - 11 + plateDrop;
      ctx.fillStyle = sw.active ? '#52d18a' : '#d97706';
      ctx.strokeStyle = '#24160b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x + 6, plateY, w - 12, 7, 3);
      ctx.fill();
      ctx.stroke();

      // Switch housing base
      ctx.fillStyle = '#382a20';
      ctx.strokeStyle = '#8b6236';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y - 6, w, 6, [3, 3, 0, 0]);
      ctx.fill();
      ctx.stroke();

      // Status LED dot
      ctx.fillStyle = sw.active ? '#bbf7d0' : '#9a3412';
      ctx.beginPath();
      ctx.arc(x + w / 2, y - 3, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    renderMagneticBlock(ctx, block, onSwitch) {
      const { x, y, w, h } = block;
      ctx.save();

      // Subtle glow when seated on switch
      if (onSwitch) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glow = ctx.createRadialGradient(x + w / 2, y + h / 2, 4, x + w / 2, y + h / 2, 44);
        glow.addColorStop(0, 'rgba(134, 239, 172, 0.35)');
        glow.addColorStop(1, 'rgba(134, 239, 172, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h / 2, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Outer bronze frame
      const frameGrad = ctx.createLinearGradient(x, y, x + w, y + h);
      frameGrad.addColorStop(0, '#a3713b');
      frameGrad.addColorStop(1, '#58391a');
      ctx.fillStyle = frameGrad;
      ctx.strokeStyle = '#1f1309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 5);
      ctx.fill();
      ctx.stroke();

      // Inner recessed magnetic core panel
      ctx.fillStyle = '#291c12';
      ctx.beginPath();
      ctx.roundRect(x + 6, y + 6, w - 12, h - 12, 3);
      ctx.fill();

      // Glowing amber solenoid emblem inside block
      ctx.fillStyle = onSwitch ? '#52d18a' : '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(x + 13, y + 13, w - 26, h - 26, 3);
      ctx.fill();

      // Corner brass rivets
      ctx.fillStyle = '#e5bd77';
      const rivets = [
        [x + 4, y + 4],
        [x + w - 4, y + 4],
        [x + 4, y + h - 4],
        [x + w - 4, y + h - 4]
      ];
      for (const [rx, ry] of rivets) {
        ctx.beginPath();
        ctx.arc(rx, ry, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    renderAmberDoor(ctx, door) {
      const { x, y, w, h, openProgress } = door;
      const topY = y - h;
      const slideOffset = openProgress * (h - 14);
      const visibleH = Math.max(12, h - slideOffset);

      ctx.save();

      // Overhead stone/brass door housing lintel
      ctx.fillStyle = '#33251b';
      ctx.strokeStyle = '#8b6236';
      ctx.lineWidth = 1.8;
      ctx.fillRect(x - 6, topY - 14, w + 12, 16);
      ctx.strokeRect(x - 6, topY - 14, w + 12, 16);

      // Door panel sliding upward when unlocked
      const doorGrad = ctx.createLinearGradient(x, topY, x + w, topY);
      if (door.isOpen) {
        doorGrad.addColorStop(0, '#5c4327');
        doorGrad.addColorStop(0.5, '#b88642');
        doorGrad.addColorStop(1, '#4a341d');
      } else {
        doorGrad.addColorStop(0, '#783f0e');
        doorGrad.addColorStop(0.5, '#d97706');
        doorGrad.addColorStop(1, '#613009');
      }

      ctx.fillStyle = doorGrad;
      ctx.strokeStyle = '#1f1309';
      ctx.lineWidth = 2;
      ctx.fillRect(x, topY, w, visibleH);
      ctx.strokeRect(x, topY, w, visibleH);

      // Vertical amber energy bars on locked door
      if (visibleH > 28) {
        ctx.fillStyle = door.isOpen ? '#52d18a' : '#ffd166';
        ctx.fillRect(x + w / 2 - 2.5, topY + 10, 5, visibleH - 20);
      }

      // Lock indicator jewel on lintel
      ctx.fillStyle = door.isOpen ? '#52d18a' : '#ef4444';
      ctx.beginPath();
      ctx.arc(x + w / 2, topY - 6, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    renderPowerSwitch(ctx, sw, solenoid, isNearby) {
      const { x, y, w, h, active } = sw;
      ctx.save();

      // Power conduit cable linking switch to solenoid device
      if (solenoid) {
        ctx.strokeStyle = active ? 'rgba(103, 232, 249, 0.85)' : 'rgba(139, 98, 54, 0.45)';
        ctx.lineWidth = active ? 3 : 2;
        ctx.beginPath();
        ctx.moveTo(x + w / 2, y - 14);
        ctx.lineTo(x + w / 2, solenoid.y + 12);
        ctx.lineTo(solenoid.x + solenoid.w / 2, solenoid.y + 12);
        ctx.stroke();
      }

      // Pedestal base
      ctx.fillStyle = '#36271c';
      ctx.strokeStyle = '#8b6236';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x, y - h * 0.62, w, h * 0.62, [4, 4, 0, 0]);
      ctx.fill();
      ctx.stroke();

      // Lever arm (tilts right when ON, left when OFF)
      const pivotX = x + w / 2;
      const pivotY = y - h * 0.62;
      const angle = active ? 0.48 : -0.48;
      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(angle);
      ctx.strokeStyle = '#d49d56';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -18);
      ctx.stroke();

      ctx.fillStyle = active ? '#67e8f9' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, -19, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Status indicator light on pedestal face
      ctx.fillStyle = active ? '#67e8f9' : '#ef4444';
      ctx.beginPath();
      ctx.arc(pivotX, y - h * 0.32, 3.5, 0, Math.PI * 2);
      ctx.fill();

      if (isNearby) {
        const badgeY = y - h - 18;
        ctx.fillStyle = 'rgba(14, 18, 24, 0.92)';
        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(pivotX - 14, badgeY - 11, 28, 22, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#a5f3fc';
        ctx.font = 'bold 12px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', pivotX, badgeY + 0.5);
      }

      ctx.restore();
    }

    renderSolenoidDevice(ctx, solenoid) {
      const { x, y, w, h, active, fieldAnim } = solenoid;
      const halfW = w / 2;
      const halfH = h / 2;

      ctx.save();
      ctx.translate(x, y);

      // Rear mounting bracket
      ctx.fillStyle = '#281d15';
      ctx.strokeStyle = '#6b4d2e';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-halfW - 8, -halfH - 8, w + 16, h + 16);
      ctx.strokeRect(-halfW - 8, -halfH - 8, w + 16, h + 16);

      // Visual Magnetic Field indicator when activated (animated via fieldAnim 0..1)
      if (fieldAnim > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        const maxRadius = 115 * fieldAnim;
        const fieldGrad = ctx.createRadialGradient(0, 35, 8, 0, 35, maxRadius);
        fieldGrad.addColorStop(0, `rgba(103, 232, 249, ${0.34 * fieldAnim})`);
        fieldGrad.addColorStop(0.55, `rgba(56, 189, 248, ${0.18 * fieldAnim})`);
        fieldGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = fieldGrad;
        ctx.beginPath();
        ctx.arc(0, 35, maxRadius, 0, Math.PI * 2);
        ctx.fill();

        // Concentric magnetic field arcs below & left of solenoid showing attraction zone
        ctx.strokeStyle = `rgba(103, 232, 249, ${0.58 * fieldAnim})`;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 6]);
        for (const r of [56, 94, 134]) {
          ctx.beginPath();
          ctx.arc(0, 20, r * fieldAnim, 0.15 * Math.PI, 0.92 * Math.PI);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // Attraction arrow indicator pointing right toward the solenoid core
        ctx.strokeStyle = `rgba(165, 243, 252, ${0.72 * fieldAnim})`;
        ctx.lineWidth = 2;
        for (const ax of [-135, -85]) {
          ctx.beginPath();
          ctx.moveTo(ax - 7, 56);
          ctx.lineTo(ax, 62);
          ctx.lineTo(ax - 7, 68);
          ctx.stroke();
        }

        ctx.restore();
      }

      // Brass end caps
      ctx.fillStyle = '#9a6b36';
      ctx.strokeStyle = '#d49d56';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-halfW - 4, -halfH - 2, 10, h + 4);
      ctx.strokeRect(-halfW - 4, -halfH - 2, 10, h + 4);
      ctx.fillRect(halfW - 6, -halfH - 2, 10, h + 4);
      ctx.strokeRect(halfW - 6, -halfH - 2, 10, h + 4);

      // Copper coil windings
      const coils = 7;
      const span = w - 12;
      const cw = span / coils;
      for (let i = 0; i < coils; i++) {
        const cx = -span / 2 + i * cw;
        ctx.fillStyle = active ? '#0891b2' : '#994b1d';
        ctx.strokeStyle = active ? '#67e8f9' : '#d97b38';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 1, -halfH, cw - 2, h, 3);
        ctx.fill();
        ctx.stroke();
      }

      // Power status LED on top housing
      ctx.fillStyle = active ? '#67e8f9' : '#9a3412';
      ctx.beginPath();
      ctx.arc(0, -halfH - 4, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     7. SMALL CAVERN EXPLORER CHARACTER
     Playable 2D explorer with smooth movement, gravity, platform/ground
     collision, boundary clamping, and walking animation only while moving.
     ------------------------------------------------------------------------ */
  class PlayerAutomaton {
    constructor(spawn) {
      this.w = 26;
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
      this.isWalking = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.walkCycle = 0;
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

    update(dt, input, platforms, blocks, door, sound) {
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
      }

      // Variable jump height
      if (!input.jumpHeld && this.vy < -120) {
        this.vy *= Math.pow(CONFIG.JUMP_CUT_MULTIPLIER, dt * 12);
      }

      this.vy = Math.min(CONFIG.MAX_FALL_SPEED, this.vy + CONFIG.GRAVITY * dt);

      const closedDoorRect =
        door && !door.isPassable
          ? { x: door.x, y: door.y - door.h, w: door.w, h: door.h }
          : null;

      // Horizontal movement + boundary clamping + pushing magnetic blocks
      this.x += this.vx * dt;
      this.x = clamp(this.x, 26, CONFIG.LOGICAL_WIDTH - 26 - this.w);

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

      if (closedDoorRect && this.overlaps(closedDoorRect)) {
        if (this.vx > 0) {
          this.x = closedDoorRect.x - this.w;
        } else if (this.vx < 0) {
          this.x = closedDoorRect.x + closedDoorRect.w;
        }
        this.vx = 0;
      }

      // Push magnetic blocks horizontally when player collides with their side
      for (const b of blocks) {
        if (this.overlaps(b) && this.feetY > b.y + 6 && this.y < b.y + b.h - 4) {
          const pushDir = this.vx > 0 ? 1 : this.vx < 0 ? -1 : 0;
          if (pushDir !== 0) {
            const deltaX = pushDir * CONFIG.PUSH_SPEED * dt;
            b.x += deltaX;
            b.x = clamp(b.x, 26, CONFIG.LOGICAL_WIDTH - 26 - b.w);

            // Prevent pushed block from entering platforms, other blocks, or closed door
            for (const p of platforms) {
              if (rectsOverlap(b, p)) {
                b.x = pushDir > 0 ? p.x - b.w : p.x + p.w;
              }
            }
            for (const other of blocks) {
              if (other === b) continue;
              if (rectsOverlap(b, other)) {
                b.x = pushDir > 0 ? other.x - b.w : other.x + other.w;
              }
            }
            if (closedDoorRect && rectsOverlap(b, closedDoorRect)) {
              b.x = pushDir > 0 ? closedDoorRect.x - b.w : closedDoorRect.x + closedDoorRect.w;
            }

            // Keep player flush against the block's side
            if (pushDir > 0) {
              this.x = b.x - this.w;
            } else {
              this.x = b.x + b.w;
            }
            this.vx = clamp(this.vx, -CONFIG.PUSH_SPEED, CONFIG.PUSH_SPEED);
          }
        }
      }

      // Vertical movement + gravity + ground/platform/block collision
      const wasOnGround = this.onGround;
      this.onGround = false;
      this.y += this.vy * dt;

      const verticalSolids = [...platforms, ...blocks];
      if (closedDoorRect) verticalSolids.push(closedDoorRect);

      for (const s of verticalSolids) {
        if (this.overlaps(s)) {
          if (this.vy > 0) {
            this.y = s.y - this.h;
            if (!wasOnGround && this.vy > 220) {
              sound.playLand();
            }
            this.vy = 0;
            this.onGround = true;
          } else if (this.vy < 0) {
            this.y = s.y + s.h;
            this.vy = 0;
          }
        }
      }

      // Vertical screen boundary clamping
      if (this.y < 24) {
        this.y = 24;
        if (this.vy < 0) this.vy = 0;
      } else if (this.y > CONFIG.LOGICAL_HEIGHT - this.h) {
        this.y = CONFIG.LOGICAL_HEIGHT - this.h;
        this.vy = 0;
        this.onGround = true;
      }

      // Walking animation runs ONLY while the explorer is actively moving on ground
      this.isWalking = this.onGround && Math.abs(this.vx) > 12;
      if (this.isWalking) {
        this.walkCycle += dt * (Math.abs(this.vx) / 34);
      } else {
        this.walkCycle = 0;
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

    render(ctx) {
      const cx = this.centerX;
      const cy = this.centerY;
      const walkStep = this.isWalking ? Math.abs(Math.sin(this.walkCycle)) * 2 : 0;
      const legStride = this.isWalking ? Math.sin(this.walkCycle) * 6.5 : 0;
      const armSwing = this.isWalking ? -Math.sin(this.walkCycle) * 4.5 : 0;

      ctx.save();

      // Static subtle explorer lantern light around character
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const aura = ctx.createRadialGradient(cx, cy - 4, 2, cx, cy - 4, 68);
      aura.addColorStop(0, 'rgba(255, 214, 102, 0.22)');
      aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Ground contact shadow
      if (this.onGround) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
        ctx.beginPath();
        ctx.ellipse(cx, this.feetY + 1, 13, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.translate(cx, this.feetY - walkStep);
      ctx.scale(this.facing, 1);

      // Explorer leather satchel / backpack
      ctx.fillStyle = '#5c3b20';
      ctx.strokeStyle = '#211309';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-13, -30, 7, 15, 3);
      ctx.fill();
      ctx.stroke();

      // Brass clasp & amber flask on pack
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-11, -26, 3, 4);

      // Articulated explorer legs & boots (standing vs walking vs airborne)
      const backLegX = this.onGround ? -3.5 - legStride : -4.5;
      const frontLegX = this.onGround ? 3.5 + legStride : 4.5;
      const backFootY = this.onGround ? -2 : -5;
      const frontFootY = this.onGround ? -2 : -4;

      ctx.strokeStyle = '#47362b';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-3.5, -14);
      ctx.lineTo(backLegX, backFootY);
      ctx.moveTo(3.5, -14);
      ctx.lineTo(frontLegX, frontFootY);
      ctx.stroke();

      // Explorer boots
      ctx.fillStyle = '#2b1d14';
      ctx.fillRect(backLegX - 3, backFootY - 2, 6.5, 4);
      ctx.fillRect(frontLegX - 2.5, frontFootY - 2, 6.5, 4);

      // Back arm
      ctx.strokeStyle = '#735032';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-2, -26);
      ctx.lineTo(-2 - armSwing, -16);
      ctx.stroke();

      // Explorer tunic / coat torso
      const coatGrad = ctx.createLinearGradient(-8, -31, 9, -12);
      coatGrad.addColorStop(0, '#a6743f');
      coatGrad.addColorStop(1, '#5d3b1c');
      ctx.fillStyle = coatGrad;
      ctx.strokeStyle = '#211309';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-8, -31, 16, 18, 4);
      ctx.fill();
      ctx.stroke();

      // Brass belt & buckle
      ctx.fillStyle = '#332215';
      ctx.fillRect(-8, -18, 16, 3.5);
      ctx.fillStyle = '#e5b35d';
      ctx.fillRect(1, -18.5, 4, 4.5);

      // Small amber lantern badge on chest
      ctx.fillStyle = '#ffcf5c';
      ctx.beginPath();
      ctx.arc(3, -24, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Front arm (swings only while walking)
      ctx.strokeStyle = '#9c6c3c';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(1, -26);
      ctx.lineTo(2 + armSwing, -16);
      ctx.stroke();

      // Explorer face / chin beneath hood
      ctx.fillStyle = '#d9b28c';
      ctx.beginPath();
      ctx.roundRect(-5, -39, 12, 9, 3);
      ctx.fill();

      // Explorer hooded cap with forward brim
      ctx.fillStyle = '#4a3222';
      ctx.strokeStyle = '#211309';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-9, -44, 18, 11, [7, 7, 2, 2]);
      ctx.fill();
      ctx.stroke();

      // Cap brim
      ctx.fillStyle = '#6b472d';
      ctx.beginPath();
      ctx.roundRect(4, -37, 8, 3.5, 2);
      ctx.fill();

      // Brass-rimmed glowing amber explorer goggles
      ctx.fillStyle = '#8b5e34';
      ctx.beginPath();
      ctx.roundRect(0, -40, 8, 5, 2);
      ctx.fill();
      ctx.fillStyle = '#ffe599';
      ctx.beginPath();
      ctx.roundRect(1.5, -39, 5.5, 3, 1.2);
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
      this.blocks = [];
      this.switches = [];
      this.door = null;
      this.solenoidDevice = null;
      this.powerSwitch = null;
      this.stateBeforeExitConfirm = GAME_STATES.PLAYING;
      this.puzzleSolved = false;
      this.elapsedTime = 0;
      this.lastFrameTime = performance.now();
      this.rafId = null;
      this.touchForced = false;
      this.isTouchDevice =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;

      this.cacheDOM();
      this.bindUIEvents();
      this.bindGlobalShortcuts();
      this.syncSettingsUI();
      this.buildLevelRegistry();
      this.loadChamber(LEVEL_CONFIGS[0]);
      this.handleResize();
      this.observeResize();
      this.setState(GAME_STATES.TITLE);
    }

    bindGlobalShortcuts() {
      window.addEventListener('keydown', (e) => {
        if (e.repeat) return;
        if (e.code === 'Escape' || e.code === 'KeyP') {
          if (this.state === GAME_STATES.EXIT_CONFIRM) {
            this.sound.playClick();
            this.cancelExitConfirm();
          } else if (this.state === GAME_STATES.PAUSED) {
            this.sound.playClick();
            this.togglePause();
          } else if (
            this.state === GAME_STATES.LEVEL_SELECT ||
            this.state === GAME_STATES.HOW_TO_PLAY ||
            this.state === GAME_STATES.SETTINGS ||
            this.state === GAME_STATES.CREDITS
          ) {
            this.sound.playClick();
            this.setState(GAME_STATES.TITLE);
          }
        }
      });
    }

    cacheDOM() {
      this.dom = {
        hud: document.getElementById('hud'),
        hudCode: document.getElementById('hud-chamber-code'),
        hudName: document.getElementById('hud-chamber-name'),
        hudSwitches: document.getElementById('hud-switches'),
        hudSwitchDot: document.getElementById('hud-switch-dot'),
        hudCrystals: document.getElementById('hud-crystals'),
        hudTimer: document.getElementById('hud-timer'),
        solenoidInstruction: document.getElementById('solenoid-instruction'),
        puzzleBanner: document.getElementById('puzzle-banner'),
        promptBanner: document.getElementById('prompt-banner'),
        btnInteract: document.getElementById('btn-interact'),
        btnSound: document.getElementById('btn-sound'),
        soundIcon: document.getElementById('sound-icon'),
        btnTouchToggle: document.getElementById('btn-touch-toggle'),
        btnRestart: document.getElementById('btn-restart'),
        btnPause: document.getElementById('btn-pause'),
        btnExit: document.getElementById('btn-exit'),
        screenTitle: document.getElementById('screen-title'),
        screenLevels: document.getElementById('screen-levels'),
        screenHowToPlay: document.getElementById('screen-how-to-play'),
        screenSettings: document.getElementById('screen-settings'),
        screenCredits: document.getElementById('screen-credits'),
        screenPause: document.getElementById('screen-pause'),
        screenExitConfirm: document.getElementById('screen-exit-confirm'),
        btnExitConfirm: document.getElementById('btn-exit-confirm'),
        btnExitCancel: document.getElementById('btn-exit-cancel'),
        screenComplete: document.getElementById('screen-complete'),
        toggleSound: document.getElementById('toggle-sound'),
        toggleMusic: document.getElementById('toggle-music'),
        toggleTouchSetting: document.getElementById('toggle-touch-setting'),
        btnResetProgress: document.getElementById('btn-reset-progress'),
        resetConfirmBox: document.getElementById('reset-confirm-box'),
        btnConfirmReset: document.getElementById('btn-confirm-reset'),
        btnCancelReset: document.getElementById('btn-cancel-reset'),
        resetProgressStatus: document.getElementById('reset-progress-status'),
        levelsGrid: document.getElementById('levels-grid'),
        inspCode: document.getElementById('insp-code'),
        inspStatus: document.getElementById('insp-status'),
        inspName: document.getElementById('insp-name'),
        inspDesc: document.getElementById('insp-desc'),
        inspMeta: document.getElementById('insp-meta'),
        btnLaunchSelected: document.getElementById('btn-launch-selected'),
        completeEyebrow: document.getElementById('complete-eyebrow'),
        completeTitle: document.getElementById('complete-title'),
        completeCopy: document.getElementById('complete-copy'),
        completeTime: document.getElementById('complete-time'),
        completeCrystals: document.getElementById('complete-crystals'),
        completeCode: document.getElementById('complete-code'),
        btnNextLevel: document.getElementById('btn-next-level'),
        btnPlayAgain: document.getElementById('btn-play-again'),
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

      // Reset Progress with in-UI confirmation
      this.dom.btnResetProgress.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.btnResetProgress);
        this.dom.resetConfirmBox.classList.remove('hidden');
      });

      this.dom.btnCancelReset.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.btnCancelReset);
        this.dom.resetConfirmBox.classList.add('hidden');
      });

      this.dom.btnConfirmReset.addEventListener('click', () => {
        this.progression.resetProgress();
        this.selectedLevelId = 1;
        this.buildLevelRegistry();
        this.dom.resetConfirmBox.classList.add('hidden');
        this.dom.resetProgressStatus.textContent = 'Progress reset! Only Level 1 is now unlocked.';
        this.triggerButtonFeedback(this.dom.btnConfirmReset);
      });

      // HUD Buttons
      this.dom.btnInteract.addEventListener('click', (e) => {
        e.stopPropagation();
        this.sound.unlock();
        if (this.state === GAME_STATES.PLAYING) {
          this.triggerButtonFeedback(this.dom.btnInteract);
          this.handleInteractAction();
        }
      });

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

      this.dom.btnExit.addEventListener('click', (e) => {
        e.stopPropagation();
        this.triggerButtonFeedback(this.dom.btnExit);
        this.openExitConfirm();
      });

      // Exit Confirmation Modal
      this.dom.btnExitCancel.addEventListener('click', (e) => {
        e.stopPropagation();
        this.triggerButtonFeedback(this.dom.btnExitCancel);
        this.cancelExitConfirm();
      });

      this.dom.btnExitConfirm.addEventListener('click', (e) => {
        e.stopPropagation();
        this.triggerButtonFeedback(this.dom.btnExitConfirm);
        this.confirmExitToMainMenu();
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
      btnPauseTitle.addEventListener('click', (e) => {
        e.stopPropagation();
        this.triggerButtonFeedback(btnPauseTitle);
        this.openExitConfirm();
      });

      const btnReplay = document.getElementById('btn-replay');
      btnReplay.addEventListener('click', () => {
        this.triggerButtonFeedback(btnReplay);
        this.startChamber(this.activeLevel.id);
      });

      this.dom.btnNextLevel.addEventListener('click', () => {
        const nextId = this.activeLevel.id + 1;
        if (nextId <= LEVEL_CONFIGS.length && this.progression.isUnlocked(nextId)) {
          this.triggerButtonFeedback(this.dom.btnNextLevel);
          this.startChamber(nextId);
        }
      });

      this.dom.btnPlayAgain.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.btnPlayAgain);
        this.startChamber(1);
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
        this.render();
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
      this.blocks = (levelConfig.blocks || []).map((b) => ({
        id: b.id,
        x: b.x,
        y: b.y - b.h,
        w: b.w,
        h: b.h,
        vy: 0
      }));
      this.switches = (levelConfig.switches || []).map((s) => ({
        id: s.id,
        x: s.x,
        y: s.y,
        w: s.w,
        active: false,
        pressAnim: 0
      }));
      this.door = levelConfig.door
        ? {
            x: levelConfig.door.x,
            y: levelConfig.door.y,
            w: levelConfig.door.w,
            h: levelConfig.door.h,
            isOpen: false,
            isPassable: false,
            openProgress: 0
          }
        : null;
      this.solenoidDevice = levelConfig.solenoidDevice
        ? {
            x: levelConfig.solenoidDevice.x,
            y: levelConfig.solenoidDevice.y,
            w: levelConfig.solenoidDevice.w,
            h: levelConfig.solenoidDevice.h,
            range: levelConfig.solenoidDevice.range,
            active: false,
            fieldAnim: 0
          }
        : null;
      this.powerSwitch = levelConfig.powerSwitch
        ? {
            x: levelConfig.powerSwitch.x,
            y: levelConfig.powerSwitch.y,
            w: levelConfig.powerSwitch.w,
            h: levelConfig.powerSwitch.h,
            active: false
          }
        : null;
      this.puzzleSolved = false;
      this.player.reset(levelConfig.spawn);
      this.elapsedTime = 0;
      this.dom.puzzleBanner.classList.add('hidden');
      this.dom.solenoidInstruction.classList.add('hidden');
      this.updateHUD();
      this.render();
    }

    clearTemporaryGameplayState() {
      this.crystals = [];
      this.blocks = [];
      this.switches = [];
      this.door = null;
      this.solenoidDevice = null;
      this.powerSwitch = null;
      this.puzzleSolved = false;
      this.elapsedTime = 0;
      this.dom.puzzleBanner.classList.add('hidden');
      this.dom.promptBanner.classList.add('hidden');
      this.dom.solenoidInstruction.classList.add('hidden');
      this.input.clearTouch();
    }

    openExitConfirm() {
      if (this.state === GAME_STATES.PLAYING || this.state === GAME_STATES.PAUSED) {
        this.stateBeforeExitConfirm = this.state;
        this.setState(GAME_STATES.EXIT_CONFIRM);
      }
    }

    cancelExitConfirm() {
      if (this.state === GAME_STATES.EXIT_CONFIRM) {
        const resumeTo =
          this.stateBeforeExitConfirm === GAME_STATES.PAUSED
            ? GAME_STATES.PAUSED
            : GAME_STATES.PLAYING;
        this.setState(resumeTo);
      }
    }

    confirmExitToMainMenu() {
      this.progression.save();
      this.stopLoop();
      this.clearTemporaryGameplayState();
      this.buildLevelRegistry();
      this.setState(GAME_STATES.TITLE);
    }

    startChamber(levelId) {
      const cfg = LEVEL_CONFIGS.find((l) => l.id === levelId && l.implemented);
      if (!cfg || !this.progression.isUnlocked(cfg.id)) return;
      this.loadChamber(cfg);
      this.setState(GAME_STATES.PLAYING);
    }

    startLoop() {
      if (this.rafId !== null) return;
      this.lastFrameTime = performance.now();
      const tick = (ts) => {
        if (this.state !== GAME_STATES.PLAYING) {
          this.rafId = null;
          return;
        }
        this.loop(ts);
        if (this.state === GAME_STATES.PLAYING) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.rafId = null;
        }
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stopLoop() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    setState(newState) {
      this.state = newState;

      this.dom.screenTitle.classList.toggle('hidden', newState !== GAME_STATES.TITLE);
      this.dom.screenLevels.classList.toggle('hidden', newState !== GAME_STATES.LEVEL_SELECT);
      this.dom.screenHowToPlay.classList.toggle('hidden', newState !== GAME_STATES.HOW_TO_PLAY);
      this.dom.screenSettings.classList.toggle('hidden', newState !== GAME_STATES.SETTINGS);
      this.dom.screenCredits.classList.toggle('hidden', newState !== GAME_STATES.CREDITS);
      this.dom.screenPause.classList.toggle('hidden', newState !== GAME_STATES.PAUSED);
      this.dom.screenExitConfirm.classList.toggle('hidden', newState !== GAME_STATES.EXIT_CONFIRM);
      this.dom.screenComplete.classList.toggle('hidden', newState !== GAME_STATES.CHAMBER_COMPLETE);

      const inGameplay =
        newState === GAME_STATES.PLAYING ||
        newState === GAME_STATES.PAUSED ||
        newState === GAME_STATES.EXIT_CONFIRM;
      this.dom.hud.classList.toggle('hidden', !inGameplay);

      if (newState !== GAME_STATES.PLAYING) {
        this.dom.promptBanner.classList.add('hidden');
        this.dom.puzzleBanner.classList.add('hidden');
        this.dom.solenoidInstruction.classList.add('hidden');
        this.input.clearTouch();
        this.stopLoop();
      } else if (this.puzzleSolved) {
        this.dom.puzzleBanner.classList.remove('hidden');
      }

      if (newState === GAME_STATES.SETTINGS) {
        this.dom.resetConfirmBox.classList.add('hidden');
        this.dom.resetProgressStatus.textContent =
          'Saved level unlocks persist automatically in browser storage.';
      }

      if (newState === GAME_STATES.LEVEL_SELECT) {
        this.buildLevelRegistry();
      }

      this.syncTouchVisibility();
      this.render();

      if (newState === GAME_STATES.PLAYING) {
        this.startLoop();
      }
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

    get activeSwitchCount() {
      return this.switches.filter((s) => s.active).length;
    }

    get gateEnergized() {
      return this.door ? this.door.isPassable : this.resonatedCount >= this.activeLevel.crystalTarget;
    }

    updateHUD() {
      this.dom.hudCode.textContent = this.activeLevel.code;
      this.dom.hudName.textContent = this.activeLevel.name;
      const totalSw = Math.max(1, this.switches.length);
      this.dom.hudSwitches.textContent = `${this.activeSwitchCount} / ${totalSw}`;
      this.dom.hudSwitchDot.classList.toggle('active', this.activeSwitchCount >= totalSw);
      this.dom.hudCrystals.textContent = `${this.resonatedCount} / ${this.activeLevel.crystalTarget}`;
      this.dom.hudTimer.textContent = formatTime(this.elapsedTime);
    }

    updateBlocksAndPuzzles(dt) {
      const platforms = this.activeLevel.platforms;
      const closedDoorRect =
        this.door && !this.door.isPassable
          ? { x: this.door.x, y: this.door.y - this.door.h, w: this.door.w, h: this.door.h }
          : null;

      // 0. Solenoid power magnetic field animation & horizontal block attraction
      if (this.solenoidDevice) {
        const targetAnim = this.solenoidDevice.active ? 1 : 0;
        if (this.solenoidDevice.fieldAnim !== targetAnim) {
          const dir = targetAnim > this.solenoidDevice.fieldAnim ? 1 : -1;
          this.solenoidDevice.fieldAnim = clamp(
            this.solenoidDevice.fieldAnim + dir * dt * 4.5,
            0,
            1
          );
        }

        if (this.solenoidDevice.active) {
          const sol = this.solenoidDevice;
          for (const b of this.blocks) {
            const blockCenterX = b.x + b.w / 2;
            const blockCenterY = b.y + b.h / 2;
            const dx = sol.x - blockCenterX;
            const dist = Math.hypot(dx, (sol.y + 40) - blockCenterY);

            if (dist <= sol.range && Math.abs(dx) > 1.5) {
              const stepMag = Math.min(Math.abs(dx), CONFIG.SOLENOID_ATTRACT_SPEED * dt);
              const moveDir = Math.sign(dx);
              b.x += moveDir * stepMag;
              b.x = clamp(b.x, 26, CONFIG.LOGICAL_WIDTH - 26 - b.w);

              for (const p of platforms) {
                if (rectsOverlap(b, p)) {
                  b.x = moveDir > 0 ? p.x - b.w : p.x + p.w;
                }
              }
              for (const other of this.blocks) {
                if (other === b) continue;
                if (rectsOverlap(b, other)) {
                  b.x = moveDir > 0 ? other.x - b.w : other.x + other.w;
                }
              }
              if (closedDoorRect && rectsOverlap(b, closedDoorRect)) {
                b.x = moveDir > 0 ? closedDoorRect.x - b.w : closedDoorRect.x + closedDoorRect.w;
              }
              // Keep player from getting trapped inside an attracted block
              if (rectsOverlap(b, this.player)) {
                if (this.player.feetY <= b.y + 12) {
                  this.player.y = b.y - this.player.h;
                } else {
                  this.player.x = moveDir > 0 ? b.x + b.w : b.x - this.player.w;
                  this.player.x = clamp(this.player.x, 26, CONFIG.LOGICAL_WIDTH - 26 - this.player.w);
                  if (rectsOverlap(b, this.player)) {
                    b.x = moveDir > 0 ? this.player.x - b.w : this.player.x + this.player.w;
                  }
                }
              }
            }
          }
        }
      }

      // 1. Gravity & ground/platform/stack collision for magnetic blocks
      for (const b of this.blocks) {
        b.vy = Math.min(CONFIG.MAX_FALL_SPEED, b.vy + CONFIG.GRAVITY * dt);
        b.y += b.vy * dt;

        for (const p of platforms) {
          if (rectsOverlap(b, p)) {
            if (b.vy > 0) {
              b.y = p.y - b.h;
              b.vy = 0;
            }
          }
        }

        for (const other of this.blocks) {
          if (other === b) continue;
          if (rectsOverlap(b, other) && b.vy > 0 && b.y + b.h - b.vy * dt <= other.y + 8) {
            b.y = other.y - b.h;
            b.vy = 0;
          }
        }

        if (b.y > CONFIG.LOGICAL_HEIGHT - b.h) {
          b.y = CONFIG.LOGICAL_HEIGHT - b.h;
          b.vy = 0;
        }
      }

      // 2. Pressure switches check (activated when a magnetic block sits on the switch)
      for (const sw of this.switches) {
        const wasActive = sw.active;
        sw.active = this.blocks.some((b) => {
          const horizOverlap = Math.min(b.x + b.w, sw.x + sw.w) - Math.max(b.x, sw.x);
          const restingOnTop = Math.abs(b.y + b.h - sw.y) <= 8;
          return horizOverlap >= 16 && restingOnTop;
        });

        if (sw.active && !wasActive) {
          this.sound.playSwitchActivate();
        }

        // Animate switch plate only while transitioning toward target state
        const targetPress = sw.active ? 1 : 0;
        if (sw.pressAnim !== targetPress) {
          const dir = targetPress > sw.pressAnim ? 1 : -1;
          sw.pressAnim = clamp(sw.pressAnim + dir * dt * 6, 0, 1);
        }
      }

      // 3. Locked Amber Door unlocks only when all pressure switches are activated
      if (this.door) {
        const allSwitchesActive =
          this.switches.length > 0 && this.switches.every((s) => s.active);

        if (allSwitchesActive && !this.door.isOpen) {
          this.door.isOpen = true;
          this.puzzleSolved = true;
          this.sound.playDoorOpen();
          this.dom.puzzleBanner.textContent = 'Puzzle Solved!';
          this.dom.puzzleBanner.classList.remove('hidden');
        }

        if (this.door.isOpen && this.door.openProgress < 1) {
          this.door.openProgress = Math.min(1, this.door.openProgress + dt * 2.4);
        }
        this.door.isPassable = this.door.openProgress >= 0.85;
      }
    }

    isNearPowerSwitch() {
      if (!this.powerSwitch) return false;
      const sx = this.powerSwitch.x + this.powerSwitch.w / 2;
      const sy = this.powerSwitch.y - this.powerSwitch.h / 2;
      return Math.hypot(this.player.centerX - sx, this.player.centerY - sy) <= CONFIG.POWER_SWITCH_RADIUS;
    }

    findNearbyCrystal() {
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
      return nearCrystal;
    }

    handleInteractAction() {
      if (this.state !== GAME_STATES.PLAYING) return;

      // 1. Toggle Solenoid Power Switch if near it
      if (this.isNearPowerSwitch() && this.solenoidDevice) {
        this.powerSwitch.active = !this.powerSwitch.active;
        this.solenoidDevice.active = this.powerSwitch.active;
        this.sound.playSolenoidToggle(this.solenoidDevice.active);
        return;
      }

      // 2. Attune nearby crystal
      const nearCrystal = this.findNearbyCrystal();
      if (nearCrystal) {
        nearCrystal.resonated = true;
        this.sound.playCrystalResonate(this.resonatedCount - 1);
        return;
      }

      // 3. Enter open exit gate
      const gate = this.activeLevel.gate;
      const nearGate =
        Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45)) <=
        CONFIG.GATE_INTERACT_RADIUS;
      if (nearGate && this.gateEnergized) {
        this.sound.playGateActivate();
        this.completeChamber();
      }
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
      this.player.update(
        dt,
        this.input,
        this.activeLevel.platforms,
        this.blocks,
        this.door,
        this.sound
      );
      this.updateBlocksAndPuzzles(dt);

      const nearPowerSwitch = this.isNearPowerSwitch();
      const nearCrystal = this.findNearbyCrystal();
      const gate = this.activeLevel.gate;
      const distToGate = Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45));
      const nearGate = distToGate <= CONFIG.GATE_INTERACT_RADIUS;

      // Stepping into the energized exit gate or pressing E completes the level
      if (
        this.gateEnergized &&
        Math.abs(this.player.centerX - gate.x) <= 24 &&
        Math.abs(this.player.feetY - gate.y) <= 28
      ) {
        this.sound.playGateActivate();
        this.completeChamber();
        return;
      }

      if (this.input.justPressed.interact) {
        this.handleInteractAction();
        if (this.state !== GAME_STATES.PLAYING) return;
      }

      // Highlight on-screen interaction button when any interactable is in range
      this.dom.btnInteract.classList.toggle(
        'ready',
        nearPowerSwitch || Boolean(nearCrystal) || (nearGate && this.gateEnergized)
      );

      // Short Solenoid instruction banner for Level 1 / Solenoid chambers
      if (this.solenoidDevice && !this.solenoidDevice.active && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent = 'Press E to activate the Solenoid.';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else {
        this.dom.solenoidInstruction.classList.add('hidden');
      }

      // Contextual guidance banner
      if (nearPowerSwitch && this.solenoidDevice) {
        this.showPrompt(
          this.solenoidDevice.active
            ? 'SOLENOID ON — PRESS [E] OR INTERACT TO POWER OFF'
            : 'POWER SWITCH — PRESS [E] OR INTERACT TO ACTIVATE SOLENOID'
        );
      } else if (nearCrystal) {
        this.showPrompt('PRESS [E] OR INTERACT TO ATTUNE AMBER CRYSTAL');
      } else if (nearGate && this.gateEnergized) {
        this.showPrompt('EXIT GATE OPEN — WALK IN OR PRESS [E] TO COMPLETE LEVEL');
      } else if (this.door && !this.door.isOpen && Math.abs(this.player.centerX - this.door.x) <= 70) {
        this.showPrompt('AMBER DOOR LOCKED — PLACE BLOCK ON PRESSURE SWITCH');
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
      const levelId = this.activeLevel.id;
      const isFinalLevel = levelId >= LEVEL_CONFIGS.length;

      this.progression.markCompleted(levelId);
      this.buildLevelRegistry();

      this.dom.completeTime.textContent = formatTime(this.elapsedTime);
      this.dom.completeCrystals.textContent = `${this.resonatedCount} / ${this.activeLevel.crystalTarget}`;
      this.dom.completeCode.textContent = this.activeLevel.code;

      if (isFinalLevel) {
        this.dom.completeEyebrow.textContent = 'ALL 10 CHAMBERS MASTERED';
        this.dom.completeTitle.textContent = 'Congratulations! Game Completed!';
        this.dom.completeCopy.textContent =
          'Every solenoid chamber in Sector G0708 is online. Play again or replay any unlocked chamber.';
        this.dom.btnNextLevel.classList.add('hidden');
        this.dom.btnPlayAgain.classList.remove('hidden');
      } else {
        this.dom.completeEyebrow.textContent = 'CONDUIT ENERGIZED';
        this.dom.completeTitle.textContent = 'Level Completed!';
        this.dom.completeCopy.textContent = `Chamber ${this.activeLevel.code} cleared. Level ${levelId + 1} is now unlocked!`;
        this.dom.btnNextLevel.classList.remove('hidden');
        this.dom.btnPlayAgain.classList.add('hidden');
      }

      this.setState(GAME_STATES.CHAMBER_COMPLETE);
    }

    loop(now) {
      const dt = Math.max(0, Math.min((now - this.lastFrameTime) / 1000, CONFIG.MAX_DT));
      this.lastFrameTime = now;

      this.input.update();

      if (this.state === GAME_STATES.PLAYING) {
        this.updateGameplay(dt);
      }

      this.render();
    }

    render() {
      const ctx = this.ctx;
      const scaleX = this.canvas.width / CONFIG.LOGICAL_WIDTH;
      const scaleY = this.canvas.height / CONFIG.LOGICAL_HEIGHT;
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

      // 1. Pre-rendered static ancient cavern rock, arches, gears, solenoids, and stone platforms
      this.cavern.renderStatic(ctx);

      // 2. Static conduit illumination for resonated crystals
      this.cavern.renderConduitPulses(ctx, this.activeLevel, this.resonatedCount);

      // 3. Pressure switches, Solenoid Power Device, Power Switch & locked amber door
      for (const sw of this.switches) {
        this.cavern.renderPressureSwitch(ctx, sw, this.door);
      }
      if (this.powerSwitch) {
        this.cavern.renderPowerSwitch(
          ctx,
          this.powerSwitch,
          this.solenoidDevice,
          this.state === GAME_STATES.PLAYING && this.isNearPowerSwitch()
        );
      }
      if (this.solenoidDevice) {
        this.cavern.renderSolenoidDevice(ctx, this.solenoidDevice);
      }
      if (this.door) {
        this.cavern.renderAmberDoor(ctx, this.door);
      }

      // 4. Solenoid exit gate
      const gate = this.activeLevel.gate;
      const nearGate =
        this.state === GAME_STATES.PLAYING &&
        Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45)) <=
          CONFIG.GATE_INTERACT_RADIUS;
      this.cavern.renderSolenoidGate(ctx, gate, this.gateEnergized, nearGate);

      // 5. Glowing amber crystals
      for (const crystal of this.crystals) {
        const near =
          this.state === GAME_STATES.PLAYING &&
          !crystal.resonated &&
          Math.hypot(this.player.centerX - crystal.x, this.player.centerY - (crystal.y - 22)) <=
            CONFIG.CRYSTAL_INTERACT_RADIUS;
        this.cavern.renderAmberCrystal(ctx, crystal, near);
      }

      // 6. Pushable magnetic blocks
      for (const block of this.blocks) {
        const onSwitch = this.switches.some((sw) => {
          const horizOverlap = Math.min(block.x + block.w, sw.x + sw.w) - Math.max(block.x, sw.x);
          return horizOverlap >= 16 && Math.abs(block.y + block.h - sw.y) <= 8;
        });
        this.cavern.renderMagneticBlock(ctx, block, onSwitch);
      }

      // 7. Small explorer character (active during gameplay, pause, exit confirm, or completion)
      if (
        this.state === GAME_STATES.PLAYING ||
        this.state === GAME_STATES.PAUSED ||
        this.state === GAME_STATES.EXIT_CONFIRM ||
        this.state === GAME_STATES.CHAMBER_COMPLETE
      ) {
        this.player.render(ctx);
      }

      // 8. Static atmospheric vignette
      this.cavern.renderVignette(ctx);
    }
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP ENGINE ON DOM READY
     ------------------------------------------------------------------------ */
  window.addEventListener('DOMContentLoaded', () => {
    window.AmberSolenoidGame = new AmberSolenoidEngine();
  });
})();
