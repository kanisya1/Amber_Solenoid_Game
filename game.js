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
    SHOP: 'SHOP',
    DASHBOARD: 'DASHBOARD',
    SPECIAL_MODES: 'SPECIAL_MODES',
    ACHIEVEMENTS: 'ACHIEVEMENTS',
    CHARACTER_SELECT: 'CHARACTER_SELECT',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    EXIT_CONFIRM: 'EXIT_CONFIRM',
    CHAMBER_COMPLETE: 'CHAMBER_COMPLETE',
    GAME_OVER: 'GAME_OVER'
  });

  /* ------------------------------------------------------------------------
     2. 10-LEVEL CONFIGURATION REGISTRY
     Level 1: 5-Crystal Energy Collection + Solenoid Power Showcase
     Level 2: Laser & 3-Mirror Reflection Challenge
     Levels 3-10: Crystal Energy Collection & Cavern Traversal Chambers
     ------------------------------------------------------------------------ */
  const LEVEL_CONFIGS = [
    {
      id: 1,
      code: 'G0708-01',
      name: 'The Awakening Conduit',
      sector: 'Upper Entry Cavern',
      difficulty: 'Initiation',
      depthMeters: 120,
      puzzleType: 'crystals',
      crystalTarget: 5,
      solenoidCount: 1,
      parTimeSeconds: 45,
      accentColor: '#f59e0b',
      description:
        'Use Crystal Power (Shift) near veiled crystals to awaken all 5 amber crystals, then toggle the Solenoid (E) to unseal the door.',
      implemented: true,
      abilityName: 'CRYSTAL POWER (Shift)',
      spawn: { x: 112, y: 620 },
      gate: { x: 1170, y: 620 },
      door: { x: 1055, y: 620, w: 28, h: 112 },
      solenoidDevice: { x: 913, y: 525, w: 84, h: 38, range: 360 },
      powerSwitch: { x: 978, y: 620, w: 30, h: 42 },
      sentinels: [
        { id: 'E1', type: 'patrol', label: 'Patrol', x: 250, y: 620, w: 32, h: 42, minX: 195, maxX: 430, speed: 80, dir: 1 }
      ],
      blocks: [{ id: 'B1', x: 640, y: 620, w: 44, h: 44 }],
      worldCoins: [
        { id: 'L1-SECRET', x: 75, y: 432, value: 25, hidden: true },
        { id: 'L1C1', x: 290, y: 525, value: 10 },
        { id: 'L1C2', x: 820, y: 525, value: 10 }
      ],
      platforms: [
        { x: 0, y: 620, w: 460, h: 100, style: 'bedrock' },
        { x: 450, y: 648, w: 110, h: 72, style: 'trench' },
        { x: 550, y: 620, w: 730, h: 100, style: 'bedrock' },
        { x: 230, y: 525, w: 175, h: 28, style: 'ledge', pillar: true },
        { x: 55, y: 432, w: 155, h: 28, style: 'ledge', pillar: false },
        { x: 455, y: 450, w: 245, h: 30, style: 'bridge', pillar: true },
        { x: 705, y: 525, w: 175, h: 28, style: 'ledge', pillar: true },
        { x: 965, y: 438, w: 205, h: 28, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 132, y: 432, scale: 1.0 },
        { id: 'C2', x: 318, y: 525, scale: 1.0 },
        { id: 'C3', x: 578, y: 450, scale: 1.1, hidden: true },
        { id: 'C4', x: 785, y: 525, scale: 1.0 },
        { id: 'C5', x: 1018, y: 438, scale: 1.05, hidden: true }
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
        [[1018, 438], [1018, 345], [1170, 345], [1170, 530]],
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
      puzzleType: 'laser',
      crystalTarget: 0,
      environment: { type: 'rain', cycle: 7, wetTime: 3.8, mechanismId: 'rain-receiver' },
      solenoidCount: 2,
      parTimeSeconds: 55,
      accentColor: '#fbbf24',
      description:
        'Use Mirror Control (Shift) to snap & redirect mirrors remotely (or push & press E), guiding the laser beam past the Guard into the receiver.',
      implemented: true,
      abilityName: 'MIRROR CTRL (Shift)',
      spawn: { x: 115, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      sentinels: [
        { id: 'G2', type: 'guard', label: 'Guard', x: 640, homeX: 640, y: 620, w: 34, h: 44, minX: 480, maxX: 810, speed: 65, chaseSpeed: 105, detectRange: 175, dir: -1 }
      ],
      laserPuzzle: {
        emitter: { x: 46, y: 582, dirX: 1, dirY: 0 },
        receiver: { x: 888, y: 602, r: 22 },
        mirrors: [
          { id: 'M1', x: 205, y: 620, w: 36, h: 48, pivotOffsetY: 38, minX: 140, maxX: 430, slotX: 280, angleMode: '|' },
          { id: 'M2', x: 375, y: 432, w: 36, h: 48, pivotOffsetY: 38, minX: 225, maxX: 405, slotX: 280, angleMode: '|' },
          { id: 'M3', x: 770, y: 432, w: 36, h: 48, pivotOffsetY: 38, minX: 750, maxX: 930, slotX: 870, angleMode: '/' }
        ]
      },
      blocks: [],
      worldCoins: [
        { id: 'L2C1', x: 315, y: 432, value: 15 },
        { id: 'L2C2', x: 595, y: 480, value: 15 },
        { id: 'L2-SECRET', x: 145, y: 525, value: 30, hidden: true }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 90, y: 525, w: 115, h: 26, style: 'ledge', pillar: false },
        { x: 215, y: 432, w: 235, h: 24, style: 'bridge', optical: true, pillar: true },
        { x: 520, y: 480, w: 150, h: 26, style: 'ledge', pillar: true },
        { x: 740, y: 432, w: 235, h: 24, style: 'bridge', optical: true, pillar: false },
        { x: 990, y: 525, w: 100, h: 26, style: 'ledge', pillar: false }
      ],
      crystals: [],
      gears: [
        { x: 260, y: 220, radius: 54, teeth: 13, hue: 'brass' },
        { x: 342, y: 252, radius: 32, teeth: 8, hue: 'copper' },
        { x: 960, y: 225, radius: 64, teeth: 15, hue: 'bronze' }
      ],
      solenoids: [
        { x: 605, y: 310, width: 138, height: 40, orientation: 'horizontal', coils: 8 }
      ],
      pistons: [
        { x: 510, y: 620, height: 52 },
        { x: 675, y: 620, height: 56 }
      ],
      lanterns: [
        { x: 220, y: 110, length: 92 },
        { x: 640, y: 100, length: 105 },
        { x: 1075, y: 115, length: 90 }
      ],
      conduits: [
        [[888, 620], [888, 634], [1074, 634], [1074, 520]]
      ]
    },
    {
      id: 3,
      code: 'G0708-03',
      name: 'Laser Gauntlet Vault',
      sector: 'Perimeter Conduit',
      difficulty: 'Apprentice',
      depthMeters: 260,
      theme: 'laser_vault',
      puzzleType: 'laser_avoid',
      crystalTarget: 0,
      solenoidCount: 2,
      parTimeSeconds: 60,
      accentColor: '#f97316',
      description:
        'Use Gear Control (Shift) to extend clockwork bridges, unlock the Gear Shutter & jam vault lasers, then activate the Override Terminal (E).',
      implemented: true,
      abilityName: 'GEAR CTRL (Shift)',
      spawn: { x: 75, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1065, y: 620, w: 28, h: 112 },
      overrideTerminal: { x: 955, y: 445, w: 34, h: 46 },
      gearUnits: [
        { id: 'GR1', x: 255, y: 530, r: 22, angle: 0.25, targetAngle: 0.25, targetBridgeId: 'GB_MID', label: 'DRIVE I' },
        { id: 'GR2', x: 705, y: 525, r: 22, angle: 0.25, targetAngle: 0.25, targetGateId: 'GG_OVERRIDE', label: 'DRIVE II' }
      ],
      gearBridges: [
        { id: 'GB_MID', x: 595, y: 455, w: 195, h: 24, extended: false, progress: 0 }
      ],
      gearGate: { id: 'GG_OVERRIDE', x: 905, y: 445, w: 22, h: 120 },
      movingWall: { id: 'MW3', x: 720, y: 620, w: 24, h: 175, open: false },
      hazardLasers: [
        { id: 'L1', x1: 310, y1: 485, x2: 310, y2: 620, cycle: 2.6, onTime: 1.35, phase: 0 },
        { id: 'L2', x1: 390, y1: 585, x2: 590, y2: 585, cycle: 0, onTime: 1, phase: 0 },
        { id: 'L3', x1: 520, y1: 335, x2: 520, y2: 455, cycle: 2.4, onTime: 1.15, phase: 1.0 },
        { id: 'L4', x1: 860, y1: 325, x2: 860, y2: 445, cycle: 2.5, onTime: 1.2, phase: 0.4 }
      ],
      sentinels: [
        { id: 'E3', type: 'patrol', label: 'Patrol', x: 880, y: 620, w: 32, h: 42, minX: 825, maxX: 1015, speed: 90, dir: 1 }
      ],
      powerUps: [
        { id: 'PU3-shield', type: 'shield', x: 270, y: 530, duration: 7 },
        { id: 'PU3-vault', type: 'speed', x: 755, y: 620, duration: 8 }
      ],
      blocks: [],
      worldCoins: [
        { id: 'L3C1', x: 490, y: 455, value: 15 },
        { id: 'L3-SECRET', x: 760, y: 620, value: 30, hidden: true },
        { id: 'L3C2', x: 905, y: 445, value: 15 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 205, y: 530, w: 130, h: 26, style: 'ledge', pillar: false },
        { x: 385, y: 455, w: 210, h: 28, style: 'bridge', pillar: true },
        { x: 645, y: 525, w: 130, h: 26, style: 'ledge', pillar: true },
        { x: 825, y: 445, w: 190, h: 28, style: 'bridge', pillar: true },
        { x: 608, y: 572, w: 32, h: 48, style: 'ledge', pillar: false },
        { x: 785, y: 568, w: 34, h: 52, style: 'ledge', pillar: false }
      ],
      crystals: [],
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
        [[962, 445], [962, 300], [1175, 300], [1175, 530]]
      ]
    },
    {
      id: 4,
      code: 'G0708-04',
      name: 'Prismatic Mirror Relay',
      sector: 'Optical Gallery',
      difficulty: 'Standard',
      depthMeters: 340,
      theme: 'cavern',
      puzzleType: 'laser',
      crystalTarget: 0,
      solenoidCount: 3,
      parTimeSeconds: 80,
      accentColor: '#fbbf24',
      description:
        'Solve the 3 Concentric Rings using Ring Manipulation (Shift) at each Relay, time the gates & aim all 4 mirrors into the receiver.',
      implemented: true,
      abilityName: 'RING CTRL (Shift)',
      environment: { type: 'day_night', cycle: 12, nightTime: 5.5 },
      spawn: { x: 95, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1060, y: 620, w: 28, h: 112 },
      ringPuzzle: {
        cx: 500,
        cy: 495,
        rings: [
          { id: 0, label: 'OUTER', angleDeg: 270, x: 205, y: 520, r: 50, color: '#f59e0b' },
          { id: 1, label: 'MIDDLE', angleDeg: 180, x: 535, y: 620, r: 36, color: '#fb923c' },
          { id: 2, label: 'INNER', angleDeg: 270, x: 1095, y: 520, r: 22, color: '#fde047' }
        ]
      },
      timedGates: [
        { id: 'TG1', x: 618, y: 620, w: 24, h: 170, cycle: 4.0, openTime: 2.4, phase: 0 },
        { id: 'TG2', x: 1035, y: 620, w: 22, h: 100, cycle: 3.8, openTime: 2.3, phase: 1.0 }
      ],
      laserPuzzle: {
        emitter: { x: 46, y: 277, dirX: 1, dirY: 0 },
        receiver: { x: 1120, y: 277, r: 22 },
        mirrors: [
          { id: 'M1', x: 365, y: 315, w: 36, h: 48, pivotOffsetY: 38, minX: 240, maxX: 400, slotX: 290, angleMode: '|' },
          { id: 'M2', x: 185, y: 620, w: 36, h: 48, pivotOffsetY: 38, minX: 150, maxX: 430, slotX: 290, angleMode: '/' },
          { id: 'M3', x: 745, y: 620, w: 36, h: 48, pivotOffsetY: 38, minX: 710, maxX: 960, slotX: 880, angleMode: '|' },
          { id: 'M4', x: 795, y: 315, w: 36, h: 48, pivotOffsetY: 38, minX: 790, maxX: 950, slotX: 880, angleMode: '\\' }
        ]
      },
      blocks: [],
      worldCoins: [
        { id: 'L4C1', x: 225, y: 520, value: 15 },
        { id: 'L4-SECRET', x: 1030, y: 420, value: 35, hidden: true },
        { id: 'L4C3', x: 1090, y: 520, value: 15 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 165, y: 520, w: 125, h: 26, style: 'ledge', pillar: false },
        { x: 75, y: 420, w: 135, h: 26, style: 'ledge', pillar: true },
        { x: 230, y: 315, w: 215, h: 24, style: 'bridge', optical: true, pillar: true },
        { x: 590, y: 185, w: 80, h: 265, style: 'ledge', pillar: false },
        { x: 1030, y: 520, w: 125, h: 26, style: 'ledge', pillar: false },
        { x: 980, y: 420, w: 130, h: 26, style: 'ledge', pillar: false },
        { x: 745, y: 315, w: 250, h: 24, style: 'bridge', optical: true, pillar: true }
      ],
      crystals: [],
      gears: [
        { x: 315, y: 195, radius: 52, teeth: 13, hue: 'brass' },
        { x: 880, y: 195, radius: 58, teeth: 14, hue: 'copper' }
      ],
      solenoids: [
        { x: 630, y: 135, width: 146, height: 38, orientation: 'horizontal', coils: 8 }
      ],
      pistons: [
        { x: 475, y: 620, height: 50 },
        { x: 685, y: 620, height: 54 }
      ],
      lanterns: [
        { x: 190, y: 110, length: 85 },
        { x: 630, y: 80, length: 65 },
        { x: 1065, y: 110, length: 90 }
      ],
      conduits: [
        [[1120, 277], [1175, 277], [1175, 530]]
      ]
    },
    {
      id: 5,
      code: 'G0708-05',
      name: 'Suspended Lift Chasm',
      sector: 'Clockwork Abyss',
      difficulty: 'Standard',
      depthMeters: 430,
      theme: 'chasm',
      puzzleType: 'moving_platforms',
      crystalTarget: 3,
      environment: {
        type: 'rising_water',
        minY: 590,
        maxY: 500,
        speed: 22,
        floatingObject: { x: 300, y: 525, w: 96, h: 18 }
      },
      solenoidCount: 3,
      parTimeSeconds: 85,
      accentColor: '#eab308',
      description:
        'Activate Energy Shield (Shift) to cross Amber Barriers and pierce timed Plasma Beams while riding lifts to all 3 Sky Crystals.',
      implemented: true,
      abilityName: 'ENERGY SHIELD (Shift)',
      spawn: { x: 75, y: 560 },
      gate: { x: 1185, y: 560 },
      door: { x: 1095, y: 560, w: 28, h: 112 },
      energyBarriers: [
        { id: 'EB1', x: 130, y: 560, w: 18, h: 220 },
        { id: 'EB2', x: 1128, y: 560, w: 18, h: 220 }
      ],
      hazardLasers: [
        { id: 'L5_1', x1: 425, y1: 360, x2: 425, y2: 560, cycle: 2.8, onTime: 1.4, phase: 0.4 },
        { id: 'L5_2', x1: 825, y1: 280, x2: 825, y2: 465, cycle: 0, onTime: 1, phase: 0 }
      ],
      movingPlatforms: [
        { id: 'MP1', x: 215, y: 535, w: 120, h: 22, axis: 'x', min: 205, max: 350, speed: 95, dir: 1 },
        { id: 'MP2', x: 470, y: 470, w: 110, h: 22, axis: 'y', min: 365, max: 540, speed: 85, dir: -1 },
        { id: 'MP3', x: 630, y: 375, w: 120, h: 22, axis: 'x', min: 615, max: 760, speed: 105, dir: 1 },
        { id: 'MP4', x: 890, y: 465, w: 115, h: 22, axis: 'y', min: 385, max: 550, speed: 90, dir: 1 }
      ],
      elevators: [
        { id: 'EL1', x: 360, y: 535, w: 96, h: 24, yMin: 360, yMax: 535, floor: 1 }
      ],
      underwaterZone: { x: 430, y: 560, w: 360, h: 140 },
      hazards: [
        { x: 180, y: 685, w: 875, h: 35, label: 'Fell into Amber Chasm!' }
      ],
      blocks: [],
      worldCoins: [
        { id: 'L5C1', x: 275, y: 535, value: 15 },
        { id: 'L5-SECRET', x: 408, y: 360, value: 35, hidden: true },
        { id: 'L5C2', x: 675, y: 375, value: 15 }
      ],
      platforms: [
        { x: 0, y: 560, w: 180, h: 160, style: 'bedrock' },
        { x: 1055, y: 560, w: 225, h: 160, style: 'bedrock' }
      ],
      crystals: [
        { id: 'C1', x: 335, y: 535, scale: 1.0 },
        { id: 'C2', x: 745, y: 375, scale: 1.1 },
        { id: 'C3', x: 948, y: 385, scale: 1.05 }
      ],
      gears: [
        { x: 380, y: 215, radius: 66, teeth: 16, hue: 'brass' },
        { x: 890, y: 220, radius: 60, teeth: 14, hue: 'bronze' }
      ],
      solenoids: [
        { x: 640, y: 210, width: 150, height: 42, orientation: 'horizontal', coils: 9 }
      ],
      pistons: [],
      lanterns: [
        { x: 140, y: 115, length: 95 },
        { x: 640, y: 90, length: 90 },
        { x: 1125, y: 115, length: 95 }
      ],
      conduits: [
        [[335, 535], [335, 210], [565, 210]],
        [[715, 210], [1185, 210], [1185, 470]]
      ]
    },
    {
      id: 6,
      code: 'G0708-06',
      name: 'Crystal Energy Reactor',
      sector: 'Deep Crucible',
      difficulty: 'Challenging',
      depthMeters: 525,
      theme: 'cavern',
      puzzleType: 'crystals_charge',
      crystalTarget: 4,
      solenoidCount: 3,
      parTimeSeconds: 130,
      accentColor: '#ea580c',
      description:
        'Use Crystal Burst (Shift) to energize multiple Crystals & Resonator Nodes together, defeat the Crystal Guardian, and charge the Core Pedestal (E).',
      implemented: true,
      abilityName: 'CRYSTAL BURST (Shift)',
      spawn: { x: 85, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1065, y: 620, w: 28, h: 112 },
      energyPedestal: { x: 580, y: 510, w: 42, h: 52 },
      energyNodes: [
        { id: 'N1', label: 'NODE A', x: 162, y: 528, w: 32, h: 42 },
        { id: 'N2', label: 'NODE B', x: 882, y: 530, w: 32, h: 42 },
        { id: 'N3', label: 'NODE C', x: 105, y: 425, w: 32, h: 42 }
      ],
      powerUps: [
        { id: 'PU6-shield', type: 'shield', x: 350, y: 620, duration: 8 },
        { id: 'PU6-jump', type: 'jump', x: 745, y: 620, duration: 10 }
      ],
      sentinels: [
        { id: 'CG6', type: 'guardian', label: 'AMBER GUARDIAN', x: 485, y: 510, w: 64, h: 70, minX: 435, maxX: 565, speed: 52, dir: 1, maxHp: 2, hp: 2, attackTimer: 3.4 },
        { id: 'G6', type: 'guard', label: 'Guard', x: 960, homeX: 960, y: 620, w: 32, h: 42, minX: 830, maxX: 1030, speed: 46, chaseSpeed: 74, detectRange: 125, dir: -1 }
      ],
      blocks: [{ id: 'B1', x: 705, y: 620, w: 44, h: 44 }],
      worldCoins: [
        { id: 'L6C1', x: 255, y: 528, value: 15 },
        { id: 'L6C2', x: 530, y: 510, value: 15 },
        { id: 'L6-SECRET', x: 940, y: 410, value: 35, hidden: true }
      ],
      energyCore: { id: 'EC6', x: 220, y: 528, w: 28, h: 28, placed: false },
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 145, y: 528, w: 140, h: 26, style: 'ledge', pillar: false },
        { x: 75, y: 425, w: 150, h: 28, style: 'bridge', pillar: true },
        { x: 430, y: 510, w: 340, h: 28, style: 'bridge', pillar: true },
        { x: 785, y: 530, w: 135, h: 26, style: 'ledge', pillar: true },
        { x: 865, y: 410, w: 150, h: 26, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 145, y: 425, scale: 1.05 },
        { id: 'C2', x: 215, y: 528, scale: 1.0 },
        { id: 'C3', x: 940, y: 410, scale: 1.1 },
        { id: 'C4', x: 855, y: 530, scale: 1.0 }
      ],
      gears: [
        { x: 290, y: 225, radius: 58, teeth: 14, hue: 'copper' },
        { x: 950, y: 215, radius: 68, teeth: 16, hue: 'brass' }
      ],
      solenoids: [
        { x: 601, y: 290, width: 144, height: 40, orientation: 'horizontal', coils: 8 },
        { x: 1175, y: 385, width: 40, height: 112, orientation: 'vertical', coils: 7 }
      ],
      pistons: [
        { x: 370, y: 620, height: 54 },
        { x: 1010, y: 620, height: 54 }
      ],
      lanterns: [
        { x: 185, y: 110, length: 92 },
        { x: 601, y: 95, length: 108 },
        { x: 1090, y: 110, length: 92 }
      ],
      conduits: [
        [[145, 425], [145, 290], [528, 290]],
        [[601, 510], [601, 310]],
        [[675, 290], [1175, 290], [1175, 530]]
      ]
    },
    {
      id: 7,
      code: 'G0708-07',
      name: 'Harmonic Memory Vault',
      sector: 'Resonance Sanctum',
      difficulty: 'Challenging',
      depthMeters: 620,
      theme: 'cavern',
      puzzleType: 'memory_sequence',
      crystalTarget: 0,
      solenoidCount: 4,
      parTimeSeconds: 130,
      accentColor: '#fcd34d',
      description:
        'Complete 3 Rune rounds, activate Route A/B/C switches (or Memory Vision) to cross the Memory Abyss cleanly.',
      implemented: true,
      abilityName: 'MEMORY VISION (Shift)',
      spawn: { x: 85, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1065, y: 620, w: 28, h: 112 },
      powerUps: [
        { id: 'PU7-shield', type: 'shield', x: 555, y: 620, duration: 8 },
        { id: 'PU7-speed', type: 'speed', x: 225, y: 620, duration: 8 }
      ],
      sentinels: [
        { id: 'G7', type: 'guard', label: 'Guard', x: 735, homeX: 735, y: 620, w: 34, h: 44, minX: 675, maxX: 820, speed: 44, chaseSpeed: 68, detectRange: 105, dir: -1 }
      ],
      movingPlatforms: [
        { id: 'L7_ROUTE_A', x: 875, y: 620, w: 80, h: 22, axis: 'x', min: 875, max: 915, speed: 68, dir: 1, controlled: true, enabled: false },
        { id: 'L7_ROUTE_B', x: 925, y: 545, w: 72, h: 22, axis: 'x', min: 915, max: 955, speed: 58, dir: -1, controlled: true, enabled: false },
        { id: 'L7_ROUTE_C', x: 950, y: 495, w: 68, h: 22, axis: 'y', min: 485, max: 565, speed: 72, dir: 1, controlled: true, enabled: false }
      ],
      mazeSwitches: [
        { id: 'L7_SW_A', label: 'ROUTE A', x: 695, y: 620, w: 32, h: 42, targetId: 'L7_ROUTE_A' },
        { id: 'L7_SW_B', label: 'ROUTE B', x: 755, y: 620, w: 32, h: 42, targetId: 'L7_ROUTE_B' },
        { id: 'L7_SW_C', label: 'ROUTE C', x: 838, y: 620, w: 32, h: 42, targetId: 'L7_ROUTE_C' }
      ],
      visionPlatforms: [
        { id: 'VP1', x: 875, y: 620, w: 120, h: 22, visionOnly: true },
        { id: 'VP2', x: 115, y: 535, w: 115, h: 22, visionOnly: true },
        { id: 'VP3', x: 750, y: 375, w: 130, h: 22, visionOnly: true }
      ],
      hiddenPassage: { id: 'HP7', x: 860, y: 620, w: 34, h: 120, revealed: false },
      hazards: [
        { x: 875, y: 685, w: 120, h: 35, label: 'Memory Abyss! Cast Vision (Shift) to Bridge!' }
      ],
      memoryPuzzle: {
        replaySwitch: { x: 175, y: 620, w: 32, h: 42 },
        pillars: [
          { id: 0, label: 'I', x: 295, y: 620, w: 46, h: 74, color: '#f59e0b' },
          { id: 1, label: 'II', x: 465, y: 620, w: 46, h: 74, color: '#38bdf8' },
          { id: 2, label: 'III', x: 635, y: 620, w: 46, h: 74, color: '#52d18a' },
          { id: 3, label: 'IV', x: 805, y: 620, w: 46, h: 74, color: '#c084fc' }
        ],
        rounds: [
          [0, 2, 1],
          [3, 1, 2, 0],
          [1, 3, 0, 2, 3]
        ]
      },
      blocks: [],
      worldCoins: [
        { id: 'L7C1', x: 480, y: 460, value: 20 },
        { id: 'L7C2', x: 170, y: 535, value: 20 },
        { id: 'L7-SECRET', x: 815, y: 375, value: 40, hidden: true }
      ],
      platforms: [
        { x: 0, y: 620, w: 875, h: 100, style: 'bedrock' },
        { x: 995, y: 620, w: 285, h: 100, style: 'bedrock' },
        { x: 250, y: 460, w: 610, h: 24, style: 'bridge', pillar: false }
      ],
      crystals: [],
      gears: [
        { x: 390, y: 225, radius: 62, teeth: 14, hue: 'brass' },
        { x: 960, y: 225, radius: 58, teeth: 14, hue: 'bronze' }
      ],
      solenoids: [
        { x: 640, y: 270, width: 150, height: 42, orientation: 'horizontal', coils: 9 }
      ],
      pistons: [],
      lanterns: [
        { x: 195, y: 110, length: 95 },
        { x: 640, y: 95, length: 110 },
        { x: 1070, y: 115, length: 95 }
      ],
      conduits: [
        [[318, 546], [318, 270], [565, 270]],
        [[715, 270], [1175, 270], [1175, 530]]
      ]
    },
    {
      id: 8,
      code: 'G0708-08',
      name: 'Labyrinth of the Ancients',
      sector: 'Subterranean Maze',
      difficulty: 'Advanced',
      depthMeters: 740,
      theme: 'maze',
      puzzleType: 'maze',
      crystalTarget: 0,
      solenoidCount: 4,
      parTimeSeconds: 110,
      accentColor: '#d97706',
      description:
        'Navigate the stone labyrinth, pull the Upper Gate Switch (E), Phase Shift (Shift) through both Cyan Barriers, and claim all 3 Brass Keys.',
      implemented: true,
      abilityName: 'PHASE SHIFT (Shift)',
      spawn: { x: 65, y: 620 },
      gate: { x: 1185, y: 620 },
      door: { x: 1095, y: 620, w: 28, h: 112 },
      mazeKeys: [
        { id: 'K1', label: 'KEY I', x: 785, y: 285 },
        { id: 'K2', label: 'KEY II', x: 410, y: 620 },
        { id: 'K3', label: 'KEY III', x: 905, y: 620 }
      ],
      phaseBarriers: [
        { id: 'PB1', x: 555, y: 620, w: 18, h: 141 },
        { id: 'PB2', x: 845, y: 620, w: 18, h: 141 }
      ],
      mazeSwitches: [
        { id: 'MS1', label: 'PHASE I', x: 605, y: 620, w: 32, h: 42, targetId: 'PB1' },
        { id: 'MS2', label: 'PHASE II', x: 920, y: 620, w: 32, h: 42, targetId: 'PB2' }
      ],
      mazeLevers: [
        { id: 'ML1', label: 'GATE', x: 640, y: 285, w: 32, h: 42 }
      ],
      cloneMechanism: { id: 'CL8', x: 690, y: 620, w: 34, h: 42, targetX: 805, targetY: 620, duration: 6 },
      mazeGate: { id: 'MG1', x: 805, y: 455, w: 24, h: 146 },
      sentinels: [
        { id: 'E8_top', type: 'patrol', label: 'Patrol', x: 490, y: 285, w: 30, h: 40, minX: 430, maxX: 605, speed: 85, dir: 1 },
        { id: 'G8_low', type: 'guard', label: 'Guard', x: 495, homeX: 495, y: 620, w: 32, h: 42, minX: 435, maxX: 540, speed: 55, chaseSpeed: 90, detectRange: 120, dir: -1 },
        { id: 'CG8', type: 'guardian', label: 'Crystal Golem', x: 680, y: 620, w: 46, h: 52, minX: 625, maxX: 995, speed: 48, dir: 1, maxHp: 3, hp: 3 }
      ],
      blocks: [],
      worldCoins: [
        { id: 'L8C1', x: 265, y: 455, value: 15 },
        { id: 'L8-SECRET', x: 510, y: 285, value: 40, hidden: true },
        { id: 'L8C3', x: 890, y: 455, value: 20 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 95, y: 535, w: 95, h: 24, style: 'ledge', pillar: false },
        { x: 210, y: 455, w: 480, h: 24, style: 'bridge', pillar: false },
        { x: 760, y: 455, w: 260, h: 24, style: 'bridge', pillar: false },
        { x: 245, y: 370, w: 110, h: 24, style: 'ledge', pillar: false },
        { x: 335, y: 285, w: 505, h: 24, style: 'bridge', pillar: false },
        { x: 655, y: 538, w: 95, h: 24, style: 'ledge', pillar: false },
        { x: 350, y: 479, w: 28, h: 141, style: 'ledge', pillar: false },
        { x: 465, y: 309, w: 28, h: 146, style: 'ledge', pillar: false },
        { x: 965, y: 479, w: 28, h: 141, style: 'ledge', pillar: false },
        { x: 915, y: 422, w: 26, h: 33, style: 'ledge', pillar: false }
      ],
      crystals: [],
      gears: [
        { x: 330, y: 175, radius: 50, teeth: 14, hue: 'brass' },
        { x: 950, y: 185, radius: 54, teeth: 14, hue: 'copper' }
      ],
      solenoids: [
        { x: 640, y: 185, width: 152, height: 40, orientation: 'horizontal', coils: 9 }
      ],
      pistons: [],
      lanterns: [
        { x: 165, y: 100, length: 78 },
        { x: 640, y: 85, length: 82 },
        { x: 1070, y: 105, length: 92 }
      ],
      conduits: [
        [[785, 285], [785, 185], [716, 185]],
        [[716, 185], [1185, 185], [1185, 530]]
      ]
    },
    {
      id: 9,
      code: 'G0708-09',
      name: 'Polarity Gravity Sanctum',
      sector: 'Inversion Core',
      difficulty: 'Expert',
      depthMeters: 870,
      theme: 'gravity',
      puzzleType: 'gravity',
      crystalTarget: 4,
      environment: { type: 'wind', direction: 1, strength: 95, switchId: 'wind-switch' },
      environmentSwitch: { id: 'wind-switch', x: 450, y: 620, w: 30, h: 42 },
      solenoidCount: 5,
      parTimeSeconds: 115,
      accentColor: '#fb923c',
      description:
        'Use Gravity Control (Shift / G) & Polarity Pylons (E) to invert gravity, dodge the Chamber Guard, bridge the Abyss, and gather 4 Cores.',
      implemented: true,
      abilityName: 'GRAVITY CTRL (Shift)',
      spawn: { x: 85, y: 620 },
      gate: { x: 1175, y: 620 },
      door: { x: 1065, y: 620, w: 28, h: 112 },
      sentinels: [
        { id: 'G9', type: 'guard', label: 'Guard', x: 645, homeX: 645, y: 620, w: 32, h: 42, minX: 575, maxX: 745, speed: 60, chaseSpeed: 98, detectRange: 140, dir: -1 }
      ],
      polarityPylons: [
        { id: 'GP1', x: 295, y: 620, w: 32, h: 44, inverted: false },
        { id: 'GP2', x: 585, y: 100, w: 32, h: 44, inverted: true }
      ],
      polarityBridge: { id: 'PBR1', x: 820, y: 620, w: 150, h: 24 },
      magneticPolarityZones: [
        { id: 'POS9', polarity: 1, x: 300, y: 620, w: 120, h: 24 },
        { id: 'NEG9', polarity: -1, x: 820, y: 620, w: 120, h: 24 }
      ],
      hazards: [
        { x: 360, y: 685, w: 200, h: 35, label: 'Polarity Abyss!' },
        { x: 820, y: 685, w: 150, h: 35, label: 'Polarity Abyss!' },
        { x: 670, y: 24, w: 90, h: 28, label: 'Ceiling Hazard!' }
      ],
      movingPlatforms: [
        { id: 'GMP9', x: 410, y: 340, w: 120, h: 22, axis: 'y', min: 230, max: 430, speed: 75, dir: 1, gravityResponsive: true }
      ],
      blocks: [
        { id: 'GB1', x: 765, y: 620, w: 42, h: 42, gravityLinked: true },
        { id: 'GB2', x: 185, y: 620, w: 40, h: 40, gravityLinked: true }
      ],
      worldCoins: [
        { id: 'L9C1', x: 355, y: 100, value: 20 },
        { id: 'L9-SECRET', x: 840, y: 100, value: 45, hidden: true }
      ],
      platforms: [
        { x: 0, y: 620, w: 360, h: 100, style: 'bedrock' },
        { x: 560, y: 620, w: 260, h: 100, style: 'bedrock' },
        { x: 970, y: 620, w: 310, h: 100, style: 'bedrock' },
        { x: 240, y: 72, w: 430, h: 28, style: 'bridge', pillar: false },
        { x: 760, y: 72, w: 380, h: 28, style: 'bridge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 460, y: 100, scale: 1.05, inverted: true },
        { id: 'C2', x: 690, y: 620, scale: 1.05, inverted: false },
        { id: 'C3', x: 960, y: 100, scale: 1.1, inverted: true },
        { id: 'C4', x: 1005, y: 620, scale: 1.05, inverted: false }
      ],
      gears: [
        { x: 295, y: 310, radius: 64, teeth: 16, hue: 'brass' },
        { x: 960, y: 310, radius: 64, teeth: 15, hue: 'bronze' }
      ],
      solenoids: [
        { x: 630, y: 340, width: 150, height: 42, orientation: 'horizontal', coils: 9 }
      ],
      pistons: [],
      lanterns: [
        { x: 160, y: 120, length: 92 },
        { x: 1190, y: 120, length: 92 }
      ],
      conduits: [
        [[690, 620], [690, 360]],
        [[705, 340], [1175, 340], [1175, 530]]
      ]
    },
    {
      id: 10,
      code: 'G0708-10',
      name: 'Ancient Castle Citadel',
      sector: 'Royal Solenoid Keep',
      difficulty: 'Master',
      depthMeters: 1000,
      theme: 'castle',
      puzzleType: 'castle_finale',
      crystalTarget: 3,
      environment: { type: 'earthquake', cycle: 8, warning: 1.2, platformIds: ['MP1'] },
      solenoidCount: 6,
      parTimeSeconds: 140,
      accentColor: '#ffe066',
      description:
        'Unleash Solenoid Master Power (Shift) to Phase Dash, Shield, reveal veiled Seals & Spectral Bridges, and strike the AMBER OVERLORD; power the Solenoid & Rampart Mirror (E)!',
      implemented: true,
      abilityName: 'MASTER POWER (Shift)',
      spawn: { x: 75, y: 620 },
      gate: { x: 1185, y: 620 },
      door: { x: 1085, y: 620, w: 28, h: 112 },
      castleGate: { id: 'CG1', x: 1005, y: 620, w: 24, h: 156 },
      pressurePlates: [
        { id: 'PP1', x: 350, y: 620, w: 34, h: 12, order: 0, active: false },
        { id: 'PP2', x: 520, y: 620, w: 34, h: 12, order: 1, active: false },
        { id: 'PP3', x: 730, y: 620, w: 34, h: 12, order: 2, active: false }
      ],
      phaseBarriers: [
        { id: 'PB10', x: 485, y: 620, w: 18, h: 125 }
      ],
      visionPlatforms: [
        { id: 'VP10', x: 505, y: 415, w: 92, h: 22, visionOnly: true }
      ],
      solenoidDevice: { x: 820, y: 525, w: 84, h: 38, range: 320 },
      powerSwitch: { x: 850, y: 620, w: 30, h: 42 },
      sentinels: [
        { id: 'S1', type: 'patrol', label: 'Sentinel', x: 255, y: 620, w: 34, h: 46, minX: 210, maxX: 465, speed: 105, dir: 1 },
        { id: 'G_FINAL', type: 'guardian', label: 'AMBER OVERLORD', x: 910, y: 620, w: 42, h: 54, minX: 880, maxX: 990, speed: 75, dir: 1, maxHp: 4, hp: 4 }
      ],
      movingPlatforms: [
        { id: 'MP1', x: 350, y: 455, w: 135, h: 22, axis: 'x', min: 330, max: 500, speed: 95, dir: 1 }
      ],
      hazardLasers: [
        { id: 'L1', x1: 690, y1: 235, x2: 690, y2: 375, cycle: 2.5, onTime: 1.15, phase: 0 }
      ],
      laserPuzzle: {
        emitter: { x: 873, y: 402, dirX: 0, dirY: 1 },
        receiver: { x: 953, y: 582, r: 22 },
        mirrors: [
          { id: 'M1', x: 935, y: 620, w: 36, h: 48, pivotOffsetY: 38, minX: 845, maxX: 990, slotX: 855, angleMode: '/' }
        ]
      },
      blocks: [{ id: 'B1', x: 560, y: 620, w: 44, h: 44 }],
      powerUps: [
        { id: 'PU10-jump', type: 'jump', x: 225, y: 525, duration: 10 },
        { id: 'PU10-shield', type: 'shield', x: 675, y: 375, duration: 8 }
      ],
      worldCoins: [
        { id: 'L10C1', x: 245, y: 525, value: 20 },
        { id: 'L10-SECRET', x: 650, y: 375, value: 50, hidden: true },
        { id: 'L10C3', x: 960, y: 440, value: 25 }
      ],
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 175, y: 525, w: 120, h: 26, style: 'ledge', pillar: false },
        { x: 605, y: 375, w: 170, h: 26, style: 'bridge', pillar: true },
        { x: 820, y: 440, w: 230, h: 24, style: 'bridge', optical: true, pillar: false },
        { x: 1085, y: 24, w: 28, h: 484, style: 'ledge', pillar: false }
      ],
      crystals: [
        { id: 'C1', x: 455, y: 455, scale: 1.05 },
        { id: 'C2', x: 740, y: 375, scale: 1.05, hidden: true },
        { id: 'C3', x: 1015, y: 440, scale: 1.1 }
      ],
      gears: [
        { x: 350, y: 210, radius: 64, teeth: 16, hue: 'brass' },
        { x: 960, y: 210, radius: 64, teeth: 16, hue: 'bronze' }
      ],
      solenoids: [
        { x: 640, y: 195, width: 160, height: 42, orientation: 'horizontal', coils: 10 },
        { x: 1185, y: 385, width: 42, height: 118, orientation: 'vertical', coils: 7 }
      ],
      pistons: [],
      lanterns: [
        { x: 185, y: 110, length: 92 },
        { x: 640, y: 92, length: 95 },
        { x: 1065, y: 110, length: 92 }
      ],
      conduits: [
        [[953, 582], [953, 632], [1099, 632], [1099, 515]]
      ]
    },
    {
      id: 11,
      code: 'BOSS-11',
      name: 'Shadow Titan',
      sector: 'The Eclipse Depths',
      difficulty: 'Boss',
      depthMeters: 1120,
      theme: 'shadow',
      puzzleType: 'boss_shadow',
      crystalTarget: 0,
      parTimeSeconds: 150,
      accentColor: '#818cf8',
      description: 'Enter the Shadow Arena. Jump over void waves, strike the exposed core, and survive three Titan stages.',
      implemented: true,
      abilityName: 'SHADOW STEP (Shift)',
      spawn: { x: 120, y: 620 },
      gate: { x: 1180, y: 620 },
      door: { x: 1080, y: 620, w: 28, h: 112 },
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 330, y: 500, w: 120, h: 24, style: 'ledge', pillar: true },
        { x: 760, y: 500, w: 120, h: 24, style: 'ledge', pillar: true }
      ],
      sentinels: [
        { id: 'SHADOW_TITAN', type: 'guardian', label: 'SHADOW TITAN', x: 930, y: 620, w: 82, h: 96, minX: 760, maxX: 1060, speed: 55, dir: -1, maxHp: 9, hp: 9 }
      ],
      powerUps: [
        { id: 'PU11-jump', type: 'jump', x: 390, y: 500, duration: 10, respawn: 14 },
        { id: 'PU11-shield', type: 'shield', x: 820, y: 500, duration: 8, respawn: 14 }
      ],
      worldCoins: [
        { id: 'L11C1', x: 365, y: 500, value: 25 },
        { id: 'L11C2', x: 795, y: 500, value: 25 }
      ],
      hazards: [{ x: 430, y: 685, w: 250, h: 35, label: 'Shadow Void!' }],
      blocks: [],
      crystals: [],
      gears: [],
      solenoids: [],
      pistons: [],
      lanterns: [],
      conduits: []
    },
    {
      id: 12,
      code: 'BOSS-12',
      name: 'Inferno Machine',
      sector: 'Volcanic Crucible',
      difficulty: 'Boss',
      depthMeters: 1250,
      theme: 'volcano',
      puzzleType: 'boss_inferno',
      crystalTarget: 0,
      parTimeSeconds: 165,
      accentColor: '#ef4444',
      description: 'Activate arena turbines to cool the Inferno Core. Dodge fire pulses and strike each exposed weak point.',
      implemented: true,
      abilityName: 'FIRE BREAK (Shift)',
      spawn: { x: 120, y: 620 },
      gate: { x: 1180, y: 620 },
      door: { x: 1080, y: 620, w: 28, h: 112 },
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 290, y: 510, w: 150, h: 24, style: 'bridge', pillar: true },
        { x: 760, y: 510, w: 150, h: 24, style: 'bridge', pillar: true }
      ],
      sentinels: [
        { id: 'INFERNO_MACHINE', type: 'guardian', label: 'INFERNO MACHINE', x: 940, y: 620, w: 88, h: 100, minX: 760, maxX: 1060, speed: 62, dir: -1, maxHp: 12, hp: 12 }
      ],
      gearUnits: [
        { id: 'INFERNO_G1', x: 260, y: 510, r: 22, angle: 0, targetAngle: 0, label: 'COOLANT I' },
        { id: 'INFERNO_G2', x: 820, y: 510, r: 22, angle: 0, targetAngle: 0, label: 'COOLANT II' }
      ],
      hazardLasers: [
        { id: 'IF1', x1: 450, y1: 620, x2: 450, y2: 300, cycle: 3.2, onTime: 1.2, phase: 0 },
        { id: 'IF2', x1: 650, y1: 620, x2: 650, y2: 300, cycle: 3.2, onTime: 1.2, phase: 1.6 }
      ],
      powerUps: [
        { id: 'PU12-speed', type: 'speed', x: 340, y: 510, duration: 9, respawn: 14 },
        { id: 'PU12-shield', type: 'shield', x: 880, y: 510, duration: 8, respawn: 14 }
      ],
      worldCoins: [
        { id: 'L12C1', x: 385, y: 510, value: 30 },
        { id: 'L12C2', x: 850, y: 510, value: 30 }
      ],
      hazards: [{ x: 390, y: 685, w: 430, h: 35, label: 'Molten Floor!' }],
      blocks: [],
      crystals: [],
      gears: [],
      solenoids: [],
      pistons: [],
      lanterns: [],
      conduits: []
    },
    {
      id: 13,
      code: 'BOSS-13',
      name: 'Amber Overlord',
      sector: 'Amber Fortress Throne',
      difficulty: 'Final Boss',
      depthMeters: 1400,
      theme: 'castle',
      puzzleType: 'boss_overlord',
      crystalTarget: 0,
      parTimeSeconds: 180,
      accentColor: '#ffe066',
      description: 'Storm the Fortress Throne. Master shadow, fire, and amber phases to defeat the Amber Overlord.',
      implemented: true,
      abilityName: 'OVERLORD BREAK (Shift)',
      spawn: { x: 120, y: 620 },
      gate: { x: 1180, y: 620 },
      door: { x: 1080, y: 620, w: 28, h: 112 },
      platforms: [
        { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
        { x: 250, y: 500, w: 140, h: 24, style: 'bridge', pillar: true },
        { x: 480, y: 430, w: 140, h: 24, style: 'bridge', pillar: true },
        { x: 710, y: 500, w: 140, h: 24, style: 'bridge', pillar: true },
        { x: 930, y: 430, w: 140, h: 24, style: 'bridge', pillar: true }
      ],
      sentinels: [
        { id: 'AMBER_OVERLORD', type: 'guardian', label: 'AMBER OVERLORD', x: 980, y: 620, w: 96, h: 112, minX: 820, maxX: 1080, speed: 68, dir: -1, maxHp: 15, hp: 15 }
      ],
      ringPuzzle: null,
      gearUnits: [],
      powerUps: [
        { id: 'PU13-jump', type: 'jump', x: 550, y: 430, duration: 10, respawn: 14 },
        { id: 'PU13-shield', type: 'shield', x: 1000, y: 430, duration: 8, respawn: 14 }
      ],
      worldCoins: [
        { id: 'L13C1', x: 320, y: 500, value: 35 },
        { id: 'L13C2', x: 550, y: 430, value: 35 },
        { id: 'L13-SECRET', x: 1000, y: 430, value: 60, hidden: true }
      ],
      hazards: [{ x: 350, y: 685, w: 500, h: 35, label: 'Amber Flames!' }],
      movingPlatforms: [
        { id: 'OVERLORD_LIFT', x: 360, y: 560, w: 100, h: 22, axis: 'y', min: 430, max: 560, speed: 75, dir: 1 }
      ],
      blocks: [],
      crystals: [],
      gears: [],
      solenoids: [],
      pistons: [],
      lanterns: [],
      conduits: []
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
      this.soundVolume = 0.8;
      this.musicVolume = 0.65;
      this.musicNodes = null;
      this.musicTimer = null;
      this._stopMusicTimer = null;
      this.loadPreferences();
    }

    loadPreferences() {
      try {
        const raw = localStorage.getItem(CONFIG.STORAGE_SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.soundEnabled === 'boolean') this.soundEnabled = parsed.soundEnabled;
          if (typeof parsed.musicEnabled === 'boolean') this.musicEnabled = parsed.musicEnabled;
          if (typeof parsed.soundVolume === 'number' && Number.isFinite(parsed.soundVolume)) {
            this.soundVolume = clamp(parsed.soundVolume, 0, 1);
          }
          if (typeof parsed.musicVolume === 'number' && Number.isFinite(parsed.musicVolume)) {
            this.musicVolume = clamp(parsed.musicVolume, 0, 1);
          }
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
            musicEnabled: this.musicEnabled,
            soundVolume: this.soundVolume,
            musicVolume: this.musicVolume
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

    setSoundVolume(val) {
      this.soundVolume = clamp(val, 0, 1);
      this.savePreferences();
      return this.soundVolume;
    }

    setMusicVolume(val) {
      this.musicVolume = clamp(val, 0, 1);
      this.savePreferences();
      if (this.musicNodes && this.ctx) {
        try {
          const now = this.ctx.currentTime;
          const targetGain = Math.max(0.0001, 0.048 * this.musicVolume);
          this.musicNodes.master.gain.setTargetAtTime(targetGain, now, 0.06);
        } catch (_) {}
      }
      return this.musicVolume;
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
      if (this._stopMusicTimer) {
        clearTimeout(this._stopMusicTimer);
        this._stopMusicTimer = null;
      }
      if (this.musicNodes || !this.ctx || this.ctx.state !== 'running') return;
      try {
        const now = this.ctx.currentTime;
        const master = this.ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(Math.max(0.0001, 0.048 * this.musicVolume), now + 1.4);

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
          if (!this.musicEnabled || this.musicVolume <= 0.005 || !this.ctx || this.ctx.state !== 'running') return;
          const freq = chimeScale[step % chimeScale.length];
          step++;
          this.playToneRaw(freq, 0.9, 'sine', 0.025 * this.musicVolume, null);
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
      if (this._stopMusicTimer) {
        clearTimeout(this._stopMusicTimer);
        this._stopMusicTimer = null;
      }
      if (!this.musicNodes || !this.ctx) return;
      try {
        const { master, oscA, oscB } = this.musicNodes;
        const now = this.ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        this._stopMusicTimer = setTimeout(() => {
          this._stopMusicTimer = null;
          try {
            oscA.stop();
            oscB.stop();
            oscA.disconnect();
            oscB.disconnect();
            master.disconnect();
          } catch (_) {}
        }, 380);
      } catch (_) {}
      this.musicNodes = null;
    }

    setPageHidden(hidden) {
      if (!this.ctx) return;
      try {
        if (hidden && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        } else if (!hidden && (this.soundEnabled || this.musicEnabled) && this.ctx.state === 'suspended') {
          this.ctx.resume().then(() => this.syncMusic()).catch(() => {});
        }
      } catch (_) {}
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
        osc.onended = () => {
          try {
            osc.disconnect();
            gain.disconnect();
          } catch (_) {}
        };
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {
        // Safe audio fallback
      }
    }

    playTone(freq, duration, type = 'sine', gainVal = 0.08, slideTo = null) {
      if (!this.soundEnabled || this.soundVolume <= 0.005) return;
      this.playToneRaw(freq, duration, type, gainVal * this.soundVolume, slideTo);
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

    playCrystalCollect(index = 0) {
      const notes = [440, 523.25, 587.33, 659.25, 880];
      const base = notes[index % notes.length];
      this.playTone(base, 0.34, 'sine', 0.08, base * 1.03);
      setTimeout(() => this.playTone(base * 1.5, 0.38, 'triangle', 0.05), 50);
    }

    playMirrorRotate() {
      this.playTone(390, 0.1, 'triangle', 0.06, 510);
    }

    playLaserSolved() {
      [329.63, 440, 554.37, 659.25].forEach((freq, idx) => {
        setTimeout(() => this.playTone(freq, 0.36, 'sine', 0.07), idx * 65);
      });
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

    playHazardHit() {
      this.playTone(135, 0.22, 'sawtooth', 0.07, 72);
    }

    playChimeNote(idx = 0) {
      const notes = [329.63, 440, 523.25, 659.25];
      this.playTone(notes[idx % notes.length], 0.36, 'sine', 0.08);
    }

    playGravityFlip(dir = -1) {
      this.playTone(dir < 0 ? 220 : 440, 0.2, 'triangle', 0.06, dir < 0 ? 440 : 220);
    }

    playKeyPickup() {
      this.playTone(587.33, 0.16, 'triangle', 0.07, 880);
    }

    playCoreCharge() {
      [261.63, 392.0, 523.25, 783.99].forEach((freq, idx) => {
        setTimeout(() => this.playTone(freq, 0.35, 'sine', 0.07), idx * 60);
      });
    }

    playAbilityPulse() {
      this.playTone(340, 0.18, 'triangle', 0.06, 620);
    }

    playAbilityDash() {
      this.playTone(460, 0.14, 'sine', 0.06, 820);
    }

    playNodeActivate() {
      this.playTone(523.25, 0.2, 'triangle', 0.065, 783.99);
    }

    playShieldActivate() {
      this.playTone(392.0, 0.18, 'sine', 0.07, 587.33);
      setTimeout(() => this.playTone(783.99, 0.24, 'triangle', 0.055), 55);
    }

    playShieldExpire() {
      this.playTone(523.25, 0.16, 'sine', 0.055, 293.66);
    }

    playCoinCollect(isSecret = false) {
      if (isSecret) {
        this.playTone(659.25, 0.14, 'triangle', 0.07, 987.77);
        setTimeout(() => this.playTone(1318.51, 0.24, 'sine', 0.06), 60);
      } else {
        this.playTone(880, 0.1, 'sine', 0.06, 1318.51);
      }
    }

    playVictory() {
      [392.0, 493.88, 587.33, 783.99].forEach((freq, idx) => {
        setTimeout(() => this.playTone(freq, 0.28, 'triangle', 0.065), idx * 70);
      });
    }

    playGameOver() {
      this.playTone(220, 0.22, 'sawtooth', 0.055, 146.83);
      setTimeout(() => this.playTone(146.83, 0.34, 'triangle', 0.06, 98.0), 140);
    }

    playPauseToggle(paused = true) {
      this.playTone(paused ? 392 : 293.66, 0.09, 'sine', 0.045, paused ? 293.66 : 440);
    }

    playEnvironmentAmbience(levelId) {
      const soundScales = [
        [196, 246.94, 293.66],
        [261.63, 329.63, 392],
        [110, 146.83, 174.61],
        [220, 246.94, 277.18],
        [196, 233.08, 311.13],
        [130.81, 196, 261.63],
        [98, 123.47, 146.83],
        [174.61, 220, 261.63],
        [82.41, 103.83, 123.47],
        [146.83, 220, 293.66]
      ];
      const notes = soundScales[Math.max(0, levelId - 1)] || soundScales[0];
      notes.forEach((freq, index) => {
        setTimeout(() => this.playTone(freq, 0.28, 'sine', 0.018), index * 180);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4B. SHARED PROGRESSION & CUSTOMIZATION CATALOGS
     ------------------------------------------------------------------------ */
  const CHARACTER_CATALOG = Object.freeze([
    { id: 'original', label: 'Original Hero', price: 0, perk: 'Supports full Explorer Outfits' },
    { id: 'soldier', label: 'Soldier', price: 180, perk: 'Armored cavern vanguard' },
    { id: 'police', label: 'Police Officer', price: 220, perk: 'Cobalt patrol visor' },
    { id: 'ninja', label: 'Ninja', price: 260, perk: 'Shadow scarf & stealth suit' },
    { id: 'explorer', label: 'Explorer', price: 200, perk: 'Expedition brass coat' },
    { id: 'knight', label: 'Royal Knight', price: 300, perk: 'Plumed steel helm' },
    { id: 'ranger', label: 'Space Ranger', price: 340, perk: 'Cryo-cyan exo armor' },
    { id: 'adventurer', label: 'Adventurer', price: 240, perk: 'Golden frontier cloak' },
    { id: 'amber-warrior', label: 'Special Amber Warrior', price: 450, perk: 'Radiant amber aura champion' }
  ]);

  const COSMETIC_CATALOG = Object.freeze([
    { id: 'outfit-default', slot: 'outfit', label: 'Classic Explorer Coat', price: 0, desc: 'Standard Amber Solenoid tunic' },
    { id: 'outfit-amber', slot: 'outfit', label: 'Amber Explorer Dress', price: 225, desc: 'Warm gilded cavern coat' },
    { id: 'outfit-emerald', slot: 'outfit', label: 'Emerald Forest Coat', price: 280, desc: 'Verdant moss-crystal weave' },
    { id: 'outfit-crimson', slot: 'outfit', label: 'Crimson Mechanist Dress', price: 320, desc: 'Forge-tempered scarlet trim' },
    { id: 'outfit-royal', slot: 'outfit', label: 'Royal Amber Outfit', price: 400, desc: 'Violet sovereign regalia' },
    { id: 'hair-silver', slot: 'hair', label: 'Silver Hairstyle', price: 180, desc: 'Frosted silver temple locks' },
    { id: 'hair-amber', slot: 'hair', label: 'Amber Hairstyle', price: 180, desc: 'Golden sunlit hair tufts' },
    { id: 'accessory-lantern', slot: 'accessory', label: 'Lantern Accessory', price: 140, desc: 'Floating cyan-amber guide orb' },
    { id: 'accessory-crown', slot: 'accessory', label: 'Crystal Crown', price: 260, desc: 'Radiant multi-spire crest' }
  ]);

  const UPGRADE_CATALOG = Object.freeze([
    { id: 'drone', label: 'Recon Robot Companion', desc: 'Scans secrets & assists pickup', price: 180 },
    { id: 'shield', label: 'Aegis Shield Capacitor', desc: '+2.0s Shield Duration in all chambers', price: 140 },
    { id: 'boots', label: 'Kinetic Thruster Boots', desc: '+12% Movement Speed across chambers', price: 150 },
    { id: 'magnet', label: 'Amber Core Magnet', desc: 'Attracts nearby coins & crystals', price: 130 },
    { id: 'heart', label: 'Vitality Solenoid Core', desc: '+1 Max Heart per chamber (4 total)', price: 200 }
  ]);

  const ACHIEVEMENT_CATALOG = Object.freeze([
    { id: 'normal-5', title: 'Trailblazer', description: 'Complete 5 normal chambers (01–10)', rewardCoins: 100 },
    { id: 'all-normal', title: 'Cavern Master', description: 'Complete all 10 normal chambers', rewardCoins: 300 },
    { id: 'boss-11', title: 'Titan Breaker', description: 'Defeat Shadow Titan (Chamber 11)', rewardCoins: 50 },
    { id: 'boss-12', title: 'Inferno Survivor', description: 'Defeat Inferno Machine (Chamber 12)', rewardCoins: 50 },
    { id: 'boss-13', title: 'Amber Champion', description: 'Defeat Amber Overlord (Chamber 13)', rewardCoins: 50 },
    { id: 'coin-collector', title: 'Coin Collector', description: 'Earn 100 cumulative Amber Coins', rewardCoins: 25 },
    { id: 'secret-finder', title: 'Secret Finder', description: 'Discover 5 secret collectibles', rewardCoins: 50 },
    { id: 'streak-7', title: 'Dedicated Explorer', description: 'Reach a 7-day Daily Reward streak', rewardCoins: 100 }
  ]);

  /* ------------------------------------------------------------------------
     4C. PROGRESSION, BEST TIME & CRYSTAL SAVE MANAGER
     Initially only Level 1 is unlocked. Completing Level N unlocks Level N+1.
     Persists unlocked levels, completed levels, best times, rewards, and gear.
     ------------------------------------------------------------------------ */
  class ProgressionManager {
    constructor() {
      this.initDefaults();
      this.load();
    }

    initDefaults() {
      this.unlockedLevels = new Set([1]);
      this.completedLevels = new Set();
      this.bestTimes = {};
      this.collectedCrystals = {};
      this.ownedCharacters = new Set(['original']);
      this.equippedCharacter = 'original';
      this.ownedOutfits = new Set();
      this.ownedHairstyles = new Set();
      this.ownedAccessories = new Set();
      this.equippedOutfit = 'outfit-default';
      this.equippedHairstyle = null;
      this.equippedAccessory = null;
      this.ownedUpgrades = new Set();
      this.coins = 0;
      this.lifetimeCoinsEarned = 0;
      this.shieldCharges = 0;
      this.claimedShieldRewards = new Set();
      this.defeatedBosses = new Set();
      this.achievements = new Set();
      this.rewardedLevels = new Set();
      this.rewardedBosses = new Set();
      this.rewardedTargetTimes = new Set();
      this.modeRecords = {};
      this.modeRewards = new Set();
      this.optionalChallenges = {};
      this.secretCollectibles = new Set();
      this.starRatings = {};
      this.checkpoints = {};
      this.collectedWorldCoins = new Set();
      this.dailyHistory = {};
      this.ancientKeys = new Set();
      this.completedMissions = new Set();
      this.miniGameWins = {};
      this.timerRankings = {};
      this.lastDailyClaim = '';
      this.loginStreak = 0;
      this.trophyStreak = false;
    }

    repairIntegrity() {
      this.unlockedLevels.add(1);
      if (!this.ownedCharacters.has('original')) this.ownedCharacters.add('original');
      if (!this.ownedCharacters.has(this.equippedCharacter)) this.equippedCharacter = 'original';
      if (this.equippedOutfit !== 'outfit-default' && !this.ownedOutfits.has(this.equippedOutfit)) {
        this.equippedOutfit = 'outfit-default';
      }
      if (this.equippedHairstyle && !this.ownedHairstyles.has(this.equippedHairstyle)) {
        this.equippedHairstyle = null;
      }
      if (this.equippedAccessory && !this.ownedAccessories.has(this.equippedAccessory)) {
        this.equippedAccessory = null;
      }
      for (const bossId of this.defeatedBosses) {
        if (bossId >= 11) this.completedLevels.add(bossId);
        this.unlockedLevels.add(bossId);
        const next = LEVEL_CONFIGS.find((l) => l.id === bossId + 1);
        if (next && next.implemented) this.unlockedLevels.add(next.id);
      }
      for (const id of this.completedLevels) {
        this.unlockedLevels.add(id);
        const next = LEVEL_CONFIGS.find((l) => l.id === id + 1);
        if (next && next.implemented) this.unlockedLevels.add(next.id);
      }
      this.lifetimeCoinsEarned = Math.max(this.lifetimeCoinsEarned, this.coins);
    }

    load() {
      this.initDefaults();
      try {
        const raw = localStorage.getItem(CONFIG.STORAGE_PROGRESS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.unlocked)) {
            for (const id of parsed.unlocked) {
              const num = Number(id);
              if (num >= 1 && num <= LEVEL_CONFIGS.length) this.unlockedLevels.add(num);
            }
          }
          if (Array.isArray(parsed.completed)) {
            for (const id of parsed.completed) {
              const num = Number(id);
              if (num >= 1 && num <= LEVEL_CONFIGS.length) this.completedLevels.add(num);
            }
          }
          if (parsed.bestTimes && typeof parsed.bestTimes === 'object') {
            for (const [k, v] of Object.entries(parsed.bestTimes)) {
              const id = Number(k);
              const secs = Number(v);
              if (id >= 1 && id <= LEVEL_CONFIGS.length && Number.isFinite(secs) && secs >= 0) {
                this.bestTimes[id] = secs;
              }
            }
          }
          if (parsed.collectedCrystals && typeof parsed.collectedCrystals === 'object') {
            for (const [k, v] of Object.entries(parsed.collectedCrystals)) {
              const id = Number(k);
              const cnt = Number(v);
              if (id >= 1 && id <= LEVEL_CONFIGS.length && Number.isFinite(cnt) && cnt >= 0) {
                this.collectedCrystals[id] = cnt;
              }
            }
          }
          if (Array.isArray(parsed.defeatedBosses)) {
            for (const id of parsed.defeatedBosses) {
              const num = Number(id);
              if (num >= 1 && num <= LEVEL_CONFIGS.length) this.defeatedBosses.add(num);
            }
          }
          this.coins = Math.max(0, Math.floor(Number(parsed.coins) || 0));
          this.lifetimeCoinsEarned = Math.max(this.coins, Math.floor(Number(parsed.lifetimeCoinsEarned) || 0));
          this.shieldCharges = Math.max(0, Math.floor(Number(parsed.shieldCharges) || 0));
          this.claimedShieldRewards = new Set(Array.isArray(parsed.claimedShieldRewards) ? parsed.claimedShieldRewards : []);
          this.ownedUpgrades = new Set(Array.isArray(parsed.ownedUpgrades) ? parsed.ownedUpgrades : []);
          this.ownedOutfits = new Set(Array.isArray(parsed.ownedOutfits) ? parsed.ownedOutfits : []);
          this.ownedHairstyles = new Set(Array.isArray(parsed.ownedHairstyles) ? parsed.ownedHairstyles : []);
          this.ownedAccessories = new Set(Array.isArray(parsed.ownedAccessories) ? parsed.ownedAccessories : []);
          this.ownedCharacters = new Set(Array.isArray(parsed.ownedCharacters) ? parsed.ownedCharacters : ['original']);
          this.equippedCharacter = typeof parsed.equippedCharacter === 'string' ? parsed.equippedCharacter : 'original';
          this.modeRecords = parsed.modeRecords && typeof parsed.modeRecords === 'object' ? parsed.modeRecords : {};
          this.modeRewards = new Set(Array.isArray(parsed.modeRewards) ? parsed.modeRewards : []);
          this.optionalChallenges = parsed.optionalChallenges && typeof parsed.optionalChallenges === 'object' ? parsed.optionalChallenges : {};
          this.secretCollectibles = new Set(Array.isArray(parsed.secretCollectibles) ? parsed.secretCollectibles : []);
          this.starRatings = parsed.starRatings && typeof parsed.starRatings === 'object' ? parsed.starRatings : {};
          this.checkpoints = parsed.checkpoints && typeof parsed.checkpoints === 'object' ? parsed.checkpoints : {};
          this.collectedWorldCoins = new Set(Array.isArray(parsed.collectedWorldCoins) ? parsed.collectedWorldCoins : []);
          this.dailyHistory = parsed.dailyHistory && typeof parsed.dailyHistory === 'object' ? parsed.dailyHistory : {};
          this.ancientKeys = new Set(Array.isArray(parsed.ancientKeys) ? parsed.ancientKeys : []);
          this.completedMissions = new Set(Array.isArray(parsed.completedMissions) ? parsed.completedMissions : []);
          this.miniGameWins = parsed.miniGameWins && typeof parsed.miniGameWins === 'object' ? parsed.miniGameWins : {};
          this.timerRankings = parsed.timerRankings && typeof parsed.timerRankings === 'object' ? parsed.timerRankings : {};
          this.lastDailyClaim = typeof parsed.lastDailyClaim === 'string' ? parsed.lastDailyClaim : '';
          this.loginStreak = Math.max(0, Math.min(7, Number(parsed.loginStreak) || 0));
          this.trophyStreak = Boolean(parsed.trophyStreak);
          this.achievements = new Set(Array.isArray(parsed.achievements) ? parsed.achievements : []);
          this.rewardedLevels = new Set(Array.isArray(parsed.rewardedLevels) ? parsed.rewardedLevels : []);
          this.rewardedBosses = new Set(Array.isArray(parsed.rewardedBosses) ? parsed.rewardedBosses : []);
          this.rewardedTargetTimes = new Set(Array.isArray(parsed.rewardedTargetTimes) ? parsed.rewardedTargetTimes : []);
          this.equippedOutfit = typeof parsed.equippedOutfit === 'string' ? parsed.equippedOutfit : 'outfit-default';
          this.equippedHairstyle = typeof parsed.equippedHairstyle === 'string' ? parsed.equippedHairstyle : null;
          this.equippedAccessory = typeof parsed.equippedAccessory === 'string' ? parsed.equippedAccessory : null;
        }
      } catch (_) {
        // Fallback to clean defaults on corrupt storage
      }
      this.repairIntegrity();
    }

    save() {
      try {
        localStorage.setItem(
          CONFIG.STORAGE_PROGRESS_KEY,
          JSON.stringify({
            unlocked: Array.from(this.unlockedLevels).sort((a, b) => a - b),
            completed: Array.from(this.completedLevels).sort((a, b) => a - b),
            bestTimes: this.bestTimes,
            collectedCrystals: this.collectedCrystals,
            defeatedBosses: Array.from(this.defeatedBosses).sort((a, b) => a - b),
            coins: this.coins,
            lifetimeCoinsEarned: this.lifetimeCoinsEarned,
            shieldCharges: this.shieldCharges,
            claimedShieldRewards: Array.from(this.claimedShieldRewards),
            ownedUpgrades: Array.from(this.ownedUpgrades),
            ownedOutfits: Array.from(this.ownedOutfits),
            ownedHairstyles: Array.from(this.ownedHairstyles),
            ownedAccessories: Array.from(this.ownedAccessories),
            starRatings: this.starRatings,
            checkpoints: this.checkpoints,
            collectedWorldCoins: Array.from(this.collectedWorldCoins),
            dailyHistory: this.dailyHistory,
            ancientKeys: Array.from(this.ancientKeys),
            completedMissions: Array.from(this.completedMissions),
            miniGameWins: this.miniGameWins,
            timerRankings: this.timerRankings,
            lastDailyClaim: this.lastDailyClaim,
            loginStreak: this.loginStreak,
            trophyStreak: this.trophyStreak,
            rewardedLevels: Array.from(this.rewardedLevels),
            rewardedBosses: Array.from(this.rewardedBosses),
            rewardedTargetTimes: Array.from(this.rewardedTargetTimes),
            equippedOutfit: this.equippedOutfit,
            equippedHairstyle: this.equippedHairstyle,
            equippedAccessory: this.equippedAccessory,
            ownedCharacters: Array.from(this.ownedCharacters),
            equippedCharacter: this.equippedCharacter,
            modeRecords: this.modeRecords,
            modeRewards: Array.from(this.modeRewards),
            optionalChallenges: this.optionalChallenges,
            secretCollectibles: Array.from(this.secretCollectibles),
            achievements: Array.from(this.achievements)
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

    getBestTime(levelId) {
      return Object.prototype.hasOwnProperty.call(this.bestTimes, levelId)
        ? this.bestTimes[levelId]
        : null;
    }

    recordCrystalCount(levelId, count) {
      const prev = this.collectedCrystals[levelId] || 0;
      if (count > prev) {
        this.collectedCrystals[levelId] = count;
        this.save();
      }
    }

    syncAchievements() {
      const unlockedNow = [];
      const normalCompletedCount = Array.from(this.completedLevels).filter((id) => id >= 1 && id <= 10).length;
      const allNormalDone = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((id) => this.completedLevels.has(id));
      const checks = {
        'normal-5': normalCompletedCount >= 5,
        'all-normal': allNormalDone,
        'boss-11': this.defeatedBosses.has(11),
        'boss-12': this.defeatedBosses.has(12),
        'boss-13': this.defeatedBosses.has(13),
        'coin-collector': this.lifetimeCoinsEarned >= 100 || this.coins >= 100,
        'secret-finder': this.secretCollectibles.size >= 5,
        'streak-7': this.trophyStreak === true
      };
      for (const meta of ACHIEVEMENT_CATALOG) {
        if (checks[meta.id] && !this.achievements.has(meta.id)) {
          this.achievements.add(meta.id);
          if (meta.rewardCoins > 0) {
            this.coins += meta.rewardCoins;
            this.lifetimeCoinsEarned += meta.rewardCoins;
          }
          unlockedNow.push(meta);
        }
      }
      return unlockedNow;
    }

    markBossDefeated(levelId) {
      if (!Number.isFinite(levelId)) return { bounty: 0, achievements: [] };
      this.defeatedBosses.add(levelId);
      let bounty = 0;
      if (!this.rewardedBosses.has(levelId)) {
        this.rewardedBosses.add(levelId);
        bounty = levelId === 6 ? 150 : levelId === 8 ? 175 : levelId === 10 ? 250 : levelId === 11 ? 300 : levelId === 12 ? 400 : levelId === 13 ? 750 : 100;
        this.coins += bounty;
        this.lifetimeCoinsEarned += bounty;
      }
      if (levelId >= 11) {
        this.completedLevels.add(levelId);
      }
      const next = LEVEL_CONFIGS.find((l) => l.id === levelId + 1);
      if (next && next.implemented) this.unlockedLevels.add(next.id);
      const achievements = this.syncAchievements();
      this.save();
      return { bounty, achievements };
    }

    addCoins(amount) {
      const gained = Math.max(0, Math.floor(Number(amount) || 0));
      if (gained <= 0) return [];
      this.coins += gained;
      this.lifetimeCoinsEarned += gained;
      const unlockedNow = this.syncAchievements();
      this.save();
      return unlockedNow;
    }

    spendCoins(amount) {
      const price = Math.floor(Number(amount) || 0);
      if (!Number.isFinite(price) || price < 0 || this.coins < price) return false;
      this.coins -= price;
      this.save();
      return true;
    }

    claimShieldReward(rewardId, count = 1) {
      if (!rewardId || this.claimedShieldRewards.has(rewardId)) return false;
      this.claimedShieldRewards.add(rewardId);
      this.shieldCharges += Math.max(1, Math.floor(Number(count) || 1));
      this.save();
      return true;
    }

    purchaseShield(count = 1, price = 60) {
      if (!this.spendCoins(price)) return false;
      this.shieldCharges += Math.max(1, Math.floor(Number(count) || 1));
      this.save();
      return true;
    }

    markCompleted(levelId, elapsedSeconds = null, crystalsCollected = 0) {
      this.completedLevels.add(levelId);
      if (typeof elapsedSeconds === 'number' && Number.isFinite(elapsedSeconds) && elapsedSeconds >= 0) {
        const currentBest = this.getBestTime(levelId);
        if (currentBest === null || elapsedSeconds < currentBest) {
          this.bestTimes[levelId] = elapsedSeconds;
        }
      }
      if (crystalsCollected > (this.collectedCrystals[levelId] || 0)) {
        this.collectedCrystals[levelId] = crystalsCollected;
      }
      const next = LEVEL_CONFIGS.find((l) => l.id === levelId + 1);
      if (next && next.implemented) {
        this.unlockedLevels.add(next.id);
      }
      const unlockedNow = this.syncAchievements();
      this.save();
      return unlockedNow;
    }

    resetProgress() {
      this.initDefaults();
      this.save();
    }
  }

  /* ------------------------------------------------------------------------
     5. UNIFIED INPUT MANAGER (Keyboard + Responsive Touch)
     ------------------------------------------------------------------------ */
  class InputManager {
    constructor() {
      this.keys = new Set();
      this.touch = { left: false, right: false, jump: false, interact: false, ability: false, shield: false };
      this.activeTouches = new Map();
      this.prev = { jump: false, interact: false, ability: false, shieldKey: false, pause: false, reset: false, gravityFlip: false };
      this.justPressed = { jump: false, interact: false, ability: false, shieldKey: false, pause: false, reset: false, gravityFlip: false };
      this._bound = false;
      this.bindEvents();
    }

    bindEvents() {
      if (this._bound) return;
      this._bound = true;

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

      const releasePointer = (e) => {
        if (e && e.pointerId !== undefined && this.activeTouches.has(e.pointerId)) {
          const releasedAction = this.activeTouches.get(e.pointerId);
          this.activeTouches.delete(e.pointerId);
          const stillHeld = Array.from(this.activeTouches.values()).includes(releasedAction);
          if (!stillHeld && Object.prototype.hasOwnProperty.call(this.touch, releasedAction)) {
            this.touch[releasedAction] = false;
          }
          document.querySelectorAll(`.touch-btn[data-action="${releasedAction}"]`).forEach((b) => {
            if (!stillHeld) b.classList.remove('pressed');
          });
        } else if (this.activeTouches.size === 0) {
          this.clearTouch();
        }
      };
      window.addEventListener('pointerup', releasePointer);
      window.addEventListener('pointercancel', releasePointer);

      window.addEventListener('blur', () => {
        this.clearAllInputs();
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.clearAllInputs();
        }
      });
    }

    clearAllInputs() {
      this.keys.clear();
      this.clearTouch();
      this.prev = { jump: false, interact: false, ability: false, shieldKey: false, pause: false, reset: false, gravityFlip: false };
      this.justPressed = { jump: false, interact: false, ability: false, shieldKey: false, pause: false, reset: false, gravityFlip: false };
    }

    syncPrevFromHeld() {
      this.prev.jump = this.jumpHeld;
      this.prev.interact = this.interactHeld;
      this.prev.ability = this.abilityHeld;
      this.prev.shieldKey = this.shieldKeyHeld;
      this.prev.pause = this.pauseHeld;
      this.prev.reset = this.resetHeld;
      this.prev.gravityFlip = this.gravityFlipHeld;
      this.justPressed = { jump: false, interact: false, ability: false, shieldKey: false, pause: false, reset: false, gravityFlip: false };
    }

    clearTouch() {
      this.activeTouches.clear();
      this.touch.left = false;
      this.touch.right = false;
      this.touch.jump = false;
      this.touch.interact = false;
      this.touch.ability = false;
      this.touch.shield = false;
      if (typeof document !== 'undefined') {
        document.querySelectorAll('.touch-btn.pressed').forEach((b) => b.classList.remove('pressed'));
      }
    }

    setTouchAction(action, active, pointerId = null) {
      if (!Object.prototype.hasOwnProperty.call(this.touch, action)) return;
      const key = pointerId !== null && pointerId !== undefined ? pointerId : `syn-${action}`;
      if (active) {
        this.activeTouches.set(key, action);
        this.touch[action] = true;
      } else {
        this.activeTouches.delete(key);
        this.touch[action] = Array.from(this.activeTouches.values()).includes(action);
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

    get gravityFlipHeld() {
      return this.keys.has('KeyG');
    }

    get shieldKeyHeld() {
      return this.keys.has('KeyF') || this.touch.shield;
    }

    get abilityHeld() {
      return (
        this.keys.has('ShiftLeft') ||
        this.keys.has('ShiftRight') ||
        this.keys.has('KeyQ') ||
        this.touch.ability
      );
    }

    update() {
      const j = this.jumpHeld;
      const i = this.interactHeld;
      const a = this.abilityHeld;
      const s = this.shieldKeyHeld;
      const p = this.pauseHeld;
      const r = this.resetHeld;
      const g = this.gravityFlipHeld;

      this.justPressed.jump = j && !this.prev.jump;
      this.justPressed.interact = i && !this.prev.interact;
      this.justPressed.ability = a && !this.prev.ability;
      this.justPressed.shieldKey = s && !this.prev.shieldKey;
      this.justPressed.pause = p && !this.prev.pause;
      this.justPressed.reset = r && !this.prev.reset;
      this.justPressed.gravityFlip = g && !this.prev.gravityFlip;

      this.prev.jump = j;
      this.prev.interact = i;
      this.prev.ability = a;
      this.prev.shieldKey = s;
      this.prev.pause = p;
      this.prev.reset = r;
      this.prev.gravityFlip = g;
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
      this.bakedLevelId = null;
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

    bakeChamberStatic(level, force = false) {
      const cacheKey = level.cacheKey || level.id;
      if (!force && this.bakedLevelId === cacheKey) return;
      this.bakedLevelId = cacheKey;
      const ctx = this.staticCtx;
      const W = this.width;
      const H = this.height;
      const rand = mulberry32(708 + level.id * 97);

      ctx.clearRect(0, 0, W, H);

      // 1. Deep Subterranean Cavern Backdrop (themed statically per level)
      const bgGrad = ctx.createRadialGradient(W * 0.52, H * 0.36, 40, W * 0.5, H * 0.5, W * 0.78);
      const environmentPalettes = [
        ['#1f3a24', '#102318', '#07120a', '#030604'],
        ['#5a2d86', '#32145a', '#170a28', '#07030d'],
        ['#4a4a48', '#292927', '#151515', '#070707'],
        ['#d7eff7', '#91bfcf', '#4f788e', '#1a2d3a'],
        ['#d6a35d', '#8b5a29', '#50341c', '#1a120b'],
        ['#5a2520', '#351712', '#1d0d0b', '#080403'],
        ['#6f2615', '#40150f', '#1d0b08', '#070201'],
        ['#1d5e64', '#123c42', '#09272d', '#040e12'],
        ['#312a55', '#1d1938', '#0d0b20', '#04040b'],
        ['#6b4a10', '#402a0b', '#1d1507', '#070501'],
        ['#19112f', '#100a20', '#090617', '#030208'],
        ['#7f1d1d', '#43120f', '#1f0a08', '#080302'],
        ['#6b4a10', '#402a0b', '#1d1507', '#070501']
      ];
      const palette = environmentPalettes[level.id - 1] || environmentPalettes[0];
      if (level.id >= 1) {
        bgGrad.addColorStop(0, palette[0]);
        bgGrad.addColorStop(0.45, palette[1]);
        bgGrad.addColorStop(0.85, palette[2]);
        bgGrad.addColorStop(1, palette[3]);
      } else if (level.theme === 'castle') {
        bgGrad.addColorStop(0, '#2a1d24');
        bgGrad.addColorStop(0.45, '#171117');
        bgGrad.addColorStop(0.85, '#0d090d');
        bgGrad.addColorStop(1, '#050406');
      } else if (level.theme === 'gravity') {
        bgGrad.addColorStop(0, '#14232e');
        bgGrad.addColorStop(0.45, '#0d151d');
        bgGrad.addColorStop(0.85, '#070b10');
        bgGrad.addColorStop(1, '#040608');
      } else if (level.theme === 'chasm') {
        bgGrad.addColorStop(0, '#2c1709');
        bgGrad.addColorStop(0.5, '#190c06');
        bgGrad.addColorStop(1, '#070302');
      } else {
        bgGrad.addColorStop(0, '#2b180b');
        bgGrad.addColorStop(0.42, '#180f09');
        bgGrad.addColorStop(0.82, '#0d0907');
        bgGrad.addColorStop(1, '#060403');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Distant Cavern Rock Silhouettes & Carved Arches (or Castle Keep)
      this.drawDistantCavernLayers(ctx, W, H, rand);
      if (level.theme === 'castle') {
        this.drawAncientCastleBackdrop(ctx, W, H);
      } else if (level.theme === 'gravity') {
        this.drawPolaritySanctumLines(ctx, W, H);
      }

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

      this.drawLevelEnvironment(ctx, level, rand);

      // 9. Static Amber Dust Specks in Cavern Air
      this.drawStaticCavernSpecks(ctx, rand);
    }

    drawLevelEnvironment(ctx, level, rand) {
      const W = this.width;
      const H = this.height;
      ctx.save();
      if (level.id === 1) {
        ctx.fillStyle = '#1d4d2a';
        for (let x = 25; x < W; x += 170) {
          ctx.beginPath(); ctx.moveTo(x, 620); ctx.lineTo(x + 22, 230); ctx.lineTo(x + 44, 620); ctx.fill();
          ctx.fillStyle = '#2f7d44'; ctx.beginPath(); ctx.arc(x + 22, 210, 48, 0, Math.PI*2); ctx.fill(); ctx.fillStyle='#1d4d2a';
        }
        ctx.fillStyle='rgba(103,232,249,0.22)';
        ctx.fillRect(1080,120,18,H-120);
      } else if (level.id === 2) {
        ctx.fillStyle='rgba(196,181,253,0.20)';
        for (let x=80;x<W;x+=190){ctx.beginPath();ctx.moveTo(x,560);ctx.lineTo(x+36,280);ctx.lineTo(x+72,560);ctx.fill();}
      } else if (level.id === 3) {
        ctx.fillStyle='#30343a';
        for(let x=60;x<W;x+=240){ctx.fillRect(x,110,155,14);ctx.fillRect(x+20,124,18,220);ctx.fillRect(x+118,124,18,220);}
        ctx.strokeStyle='#777d86';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,350);ctx.lineTo(W,350);ctx.stroke();
      } else if (level.id === 4) {
        ctx.fillStyle='rgba(214,244,255,0.32)';
        for(let x=20;x<W;x+=260){ctx.beginPath();ctx.moveTo(x,450);ctx.lineTo(x+110,120);ctx.lineTo(x+220,450);ctx.closePath();ctx.fill();}
        ctx.fillStyle='rgba(180,220,235,0.45)';ctx.fillRect(0,690,W,30);
      } else if (level.id === 5) {
        ctx.fillStyle='rgba(238,190,98,0.22)';
        for(let x=50;x<W;x+=210){ctx.fillRect(x,360,120,260);ctx.fillRect(x+30,300,60,60);}
      } else if (level.id === 6) {
        ctx.fillStyle = '#3c2820';
        for (const x of [140, 640, 1140]) {
          ctx.fillRect(x - 70, 145, 140, 475);
          ctx.fillRect(x - 85, 125, 170, 20);
          ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
          ctx.fillRect(x - 16, 175, 32, 410);
          ctx.fillStyle = '#3c2820';
        }
        const crucGrad = ctx.createLinearGradient(0, 560, 0, H);
        crucGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
        crucGrad.addColorStop(1, 'rgba(194, 65, 12, 0.28)');
        ctx.fillStyle = crucGrad;
        ctx.fillRect(0, 560, W, H - 560);
      } else if (level.id === 7) {
        const resGrad = ctx.createLinearGradient(0, 520, 0, H);
        resGrad.addColorStop(0, 'rgba(245, 158, 11, 0)');
        resGrad.addColorStop(1, 'rgba(239, 68, 68, 0.24)');
        ctx.fillStyle = resGrad;
        ctx.fillRect(0, 520, W, H - 520);
        ctx.fillStyle = 'rgba(90, 29, 18, 0.65)';
        for (let x = 40; x < W; x += 180) {
          ctx.beginPath(); ctx.moveTo(x, 620); ctx.lineTo(x + 90, 430); ctx.lineTo(x + 180, 620); ctx.fill();
        }
      } else if (level.id === 8) {
        const mazeMist = ctx.createLinearGradient(0, 360, 0, H);
        mazeMist.addColorStop(0, 'rgba(103, 232, 249, 0.04)');
        mazeMist.addColorStop(1, 'rgba(20, 184, 166, 0.16)');
        ctx.fillStyle = mazeMist;
        ctx.fillRect(0, 360, W, 360);
        ctx.fillStyle = 'rgba(103, 232, 249, 0.12)';
        for (let x = 110; x < W; x += 220) {
          ctx.fillRect(x, 280, 18, 340);
          ctx.beginPath(); ctx.arc(x + 9, 280, 55, Math.PI, 0); ctx.fill();
        }
      } else if (level.id === 9) {
        ctx.fillStyle = 'rgba(129, 140, 248, 0.14)';
        for (let i = 0; i < 8; i++) {
          const x = (i * 170 + rand() % 90) % W;
          ctx.beginPath(); ctx.moveTo(x, 180); ctx.lineTo(x + 90, 260); ctx.lineTo(x + 40, 420); ctx.closePath(); ctx.fill();
        }
      } else if (level.id === 10) {
        ctx.fillStyle = '#3b2912';
        for (const x of [80, 640, 1200]) {
          ctx.fillRect(x - 55, 180, 110, 440);
          ctx.fillRect(x - 75, 160, 150, 24);
          ctx.fillStyle = 'rgba(255, 209, 102, 0.14)';
          ctx.fillRect(x - 20, 220, 40, 140);
          ctx.fillStyle = '#3b2912';
        }
        const royalGlow = ctx.createLinearGradient(0, 470, 0, H);
        royalGlow.addColorStop(0, 'rgba(255, 209, 102, 0)');
        royalGlow.addColorStop(1, 'rgba(245, 158, 11, 0.24)');
        ctx.fillStyle = royalGlow;
        ctx.fillRect(0, 470, W, 250);
      } else if (level.id === 11) {
        const voidGlow = ctx.createRadialGradient(W * 0.5, H * 0.35, 30, W * 0.5, H * 0.45, W * 0.65);
        voidGlow.addColorStop(0, 'rgba(129, 140, 248, 0.18)');
        voidGlow.addColorStop(1, 'rgba(15, 10, 35, 0)');
        ctx.fillStyle = voidGlow;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#24194a';
        for (let x = 80; x < W; x += 260) {
          ctx.beginPath(); ctx.moveTo(x, 620); ctx.lineTo(x + 70, 260); ctx.lineTo(x + 140, 620); ctx.fill();
        }
      } else if (level.id === 12) {
        const magmaGlow = ctx.createLinearGradient(0, 480, 0, H);
        magmaGlow.addColorStop(0, 'rgba(239, 68, 68, 0)');
        magmaGlow.addColorStop(1, 'rgba(239, 68, 68, 0.28)');
        ctx.fillStyle = magmaGlow;
        ctx.fillRect(0, 480, W, H - 480);
        ctx.fillStyle = '#35120d';
        for (let x = 60; x < W; x += 220) {
          ctx.fillRect(x, 200, 28, 420);
          ctx.fillRect(x - 18, 180, 64, 24);
        }
      } else if (level.id === 13) {
        ctx.fillStyle = '#3d2a12';
        for (const x of [120, 640, 1160]) {
          ctx.fillRect(x - 75, 100, 150, 520);
          ctx.fillRect(x - 95, 80, 190, 28);
          ctx.fillStyle = 'rgba(255, 224, 102, 0.16)';
          ctx.fillRect(x - 24, 150, 48, 180);
          ctx.fillStyle = '#3d2a12';
        }
        const throneGlow = ctx.createLinearGradient(0, 500, 0, H);
        throneGlow.addColorStop(0, 'rgba(255, 209, 102, 0)');
        throneGlow.addColorStop(1, 'rgba(255, 209, 102, 0.26)');
        ctx.fillStyle = throneGlow;
        ctx.fillRect(0, 500, W, H - 500);
      }
      ctx.restore();
    }

    drawAncientCastleBackdrop(ctx, W, H) {
      ctx.save();
      // Distant stone keep towers & crenellated battlements
      ctx.fillStyle = '#1b141a';
      ctx.strokeStyle = 'rgba(214, 162, 94, 0.2)';
      ctx.lineWidth = 2;

      const towers = [180, 640, 1080];
      for (const tx of towers) {
        ctx.fillRect(tx - 65, 130, 130, H - 230);
        ctx.strokeRect(tx - 65, 130, 130, H - 230);
        // Crenellations along tower crown
        for (let bx = tx - 65; bx < tx + 65; bx += 26) {
          ctx.fillRect(bx, 110, 16, 20);
        }
        // Arched glowing castle stained-glass window
        ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
        ctx.beginPath();
        ctx.arc(tx, 235, 22, Math.PI, 0);
        ctx.lineTo(tx + 22, 305);
        ctx.lineTo(tx - 22, 305);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1b141a';
      }

      // Royal Amber Wall Banners
      for (const bx of [360, 910]) {
        ctx.fillStyle = '#5c1f1a';
        ctx.beginPath();
        ctx.moveTo(bx - 18, 125);
        ctx.lineTo(bx + 18, 125);
        ctx.lineTo(bx + 18, 225);
        ctx.lineTo(bx, 205);
        ctx.lineTo(bx - 18, 225);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#d6a25e';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }

    drawPolaritySanctumLines(ctx, W, H) {
      ctx.save();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.1)';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 14]);
      for (const lx of [160, 420, 640, 860, 1120]) {
        ctx.beginPath();
        ctx.moveTo(lx, 75);
        ctx.lineTo(lx, H - 105);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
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
      // Distant upper cavern ridge & atmospheric depth haze
      ctx.fillStyle = 'rgba(10, 7, 5, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 72) {
        const y = 265 + Math.cos(x * 0.0065) * 42 + (rand() - 0.5) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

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

      // Subtle atmospheric depth wash dividing backdrop from playable foreground
      const horizonHaze = ctx.createLinearGradient(0, 290, 0, H - 100);
      horizonHaze.addColorStop(0, 'rgba(245, 158, 11, 0)');
      horizonHaze.addColorStop(0.65, 'rgba(214, 146, 68, 0.055)');
      horizonHaze.addColorStop(1, 'rgba(8, 5, 3, 0.16)');
      ctx.fillStyle = horizonHaze;
      ctx.fillRect(0, 290, W, H - 390);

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

      // Brass bridge rivets or optical laser-pass aperture on mechanical bridge platforms
      if (style === 'bridge') {
        ctx.fillStyle = '#b98341';
        for (let rx = x + 16; rx < x + w - 12; rx += 36) {
          ctx.beginPath();
          ctx.arc(rx, y + h * 0.56, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        if (plat.optical) {
          ctx.fillStyle = 'rgba(255, 200, 92, 0.22)';
          ctx.fillRect(x + 28, y + 4, w - 56, h - 8);
          ctx.strokeStyle = 'rgba(255, 214, 102, 0.72)';
          ctx.lineWidth = 1.4;
          ctx.strokeRect(x + 28, y + 4, w - 56, h - 8);
          for (let gx = x + 44; gx < x + w - 40; gx += 22) {
            ctx.beginPath();
            ctx.moveTo(gx, y + 4);
            ctx.lineTo(gx, y + h - 4);
            ctx.stroke();
          }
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

    renderConduitPulses(ctx, level, progressCount) {
      if (!level.conduits) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const target = Math.max(1, level.crystalTarget || level.conduits.length);
      level.conduits.forEach((path, idx) => {
        const active = idx < progressCount || (idx === level.conduits.length - 1 && progressCount >= target);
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

    renderAmberCrystal(ctx, crystal) {
      if (crystal.collected) return;
      const { x, y, scale, inverted, hidden } = crystal;
      const glowRadius = 64 * scale;

      ctx.save();
      ctx.translate(x, y);
      if (inverted) {
        ctx.scale(1, -1);
      }

      if (hidden) {
        // Dormant veiled crystal silhouette until awakened by Crystal Power (F)
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = '#ffd166';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-12 * scale, -4 * scale);
        ctx.lineTo(-9 * scale, -32 * scale);
        ctx.lineTo(0, -48 * scale);
        ctx.lineTo(9 * scale, -32 * scale);
        ctx.lineTo(12 * scale, -4 * scale);
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(255, 209, 102, 0.14)';
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = '#ffe599';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('F', 0, -22 * scale);
        ctx.restore();
        return;
      }

      // Static ambient crystal aura
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const aura = ctx.createRadialGradient(0, -24 * scale, 4, 0, -24 * scale, glowRadius);
      aura.addColorStop(0, 'rgba(255, 226, 128, 0.56)');
      aura.addColorStop(0.5, 'rgba(245, 158, 11, 0.22)');
      aura.addColorStop(1, 'rgba(217, 119, 6, 0)');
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
        grad.addColorStop(0, '#ffe89c');
        grad.addColorStop(0.45, '#f59e0b');
        grad.addColorStop(1, '#9a3412');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-w * 0.7, 0);
        ctx.lineTo(-w * 0.55, -h * 0.72);
        ctx.lineTo(0, -h);
        ctx.lineTo(w * 0.55, -h * 0.72);
        ctx.lineTo(w * 0.7, 0);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 224, 148, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -h);
        ctx.lineTo(0, -h * 0.15);
        ctx.strokeStyle = 'rgba(255, 248, 220, 0.55)';
        ctx.stroke();

        ctx.restore();
      }

      ctx.restore();
    }

    renderCrystalCollectEffect(ctx, fx) {
      const p = clamp(fx.elapsed / fx.duration, 0, 1);
      const alpha = 1 - p;
      const radius = 10 + p * 38;
      const cy = fx.inverted ? fx.y + 22 : fx.y - 22;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255, 214, 102, ${alpha * 0.9})`;
      ctx.lineWidth = 3 * alpha + 0.5;
      ctx.beginPath();
      ctx.arc(fx.x, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const dist = 8 + p * 34;
        const sx = fx.x + Math.cos(ang) * dist;
        const sy = cy + Math.sin(ang) * dist;
        ctx.fillStyle = `rgba(255, 232, 160, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2 * alpha + 1, 0, Math.PI * 2);
        ctx.fill();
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

    renderVignette(ctx, damageFlash = 0, rewardFlash = 0) {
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

      if (damageFlash > 0) {
        const dmgGrad = ctx.createRadialGradient(
          this.width * 0.5,
          this.height * 0.5,
          this.width * 0.24,
          this.width * 0.5,
          this.height * 0.5,
          this.width * 0.72
        );
        dmgGrad.addColorStop(0, 'rgba(220, 38, 38, 0)');
        dmgGrad.addColorStop(1, `rgba(220, 38, 38, ${Math.min(0.45, damageFlash * 1.1).toFixed(3)})`);
        ctx.fillStyle = dmgGrad;
        ctx.fillRect(0, 0, this.width, this.height);
      } else if (rewardFlash > 0) {
        const rwGrad = ctx.createRadialGradient(
          this.width * 0.5,
          this.height * 0.5,
          this.width * 0.26,
          this.width * 0.5,
          this.height * 0.5,
          this.width * 0.72
        );
        rwGrad.addColorStop(0, 'rgba(253, 224, 71, 0)');
        rwGrad.addColorStop(1, `rgba(245, 158, 11, ${Math.min(0.28, rewardFlash * 0.85).toFixed(3)})`);
        ctx.fillStyle = rwGrad;
        ctx.fillRect(0, 0, this.width, this.height);
      }
    }

    renderLaserEmitter(ctx, emitter) {
      const { x, y } = emitter;
      ctx.save();

      // Brass wall bracket
      ctx.fillStyle = '#332318';
      ctx.strokeStyle = '#9c6c38';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 36, y - 22, 34, 44, 5);
      ctx.fill();
      ctx.stroke();

      // Focusing lens nozzle
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x - 6, y - 10, 10, 20);
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(x + 2, y, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    renderTargetReceiver(ctx, receiver, activated, ringLocked = false) {
      const { x, y, r } = receiver;
      ctx.save();

      // Pedestal mount on floor
      ctx.fillStyle = '#2d2118';
      ctx.strokeStyle = '#8b6236';
      ctx.lineWidth = 1.6;
      ctx.fillRect(x - 22, y + 6, 44, 12);
      ctx.strokeRect(x - 22, y + 6, 44, 12);

      // Activation glow
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const glow = ctx.createRadialGradient(x, y, 4, x, y, activated ? 58 : 34);
      if (activated) {
        glow.addColorStop(0, 'rgba(134, 239, 172, 0.85)');
        glow.addColorStop(0.55, 'rgba(82, 209, 138, 0.35)');
        glow.addColorStop(1, 'rgba(82, 209, 138, 0)');
      } else {
        glow.addColorStop(0, 'rgba(245, 158, 11, 0.35)');
        glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, activated ? 58 : 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Receiver crystal core ring
      ctx.fillStyle = '#1d140e';
      ctx.strokeStyle = activated ? '#52d18a' : '#d97706';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ringLocked ? '#78350f' : activated ? '#bbf7d0' : '#ffb703';
      ctx.beginPath();
      ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
      ctx.fill();

      if (ringLocked) {
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(x, y, r + 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.restore();
    }

    renderMirror(ctx, mirror, isNearby) {
      const { x, y, w, slotX, pivotOffsetY, angleMode } = mirror;
      const pivotX = x + w / 2;
      const pivotY = y - pivotOffsetY;
      const inSlot = typeof slotX === 'number' && Math.abs(x - slotX) <= 18;

      ctx.save();

      // Draw target alignment slot marker on track
      if (typeof slotX === 'number') {
        const sx = slotX + w / 2;
        ctx.fillStyle = inSlot ? 'rgba(82, 209, 138, 0.28)' : 'rgba(255, 209, 102, 0.16)';
        ctx.strokeStyle = inSlot ? '#52d18a' : 'rgba(255, 209, 102, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(slotX - 2, y - 5, w + 4, 5, 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, y - 2.5, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = inSlot ? '#86efac' : '#ffd166';
        ctx.fill();
      }

      // Movable bronze base sled + vertical stand
      ctx.fillStyle = '#5c3c1e';
      ctx.strokeStyle = '#1e130b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x, y - 10, w, 10, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#7c532a';
      ctx.fillRect(pivotX - 4, pivotY, 8, y - 10 - pivotY);

      // Angled mirror frame rotated according to angleMode ('|', '/', '\')
      let rot = 0;
      if (angleMode === '/') rot = Math.PI / 4;
      else if (angleMode === '\\') rot = -Math.PI / 4;

      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(rot);

      ctx.fillStyle = '#382516';
      ctx.strokeStyle = isNearby ? '#ffd166' : '#c9934c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-5, -21, 10, 42, 3);
      ctx.fill();
      ctx.stroke();

      // Reflective silver/amber mirror strip
      const glassGrad = ctx.createLinearGradient(-3, -18, 3, 18);
      glassGrad.addColorStop(0, '#ffffff');
      glassGrad.addColorStop(0.5, '#fde68a');
      glassGrad.addColorStop(1, '#93c5fd');
      ctx.fillStyle = glassGrad;
      ctx.fillRect(-2.5, -18, 5, 36);
      ctx.restore();

      // Center brass pivot nut
      ctx.fillStyle = inSlot ? '#52d18a' : '#e5bd77';
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Crisp angle indicator badge above mirror
      const badgeY = pivotY - 30;
      ctx.fillStyle = 'rgba(18, 12, 8, 0.88)';
      ctx.strokeStyle = isNearby ? '#ffd166' : 'rgba(214, 162, 94, 0.6)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(pivotX - 18, badgeY - 10, 36, 18, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isNearby ? '#ffd166' : '#f3d49b';
      ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isNearby ? `E:${angleMode}` : angleMode, pivotX, badgeY - 0.5);

      ctx.restore();
    }

    renderLaserBeam(ctx, segments, solved) {
      if (!segments || segments.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Outer laser bloom
      ctx.strokeStyle = solved ? 'rgba(82, 209, 138, 0.48)' : 'rgba(255, 165, 24, 0.45)';
      ctx.lineWidth = 11;
      ctx.beginPath();
      segments.forEach((seg, idx) => {
        if (idx === 0) ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
      });
      ctx.stroke();

      // Mid plasma beam
      ctx.strokeStyle = solved ? 'rgba(134, 239, 172, 0.9)' : 'rgba(255, 205, 64, 0.92)';
      ctx.lineWidth = 4.5;
      ctx.stroke();

      // White-hot core beam
      ctx.strokeStyle = 'rgba(255, 252, 235, 0.96)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Reflection sparks at bounce vertices
      for (const seg of segments) {
        ctx.fillStyle = solved ? '#bbf7d0' : '#fff7cc';
        ctx.beginPath();
        ctx.arc(seg.x2, seg.y2, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    renderMagneticBlock(ctx, block, magnetized) {
      const { x, y, w, h } = block;
      ctx.save();

      // Subtle glow when pulled by magnetic solenoid field
      if (magnetized) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glow = ctx.createRadialGradient(x + w / 2, y + h / 2, 4, x + w / 2, y + h / 2, 44);
        glow.addColorStop(0, 'rgba(255, 214, 102, 0.42)');
        glow.addColorStop(1, 'rgba(255, 183, 3, 0)');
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
      ctx.fillStyle = magnetized ? '#ffd166' : '#f59e0b';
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

    renderMovingPlatform(ctx, mp) {
      ctx.save();
      // Dashed rail track showing motion span
      ctx.strokeStyle = 'rgba(214, 162, 94, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      if (mp.axis === 'x') {
        ctx.moveTo(mp.min + mp.w / 2, mp.y + mp.h / 2);
        ctx.lineTo(mp.max + mp.w / 2, mp.y + mp.h / 2);
      } else {
        ctx.moveTo(mp.x + mp.w / 2, mp.min + mp.h / 2);
        ctx.lineTo(mp.x + mp.w / 2, mp.max + mp.h / 2);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving brass & stone lift platform
      const grad = ctx.createLinearGradient(mp.x, mp.y, mp.x, mp.y + mp.h);
      grad.addColorStop(0, '#b98341');
      grad.addColorStop(0.25, '#593d22');
      grad.addColorStop(1, '#261a10');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(mp.x, mp.y, mp.w, mp.h, 5);
      ctx.fill();
      ctx.stroke();

      // Side glowing roller pips
      ctx.fillStyle = '#ffe599';
      ctx.beginPath();
      ctx.arc(mp.x + 12, mp.y + mp.h / 2, 3, 0, Math.PI * 2);
      ctx.arc(mp.x + mp.w - 12, mp.y + mp.h / 2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    renderHazardZone(ctx, hz) {
      ctx.save();
      const grad = ctx.createLinearGradient(hz.x, hz.y, hz.x, hz.y + hz.h);
      grad.addColorStop(0, 'rgba(239, 68, 68, 0.78)');
      grad.addColorStop(1, 'rgba(127, 29, 29, 0.92)');
      ctx.fillStyle = grad;
      ctx.fillRect(hz.x, hz.y, hz.w, hz.h);

      // Spiked hazard chevrons
      ctx.fillStyle = '#fca5a5';
      const spikeW = 18;
      const atTop = hz.y < 200;
      for (let sx = hz.x; sx < hz.x + hz.w - 8; sx += spikeW) {
        ctx.beginPath();
        if (atTop) {
          ctx.moveTo(sx, hz.y + hz.h);
          ctx.lineTo(sx + spikeW / 2, hz.y + hz.h + 10);
          ctx.lineTo(sx + spikeW, hz.y + hz.h);
        } else {
          ctx.moveTo(sx, hz.y);
          ctx.lineTo(sx + spikeW / 2, hz.y - 10);
          ctx.lineTo(sx + spikeW, hz.y);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    renderHazardLaser(ctx, beam) {
      ctx.save();
      // Emitter/receiver end caps
      ctx.fillStyle = '#472d1c';
      ctx.strokeStyle = beam.active ? '#ef4444' : '#8b6236';
      ctx.lineWidth = 2;
      for (const [cx, cy] of [[beam.x1, beam.y1], [beam.x2, beam.y2]]) {
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (beam.disabled) {
        ctx.restore();
        return;
      }

      if (beam.active) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.45)';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(beam.x1, beam.y1);
        ctx.lineTo(beam.x2, beam.y2);
        ctx.stroke();

        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.strokeStyle = '#fff1f2';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else {
        // Safe phase dashed guide line
        ctx.strokeStyle = beam.warning ? 'rgba(251, 191, 36, 0.72)' : 'rgba(239, 68, 68, 0.22)';
        ctx.lineWidth = beam.warning ? 2.5 : 1.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(beam.x1, beam.y1);
        ctx.lineTo(beam.x2, beam.y2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    renderOverrideTerminal(ctx, term, active, isNearby) {
      const { x, y, w, h } = term;
      ctx.save();
      ctx.fillStyle = '#2d2118';
      ctx.strokeStyle = active ? '#52d18a' : '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y - h, w, h, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = active ? '#52d18a' : '#ef4444';
      ctx.fillRect(x + 6, y - h + 8, w - 12, 14);

      if (!active && isNearby) {
        ctx.fillStyle = 'rgba(18, 12, 8, 0.9)';
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x + w / 2 - 14, y - h - 28, 28, 20, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', x + w / 2, y - h - 18);
      }
      ctx.restore();
    }

    renderEnergyPedestal(ctx, ped, collected, target, charged, isNearby) {
      const { x, y, w, h } = ped;
      const cx = x + w / 2;
      ctx.save();

      ctx.fillStyle = '#33251b';
      ctx.strokeStyle = charged ? '#52d18a' : '#d6a25e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y - h, w, h, 5);
      ctx.fill();
      ctx.stroke();

      // Core orb
      const ready = collected >= target;
      ctx.fillStyle = charged ? '#52d18a' : ready ? '#ffd166' : '#78350f';
      ctx.beginPath();
      ctx.arc(cx, y - h - 14, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff3c4';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (!charged && isNearby) {
        ctx.fillStyle = 'rgba(18, 12, 8, 0.9)';
        ctx.strokeStyle = '#ffd166';
        ctx.beginPath();
        ctx.roundRect(cx - 14, y - h - 52, 28, 20, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', cx, y - h - 42);
      }
      ctx.restore();
    }

    renderMemoryPillar(ctx, pillar, lit, isNearby, wrongFlash = false) {
      const { x, y, w, h, label, color } = pillar;
      ctx.save();

      if (lit || wrongFlash) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glowColor = wrongFlash ? '#ef4444' : color;
        const glow = ctx.createRadialGradient(x + w / 2, y - h / 2, 6, x + w / 2, y - h / 2, 60);
        glow.addColorStop(0, glowColor);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x + w / 2, y - h / 2, 60, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = wrongFlash ? '#ef4444' : lit ? color : '#2b2017';
      ctx.strokeStyle = wrongFlash ? '#fecaca' : isNearby ? '#ffd166' : color;
      ctx.lineWidth = lit || wrongFlash || isNearby ? 2.5 : 1.6;
      ctx.beginPath();
      ctx.roundRect(x, y - h, w, h, [6, 6, 2, 2]);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = lit || wrongFlash ? '#0f0a06' : '#f6ebd9';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w / 2, y - h / 2);

      if (isNearby) {
        ctx.fillStyle = 'rgba(18, 12, 8, 0.9)';
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(x + w / 2 - 14, y - h - 26, 28, 19, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.fillText('E', x + w / 2, y - h - 16.5);
      }
      ctx.restore();
    }

    renderReplaySwitch(ctx, sw, isNearby) {
      const { x, y, w, h } = sw;
      ctx.save();
      ctx.fillStyle = '#2d2118';
      ctx.strokeStyle = isNearby ? '#ffd166' : '#67e8f9';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x, y - h, w, h, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#a5f3fc';
      ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CUE', x + w / 2, y - h / 2);
      ctx.restore();
    }

    renderMazeKey(ctx, k) {
      if (k.collected) return;
      const { x, y, label } = k;
      ctx.save();
      ctx.fillStyle = 'rgba(255, 209, 102, 0.2)';
      ctx.beginPath();
      ctx.arc(x, y - 22, 24, 0, Math.PI * 2);
      ctx.fill();

      // Brass key ring & tooth stem
      ctx.strokeStyle = '#ffd166';
      ctx.fillStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x - 6, y - 22, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 1, y - 22);
      ctx.lineTo(x + 14, y - 22);
      ctx.lineTo(x + 14, y - 16);
      ctx.moveTo(x + 9, y - 22);
      ctx.lineTo(x + 9, y - 17);
      ctx.stroke();

      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y - 36);
      ctx.restore();
    }

    renderSentinel(ctx, bot) {
      if (bot.defeated) {
        const timer = bot.defeatTimer || 0;
        if (timer <= 0) return;
        const collapse = 1 - clamp(timer / 1.35, 0, 1);
        ctx.save();
        ctx.translate(bot.x + bot.w / 2, bot.y - bot.h / 2);
        ctx.rotate(collapse * 0.65);
        ctx.scale(1 - collapse * 0.35, 1 - collapse * 0.55);
        ctx.fillStyle = '#f59e0b';
        ctx.globalAlpha = 1 - collapse * 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, 26 - collapse * 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }
      const cx = bot.x + bot.w / 2;
      const cy = bot.y;
      const kind = bot.type || 'patrol';
      const stunned = bot.stunTimer > 0;
      const hitFlash = bot.hitTimer > 0;
      const strideBob = stunned ? 0 : Math.abs(Math.sin((bot.x || 0) * 0.14)) * 1.6;
      // Ground contact shadow + boss stage aura
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1, Math.max(12, bot.w * 0.44), 4, 0, 0, Math.PI * 2);
      ctx.fill();
      if (kind === 'guardian' && !stunned) {
        const auraColor = (bot.stage || 1) >= 3 ? 'rgba(239, 68, 68, 0.18)' : (bot.stage || 1) === 2 ? 'rgba(245, 158, 11, 0.16)' : 'rgba(56, 189, 248, 0.14)';
        ctx.fillStyle = auraColor;
        ctx.beginPath();
        ctx.arc(cx, cy - bot.h * 0.5, bot.w * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy - strideBob);
      ctx.scale(bot.dir, 1);

      const scaleH = bot.h / 46;
      const scaleW = bot.w / 34;
      ctx.scale(scaleW, scaleH);

      // Chassis color differentiated cleanly by enemy & boss type (preserving existing artwork)
      const isShadow = bot.id === 'SHADOW_TITAN';
      const isInferno = bot.id === 'INFERNO_MACHINE';
      const isOverlord = bot.id === 'AMBER_OVERLORD' || bot.id === 'G_FINAL';
      ctx.fillStyle = hitFlash
        ? '#fef3c7'
        : isShadow
          ? '#1e1638'
          : isInferno
            ? '#471515'
            : isOverlord
              ? '#4a3210'
              : kind === 'guardian'
                ? '#3b1c5a'
                : kind === 'guard'
                  ? '#3e1a21'
                  : '#4a231b';
      ctx.strokeStyle =
        isShadow ? '#818cf8' : isInferno ? '#f97316' : isOverlord ? '#ffe066' : kind === 'guardian' ? '#fbbf24' : kind === 'guard' && bot.alerted ? '#f87171' : '#d6a25e';
      ctx.lineWidth = kind === 'guardian' ? 2.4 : 2;
      ctx.beginPath();
      ctx.roundRect(-14, -38, 28, 30, 5);
      ctx.fill();
      ctx.stroke();

      // Core emblem accent on boss chest
      if (kind === 'guardian') {
        ctx.fillStyle = bot.shielded ? (isShadow ? '#818cf8' : isInferno ? '#ef4444' : '#f59e0b') : '#67e8f9';
        ctx.beginPath();
        ctx.arc(0, -19, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Treads / base
      ctx.fillStyle = '#241812';
      ctx.fillRect(-13, -8, 26, 8);

      // Eye visor (amber patrol / crimson guard / golden guardian / cyan stunned)
      ctx.fillStyle = stunned
        ? '#38bdf8'
        : isShadow
          ? '#a5b4fc'
          : isInferno
            ? '#fca5a5'
            : kind === 'guardian'
              ? '#fbbf24'
              : kind === 'guard'
                ? bot.alerted
                  ? '#ff4d4d'
                  : '#fb7185'
                : '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(0, -32, 11, 7, 2);
      ctx.fill();
      ctx.fillStyle = stunned ? '#e0f2fe' : '#fffbeb';
      ctx.fillRect(3, -30, 6, 3);

      // Crest / turret dome
      ctx.fillStyle = isShadow ? '#6366f1' : isInferno ? '#dc2626' : isOverlord ? '#facc15' : kind === 'guardian' ? '#d97706' : kind === 'guard' ? '#7f1d1d' : '#8b5e34';
      ctx.beginPath();
      if (kind === 'guardian') {
        ctx.moveTo(-10, -38);
        ctx.lineTo(0, -49);
        ctx.lineTo(10, -38);
        ctx.closePath();
      } else {
        ctx.arc(0, -38, 9, Math.PI, 0);
      }
      ctx.fill();
      ctx.restore();

      // Crystal Guardian health bar & label
      if (kind === 'guardian' && bot.maxHp > 0) {
        const barW = 122;
        const barH = 8;
        const bx = cx - barW / 2;
        const by = bot.y - bot.h - 24;
        ctx.save();
        ctx.fillStyle = 'rgba(12, 8, 6, 0.9)';
        ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
        ctx.fillStyle = bot.shielded ? (isShadow ? '#818cf8' : isInferno ? '#ef4444' : '#d97706') : '#38bdf8';
        ctx.fillRect(bx, by, barW * clamp(bot.hp / bot.maxHp, 0, 1), barH);
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${bot.label || 'GUARDIAN'} • STG ${bot.stage || 1}`, cx, by - 7);
        ctx.fillStyle = bot.shielded ? '#fde68a' : '#67e8f9';
        ctx.fillText(bot.shielded ? 'SHIELDED [F]' : 'CORE EXPOSED!', cx, by + barH + 10);
        ctx.restore();
      } else if (kind === 'guard' && bot.alerted && !stunned) {
        ctx.save();
        ctx.fillStyle = '#f87171';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('! ALERT', cx, bot.y - bot.h - 8);
        ctx.restore();
      }

      if (stunned) {
        ctx.save();
        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(bot.x - 4, bot.y - bot.h - 4, bot.w + 8, bot.h + 6);
        ctx.setLineDash([]);
        ctx.fillStyle = '#a5f3fc';
        ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('STUNNED', cx, bot.y - bot.h - 10);
        ctx.restore();
      }
    }

    renderTimedGate(ctx, tg) {
      const progress = tg.openProgress || 0;
      const visibleH = Math.max(4, tg.h * (1 - progress));
      ctx.save();
      ctx.fillStyle = '#291d14';
      ctx.strokeStyle = tg.isOpen ? '#52d18a' : '#f97316';
      ctx.lineWidth = 2;
      ctx.fillRect(tg.x, tg.y - tg.h, tg.w, visibleH);
      ctx.strokeRect(tg.x, tg.y - tg.h, tg.w, visibleH);
      ctx.fillStyle = tg.isOpen ? '#52d18a' : '#fbbf24';
      for (let barY = tg.y - tg.h + 10; barY < tg.y - tg.h + visibleH - 6; barY += 20) {
        ctx.fillRect(tg.x + 4, barY, tg.w - 8, 3);
      }
      ctx.restore();
    }

    renderEnergyBarrier(ctx, eb, shieldActive) {
      if (eb.unlocked) return;
      const { x, y, w, h } = eb;
      ctx.save();
      ctx.fillStyle = shieldActive ? 'rgba(251, 191, 36, 0.12)' : 'rgba(245, 158, 11, 0.30)';
      ctx.fillRect(x, y - h, w, h);
      ctx.strokeStyle = shieldActive ? '#fde68a' : '#f59e0b';
      ctx.lineWidth = 2;
      if (shieldActive) ctx.setLineDash([5, 5]);
      ctx.strokeRect(x, y - h, w, h);
      ctx.setLineDash([]);
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(shieldActive ? 'PASS' : 'SHIELD (Shift)', x + w / 2, y - h / 2);
      ctx.restore();
    }

    renderEnergyNode(ctx, node, isNearby) {
      const { x, y, w, h, active, label } = node;
      const cx = x + w / 2;
      ctx.save();
      ctx.fillStyle = '#261b12';
      ctx.strokeStyle = active ? '#52d18a' : isNearby ? '#ffd166' : '#d6a25e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y - h, w, h, 4);
      ctx.fill();
      ctx.stroke();

      // Core gauge bar
      ctx.fillStyle = active ? '#52d18a' : '#78350f';
      ctx.fillRect(x + 7, y - h + 8, w - 14, h - 16);
      ctx.strokeStyle = active ? '#a7f3d0' : '#f59e0b';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x + 7, y - h + 8, w - 14, h - 16);

      ctx.fillStyle = active ? '#86efac' : '#fde68a';
      ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label || 'NODE', cx, y - h - 8);

      if (!active && isNearby) {
        ctx.fillStyle = 'rgba(18, 12, 8, 0.92)';
        ctx.strokeStyle = '#ffd166';
        ctx.beginPath();
        ctx.roundRect(cx - 22, y - h - 38, 44, 19, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
        ctx.textBaseline = 'middle';
        ctx.fillText('E / F', cx, y - h - 28.5);
      }
      ctx.restore();
    }

    renderPhaseBarrier(ctx, barrier) {
      if (barrier.unlocked) return;
      const { x, y, w, h } = barrier;
      ctx.save();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.24)';
      ctx.fillRect(x, y - h, w, h);
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y - h, w, h);
      ctx.fillStyle = '#a5f3fc';
      ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DASH (Shift)', x + w / 2, y - h / 2);
      ctx.restore();
    }

    renderLeverSwitch(ctx, sw, active, isNearby, labelText) {
      const { x, y, w, h } = sw;
      const cx = x + w / 2;
      ctx.save();
      ctx.fillStyle = '#2d2118';
      ctx.strokeStyle = active ? '#52d18a' : isNearby ? '#ffd166' : '#67e8f9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y - h, w, h, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = active ? '#52d18a' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx, y - h + 13, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = active ? '#86efac' : '#a5f3fc';
      ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(labelText || sw.label || 'SW', cx, y - 8);

      if (!active && isNearby) {
        ctx.fillStyle = 'rgba(18, 12, 8, 0.92)';
        ctx.strokeStyle = '#ffd166';
        ctx.beginPath();
        ctx.roundRect(cx - 14, y - h - 26, 28, 19, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', cx, y - h - 16.5);
      }
      ctx.restore();
    }

    renderMazeGate(ctx, gate, isCastle = false) {
      const slideOffset = gate.h * (gate.openProgress || 0);
      const visibleH = Math.max(0, gate.h - slideOffset);
      if (visibleH <= 1) return;
      ctx.save();
      ctx.fillStyle = isCastle ? '#4c2619' : '#3a2b1d';
      ctx.strokeStyle = isCastle ? '#fbbf24' : '#d6a25e';
      ctx.lineWidth = 2;
      ctx.fillRect(gate.x, gate.y - gate.h, gate.w, visibleH);
      ctx.strokeRect(gate.x, gate.y - gate.h, gate.w, visibleH);
      ctx.fillStyle = '#fbbf24';
      for (let barY = gate.y - gate.h + 14; barY < gate.y - gate.h + visibleH - 6; barY += 22) {
        ctx.fillRect(gate.x + 4, barY, gate.w - 8, 3);
      }
      ctx.restore();
    }

    renderPolarityPylon(ctx, pylon, isNearby) {
      const { x, y, w, h, inverted, triggered } = pylon;
      const cx = x + w / 2;
      const topY = inverted ? y : y - h;
      ctx.save();
      ctx.fillStyle = '#251c16';
      ctx.strokeStyle = triggered ? '#52d18a' : isNearby ? '#ffd166' : '#fb923c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, topY, w, h, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = triggered ? '#52d18a' : '#fb923c';
      ctx.font = 'bold 14px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(inverted ? '▼' : '▲', cx, topY + h / 2);

      if (isNearby) {
        const badgeY = inverted ? y + h + 16 : y - h - 16;
        ctx.fillStyle = 'rgba(18, 12, 8, 0.92)';
        ctx.strokeStyle = '#ffd166';
        ctx.beginPath();
        ctx.roundRect(cx - 14, badgeY - 9.5, 28, 19, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.fillText('E', cx, badgeY);
      }
      ctx.restore();
    }

    renderPolarityBridge(ctx, bridge, active) {
      ctx.save();
      if (active) {
        ctx.fillStyle = 'rgba(251, 146, 60, 0.36)';
        ctx.strokeStyle = '#fdba74';
        ctx.lineWidth = 2;
        ctx.fillRect(bridge.x, bridge.y, bridge.w, bridge.h);
        ctx.strokeRect(bridge.x, bridge.y, bridge.w, bridge.h);
      } else {
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.32)';
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(bridge.x, bridge.y, bridge.w, bridge.h);
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    renderGearUnit(ctx, unit, isNearby = false) {
      const { x, y, r, angle, engaged, label } = unit;
      const cx = x;
      const cy = y - r - 8;
      ctx.save();

      // Base pedestal stand
      ctx.fillStyle = '#2d2118';
      ctx.strokeStyle = engaged ? '#67e8f9' : isNearby ? '#ffd166' : '#8b6236';
      ctx.lineWidth = 1.8;
      ctx.fillRect(cx - 14, y - 10, 28, 10);
      ctx.strokeRect(cx - 14, y - 10, 28, 10);

      // Clockwork toothed gear wheel
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle || 0);
      ctx.fillStyle = engaged ? '#b45309' : '#57412e';
      ctx.strokeStyle = engaged ? '#fde047' : '#d49540';
      ctx.lineWidth = 1.8;
      const teeth = 10;
      ctx.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const rad = i % 2 === 0 ? r : r - 5;
        const a = (i * Math.PI) / teeth;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = engaged ? '#67e8f9' : '#1b140f';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = engaged ? '#a5f3fc' : '#ffd166';
      ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label || 'GEAR', cx, cy - r - 6);
      ctx.restore();
    }

    renderGearBridge(ctx, bridge) {
      const p = clamp(bridge.progress || 0, 0, 1);
      ctx.save();
      if (p > 0.04) {
        const curW = bridge.w * p;
        const grad = ctx.createLinearGradient(bridge.x, bridge.y, bridge.x, bridge.y + bridge.h);
        grad.addColorStop(0, '#a16207');
        grad.addColorStop(1, '#451a03');
        ctx.fillStyle = grad;
        ctx.strokeStyle = bridge.extended ? '#fde047' : '#b45309';
        ctx.lineWidth = 2;
        ctx.fillRect(bridge.x, bridge.y, curW, bridge.h);
        ctx.strokeRect(bridge.x, bridge.y, curW, bridge.h);
      } else {
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.36)';
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(bridge.x, bridge.y, bridge.w, bridge.h);
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    renderRingPuzzle(ctx, ringPuzzle, nearRelay = null) {
      if (!ringPuzzle) return;
      const { cx, cy, rings, solved } = ringPuzzle;
      ctx.save();

      // Central concentric brass rings mural
      ctx.save();
      ctx.fillStyle = solved ? 'rgba(82, 209, 138, 0.14)' : 'rgba(20, 14, 9, 0.72)';
      ctx.strokeStyle = solved ? '#52d18a' : '#8b6236';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Top 12 o'clock alignment index triangle
      ctx.fillStyle = solved ? '#86efac' : '#fde047';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 58);
      ctx.lineTo(cx - 5, cy - 66);
      ctx.lineTo(cx + 5, cy - 66);
      ctx.closePath();
      ctx.fill();

      for (const ring of rings) {
        const aligned = Math.round(ring.angleDeg) % 360 === 0;
        const rad = ((ring.animDeg ?? ring.angleDeg) * Math.PI) / 180;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rad);
        ctx.strokeStyle = aligned ? '#52d18a' : ring.color;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0.18, Math.PI * 2 - 0.18);
        ctx.stroke();
        // Alignment amber notch at local top (-90 deg)
        ctx.fillStyle = aligned ? '#bbf7d0' : '#ffe89c';
        ctx.beginPath();
        ctx.arc(0, -ring.r, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Individual floor/ledge Ring Relays
      for (const ring of rings) {
        const aligned = Math.round(ring.angleDeg) % 360 === 0;
        const isNear = nearRelay === ring;
        const rx = ring.x;
        const ry = ring.y;
        ctx.save();
        ctx.fillStyle = '#251a12';
        ctx.strokeStyle = aligned ? '#52d18a' : isNear ? '#ffd166' : ring.color;
        ctx.lineWidth = isNear ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.roundRect(rx - 15, ry - 42, 30, 42, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = aligned ? '#52d18a' : ring.color;
        ctx.beginPath();
        ctx.arc(rx, ry - 24, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = aligned ? '#bbf7d0' : '#fde047';
        ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ring.label, rx, ry - 47);
        ctx.restore();
      }

      ctx.restore();
    }

    renderVisionPlatform(ctx, plat, revealed) {
      ctx.save();
      if (revealed) {
        const grad = ctx.createLinearGradient(plat.x, plat.y, plat.x, plat.y + plat.h);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.65)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.45)');
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#a5f3fc';
        ctx.lineWidth = 2;
        ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
        ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
      } else {
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.3)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    renderVisionClues(ctx, memoryState) {
      if (!memoryState || memoryState.solved) return;
      const seq = memoryState.rounds[memoryState.roundIndex] || [];
      const nextId = seq[memoryState.stepIndex];
      ctx.save();
      for (const p of memoryState.pillars) {
        const positions = [];
        for (let idx = memoryState.stepIndex; idx < seq.length; idx++) {
          if (seq[idx] === p.id) positions.push(`#${idx + 1}`);
        }
        if (positions.length === 0) continue;
        const cx = p.x + p.w / 2;
        const cy = p.y - p.h - 24;
        const isNext = p.id === nextId;
        ctx.fillStyle = isNext ? 'rgba(14, 116, 144, 0.92)' : 'rgba(17, 24, 39, 0.85)';
        ctx.strokeStyle = isNext ? '#67e8f9' : p.color;
        ctx.lineWidth = isNext ? 2 : 1.4;
        ctx.beginPath();
        ctx.roundRect(cx - 24, cy - 12, 48, 20, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isNext ? '#cffafe' : '#fde047';
        ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(positions.join(','), cx, cy - 2);
      }
      ctx.restore();
    }

    renderAbilityWave(ctx, wave) {
      const p = clamp(wave.elapsed / wave.duration, 0, 1);
      const r = 16 + (wave.maxRadius - 16) * p;
      const alpha = (1 - p) * 0.72;
      ctx.save();
      ctx.strokeStyle = wave.color || `rgba(103, 232, 249, ${alpha})`;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3 * (1 - p * 0.5);
      ctx.beginPath();
      ctx.arc(wave.x, wave.y, r, 0, Math.PI * 2);
      ctx.stroke();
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
      this.outfitId = 'outfit-default';
      this.characterStyle = 'original';
      this.reset(spawn);
    }

    reset(spawn) {
      this.x = spawn.x - this.w / 2;
      this.y = spawn.y - this.h;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1;
      this.gravityDir = 1;
      this.onGround = false;
      this.ridingPlatform = null;
      this.isWalking = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.walkCycle = 0;
      this.landSquashTimer = 0;
      this.attackAnimTimer = 0;
      this.hurtFlashTimer = 0;
      this.justLandedDust = null;
      this.dashTimer = 0;
      this.dashDir = 1;
      this.dashSpeed = 860;
      this.shieldTimer = 0;
      this.airShiftReady = true;
      this.extraJumpReady = true;
    }

    startDash(dir, duration = 0.16, speed = 860) {
      this.dashDir = dir >= 0 ? 1 : -1;
      this.facing = this.dashDir;
      this.dashSpeed = speed;
      this.dashTimer = duration;
      this.vy = 0;
      this.onGround = false;
      this.ridingPlatform = null;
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

    update(dt, input, platforms, blocks, door, sound, mirrors = [], movingPlatforms = [], extraSolids = []) {
      this.justLandedDust = null;
      if (this.shieldTimer > 0) {
        this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      }
      if (this.landSquashTimer > 0) {
        this.landSquashTimer = Math.max(0, this.landSquashTimer - dt);
      }
      if (this.attackAnimTimer > 0) {
        this.attackAnimTimer = Math.max(0, this.attackAnimTimer - dt);
      }
      if (this.hurtFlashTimer > 0) {
        this.hurtFlashTimer = Math.max(0, this.hurtFlashTimer - dt);
      }

      // Carry explorer smoothly with any moving platform stood on
      if (this.ridingPlatform) {
        this.x = clamp(this.x + (this.ridingPlatform.dx || 0), 26, CONFIG.LOGICAL_WIDTH - 26 - this.w);
        this.y = clamp(this.y + (this.ridingPlatform.dy || 0), 24, CONFIG.LOGICAL_HEIGHT - this.h);
      }

      if (this.dashTimer > 0) {
        this.dashTimer = Math.max(0, this.dashTimer - dt);
        this.vx = this.dashDir * this.dashSpeed;
        this.vy = 0;
      } else {
        const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
        if (moveDir !== 0) this.facing = moveDir;

        const accel = this.onGround ? CONFIG.GROUND_ACCEL : CONFIG.AIR_ACCEL;
        const friction = this.onGround ? CONFIG.GROUND_FRICTION : CONFIG.AIR_FRICTION;

        if (moveDir !== 0) {
          const turning = this.vx !== 0 && Math.sign(this.vx) !== moveDir;
          this.vx += moveDir * accel * (turning ? 1.6 : 1) * dt;
          const moveLimit = CONFIG.MOVE_SPEED * (this.speedMultiplier || 1);
          this.vx = clamp(this.vx, -moveLimit, moveLimit);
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
          this.vy = CONFIG.JUMP_VELOCITY * this.gravityDir;
          this.onGround = false;
          this.ridingPlatform = null;
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          sound.playJump();
        } else if (this.jumpBufferTimer > 0 && this.extraJumpPower && this.extraJumpReady) {
          this.vy = CONFIG.JUMP_VELOCITY * this.gravityDir * 0.92;
          this.extraJumpReady = false;
          this.jumpBufferTimer = 0;
          sound.playJump();
        }

        // Variable jump height (respects gravity direction)
        if (!input.jumpHeld && this.vy * this.gravityDir < -120) {
          this.vy *= Math.pow(CONFIG.JUMP_CUT_MULTIPLIER, dt * 12);
        }

        this.vy = clamp(
          this.vy + CONFIG.GRAVITY * this.gravityDir * dt,
          -CONFIG.MAX_FALL_SPEED,
          CONFIG.MAX_FALL_SPEED
        );
      }

      const closedDoorRect =
        door && !door.isPassable
          ? { x: door.x, y: door.y - door.h, w: door.w, h: door.h }
          : null;

      const activeExtras = extraSolids.filter(
        (s) => !(s.phasePassable && this.dashTimer > 0) && !(s.shieldPassable && this.shieldTimer > 0)
      );
      const horizSolids = [...platforms, ...movingPlatforms, ...activeExtras];

      // Horizontal movement + boundary clamping + pushing magnetic blocks/mirrors
      this.x += this.vx * dt;
      this.x = clamp(this.x, 26, CONFIG.LOGICAL_WIDTH - 26 - this.w);

      for (const p of horizSolids) {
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
        if (
          Math.abs(b.vy || 0) < 40 &&
          this.overlaps(b) &&
          this.feetY > b.y + 6 &&
          this.y < b.y + b.h - 4
        ) {
          const bCenter = b.x + b.w * 0.5;
          const onLeft = this.centerX < bCenter;
          const pushDir = this.vx > 0 && onLeft ? 1 : this.vx < 0 && !onLeft ? -1 : 0;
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
            this.x = pushDir > 0 ? b.x - this.w : b.x + b.w;
            this.vx = clamp(this.vx, -CONFIG.PUSH_SPEED, CONFIG.PUSH_SPEED);
          } else {
            this.x = onLeft ? b.x - this.w : b.x + b.w;
          }
        }
      }

      // Push laser mirrors horizontally along their track bounds
      for (const m of mirrors) {
        m.beingPushed = false;
        const mBox = { x: m.x, y: m.y - m.h, w: m.w, h: m.h };
        const onSameTrack = Math.abs(this.feetY - m.y) <= 14;
        if (onSameTrack && this.overlaps(mBox)) {
          const mCenter = m.x + m.w * 0.5;
          const onLeft = this.centerX < mCenter;
          const pushDir = this.vx > 0 && onLeft ? 1 : this.vx < 0 && !onLeft ? -1 : 0;
          if (pushDir !== 0) {
            const minX = typeof m.minX === 'number' ? m.minX : 40;
            const maxX = typeof m.maxX === 'number' ? m.maxX : CONFIG.LOGICAL_WIDTH - 40 - m.w;
            m.x = clamp(m.x + pushDir * CONFIG.PUSH_SPEED * dt, minX, maxX);
            m.beingPushed = true;
            this.x = pushDir > 0 ? m.x - this.w : m.x + m.w;
            this.vx = clamp(this.vx, -CONFIG.PUSH_SPEED, CONFIG.PUSH_SPEED);
          } else {
            this.x = onLeft ? m.x - this.w : m.x + m.w;
          }
        }
      }

      // Re-clamp & ensure pushing a block/mirror never shoves explorer inside a solid wall or closed door
      this.x = clamp(this.x, 26, CONFIG.LOGICAL_WIDTH - 26 - this.w);
      for (const p of horizSolids) {
        if (this.overlaps(p)) {
          const pCenter = p.x + p.w * 0.5;
          this.x = this.centerX < pCenter ? p.x - this.w : p.x + p.w;
          this.vx = 0;
        }
      }
      if (closedDoorRect && this.overlaps(closedDoorRect)) {
        const dCenter = closedDoorRect.x + closedDoorRect.w * 0.5;
        this.x = this.centerX < dCenter ? closedDoorRect.x - this.w : closedDoorRect.x + closedDoorRect.w;
        this.vx = 0;
      }
      // Anti-stuck separation against newly closing gates/solids
      for (const s of activeExtras) {
        if (this.overlaps(s) && this.feetY > s.y + 8 && this.y < s.y + s.h - 8) {
          const sCenter = s.x + s.w * 0.5;
          this.x = clamp(this.centerX < sCenter ? s.x - this.w : s.x + s.w, 26, CONFIG.LOGICAL_WIDTH - 26 - this.w);
          this.vx = 0;
        }
      }

      // Vertical movement + gravity + ground/platform/moving/block collision
      const prevY = this.y;
      const vyBefore = this.vy;
      const wasOnGround = this.onGround;
      this.onGround = false;
      this.ridingPlatform = null;
      this.y += this.vy * dt;

      const verticalSolids = [...platforms, ...movingPlatforms, ...blocks, ...activeExtras];
      if (closedDoorRect) verticalSolids.push(closedDoorRect);

      let landedY = false;
      let hitCeil = false;
      for (const s of verticalSolids) {
        if (this.overlaps(s)) {
          const cameFromAbove = vyBefore > 0 || prevY + this.h <= s.y + 8;
          const cameFromBelow = vyBefore < 0 || prevY >= s.y + s.h - 8;
          if (cameFromAbove && (!cameFromBelow || vyBefore >= 0)) {
            this.y = s.y - this.h;
            if (this.gravityDir > 0) {
              if (!wasOnGround && vyBefore > 220) sound.playLand();
              this.onGround = true;
              this.airShiftReady = true;
              this.extraJumpReady = true;
              if (s.isMoving) this.ridingPlatform = s;
            }
            landedY = true;
          } else if (cameFromBelow) {
            this.y = s.y + s.h;
            if (this.gravityDir < 0) {
              if (!wasOnGround && Math.abs(vyBefore) > 220) sound.playLand();
              this.onGround = true;
              this.airShiftReady = true;
              this.extraJumpReady = true;
              if (s.isMoving) this.ridingPlatform = s;
            }
            hitCeil = true;
          }
        } else if (
          this.gravityDir > 0 &&
          vyBefore >= 0 &&
          this.x + this.w > s.x &&
          this.x < s.x + s.w &&
          Math.abs(this.feetY - s.y) <= 1.25
        ) {
          this.onGround = true;
          this.airShiftReady = true;
          this.extraJumpReady = true;
          if (s.isMoving) this.ridingPlatform = s;
        }
      }
      if (landedY && this.vy > 0) this.vy = 0;
      if (hitCeil && this.vy < 0) this.vy = 0;

      // If phase dash or shield ends slightly overlapping a passable barrier, nudge cleanly out
      for (const s of extraSolids) {
        if ((s.phasePassable && this.dashTimer === 0) || (s.shieldPassable && this.shieldTimer === 0)) {
          if (this.overlaps(s)) {
            const dir = this.dashTimer === 0 && s.phasePassable ? this.dashDir : this.facing;
            this.x = dir >= 0 ? s.x + s.w + 2 : s.x - this.w - 2;
            this.x = clamp(this.x, 26, CONFIG.LOGICAL_WIDTH - 26 - this.w);
          }
        }
      }

      // Vertical screen boundary clamping
      if (this.y < 24) {
        this.y = 24;
        if (this.gravityDir < 0) {
          this.onGround = true;
          this.airShiftReady = true;
        }
        if (this.vy < 0) this.vy = 0;
      } else if (this.y > CONFIG.LOGICAL_HEIGHT - this.h) {
        this.y = CONFIG.LOGICAL_HEIGHT - this.h;
        if (this.gravityDir > 0) {
          this.onGround = true;
          this.airShiftReady = true;
        }
        if (this.vy > 0) this.vy = 0;
      }

      // Walking, running, landing squash & air stretch animations
      if (!wasOnGround && this.onGround && Math.abs(vyBefore) > 170) {
        this.landSquashTimer = 0.16;
        this.justLandedDust = {
          x: this.centerX,
          y: this.gravityDir < 0 ? this.y : this.feetY,
          inverted: this.gravityDir < 0
        };
      }
      this.isWalking = this.onGround && Math.abs(this.vx) > 12;
      if (this.isWalking) {
        this.walkCycle += dt * (Math.abs(this.vx) / 31);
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

      // Static subtle explorer lantern light around character (plus active Phase/Aegis ring only when active)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const aura = ctx.createRadialGradient(cx, cy - 4, 2, cx, cy - 4, 68);
      aura.addColorStop(0, 'rgba(255, 214, 102, 0.22)');
      aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 68, 0, Math.PI * 2);
      ctx.fill();
      if (this.dashTimer > 0 || this.shieldTimer > 0) {
        if (this.shieldTimer > 0) {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
          ctx.beginPath();
          ctx.arc(cx, cy, 29, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(cx, cy, 28, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, 24, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(103, 232, 249, 0.85)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 26, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Surface contact shadow (floor or ceiling when gravity inverted)
      if (this.onGround) {
        const shadowY = this.gravityDir < 0 ? this.y - 1 : this.feetY + 1;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
        ctx.beginPath();
        ctx.ellipse(cx, shadowY, 13, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (this.hurtFlashTimer > 0 && Math.floor(this.hurtFlashTimer * 18) % 2 === 0) {
        ctx.globalAlpha = 0.55;
      }

      const squashT = this.landSquashTimer > 0 ? this.landSquashTimer / 0.16 : 0;
      const airStretch = !this.onGround ? clamp(Math.abs(this.vy) / 900, 0, 0.1) : 0;
      const sx = 1 + squashT * 0.13 - airStretch * 0.6;
      const sy = 1 - squashT * 0.12 + airStretch;
      const runTilt = this.onGround && Math.abs(this.vx) > 95 ? Math.min(0.08, (Math.abs(this.vx) - 95) / 2200) : 0;

      if (this.gravityDir < 0) {
        ctx.translate(cx, this.y + walkStep);
        ctx.scale(this.facing * sx, -sy);
      } else {
        ctx.translate(cx, this.feetY - walkStep);
        ctx.scale(this.facing * sx, sy);
      }
      if (runTilt > 0) ctx.rotate(runTilt);

      // Ninja flowing scarf tail / Knight cape accent (preserved 2D identity)
      const cStyle = this.characterStyle || 'original';
      if (cStyle === 'ninja') {
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(-7, -34);
        ctx.lineTo(-19 - Math.abs(legStride) * 0.5, -31);
        ctx.lineTo(-16 - Math.abs(legStride) * 0.4, -27);
        ctx.lineTo(-7, -31);
        ctx.closePath();
        ctx.fill();
      } else if (cStyle === 'knight' || cStyle === 'amber-warrior') {
        ctx.fillStyle = cStyle === 'knight' ? '#475569' : '#92400e';
        ctx.beginPath();
        ctx.moveTo(-7, -30);
        ctx.lineTo(-15 - Math.abs(legStride) * 0.35, -13);
        ctx.lineTo(-6, -15);
        ctx.closePath();
        ctx.fill();
      }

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
      const outfit = this.outfitId || 'outfit-default';
      const charStyle = this.characterStyle || 'original';
      const characterPalettes = {
        soldier: ['#4b7b52','#263d2d'],
        police: ['#2f66b3','#1d3557'],
        ninja: ['#20202a','#111018'],
        explorer: ['#c18d50','#6b4a20'],
        knight: ['#bfc5c9','#6b7280'],
        ranger: ['#67c7ff','#24496b'],
        adventurer: ['#e0a64b','#65431f'],
        'amber-warrior': ['#ffd166','#b45309']
      };
      const characterPalette = characterPalettes[charStyle];
      if (characterPalette) {
        coatGrad.addColorStop(0, characterPalette[0]);
        coatGrad.addColorStop(1, characterPalette[1]);
      } else if (outfit === 'outfit-emerald') {
        coatGrad.addColorStop(0, '#52d18a');
        coatGrad.addColorStop(1, '#166534');
      } else if (outfit === 'outfit-crimson') {
        coatGrad.addColorStop(0, '#fb7185');
        coatGrad.addColorStop(1, '#7f1d1d');
      } else if (outfit === 'outfit-royal') {
        coatGrad.addColorStop(0, '#c4b5fd');
        coatGrad.addColorStop(1, '#5b21b6');
      } else if (outfit === 'outfit-amber') {
        coatGrad.addColorStop(0, '#ffd166');
        coatGrad.addColorStop(1, '#b45309');
      } else {
        coatGrad.addColorStop(0, '#a6743f');
        coatGrad.addColorStop(1, '#5d3b1c');
      }
      ctx.fillStyle = coatGrad;
      ctx.strokeStyle = '#211309';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-8, -31, 16, 18, 4);
      ctx.fill();
      ctx.stroke();

      // Brass belt & buckle (plus outfit trim sash when wearing custom outfit on alternate character)
      if (characterPalette && outfit !== 'outfit-default') {
        const trimColors = {
          'outfit-amber': '#fbbf24',
          'outfit-emerald': '#34d399',
          'outfit-crimson': '#fb7185',
          'outfit-royal': '#c4b5fd'
        };
        ctx.fillStyle = trimColors[outfit] || '#fbbf24';
        ctx.fillRect(-8, -31, 16, 4);
      }
      ctx.fillStyle = '#332215';
      ctx.fillRect(-8, -18, 16, 3.5);
      ctx.fillStyle = '#e5b35d';
      ctx.fillRect(1, -18.5, 4, 4.5);

      // Small amber lantern badge on chest + tunic specular highlight
      ctx.fillStyle = 'rgba(255, 243, 196, 0.16)';
      ctx.fillRect(-6, -29, 3, 10);
      ctx.fillStyle = '#ffcf5c';
      ctx.beginPath();
      ctx.arc(3, -24, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Front arm (extends with kinetic pulse arc on ability/stomp/interact, swings while running)
      ctx.strokeStyle = '#9c6c3c';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      if (this.attackAnimTimer > 0) {
        ctx.moveTo(1, -26);
        ctx.lineTo(13, -24);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(11, -24, 8, -0.85, 0.85);
        ctx.stroke();
      } else {
        ctx.moveTo(1, -26);
        ctx.lineTo(2 + armSwing, -16);
        ctx.stroke();
      }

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

      // Hairstyles & accessories rendered over cap edge/head so they stay clearly visible
      if (this.hairId === 'hair-silver' || this.hairId === 'hair-amber') {
        ctx.fillStyle = this.hairId === 'hair-silver' ? '#e2e8f0' : '#fbbf24';
        ctx.strokeStyle = '#211309';
        ctx.lineWidth = 1;
        // Back lock & side bangs peeking beneath hood brim
        ctx.fillRect(-10, -37, 4, 8);
        ctx.strokeRect(-10, -37, 4, 8);
        ctx.fillRect(1, -37, 6, 3.2);
      }
      if (this.accessoryId === 'accessory-crown') {
        ctx.fillStyle = '#fde68a';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-6, -44);
        ctx.lineTo(-3, -50);
        ctx.lineTo(0, -45);
        ctx.lineTo(3, -51);
        ctx.lineTo(6, -44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(-1, -47, 2.5, 2.5);
      } else if (this.accessoryId === 'accessory-lantern') {
        ctx.fillStyle = 'rgba(103, 232, 249, 0.28)';
        ctx.beginPath();
        ctx.arc(-11, -34, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#67e8f9';
        ctx.beginPath();
        ctx.arc(-11, -34, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Brass-rimmed glowing amber explorer goggles + lens glint
      ctx.fillStyle = '#8b5e34';
      ctx.beginPath();
      ctx.roundRect(0, -40, 8, 5, 2);
      ctx.fill();
      ctx.fillStyle = '#ffe599';
      ctx.beginPath();
      ctx.roundRect(1.5, -39, 5.5, 3, 1.2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(2.2, -38.7, 2.2, 1.1);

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
      this.worldCoins = [];
      this.powerUps = [];
      this.caveExit = null;
      this.elevators = [];
      this.underwaterZone = null;
      this.droneState = null;
      this.collectionEffects = [];
      this.blocks = [];
      this.mirrors = [];
      this.movingPlatforms = [];
      this.energyCore = null;
      this.hiddenPassage = null;
      this.cloneMechanism = null;
      this.cloneCharacter = null;
      this.magneticPolarityZones = [];
      this.playerPolarity = 1;
      this.movingWall = null;
      this.pressurePlates = [];
      this.pressurePlateStep = 0;
      this.hazardLasers = [];
      this.hazards = [];
      this.overrideTerminal = null;
      this.energyPedestal = null;
      this.memoryState = null;
      this.mazeKeys = [];
      this.energyNodes = [];
      this.phaseBarriers = [];
      this.mazeSwitches = [];
      this.mazeLevers = [];
      this.mazeGate = null;
      this.polarityPylons = [];
      this.polarityBridge = null;
      this.polarityBridgeActive = false;
      this.castleGate = null;
      this.timedGates = [];
      this.energyBarriers = [];
      this.gearUnits = [];
      this.gearBridges = [];
      this.gearGate = null;
      this.ringPuzzle = null;
      this.visionPlatforms = [];
      this.memoryVisionTimer = 0;
      this.abilityEffects = [];
      this.abilityCooldown = 0;
      this.abilityMaxCooldown = 1.0;
      this.shieldMaxDuration = 1.8;
      this.sentinels = [];
      this.hazardClock = 0;
      this.laserEmitter = null;
      this.laserReceiver = null;
      this.laserSegments = [];
      this.laserSolved = false;
      this.crystalToastTimer = 0;
      this.door = null;
      this.solenoidDevice = null;
      this.powerSwitch = null;
      this.stateBeforeExitConfirm = GAME_STATES.PLAYING;
      this.puzzleSolved = false;
      this.hearts = this.progression.ownedUpgrades.has('heart') ? 4 : 3;
      this.maxHearts = this.hearts;
      this.damageProtection = 0;
      this.chamberFadeTimer = 0;
      this.damageFlashTimer = 0;
      this.rewardFlashTimer = 0;
      this.cameraShakeTimer = 0;
      this.floatingTexts = [];
      this.shieldInventory = 0;
      this.shieldActiveTimer = 0;
      this.checkpointSpawn = null;
      this.shieldPowerTimer = 0;
      this.survivalShieldTimer = 0;
      this.speedPowerTimer = 0;
      this.extraJumpPowerTimer = 0;
      this.timeoutTriggered = false;
      this.level6RouteSelected = null;
      this.routeSelectionOpen = false;
      this.environmentState = null;
      this.countdownRemaining = null;
      this.environmentSwitch = null;
      this.elapsedSeconds = 0;
      this.timerIntervalId = null;
      this.specialMode = null;
      this.specialModeState = null;
      this.lastFrameTime = performance.now();
      this.rafId = null;
      this._loopToken = 0;
      this.timerChallengeInterval = null;
      this._uiEventsBound = false;
      this._resizeBound = false;
      this._resizeRaf = null;
      this.settingsReturnState = GAME_STATES.TITLE;
      this.touchForced = false;
      this.isTouchDevice =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;

      this.cacheDOM();
      this.bindUIEvents();
      this.bindGlobalShortcuts();
      window.addEventListener('beforeunload', () => this.progression.save());
      document.addEventListener('visibilitychange', () => this.sound.setPageHidden(document.hidden));
      this.syncSettingsUI();
      this.buildLevelRegistry();
      this.loadChamber(LEVEL_CONFIGS[0]);
      this.handleResize();
      this.observeResize();
      this.setState(GAME_STATES.TITLE);
    }

    bindGlobalShortcuts() {
      if (this._globalShortcutsBound) return;
      this._globalShortcutsBound = true;
      window.addEventListener('keydown', (e) => {
        if (e.repeat) return;
        if (e.code === 'Escape' || e.code === 'KeyP') {
          if (this.state === GAME_STATES.PLAYING && this.routeSelectionOpen) {
            this.sound.playClick();
            this.selectLevel6Route(this.level6RouteSelected || 'A');
          } else if (this.state === GAME_STATES.PLAYING) {
            this.sound.playClick();
            this.togglePause();
          } else if (this.state === GAME_STATES.EXIT_CONFIRM) {
            this.sound.playClick();
            this.cancelExitConfirm();
          } else if (this.state === GAME_STATES.PAUSED) {
            this.sound.playClick();
            this.togglePause();
          } else if (
            this.state === GAME_STATES.LEVEL_SELECT ||
            this.state === GAME_STATES.HOW_TO_PLAY ||
            this.state === GAME_STATES.SETTINGS ||
            this.state === GAME_STATES.CREDITS ||
            this.state === GAME_STATES.SHOP ||
            this.state === GAME_STATES.DASHBOARD ||
            this.state === GAME_STATES.SPECIAL_MODES ||
            this.state === GAME_STATES.ACHIEVEMENTS ||
            this.state === GAME_STATES.CHARACTER_SELECT
          ) {
            this.sound.playClick();
            const target = this.state === GAME_STATES.SETTINGS
              ? (this.settingsReturnState || GAME_STATES.TITLE)
              : GAME_STATES.TITLE;
            if (this.state === GAME_STATES.SETTINGS) this.settingsReturnState = GAME_STATES.TITLE;
            this.setState(target);
          }
        }
      });
    }

    cacheDOM() {
      this.dom = {
        hud: document.getElementById('hud'),
        hudCode: document.getElementById('hud-chamber-code'),
        hudName: document.getElementById('hud-chamber-name'),
        hudObjective: document.getElementById('hud-objective'),
        hudCrystals: document.getElementById('hud-crystals'),
        hudTimer: document.getElementById('hud-timer'),
        hudBestTime: document.getElementById('hud-best-time'),
        hudHearts: document.getElementById('hud-hearts'),
        hudCoins: document.getElementById('hud-coins'),
        routeOverlay: document.getElementById('route-selection-overlay'),
        hudPowerups: document.getElementById('hud-powerups'),
        hudShields: document.getElementById('hud-shields'),
        btnShield: document.getElementById('btn-shield'),
        btnShieldText: document.getElementById('btn-shield-text'),
        touchShield: document.getElementById('touch-shield'),
        touchShieldCount: document.getElementById('touch-shield-count'),
        titleProgressBadge: document.getElementById('title-progress-badge'),
        titleCoinsBadge: document.getElementById('title-coins-badge'),
        btnSettingsBack: document.getElementById('btn-settings-back'),
        pauseChamberLabel: document.getElementById('pause-chamber-label'),
        solenoidInstruction: document.getElementById('solenoid-instruction'),
        puzzleBanner: document.getElementById('puzzle-banner'),
        promptBanner: document.getElementById('prompt-banner'),
        btnInteract: document.getElementById('btn-interact'),
        btnAbility: document.getElementById('btn-ability'),
        btnAbilityText: document.getElementById('btn-ability-text'),
        abilityMeter: document.getElementById('ability-meter'),
        touchAbility: document.getElementById('touch-ability'),
        touchAbilityMeter: document.getElementById('touch-ability-meter'),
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
        screenShop: document.getElementById('screen-shop'),
        screenDashboard: document.getElementById('screen-dashboard'),
        screenSpecialModes: document.getElementById('screen-special-modes'),
        screenAchievements: document.getElementById('screen-achievements'),
        screenCharacterSelect: document.getElementById('screen-character-select'),
        screenPause: document.getElementById('screen-pause'),
        screenExitConfirm: document.getElementById('screen-exit-confirm'),
        btnExitConfirm: document.getElementById('btn-exit-confirm'),
        btnExitCancel: document.getElementById('btn-exit-cancel'),
        screenComplete: document.getElementById('screen-complete'),
        toggleSound: document.getElementById('toggle-sound'),
        sliderSoundVolume: document.getElementById('slider-sound-volume'),
        soundVolumeValue: document.getElementById('sound-volume-value'),
        toggleMusic: document.getElementById('toggle-music'),
        sliderMusicVolume: document.getElementById('slider-music-volume'),
        musicVolumeValue: document.getElementById('music-volume-value'),
        toggleFullscreen: document.getElementById('toggle-fullscreen'),
        fullscreenStatusCopy: document.getElementById('fullscreen-status-copy'),
        toggleTouchSetting: document.getElementById('toggle-touch-setting'),
        btnResetProgress: document.getElementById('btn-reset-progress'),
        resetConfirmBox: document.getElementById('reset-confirm-box'),
        btnConfirmReset: document.getElementById('btn-confirm-reset'),
        btnCancelReset: document.getElementById('btn-cancel-reset'),
        resetProgressStatus: document.getElementById('reset-progress-status'),
        levelsGrid: document.getElementById('levels-grid'),
        inspPreview: document.getElementById('insp-preview'),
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
        completeBestTime: document.getElementById('complete-best-time'),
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
        requestAnimationFrame(() => {
          el.classList.add('btn-clicked');
          const clear = () => el.classList.remove('btn-clicked');
          el.addEventListener('animationend', clear, { once: true });
        });
      }
    }

    bindUIEvents() {
      if (this._uiEventsBound) return;
      this._uiEventsBound = true;

      // Main Menu Navigation Buttons
      const btnPlay = document.getElementById('btn-play');
      btnPlay.addEventListener('click', () => {
        this.triggerButtonFeedback(btnPlay);
        const nextLevel =
          LEVEL_CONFIGS.find((l) => l.implemented && this.progression.isUnlocked(l.id) && !this.progression.isCompleted(l.id)) ||
          LEVEL_CONFIGS.slice().reverse().find((l) => l.implemented && this.progression.isUnlocked(l.id)) ||
          LEVEL_CONFIGS[0];
        if (nextLevel) this.selectLevelCard(nextLevel.id);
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
        this.settingsReturnState = GAME_STATES.TITLE;
        this.syncSettingsUI();
        this.setState(GAME_STATES.SETTINGS);
      });

      const btnCredits = document.getElementById('btn-credits');
      btnCredits.addEventListener('click', () => {
        this.triggerButtonFeedback(btnCredits);
        this.setState(GAME_STATES.CREDITS);
      });

      const btnShop = document.getElementById('btn-shop');
      if (btnShop) {
        btnShop.addEventListener('click', () => {
          this.triggerButtonFeedback(btnShop);
          this.renderShop();
          this.setState(GAME_STATES.SHOP);
        });
      }
      const btnShopBack = document.getElementById('btn-shop-back');
      if (btnShopBack) {
        btnShopBack.addEventListener('click', () => {
          this.triggerButtonFeedback(btnShopBack);
          this.setState(GAME_STATES.TITLE);
        });
      }

      const btnDashboard = document.getElementById('btn-dashboard');
      if (btnDashboard) {
        btnDashboard.addEventListener('click', () => {
          this.triggerButtonFeedback(btnDashboard);
          this.renderDashboard();
          this.setState(GAME_STATES.DASHBOARD);
        });
      }
      const btnDashboardBack = document.getElementById('btn-dashboard-back');
      if (btnDashboardBack) {
        btnDashboardBack.addEventListener('click', () => {
          this.triggerButtonFeedback(btnDashboardBack);
          this.setState(GAME_STATES.TITLE);
        });
      }
      const btnMainExit = document.getElementById('btn-main-exit');
      if (btnMainExit) {
        btnMainExit.addEventListener('click', () => {
          this.triggerButtonFeedback(btnMainExit);
          this.progression.save();
          const statusEl = document.getElementById('engine-status-text');
          if (statusEl) {
            statusEl.textContent = 'PROGRESS SAVED // SESSION STANDBY';
          }
          this.showRewardNotice('Progress saved! Safe to exit tab.');
          this.setState(GAME_STATES.TITLE);
        });
      }

      const btnSpecialModes = document.getElementById('btn-special-modes');
      if (btnSpecialModes) {
        btnSpecialModes.addEventListener('click', () => {
          this.triggerButtonFeedback(btnSpecialModes);
          this.renderSpecialModes();
          this.setState(GAME_STATES.SPECIAL_MODES);
        });
      }
      for (const [id, mode] of [
        ['mode-time','time'],
        ['mode-survival','survival'],
        ['mode-treasure','treasure'],
        ['mode-boss-rush','boss-rush']
      ]) {
        const button = document.getElementById(id);
        if (button) button.addEventListener('click', () => {
          this.triggerButtonFeedback(button);
          this.startSpecialMode(mode);
        });
      }
      const specialBack = document.getElementById('btn-special-back');
      if (specialBack) specialBack.addEventListener('click', () => {
        this.triggerButtonFeedback(specialBack);
        this.setState(GAME_STATES.TITLE);
      });

      const btnAchievements = document.getElementById('btn-achievements');
      if (btnAchievements) {
        btnAchievements.addEventListener('click', () => {
          this.triggerButtonFeedback(btnAchievements);
          this.renderAchievements();
          this.setState(GAME_STATES.ACHIEVEMENTS);
        });
      }
      const achievementsBack = document.getElementById('btn-achievements-back');
      if (achievementsBack) achievementsBack.addEventListener('click', () => {
        this.triggerButtonFeedback(achievementsBack);
        this.setState(GAME_STATES.TITLE);
      });

      const btnCharacterSelect = document.getElementById('btn-character-select');
      if (btnCharacterSelect) {
        btnCharacterSelect.addEventListener('click', () => {
          this.triggerButtonFeedback(btnCharacterSelect);
          this.renderCharacterSelection();
          this.setState(GAME_STATES.CHARACTER_SELECT);
        });
      }
      const characterBack = document.getElementById('btn-character-select-back');
      if (characterBack) characterBack.addEventListener('click', () => {
        this.triggerButtonFeedback(characterBack);
        this.setState(GAME_STATES.TITLE);
      });

      // Back to Main Menu / Previous Menu Buttons
      const backBindings = [
        ['btn-levels-back', GAME_STATES.TITLE],
        ['btn-how-to-play-back', GAME_STATES.TITLE],
        ['btn-credits-back', GAME_STATES.TITLE]
      ];
      for (const [id, targetState] of backBindings) {
        const el = document.getElementById(id);
        el.addEventListener('click', () => {
          this.triggerButtonFeedback(el);
          this.setState(targetState);
        });
      }
      if (this.dom.btnSettingsBack) {
        this.dom.btnSettingsBack.addEventListener('click', () => {
          this.triggerButtonFeedback(this.dom.btnSettingsBack);
          const target = this.settingsReturnState || GAME_STATES.TITLE;
          this.settingsReturnState = GAME_STATES.TITLE;
          this.setState(target);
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

      this.dom.sliderSoundVolume.addEventListener('input', () => {
        const val = Number(this.dom.sliderSoundVolume.value) / 100;
        this.sound.setSoundVolume(val);
        this.syncSettingsUI();
      });
      this.dom.sliderSoundVolume.addEventListener('change', () => {
        this.sound.unlock();
        this.sound.playClick();
      });

      this.dom.toggleMusic.addEventListener('click', () => {
        const enabled = this.sound.toggleMusic();
        this.syncSettingsUI();
        this.triggerButtonFeedback(this.dom.toggleMusic, !enabled);
      });

      this.dom.sliderMusicVolume.addEventListener('input', () => {
        const val = Number(this.dom.sliderMusicVolume.value) / 100;
        this.sound.setMusicVolume(val);
        this.syncSettingsUI();
      });
      this.dom.sliderMusicVolume.addEventListener('change', () => {
        this.sound.unlock();
        if (this.sound.musicEnabled) {
          this.sound.playToneRaw(329.63, 0.25, 'sine', 0.04 * this.sound.musicVolume);
        }
      });

      this.dom.toggleFullscreen.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.toggleFullscreen);
        this.toggleFullscreenMode();
      });

      document.addEventListener('fullscreenchange', () => {
        this.syncSettingsUI();
        this.handleResize();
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

      // HUD Buttons (blur on activation so Space/Enter gameplay keys never re-trigger HUD icons)
      const blurAfter = (el) => {
        if (el && typeof el.blur === 'function' && document.activeElement === el) el.blur();
      };
      this.dom.btnInteract.addEventListener('click', (e) => {
        e.stopPropagation();
        blurAfter(this.dom.btnInteract);
        this.sound.unlock();
        if (this.state === GAME_STATES.PLAYING) {
          this.triggerButtonFeedback(this.dom.btnInteract);
          this.handleInteractAction();
        }
      });

      if (this.dom.btnAbility) {
        this.dom.btnAbility.addEventListener('click', (e) => {
          e.stopPropagation();
          blurAfter(this.dom.btnAbility);
          this.sound.unlock();
          if (this.state === GAME_STATES.PLAYING) {
            this.triggerButtonFeedback(this.dom.btnAbility);
            this.handleAbilityAction();
          }
        });
      }

      if (this.dom.btnShield) {
        this.dom.btnShield.addEventListener('click', (e) => {
          e.stopPropagation();
          blurAfter(this.dom.btnShield);
          this.sound.unlock();
          if (this.state === GAME_STATES.PLAYING) {
            this.activateProtectionShield();
          }
        });
      }

      this.dom.btnSound.addEventListener('click', () => {
        blurAfter(this.dom.btnSound);
        this.sound.toggleSound();
        this.syncSettingsUI();
        this.triggerButtonFeedback(this.dom.btnSound);
      });

      this.dom.btnTouchToggle.addEventListener('click', () => {
        blurAfter(this.dom.btnTouchToggle);
        this.touchForced = !this.touchForced;
        this.syncSettingsUI();
        this.syncTouchVisibility();
        this.triggerButtonFeedback(this.dom.btnTouchToggle);
      });

      this.dom.btnRestart.addEventListener('click', () => {
        blurAfter(this.dom.btnRestart);
        this.triggerButtonFeedback(this.dom.btnRestart);
        if (this.specialMode) this.startSpecialMode(this.specialMode);
        else this.startChamber(this.activeLevel.id);
      });

      this.dom.btnPause.addEventListener('click', () => {
        blurAfter(this.dom.btnPause);
        this.triggerButtonFeedback(this.dom.btnPause);
        this.togglePause();
      });

      this.dom.btnExit.addEventListener('click', (e) => {
        e.stopPropagation();
        blurAfter(this.dom.btnExit);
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
        if (this.specialMode) this.startSpecialMode(this.specialMode);
        else this.startChamber(this.activeLevel.id);
      });

      const btnPauseSettings = document.getElementById('btn-pause-settings');
      if (btnPauseSettings) {
        btnPauseSettings.addEventListener('click', () => {
          this.triggerButtonFeedback(btnPauseSettings);
          this.settingsReturnState = GAME_STATES.PAUSED;
          this.syncSettingsUI();
          this.setState(GAME_STATES.SETTINGS);
        });
      }

      const btnPauseLevels = document.getElementById('btn-pause-levels');
      btnPauseLevels.addEventListener('click', () => {
        this.triggerButtonFeedback(btnPauseLevels);
        this.stopTimer();
        this.clearTemporaryGameplayState();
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
        if (this.specialMode) this.startSpecialMode(this.specialMode);
        else this.startChamber(this.activeLevel.id);
      });

      this.dom.btnNextLevel.addEventListener('click', () => {
        const nextId = this.activeLevel.id + 1;
        if (nextId <= LEVEL_CONFIGS.length && this.progression.isUnlocked(nextId)) {
          this.triggerButtonFeedback(this.dom.btnNextLevel);
          this.specialMode = null;
          this.specialModeState = null;
          this.startChamber(nextId);
        }
      });

      this.dom.btnPlayAgain.addEventListener('click', () => {
        this.triggerButtonFeedback(this.dom.btnPlayAgain);
        if (this.specialMode) this.startSpecialMode(this.specialMode);
        else this.startChamber(1);
      });

      const btnCompleteLevels = document.getElementById('btn-complete-levels');
      btnCompleteLevels.addEventListener('click', () => {
        this.triggerButtonFeedback(btnCompleteLevels);
        this.clearTemporaryGameplayState();
        this.buildLevelRegistry();
        this.setState(GAME_STATES.LEVEL_SELECT);
      });

      const btnCompleteTitle = document.getElementById('btn-complete-title');
      btnCompleteTitle.addEventListener('click', () => {
        this.triggerButtonFeedback(btnCompleteTitle);
        this.clearTemporaryGameplayState();
        this.buildLevelRegistry();
        this.setState(GAME_STATES.TITLE);
      });

      // Level 6 Route Selection (Route A / Route B / Route C)
      if (this.dom.routeOverlay) {
        const routeBtns = this.dom.routeOverlay.querySelectorAll('.route-choice');
        routeBtns.forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const route = btn.dataset.route;
            this.triggerButtonFeedback(btn);
            this.selectLevel6Route(route);
          });
        });
      }

      // Multi-touch pointer bindings for responsive mobile pad
      const touchButtons = this.dom.touchControls.querySelectorAll('.touch-btn');
      touchButtons.forEach((btn) => {
        const action = btn.dataset.action;
        const setActive = (active, ev) => {
          if (ev) ev.preventDefault();
          this.sound.unlock();
          const pid = ev && ev.pointerId !== undefined ? ev.pointerId : null;
          this.input.setTouchAction(action, active, pid);
          btn.classList.toggle('pressed', this.input.touch[action]);
        };
        btn.addEventListener('pointerdown', (e) => setActive(true, e));
        btn.addEventListener('pointerup', (e) => setActive(false, e));
        btn.addEventListener('pointercancel', (e) => setActive(false, e));
        btn.addEventListener('pointerleave', (e) => {
          if (e.buttons === 0 && e.pointerType !== 'touch') setActive(false, e);
        });
      });
    }

    toggleFullscreenMode() {
      if (!document.fullscreenEnabled) {
        this.syncSettingsUI();
        return;
      }
      try {
        if (!document.fullscreenElement) {
          const target = this.canvasStage || document.documentElement;
          const p = target.requestFullscreen();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          const p = document.exitFullscreen();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (_) {
        // Ignore fullscreen API failures in restricted contexts
      }
    }

    syncSettingsUI() {
      const soundOn = this.sound.soundEnabled;
      const musicOn = this.sound.musicEnabled;
      const soundPct = Math.round(this.sound.soundVolume * 100);
      const musicPct = Math.round(this.sound.musicVolume * 100);
      const fsSupported = Boolean(document.fullscreenEnabled);
      const fsActive = Boolean(document.fullscreenElement);

      // Sync HUD sound & touch buttons
      this.dom.soundIcon.textContent = soundOn ? '♪' : '✕';
      this.dom.btnSound.classList.toggle('active', soundOn);
      this.dom.btnSound.classList.toggle('muted', !soundOn);
      if (this.dom.btnTouchToggle) {
        this.dom.btnTouchToggle.classList.toggle('active', this.touchForced || this.isTouchDevice);
      }

      // Sync Settings switches & sliders
      const updateSwitch = (el, active) => {
        el.classList.toggle('active', active);
        el.setAttribute('aria-checked', String(active));
        const label = el.querySelector('.toggle-label');
        if (label) label.textContent = active ? 'ON' : 'OFF';
      };

      updateSwitch(this.dom.toggleSound, soundOn);
      updateSwitch(this.dom.toggleMusic, musicOn);
      updateSwitch(this.dom.toggleTouchSetting, this.touchForced);

      if (this.dom.sliderSoundVolume) {
        this.dom.sliderSoundVolume.value = String(soundPct);
        this.dom.soundVolumeValue.textContent = `${soundPct}%`;
      }
      if (this.dom.sliderMusicVolume) {
        this.dom.sliderMusicVolume.value = String(musicPct);
        this.dom.musicVolumeValue.textContent = `${musicPct}%`;
      }
      if (this.dom.toggleFullscreen) {
        this.dom.toggleFullscreen.disabled = !fsSupported;
        updateSwitch(this.dom.toggleFullscreen, fsActive);
        if (!fsSupported && this.dom.fullscreenStatusCopy) {
          this.dom.fullscreenStatusCopy.textContent = 'Fullscreen is unavailable in this browser window.';
        }
      }
    }

    observeResize() {
      if (this._resizeBound) return;
      this._resizeBound = true;
      window.addEventListener('resize', () => this.scheduleResize());
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => this.scheduleResize());
        ro.observe(this.canvasStage);
      }
    }

    scheduleResize() {
      if (this._resizeRaf !== null) return;
      this._resizeRaf = requestAnimationFrame(() => {
        this._resizeRaf = null;
        this.handleResize();
      });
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
      if (this.dom.titleProgressBadge) {
        this.dom.titleProgressBadge.textContent = `${this.progression.completedLevels.size} / ${LEVEL_CONFIGS.length} CLEARED`;
      }
      if (this.dom.titleCoinsBadge) {
        this.dom.titleCoinsBadge.textContent = `${this.progression.coins} COINS`;
      }
      for (const lvl of LEVEL_CONFIGS) {
        const unlocked = this.progression.isUnlocked(lvl.id);
        const completed = this.progression.isCompleted(lvl.id);
        const stars = Number(this.progression.starRatings[lvl.id] || 0);
        const diffClass = `diff-${lvl.difficulty.toLowerCase()}`;

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `level-card${unlocked ? '' : ' locked'}${completed ? ' completed' : ''}${lvl.id === this.selectedLevelId ? ' selected' : ''}`;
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
            <span class="level-state-label">${stars ? '★'.repeat(stars) : '☆☆☆'}</span>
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

      const challengeLabels = {
        crystals: `CRYSTALS: ${cfg.crystalTarget}`,
        laser: 'CHALLENGE: LASER & MIRROR',
        laser_avoid: 'CHALLENGE: LASER AVOIDANCE',
        moving_platforms: 'CHALLENGE: MOVING LIFTS',
        crystals_charge: 'CHALLENGE: CRYSTAL CORE',
        memory_sequence: 'CHALLENGE: MEMORY RUNE',
        maze: 'CHALLENGE: LABYRINTH',
        gravity: 'CHALLENGE: GRAVITY FLIP',
        castle_finale: 'CHALLENGE: CITADEL FINALE',
        boss_shadow: 'BOSS ARENA: SHADOW TITAN',
        boss_inferno: 'BOSS ARENA: INFERNO MACHINE',
        boss_overlord: 'FINAL BOSS: AMBER OVERLORD'
      };
      const best = this.progression.getBestTime(cfg.id);
      this.dom.inspMeta.innerHTML = [
        `SECTOR: ${cfg.sector}`,
        `DIFFICULTY: ${cfg.difficulty.toUpperCase()}`,
        `DEPTH: -${cfg.depthMeters}m`,
        challengeLabels[cfg.puzzleType] || `CRYSTALS: ${cfg.crystalTarget}`,
        `BEST TIME: ${best !== null ? formatTime(best) : '--:--'}`
      ]
        .map((txt) => `<span class="meta-chip">${txt}</span>`)
        .join('');

      const canLaunch = unlocked && cfg.implemented;
      this.dom.btnLaunchSelected.disabled = !canLaunch;
      if (!unlocked) {
        this.dom.btnLaunchSelected.textContent = `LOCKED (${cfg.code})`;
      } else if (!cfg.implemented) {
        this.dom.btnLaunchSelected.textContent = `${cfg.code} (PHASE 3+)`;
      } else if (completed) {
        this.dom.btnLaunchSelected.textContent = `REPLAY LEVEL ${String(cfg.id).padStart(2, '0')}`;
      } else {
        this.dom.btnLaunchSelected.textContent = `ENTER LEVEL ${String(cfg.id).padStart(2, '0')}`;
      }

      this.renderLevelPreview(cfg, unlocked);
    }

    renderLevelPreview(cfg, unlocked) {
      const canvas = this.dom.inspPreview;
      if (!canvas) return;
      const pctx = canvas.getContext('2d');
      const pw = canvas.width;
      const ph = canvas.height;
      const sx = pw / CONFIG.LOGICAL_WIDTH;
      const sy = ph / CONFIG.LOGICAL_HEIGHT;

      pctx.clearRect(0, 0, pw, ph);
      const bg = pctx.createLinearGradient(0, 0, 0, ph);
      if (cfg.theme === 'castle') {
        bg.addColorStop(0, '#2a1d24');
        bg.addColorStop(1, '#090609');
      } else if (cfg.theme === 'gravity') {
        bg.addColorStop(0, '#14232e');
        bg.addColorStop(1, '#060a0e');
      } else {
        bg.addColorStop(0, '#24150a');
        bg.addColorStop(1, '#080503');
      }
      pctx.fillStyle = bg;
      pctx.fillRect(0, 0, pw, ph);

      // Platforms
      for (const plat of cfg.platforms) {
        pctx.fillStyle = plat.optical ? '#926d27' : '#4a3829';
        pctx.fillRect(plat.x * sx, plat.y * sy, Math.max(2, plat.w * sx), Math.max(2, plat.h * sy));
      }

      // Moving lifts
      if (cfg.movingPlatforms) {
        pctx.fillStyle = '#d97706';
        for (const mp of cfg.movingPlatforms) {
          pctx.fillRect(mp.x * sx, mp.y * sy, Math.max(4, mp.w * sx), Math.max(2, mp.h * sy));
        }
      }

      // Hazards
      if (cfg.hazards) {
        pctx.fillStyle = 'rgba(239, 68, 68, 0.75)';
        for (const hz of cfg.hazards) {
          pctx.fillRect(hz.x * sx, hz.y * sy, Math.max(3, hz.w * sx), Math.max(2, hz.h * sy));
        }
      }
      if (cfg.hazardLasers) {
        pctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
        pctx.lineWidth = 1.5;
        for (const bl of cfg.hazardLasers) {
          pctx.beginPath();
          pctx.moveTo(bl.x1 * sx, bl.y1 * sy);
          pctx.lineTo(bl.x2 * sx, bl.y2 * sy);
          pctx.stroke();
        }
      }

      // Crystals / Maze keys / Memory pillars / Mirrors
      pctx.fillStyle = '#ffd166';
      for (const c of cfg.crystals) {
        pctx.beginPath();
        pctx.arc(c.x * sx, (c.inverted ? c.y + 18 : c.y - 18) * sy, 3, 0, Math.PI * 2);
        pctx.fill();
      }
      if (cfg.mazeKeys) {
        pctx.fillStyle = '#f59e0b';
        for (const k of cfg.mazeKeys) {
          pctx.fillRect(k.x * sx - 2, (k.y - 20) * sy, 5, 5);
        }
      }
      if (cfg.memoryPuzzle) {
        for (const pil of cfg.memoryPuzzle.pillars) {
          pctx.fillStyle = pil.color;
          pctx.fillRect(pil.x * sx, (pil.y - pil.h) * sy, Math.max(4, pil.w * sx), pil.h * sy);
        }
      }
      if (cfg.laserPuzzle) {
        pctx.fillStyle = '#93c5fd';
        for (const m of cfg.laserPuzzle.mirrors) {
          pctx.fillRect(m.x * sx, (m.y - m.h) * sy, Math.max(3, m.w * sx), m.h * sy);
        }
      }
      if (cfg.sentinels) {
        pctx.fillStyle = '#ef4444';
        for (const s of cfg.sentinels) {
          pctx.fillRect(s.x * sx, (s.y - s.h) * sy, 5, 7);
        }
      }

      // Door & Exit Gate
      if (cfg.door) {
        pctx.fillStyle = '#c96408';
        pctx.fillRect(cfg.door.x * sx, (cfg.door.y - cfg.door.h) * sy, 4, cfg.door.h * sy);
      }
      pctx.fillStyle = '#52d18a';
      pctx.fillRect(cfg.gate.x * sx - 3, (cfg.gate.y - 48) * sy, 6, 48 * sy);

      if (!unlocked) {
        pctx.fillStyle = 'rgba(8, 6, 5, 0.56)';
        pctx.fillRect(0, 0, pw, ph);
        pctx.fillStyle = '#c2ae94';
        pctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
        pctx.textAlign = 'center';
        pctx.textBaseline = 'middle';
        pctx.fillText('LOCKED', pw / 2, ph / 2);
      }
    }

    loadChamber(levelConfig) {
      this.stopTimer();
      this.stopLoop();
      this.survivalShieldTimer = 0;
      this.shieldPowerTimer = 0;
      this.speedPowerTimer = 0;
      this.extraJumpPowerTimer = 0;
      this.damageProtection = 0;
      this.chamberFadeTimer = 0.28;
      this.damageFlashTimer = 0;
      this.rewardFlashTimer = 0;
      this.cameraShakeTimer = 0;
      this.floatingTexts = [];
      this.robotStuckTimer = 0;
      this.timeoutTriggered = false;
      this.activeLevel = levelConfig;
      this.sound.playEnvironmentAmbience(levelConfig.id);
      this.environmentState = {
        type: levelConfig.environment ? levelConfig.environment.type : null,
        clock: 0,
        active: false,
        windDirection: levelConfig.environment && levelConfig.environment.direction ? levelConfig.environment.direction : 1,
        waterY: levelConfig.environment && levelConfig.environment.maxY ? levelConfig.environment.maxY : 560,
        floatingObject: levelConfig.environment && levelConfig.environment.floatingObject ? { ...levelConfig.environment.floatingObject } : null,
        warning: false,
        quake: false
      };
      this.countdownRemaining = this.specialMode
        ? (levelConfig.targetCompletionSeconds || levelConfig.parTimeSeconds || null)
        : (levelConfig.timeLimitSeconds || Math.max(105, Math.round((levelConfig.parTimeSeconds || 90) * 1.75)));
      this.environmentSwitch = levelConfig.environmentSwitch ? { ...levelConfig.environmentSwitch, active: false } : null;
      this.cavern.bakeChamberStatic(levelConfig);
      this.crystals = levelConfig.crystals.map((c) => ({
        ...c,
        collected: false
      }));
      this.worldCoins = (levelConfig.worldCoins || []).map((c) => ({ ...c, collected: false }));
      if (!this.specialMode && this.worldCoins.length === 0) {
        const xs = [260, 640, 980];
        this.worldCoins = xs.map((x, i) => ({
          id: `L${levelConfig.id}-C${i + 1}`,
          x,
          y: levelConfig.crystals[0] ? levelConfig.crystals[0].y || 520 : 520,
          value: 10,
          collected: false
        }));
      }
      if (!this.specialMode) {
        for (const coin of this.worldCoins) {
          coin.collected = this.progression.collectedWorldCoins.has(`${levelConfig.id}:${coin.id}`);
        }
      }
      this.powerUps = Array.isArray(levelConfig.powerUps)
        ? levelConfig.powerUps.map((pu) => ({ ...pu, active: false }))
        : [
            { id: `PU${levelConfig.id}-shield`, type: 'shield', x: 520, y: 620, active: false, duration: 8 },
            { id: `PU${levelConfig.id}-speed`, type: 'speed', x: 720, y: 620, active: false, duration: 7 },
            { id: `PU${levelConfig.id}-jump`, type: 'jump', x: 920, y: 620, active: false, duration: 10 }
          ];
      this.caveExit = levelConfig.caveExit ? { ...levelConfig.caveExit, open: false } : null;
      this.elevators = (levelConfig.elevators || []).map((e) => ({ ...e, active: false, vy: 0 }));
      this.underwaterZone = levelConfig.underwaterZone ? { ...levelConfig.underwaterZone } : null;
      this.droneState = { cooldown: 0, active: 0, x: levelConfig.spawn.x - 30, y: levelConfig.spawn.y - 80 };
      this.collectionEffects = [];
      this.crystalToastTimer = 0;
      this.blocks = (levelConfig.blocks || []).map((b) => ({
        id: b.id,
        x: b.x,
        y: b.y - b.h,
        w: b.w,
        h: b.h,
        vy: 0,
        gravityLinked: Boolean(b.gravityLinked)
      }));
      this.movingPlatforms = (levelConfig.movingPlatforms || []).map((mp) => ({
        ...mp,
        dx: 0,
        dy: 0,
        isMoving: true
      }));
      this.energyCore = levelConfig.energyCore ? { ...levelConfig.energyCore, held: false, placed: false } : null;
      this.hiddenPassage = levelConfig.hiddenPassage ? { ...levelConfig.hiddenPassage, revealed: false } : null;
      this.cloneMechanism = levelConfig.cloneMechanism ? { ...levelConfig.cloneMechanism, active: false } : null;
      this.cloneCharacter = null;
      this.magneticPolarityZones = (levelConfig.magneticPolarityZones || []).map((z) => ({ ...z }));
      this.playerPolarity = 1;
      this.movingWall = levelConfig.movingWall ? { ...levelConfig.movingWall, open: false } : null;
      this.pressurePlates = (levelConfig.pressurePlates || []).map((p) => ({ ...p, active: false }));
      this.pressurePlateStep = 0;
      this.hazardLasers = (levelConfig.hazardLasers || []).map((b) => ({
        ...b,
        active: b.cycle === 0,
        warning: false,
        disabled: false
      }));
      this.hazards = (levelConfig.hazards || []).map((h) => ({ ...h }));
      this.overrideTerminal = levelConfig.overrideTerminal
        ? { ...levelConfig.overrideTerminal, active: false }
        : null;
      this.energyPedestal = levelConfig.energyPedestal
        ? { ...levelConfig.energyPedestal, charged: false }
        : null;
      if (levelConfig.memoryPuzzle) {
        const mp = levelConfig.memoryPuzzle;
        this.memoryState = {
          replaySwitch: { ...mp.replaySwitch },
          pillars: mp.pillars.map((p) => ({ ...p })),
          rounds: mp.rounds,
          roundIndex: 0,
          stepIndex: 0,
          isPlayingSeq: true,
          seqCursor: 0,
          seqTimer: 0.35,
          litPillarId: -1,
          flashTimer: 0,
          wrongPillarId: -1,
          wrongTimer: 0,
          solved: false
        };
      } else {
        this.memoryState = null;
      }
      this.mazeKeys = (levelConfig.mazeKeys || []).map((k) => ({ ...k, collected: false }));
      this.energyNodes = (levelConfig.energyNodes || []).map((n) => ({ ...n, active: false }));
      this.phaseBarriers = (levelConfig.phaseBarriers || []).map((pb) => ({ ...pb, unlocked: false }));
      this.mazeSwitches = (levelConfig.mazeSwitches || []).map((s) => ({ ...s, active: false }));
      this.mazeLevers = (levelConfig.mazeLevers || []).map((l) => ({ ...l, active: false }));
      this.mazeGate = levelConfig.mazeGate
        ? { ...levelConfig.mazeGate, isOpen: false, isPassable: false, openProgress: 0 }
        : null;
      this.polarityPylons = (levelConfig.polarityPylons || []).map((p) => ({ ...p, triggered: false }));
      this.polarityBridge = levelConfig.polarityBridge ? { ...levelConfig.polarityBridge } : null;
      this.polarityBridgeActive = false;
      this.castleGate = levelConfig.castleGate
        ? { ...levelConfig.castleGate, isOpen: false, isPassable: false, openProgress: 0 }
        : null;
      this.timedGates = (levelConfig.timedGates || []).map((tg) => ({
        ...tg,
        isOpen: (tg.phase || 0) < tg.openTime,
        openProgress: (tg.phase || 0) < tg.openTime ? 1 : 0
      }));
      this.energyBarriers = (levelConfig.energyBarriers || []).map((eb) => ({
        ...eb,
        unlocked: false
      }));
      this.gearUnits = (levelConfig.gearUnits || []).map((gu) => ({
        ...gu,
        engaged: false
      }));
      this.gearBridges = (levelConfig.gearBridges || []).map((gb) => ({
        ...gb,
        extended: Boolean(gb.extended),
        progress: gb.extended ? 1 : 0
      }));
      this.gearGate = levelConfig.gearGate
        ? { ...levelConfig.gearGate, isOpen: false, isPassable: false, openProgress: 0 }
        : null;
      if (levelConfig.ringPuzzle) {
        const rp = levelConfig.ringPuzzle;
        this.ringPuzzle = {
          cx: rp.cx,
          cy: rp.cy,
          solved: false,
          rings: rp.rings.map((r) => ({ ...r, animDeg: r.angleDeg }))
        };
      } else {
        this.ringPuzzle = null;
      }
      this.visionPlatforms = (levelConfig.visionPlatforms || []).map((vp) => ({ ...vp }));
      this.memoryVisionTimer = 0;
      this.abilityEffects = [];
      this.abilityCooldown = 0;
      this.abilityMaxCooldown = 1.0;
      this.shieldMaxDuration = levelConfig.id === 5 ? 2.4 : 1.8;
      this.sentinels = (levelConfig.sentinels || []).map((s) => ({
        ...s,
        type: s.type || 'patrol',
        homeX: typeof s.homeX === 'number' ? s.homeX : s.x,
        chaseSpeed: s.chaseSpeed || (s.speed || 75) * 1.45,
        detectRange: s.detectRange || 165,
        maxHp: s.maxHp || 1,
        hp: typeof s.hp === 'number' ? s.hp : s.maxHp || 1,
        stunTimer: 0,
        hitTimer: 0,
        pauseTimer: 0,
        alertDelay: 0,
        alerted: false,
        defeated: false,
        defeatTimer: 0,
        shielded: s.type === 'guardian',
        shieldTimer: 0,
        pinLockTimer: 0,
        attackTimer: s.type === 'guardian' ? 2.4 : 0,
        warningTimer: 0,
        activeAttack: null,
        activeTimer: 0,
        warningPattern: null,
        lastPattern: -1,
        blinkTargetX: null,
        stage: 1
      }));
      this.hazardClock = 0;

      if (levelConfig.laserPuzzle) {
        const lp = levelConfig.laserPuzzle;
        this.laserEmitter = { ...lp.emitter };
        this.laserReceiver = { ...lp.receiver, activated: false };
        this.mirrors = lp.mirrors.map((m) => ({
          ...m,
          angleMode: m.angleMode || '|',
          beingPushed: false
        }));
      } else {
        this.laserEmitter = null;
        this.laserReceiver = null;
        this.mirrors = [];
      }
      this.laserSegments = [];
      this.laserSolved = false;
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
      this.level6RouteSelected = null;
      this.routeSelectionOpen = false;
      if (this.dom.routeOverlay) {
        this.dom.routeOverlay.classList.add('hidden');
        this.dom.routeOverlay.querySelectorAll('.route-choice').forEach((b) => b.classList.remove('selected'));
      }
      this.player.reset(levelConfig.spawn);
      if (levelConfig.id === 11) this.showTemporaryBanner('CHAPTER I: The Shadow Titan guards the Eclipse Depths!', 3);
      if (levelConfig.id === 12) this.showTemporaryBanner('CHAPTER II: The Inferno Machine awaits in the crucible!', 3);
      if (levelConfig.id === 13) this.showTemporaryBanner('FINAL CHAPTER: Defeat the Amber Overlord and restore the Fortress!', 3.5);
      this.hearts = this.progression.ownedUpgrades.has('heart') ? 4 : 3;
      this.maxHearts = this.hearts;
      this.damageProtection = 0;
      this.checkpointSpawn = levelConfig.spawn;
      this.shieldPowerTimer = 0;
      this.speedPowerTimer = 0;
      this.extraJumpPowerTimer = 0;
      this.player.outfitId = this.progression.equippedOutfit || 'outfit-default';
      this.player.characterStyle = this.progression.equippedCharacter || 'original';
      this.player.hairId = this.progression.equippedHairstyle || null;
      this.player.accessoryId = this.progression.equippedAccessory || null;
      this.robotStuckTimer = 0;
      this.robotLastHintX = this.player.centerX;
      this.resetTimer();
      this.dom.puzzleBanner.textContent = '';
      this.dom.puzzleBanner.classList.add('hidden');
      this.dom.solenoidInstruction.classList.add('hidden');
      const abilityLabel = levelConfig.abilityName || 'ABILITY (Shift)';
      if (this.dom.btnAbility) {
        this.dom.btnAbility.classList.remove('hidden');
        if (this.dom.btnAbilityText) {
          this.dom.btnAbilityText.textContent = abilityLabel;
        }
      }
      if (this.dom.touchAbility) {
        this.dom.touchAbility.classList.remove('hidden');
      }
      this.updateLaserPuzzle(false);
      this.updateHUD();
      this.render();
    }

    clearTemporaryGameplayState() {
      this.stopTimer();
      this.crystals = [];
      this.collectionEffects = [];
      this.crystalToastTimer = 0;
      this.blocks = [];
      this.mirrors = [];
      this.movingPlatforms = [];
      this.hazardLasers = [];
      this.hazards = [];
      this.overrideTerminal = null;
      this.energyPedestal = null;
      this.memoryState = null;
      this.mazeKeys = [];
      this.energyNodes = [];
      this.phaseBarriers = [];
      this.mazeSwitches = [];
      this.mazeLevers = [];
      this.mazeGate = null;
      this.polarityPylons = [];
      this.polarityBridge = null;
      this.polarityBridgeActive = false;
      this.castleGate = null;
      this.timedGates = [];
      this.energyBarriers = [];
      this.gearUnits = [];
      this.gearBridges = [];
      this.gearGate = null;
      this.ringPuzzle = null;
      this.visionPlatforms = [];
      this.memoryVisionTimer = 0;
      this.abilityEffects = [];
      this.abilityCooldown = 0;
      this.sentinels = [];
      this.hazardClock = 0;
      if (this.dom.btnAbility) this.dom.btnAbility.classList.add('hidden');
      if (this.dom.touchAbility) this.dom.touchAbility.classList.add('hidden');
      this.laserEmitter = null;
      this.laserReceiver = null;
      this.laserSegments = [];
      this.laserSolved = false;
      this.door = null;
      this.solenoidDevice = null;
      this.powerSwitch = null;
      this.puzzleSolved = false;
      this.specialMode = null;
      this.specialModeState = null;
      this.survivalShieldTimer = 0;
      this.shieldPowerTimer = 0;
      this.speedPowerTimer = 0;
      this.extraJumpPowerTimer = 0;
      this.damageProtection = 0;
      this.level6RouteSelected = null;
      this.routeSelectionOpen = false;
      if (this.dom.routeOverlay) this.dom.routeOverlay.classList.add('hidden');
      this.player.gravityDir = 1;
      this.elapsedSeconds = 0;
      this.dom.puzzleBanner.textContent = '';
      this.dom.puzzleBanner.classList.add('hidden');
      this.dom.promptBanner.classList.add('hidden');
      this.dom.solenoidInstruction.classList.add('hidden');
      this.input.clearAllInputs();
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
      this.stopTimer();
      this.progression.save();
      this.stopLoop();
      this.clearTemporaryGameplayState();
      this.buildLevelRegistry();
      this.setState(GAME_STATES.TITLE);
    }

    startTimer() {
      this.stopTimer();
      if (this.state !== GAME_STATES.PLAYING || this.routeSelectionOpen) return;
      this.timerIntervalId = setInterval(() => {
        if (this.state === GAME_STATES.PLAYING && !this.routeSelectionOpen) {
          this.elapsedSeconds = Math.max(0, this.elapsedSeconds + 1);
          this.updateTimerDisplay();
        }
      }, 1000);
    }

    stopTimer() {
      if (this.timerIntervalId !== null) {
        clearInterval(this.timerIntervalId);
        this.timerIntervalId = null;
      }
    }

    resetTimer() {
      this.stopTimer();
      this.elapsedSeconds = 0;
      this.updateTimerDisplay();
    }

    updateTimerDisplay() {
      if (this.dom && this.dom.hudTimer) {
        const elapsed = Math.max(0, this.elapsedSeconds || 0);
        if (this.countdownRemaining !== null) {
          const rem = Math.max(0, Math.ceil(this.countdownRemaining));
          this.dom.hudTimer.textContent = `${formatTime(elapsed)} / ${formatTime(rem)}`;
          this.dom.hudTimer.style.color = rem <= 15 ? '#fca5a5' : '';
        } else {
          this.dom.hudTimer.textContent = formatTime(elapsed);
          this.dom.hudTimer.style.color = '';
        }
      }
    }

    startChamber(levelId) {
      const cfg = LEVEL_CONFIGS.find((l) => l.id === levelId && l.implemented);
      if (!cfg || !this.progression.isUnlocked(cfg.id)) return;
      this.specialMode = null;
      this.specialModeState = null;
      this.loadChamber(cfg);
      if (cfg.id === 6 && this.dom.routeOverlay) {
        this.routeSelectionOpen = true;
      }
      this.setState(GAME_STATES.PLAYING);
    }

    openRouteSelection() {
      if (!this.dom.routeOverlay || !this.activeLevel || this.activeLevel.id !== 6) return;
      this.routeSelectionOpen = true;
      this.setState(GAME_STATES.PLAYING);
    }

    selectLevel6Route(route) {
      const normalized = route === 'A' || route === 'B' || route === 'C' ? route : 'A';
      this.level6RouteSelected = normalized;
      this.routeSelectionOpen = false;
      if (this.dom.routeOverlay) {
        this.dom.routeOverlay.querySelectorAll('.route-choice').forEach((btn) => {
          btn.classList.toggle('selected', btn.dataset.route === normalized);
        });
        this.dom.routeOverlay.classList.add('hidden');
      }
      this.movingPlatforms = this.movingPlatforms.filter((mp) => !String(mp.id).startsWith('L6_ROUTE_'));
      if (this.activeLevel && this.activeLevel.id === 6) {
        if (normalized === 'A') {
          this.movingPlatforms.push({
            id: 'L6_ROUTE_A',
            x: 645,
            y: 530,
            w: 120,
            h: 22,
            axis: 'x',
            min: 620,
            max: 775,
            speed: 78,
            dir: 1,
            dx: 0,
            dy: 0,
            isMoving: true
          });
          this.showTemporaryBanner('Route A Activated: Lift Bridge Deployed!', 2.0);
        } else if (normalized === 'B') {
          this.movingPlatforms.push({
            id: 'L6_ROUTE_B',
            x: 295,
            y: 528,
            w: 120,
            h: 22,
            axis: 'y',
            min: 430,
            max: 540,
            speed: 70,
            dir: 1,
            dx: 0,
            dy: 0,
            isMoving: true
          });
          this.showTemporaryBanner('Route B Activated: Node Relay Elevator Online!', 2.0);
        } else {
          this.movingPlatforms.push({
            id: 'L6_ROUTE_C',
            x: 350,
            y: 410,
            w: 120,
            h: 22,
            axis: 'x',
            min: 340,
            max: 455,
            speed: 85,
            dir: 1,
            dx: 0,
            dy: 0,
            isMoving: true
          });
          for (const bot of this.sentinels) {
            if (bot.type === 'guardian') {
              bot.shielded = false;
              bot.pinLockTimer = Math.max(bot.pinLockTimer || 0, 4.0);
            }
          }
          this.showTemporaryBanner('Route C Activated: Guardian Shortcut Deployed!', 2.0);
        }
      }
      if (this.state === GAME_STATES.PLAYING) {
        this.startLoop();
        this.startTimer();
        this.render();
      }
    }

    renderSpecialModes() {
      const p = this.progression;
      const modes = [
        ['time', 150, 'best'],
        ['survival', 150, 'survived'],
        ['treasure', 300, 'best'],
        ['boss-rush', 500, 'best']
      ];
      for (const [id, baseReward, kind] of modes) {
        const metaEl = document.getElementById(`mode-meta-${id}`);
        if (!metaEl) continue;
        const rec = p.modeRecords[id];
        const claimed = p.modeRewards.has(id);
        const bestTxt = rec && rec.bestTime !== null
          ? (kind === 'survived' ? `${Math.floor(rec.bestTime)}s` : formatTime(rec.bestTime))
          : '--:--';
        const clears = rec ? Number(rec.completions || 0) : 0;
        metaEl.textContent = `Reward: ${claimed ? `+${baseReward}c Claimed` : `+${baseReward}c First Clear`} • Best: ${bestTxt} • Clears: ${clears}`;
      }
    }

    startSpecialMode(mode) {
      this.specialMode = mode;
      const modeConfigs = {
        time: {
          id: 5,
          cacheKey: 'special-time',
          code: 'TIME',
          name: 'Time Challenge',
          theme: 'amber',
          puzzleType: 'special',
          crystalTarget: 3,
          abilityName: 'ENERGY SHIELD (Shift)',
          parTimeSeconds: 60,
          platforms: [
            { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
            { x: 240, y: 510, w: 150, h: 24, style: 'ledge', pillar: true },
            { x: 545, y: 390, w: 175, h: 24, style: 'ledge', pillar: true },
            { x: 890, y: 470, w: 185, h: 24, style: 'ledge', pillar: true }
          ],
          movingPlatforms: [
            { id: 'M_TIME1', x: 400, y: 460, w: 110, h: 22, axis: 'x', min: 395, max: 525, speed: 95, dir: 1 }
          ],
          crystals: [
            { id: 'TIME1', x: 315, y: 510, scale: 1 },
            { id: 'TIME2', x: 632, y: 390, scale: 1 },
            { id: 'TIME3', x: 982, y: 470, scale: 1 }
          ],
          sentinels: [
            { id: 'E_TIME1', type: 'patrol', label: 'Chrono Drone', x: 560, y: 390, w: 30, h: 40, minX: 548, maxX: 716, speed: 78, dir: 1 }
          ],
          powerUps: [
            { id: 'PU_TIME_SPD', type: 'speed', x: 205, y: 620, duration: 10 },
            { id: 'PU_TIME_JMP', type: 'jump', x: 475, y: 620, duration: 10 }
          ],
          banner: 'TIME CHALLENGE: Grab Speed/Jump orbs & claim all 3 crystals in 60s!'
        },
        survival: {
          id: 6,
          cacheKey: 'special-survival',
          code: 'SURV',
          name: 'Survival Challenge',
          theme: 'cavern',
          puzzleType: 'special',
          crystalTarget: 0,
          abilityName: 'SURVIVAL PULSE (Shift)',
          parTimeSeconds: 60,
          platforms: [
            { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
            { x: 250, y: 500, w: 165, h: 24, style: 'ledge', pillar: true },
            { x: 545, y: 420, w: 190, h: 24, style: 'ledge', pillar: true },
            { x: 875, y: 500, w: 165, h: 24, style: 'ledge', pillar: true }
          ],
          sentinels: [
            { id: 'SUR1', type: 'guard', label: 'Hunter', x: 520, homeX: 520, y: 620, w: 34, h: 44, minX: 250, maxX: 980, speed: 76, chaseSpeed: 118, detectRange: 190, dir: 1 },
            { id: 'SUR2', type: 'patrol', label: 'Drone', x: 860, y: 620, w: 32, h: 42, minX: 600, maxX: 1120, speed: 96, dir: -1 }
          ],
          powerUps: [
            { id: 'PU_SUR_SHD', type: 'shield', x: 640, y: 420, duration: 8 }
          ],
          banner: 'SURVIVAL WAVE 1/3: Evade Hunter & Drone for 60s!'
        },
        treasure: {
          id: 10,
          cacheKey: 'special-treasure',
          code: 'HUNT',
          name: 'Treasure Hunt',
          theme: 'castle',
          puzzleType: 'special',
          crystalTarget: 0,
          abilityName: 'TREASURE SCAN (Shift)',
          parTimeSeconds: 90,
          platforms: [
            { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
            { x: 220, y: 520, w: 160, h: 24, style: 'ledge', pillar: true },
            { x: 470, y: 430, w: 195, h: 24, style: 'ledge', pillar: true },
            { x: 830, y: 470, w: 205, h: 24, style: 'ledge', pillar: true },
            { x: 1050, y: 390, w: 155, h: 24, style: 'ledge', pillar: true }
          ],
          movingPlatforms: [
            { id: 'M_TR_LIFT', x: 720, y: 540, w: 88, h: 22, axis: 'y', min: 430, max: 585, speed: 85, dir: -1 }
          ],
          worldCoins: [
            { id: 'TR1', x: 295, y: 520, value: 25 },
            { id: 'TR2', x: 565, y: 430, value: 25 },
            { id: 'TR3', x: 640, y: 620, value: 25 },
            { id: 'TR4', x: 930, y: 470, value: 35, hidden: true },
            { id: 'TR5', x: 1060, y: 620, value: 25 },
            { id: 'TR6', x: 1128, y: 390, value: 45, hidden: true }
          ],
          sentinels: [
            { id: 'TR_GUARD', type: 'patrol', label: 'Vault Watcher', x: 845, y: 470, w: 32, h: 42, minX: 835, maxX: 1030, speed: 68, dir: 1 }
          ],
          powerUps: [
            { id: 'PU_TR_MAG', type: 'speed', x: 190, y: 620, duration: 10 }
          ],
          banner: 'TREASURE HUNT: Explore ledges & lifts to find all 6 Ancient Relics!'
        },
        'boss-rush': {
          id: 11,
          cacheKey: 'special-boss-rush',
          code: 'RUSH',
          name: 'Boss Rush',
          theme: 'castle',
          puzzleType: 'special-boss-rush',
          crystalTarget: 0,
          abilityName: 'GAUNTLET PULSE (Shift)',
          parTimeSeconds: 180,
          platforms: [
            { x: 0, y: 620, w: 1280, h: 100, style: 'bedrock' },
            { x: 270, y: 500, w: 155, h: 24, style: 'ledge', pillar: true },
            { x: 560, y: 430, w: 165, h: 24, style: 'ledge', pillar: true },
            { x: 860, y: 500, w: 155, h: 24, style: 'ledge', pillar: true }
          ],
          sentinels: LEVEL_CONFIGS.find((l) => l.id === 11).sentinels.map((bot) => ({ ...bot })),
          powerUps: [
            { id: 'PU_BR_SHD', type: 'shield', x: 345, y: 500, duration: 8 },
            { id: 'PU_BR_SPD', type: 'speed', x: 935, y: 500, duration: 8 }
          ],
          banner: 'BOSS RUSH 1/3: Shadow Titan! Press F/Shift to Expose, then Stomp!'
        }
      };
      const cfg = modeConfigs[mode] || modeConfigs.time;
      const common = {
        id: cfg.id,
        cacheKey: cfg.cacheKey,
        code: cfg.code,
        name: cfg.name,
        theme: cfg.theme,
        puzzleType: cfg.puzzleType,
        crystalTarget: cfg.crystalTarget,
        implemented: true,
        abilityName: cfg.abilityName,
        spawn: { x: 120, y: 620 },
        gate: { x: 1180, y: 620 },
        door: { x: 1080, y: 620, w: 28, h: 112 },
        platforms: cfg.platforms,
        movingPlatforms: cfg.movingPlatforms || [],
        blocks: [],
        crystals: cfg.crystals || [],
        worldCoins: cfg.worldCoins || [],
        sentinels: cfg.sentinels || [],
        powerUps: cfg.powerUps || [],
        gears: [],
        solenoids: [],
        pistons: [],
        lanterns: [],
        conduits: [],
        hazards: [],
        parTimeSeconds: cfg.parTimeSeconds
      };
      this.specialModeState = {
        remaining: cfg.parTimeSeconds,
        survived: 0,
        wave: 1,
        bossIndex: 11,
        complete: false
      };
      this.loadChamber(common);
      this.setState(GAME_STATES.PLAYING);
      this.showTemporaryBanner(cfg.banner, 2.5);
    }

    updateSpecialMode(dt) {
      if (!this.specialMode || !this.specialModeState || this.specialModeState.complete) return;
      const state = this.specialModeState;
      if (this.specialMode !== 'survival') {
        state.remaining = Math.max(0, state.remaining - dt);
        this.countdownRemaining = state.remaining;
        if (state.remaining <= 0 && !this.timeoutTriggered) {
          state.remaining = 0;
          state.complete = true;
          this.countdownRemaining = 0;
          this.updateTimerDisplay();
          this.triggerGameOver('Special Challenge Time Expired!');
          return;
        }
      } else {
        state.survived += dt;
        this.countdownRemaining = Math.max(0, 60 - state.survived);
        if (state.wave === 1 && state.survived >= 20) {
          state.wave = 2;
          for (const bot of this.sentinels) {
            bot.speed = Math.round((bot.speed || 75) * 1.15);
            if (bot.chaseSpeed) bot.chaseSpeed = Math.round(bot.chaseSpeed * 1.15);
          }
          this.sentinels.push({
            id: 'SUR3',
            type: 'patrol',
            label: 'Sky Sentry',
            x: 560,
            y: 420,
            w: 30,
            h: 40,
            minX: 548,
            maxX: 730,
            speed: 88,
            dir: 1,
            hitTimer: 0,
            stunTimer: 0,
            pauseTimer: 0
          });
          this.powerUps.push({ id: 'PU_SUR_SPD', type: 'speed', x: 330, y: 500, active: false, duration: 8 });
          this.sound.playAlert ? this.sound.playAlert() : this.sound.playAbilityPulse();
          this.showTemporaryBanner('WAVE 2/3 — Sky Sentry Joined & Speed Boost Dropped!', 2.4);
        } else if (state.wave === 2 && state.survived >= 40) {
          state.wave = 3;
          this.hazardLasers.push({
            x1: 590,
            y1: 420,
            x2: 590,
            y2: 620,
            cycle: 4.0,
            onTime: 1.7,
            phase: 0.4,
            active: false,
            warning: false
          });
          this.powerUps.push({ id: 'PU_SUR_SHD2', type: 'shield', x: 955, y: 500, active: false, duration: 8 });
          this.sound.playAbilityPulse();
          this.showTemporaryBanner('FINAL WAVE 3/3 — Sweeping Core Laser Active! Hold 20s!', 2.5);
        }
        if (state.survived >= 60) {
          state.survived = 60;
          this.countdownRemaining = 0;
          this.specialModeState.complete = true;
          this.completeSpecialMode(true);
          return;
        }
      }
      if (this.specialMode === 'time' && this.collectedCount >= this.activeLevel.crystalTarget) {
        this.specialModeState.complete = true;
        this.completeSpecialMode(true);
      } else if (this.specialMode === 'treasure' &&
        this.worldCoins.length > 0 &&
        this.worldCoins.every((coin) => coin.collected)) {
        this.specialModeState.complete = true;
        this.completeSpecialMode(true);
      } else if (this.specialMode === 'boss-rush') {
        const alive = this.sentinels.filter((bot) => bot.type === 'guardian' && !bot.defeated);
        if (alive.length === 0) {
          if (state.bossIndex >= 13) {
            this.specialModeState.complete = true;
            this.completeSpecialMode(true);
          } else {
            state.bossIndex += 1;
            const next = LEVEL_CONFIGS.find((l) => l.id === state.bossIndex);
            if (next) {
              const maxH = this.maxHearts || 3;
              const healed = this.hearts < maxH;
              if (healed) this.hearts = Math.min(maxH, this.hearts + 1);
              this.abilityCooldown = 0;
              this.powerUps.push({
                id: `PU_BR_${state.bossIndex}`,
                type: state.bossIndex === 12 ? 'shield' : 'speed',
                x: 640,
                y: 430,
                active: false,
                duration: 8
              });
              this.sentinels = next.sentinels.map((bot) => ({
                ...bot,
                homeX: bot.homeX || bot.x,
                hp: bot.hp,
                maxHp: bot.maxHp,
                defeated: false,
                hitTimer: 0,
                stunTimer: 0,
                pauseTimer: 0,
                alertDelay: 0,
                shielded: true,
                shieldTimer: 0,
                pinLockTimer: 0,
                attackTimer: 2.2,
                warningTimer: 0,
                activeAttack: null,
                activeTimer: 0,
                warningPattern: null,
                lastPattern: -1,
                blinkTargetX: null,
                stage: 1
              }));
              this.sound.playCoreCharge();
              this.showTemporaryBanner(
                `Boss ${state.bossIndex - 10}/3: ${next.name} incoming!${healed ? ' (+1 ♥ Recovered)' : ''}`,
                2.5
              );
            }
          }
        }
      }
    }

    completeSpecialMode(success) {
      if (!success || this.state === GAME_STATES.GAME_OVER) return;
      this.timeoutTriggered = true;
      this.stopTimer();
      this.stopLoop();
      this.sound.playVictory();
      const mode = this.specialMode;
      const recordKey = mode;
      const state = this.specialModeState;
      const timeUsed = mode === 'survival'
        ? Math.min(60, Math.round(state.survived || 60))
        : Math.max(0, (this.activeLevel.parTimeSeconds || 90) - state.remaining);
      const current = this.progression.modeRecords[recordKey];
      const record = current || { bestTime: null, completions: 0 };
      record.completions = (record.completions || 0) + 1;
      if (mode !== 'survival' && (record.bestTime === null || timeUsed < record.bestTime)) {
        record.bestTime = timeUsed;
      }
      if (mode === 'survival' && (!record.bestTime || state.survived > record.bestTime)) {
        record.bestTime = state.survived;
      }
      this.progression.modeRecords[recordKey] = record;

      let coinsAwarded = 0;
      const unlockedAch = [];
      if (!this.progression.modeRewards.has(recordKey)) {
        this.progression.modeRewards.add(recordKey);
        const firstCoins = mode === 'boss-rush' ? 500 : mode === 'treasure' ? 300 : 150;
        coinsAwarded += firstCoins;
        unlockedAch.push(...this.progression.addCoins(firstCoins));
      } else {
        const replayBonus = mode === 'boss-rush' ? 60 : mode === 'treasure' ? 35 : 25;
        coinsAwarded += replayBonus;
        unlockedAch.push(...this.progression.addCoins(replayBonus));
      }
      const achBonus = unlockedAch.reduce((s, a) => s + (a.rewardCoins || 0), 0);
      const totalEarned = coinsAwarded + achBonus;
      this.progression.save();
      this.updateHUD();
      const achMsg = this.formatAchievementUnlockNotice(unlockedAch);
      this.showRewardNotice(
        `${this.activeLevel.name} Cleared! +${totalEarned} Amber Coins${achMsg ? ` • ${achMsg}` : ''}`
      );

      this.dom.completeEyebrow.textContent = 'SPECIAL MODE COMPLETE';
      this.dom.completeTitle.textContent = mode === 'boss-rush' ? 'Boss Rush Cleared!' : 'Challenge Complete!';
      this.dom.completeCopy.textContent = mode === 'survival'
        ? `Survived all 3 waves with ${this.hearts}/${this.maxHearts || 3} ♥ (+${totalEarned}c earned).`
        : `${this.activeLevel.name} objective mastered in ${formatTime(timeUsed)} (+${totalEarned}c earned).`;
      this.dom.completeTime.textContent = formatTime(Math.max(0, timeUsed));
      this.dom.completeBestTime.textContent = record.bestTime !== null ? formatTime(record.bestTime) : '--:--';
      this.dom.completeCrystals.textContent = `Clears: ${record.completions} (+${totalEarned}c)`;
      this.dom.completeCode.textContent = mode.toUpperCase();
      this.dom.btnNextLevel.classList.add('hidden');
      this.dom.btnPlayAgain.classList.remove('hidden');
      this.puzzleSolved = true;
      this.renderSpecialModes();
      this.setState(GAME_STATES.CHAMBER_COMPLETE);
    }

    startLoop() {
      if (this.rafId !== null) return;
      const token = ++this._loopToken;
      this.lastFrameTime = performance.now();
      const tick = (ts) => {
        if (token !== this._loopToken || this.state !== GAME_STATES.PLAYING) {
          if (token === this._loopToken) this.rafId = null;
          return;
        }
        this.loop(ts);
        if (token === this._loopToken && this.state === GAME_STATES.PLAYING) {
          this.rafId = requestAnimationFrame(tick);
        } else if (token === this._loopToken) {
          this.rafId = null;
        }
      };
      this.rafId = requestAnimationFrame(tick);
    }

    getCosmeticLabel(id) {
      const item = COSMETIC_CATALOG.find((c) => c.id === id);
      return item ? item.label : id;
    }

    getCharacterLabel(id) {
      const ch = CHARACTER_CATALOG.find((c) => c.id === id);
      return ch ? ch.label : id;
    }

    applyCustomizationToPlayer() {
      const p = this.progression;
      if (!this.player) return;
      this.player.characterStyle = p.equippedCharacter || 'original';
      this.player.outfitId = p.equippedOutfit || 'outfit-default';
      this.player.hairId = p.equippedHairstyle || null;
      this.player.accessoryId = p.equippedAccessory || null;
    }

    formatAchievementUnlockNotice(unlockedList) {
      if (!unlockedList || !unlockedList.length) return '';
      return unlockedList.map((a) => `Achievement: ${a.title} (+${a.rewardCoins}c)`).join(' • ');
    }

    handleCharacterAction(id, button, refreshFn) {
      const p = this.progression;
      const meta = CHARACTER_CATALOG.find((c) => c.id === id);
      if (!meta) return;
      const owned = p.ownedCharacters.has(id);
      if (owned) {
        if (p.equippedCharacter === id) return;
        p.equippedCharacter = id;
        p.save();
        this.sound.playNodeActivate();
        this.triggerButtonFeedback(button);
        this.showRewardNotice(`Equipped character: ${meta.label}`);
      } else if (p.spendCoins(meta.price)) {
        p.ownedCharacters.add(id);
        p.equippedCharacter = id;
        p.save();
        this.sound.playCoreCharge();
        this.triggerButtonFeedback(button);
        this.showRewardNotice(`Unlocked & equipped ${meta.label}!`);
      } else {
        this.sound.playLocked();
        this.triggerButtonFeedback(button, true);
        this.showRewardNotice(`Need ${meta.price} Amber Coins (you have ${p.coins})`);
      }
      this.applyCustomizationToPlayer();
      this.updateHUD();
      refreshFn();
    }

    handleCosmeticAction(id, button, refreshFn) {
      const p = this.progression;
      const item = COSMETIC_CATALOG.find((c) => c.id === id);
      if (!item) return;
      const isDefaultOutfit = item.id === 'outfit-default';
      const owned =
        isDefaultOutfit ||
        p.ownedOutfits.has(id) ||
        p.ownedHairstyles.has(id) ||
        p.ownedAccessories.has(id);
      const equipped =
        p.equippedOutfit === id ||
        p.equippedHairstyle === id ||
        p.equippedAccessory === id;

      if (owned) {
        if (item.slot === 'hair') {
          p.equippedHairstyle = equipped ? null : id;
          this.showRewardNotice(equipped ? `Removed ${item.label}` : `Equipped ${item.label}`);
        } else if (item.slot === 'accessory') {
          p.equippedAccessory = equipped ? null : id;
          this.showRewardNotice(equipped ? `Removed ${item.label}` : `Equipped ${item.label}`);
        } else {
          if (equipped) return;
          p.equippedOutfit = id;
          this.showRewardNotice(`Equipped ${item.label}`);
        }
        p.save();
        this.sound.playNodeActivate();
        this.triggerButtonFeedback(button);
      } else if (p.spendCoins(item.price)) {
        if (item.slot === 'hair') {
          p.ownedHairstyles.add(id);
          p.equippedHairstyle = id;
        } else if (item.slot === 'accessory') {
          p.ownedAccessories.add(id);
          p.equippedAccessory = id;
        } else {
          p.ownedOutfits.add(id);
          p.equippedOutfit = id;
        }
        p.save();
        this.sound.playCoreCharge();
        this.triggerButtonFeedback(button);
        this.showRewardNotice(`Purchased & equipped ${item.label}!`);
      } else {
        this.sound.playLocked();
        this.triggerButtonFeedback(button, true);
        this.showRewardNotice(`Need ${item.price} Amber Coins (you have ${p.coins})`);
      }
      this.applyCustomizationToPlayer();
      this.updateHUD();
      refreshFn();
    }

    renderDashboard() {
      const p = this.progression;
      const content = document.getElementById('dashboard-content');
      if (!content) return;
      p.syncAchievements();
      const normalCompleted = Array.from(p.completedLevels).filter((id) => id >= 1 && id <= 10).length;
      const bossVictories = Array.from(p.defeatedBosses).filter((id) => id >= 11).length;
      const stars = Object.values(p.starRatings).reduce((sum, value) => sum + Number(value || 0), 0);
      const maxStars = LEVEL_CONFIGS.length * 3;
      const achievementNames = ACHIEVEMENT_CATALOG
        .filter((a) => p.achievements.has(a.id))
        .map((a) => a.title);
      const gearParts = [
        this.getCharacterLabel(p.equippedCharacter || 'original'),
        this.getCosmeticLabel(p.equippedOutfit || 'outfit-default')
      ];
      if (p.equippedHairstyle) gearParts.push(this.getCosmeticLabel(p.equippedHairstyle));
      if (p.equippedAccessory) gearParts.push(this.getCosmeticLabel(p.equippedAccessory));
      content.innerHTML = `
        <div class="setting-row"><div class="setting-info"><h3>COINS &amp; SHIELDS</h3><p>${p.coins} Amber Coins (${p.lifetimeCoinsEarned} lifetime) • ${p.shieldCharges} Protection Shield(s)</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>CAMPAIGN PROGRESSION</h3><p>${normalCompleted}/10 normal chambers • ${bossVictories}/3 bosses defeated</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>STAR MASTERY</h3><p>${stars} / ${maxStars} stars earned</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>ACHIEVEMENTS (${achievementNames.length}/${ACHIEVEMENT_CATALOG.length})</h3><p>${achievementNames.join(', ') || 'None unlocked yet'}</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>ACTIVE LOADOUT</h3><p>${gearParts.join(' • ')}</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>WORKSHOP UPGRADES</h3><p>${p.ownedUpgrades.size}/${UPGRADE_CATALOG.length} active across chambers</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>DAILY STREAK</h3><p>${p.loginStreak}/7 days • ${p.trophyStreak ? 'Streak Trophy Earned' : 'Reach Day 7 for Streak Trophy'}</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>CHARACTER COLLECTION</h3><p>${p.ownedCharacters.size}/${CHARACTER_CATALOG.length} unlocked</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>SPECIAL MODES</h3><p>${Object.keys(p.modeRecords).length}/4 modes cleared/recorded</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>OPTIONAL CHALLENGES</h3><p>${Object.keys(p.optionalChallenges).length} completed</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>SECRET COLLECTIBLES</h3><p>${p.secretCollectibles.size} discovered</p></div></div>`;
    }

    renderAchievements() {
      const p = this.progression;
      const list = document.getElementById('achievement-list');
      if (!list) return;
      const newlyUnlocked = p.syncAchievements();
      if (newlyUnlocked.length) p.save();
      const normalCompleted = Array.from(p.completedLevels).filter((id) => id >= 1 && id <= 10).length;
      const progressText = {
        'normal-5': `${Math.min(normalCompleted, 5)}/5 chambers`,
        'all-normal': `${normalCompleted}/10 chambers`,
        'boss-11': p.defeatedBosses.has(11) ? 'Defeated' : 'Alive',
        'boss-12': p.defeatedBosses.has(12) ? 'Defeated' : 'Alive',
        'boss-13': p.defeatedBosses.has(13) ? 'Defeated' : 'Alive',
        'coin-collector': `${Math.min(p.lifetimeCoinsEarned, 100)}/100 coins`,
        'secret-finder': `${Math.min(p.secretCollectibles.size, 5)}/5 secrets`,
        'streak-7': `${Math.min(p.loginStreak, 7)}/7 days`
      };
      const unlockedCount = ACHIEVEMENT_CATALOG.filter((a) => p.achievements.has(a.id)).length;
      const headerHtml = `<div class="setting-row"><div class="setting-info"><h3>UNLOCKED: ${unlockedCount} / ${ACHIEVEMENT_CATALOG.length}</h3><p>Achievements grant one-time Amber Coin bonuses automatically when earned.</p></div></div>`;
      list.innerHTML = headerHtml + ACHIEVEMENT_CATALOG.map((a) => {
        const unlocked = p.achievements.has(a.id);
        return `<div class="setting-row ${unlocked ? 'achievement-unlocked-row' : ''}">
          <div class="setting-info">
            <h3>${unlocked ? '✓ ' : '◇ '}${a.title}</h3>
            <p>${a.description} • ${progressText[a.id] || ''} • +${a.rewardCoins}c • ${unlocked ? 'UNLOCKED' : 'LOCKED'}</p>
          </div>
        </div>`;
      }).join('');
    }

    renderCharacterSelection() {
      const p = this.progression;
      const grid = document.getElementById('character-select-grid');
      if (!grid) return;
      const loadout = [
        this.getCharacterLabel(p.equippedCharacter || 'original'),
        this.getCosmeticLabel(p.equippedOutfit || 'outfit-default'),
        p.equippedHairstyle ? this.getCosmeticLabel(p.equippedHairstyle) : 'No Hair',
        p.equippedAccessory ? this.getCosmeticLabel(p.equippedAccessory) : 'No Accessory'
      ].join(' • ');
      const headerHtml = `<div class="setting-row"><div class="setting-info"><h3>BALANCE: ${p.coins} AMBER COINS</h3><p>Equipped Loadout: ${loadout}</p></div></div>`;
      grid.innerHTML = headerHtml + CHARACTER_CATALOG.map((ch) => {
        const owned = p.ownedCharacters.has(ch.id);
        const equipped = p.equippedCharacter === ch.id;
        const btnLabel = owned ? (equipped ? 'EQUIPPED' : 'EQUIP') : `BUY (${ch.price})`;
        return `<div class="setting-row character-shop-row" data-character-preview="${ch.id}">
          <canvas class="character-preview" width="72" height="72" aria-label="${ch.label} preview"></canvas>
          <div class="setting-info"><h3>${ch.label}</h3><p>${owned ? (equipped ? `EQUIPPED • ${ch.perk}` : `OWNED • ${ch.perk}`) : `${ch.price} coins • ${ch.perk}`}</p></div>
          <button class="btn btn-secondary btn-sm" data-character-select="${ch.id}" data-price="${ch.price}" ${owned && equipped ? 'disabled' : ''}>${btnLabel}</button>
        </div>`;
      }).join('');
      grid.querySelectorAll('[data-character-select]').forEach((button) => {
        button.addEventListener('click', () => {
          this.handleCharacterAction(button.dataset.characterSelect, button, () => this.renderCharacterSelection());
        });
      });
      grid.querySelectorAll('[data-character-preview]').forEach((row) => {
        const canvas = row.querySelector('canvas');
        if (canvas) this.drawCharacterPreview(canvas, row.dataset.characterPreview);
      });
    }

    stopLoop() {
      this._loopToken += 1;
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    renderShop() {
      const p = this.progression;
      const coins = document.getElementById('shop-coins');
      if (coins) coins.textContent = `${p.coins} Amber Coins • ${p.shieldCharges} Shield(s) • ${p.ownedCharacters.size}/${CHARACTER_CATALOG.length} Heroes`;
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const claimed = Boolean(p.dailyHistory[today]);
      const dailyRewards = [50, 75, 100, 125, 150, 200, 350];
      const nextDayIndex = claimed ? Math.max(0, (p.loginStreak || 1) - 1) : (p.loginStreak % 7);
      const daily = document.getElementById('daily-reward-box');
      if (daily) {
        const tomorrow = new Date(now);
        tomorrow.setHours(24, 0, 0, 0);
        const minutes = Math.max(0, Math.ceil((tomorrow - now) / 60000));
        const streakDots = dailyRewards
          .map((amt, idx) => {
            const done = idx < p.loginStreak;
            const current = !claimed && idx === nextDayIndex;
            return `<span class="streak-chip ${done ? 'done' : ''} ${current ? 'ready' : ''}">D${idx + 1}:${amt}</span>`;
          })
          .join(' ');
        daily.innerHTML = `
          <div class="setting-info"><h3>DAILY REWARD (STREAK ${p.loginStreak}/7)</h3>
          <p>${claimed ? `Claimed today (+${dailyRewards[nextDayIndex]}c &amp; +1 Shield) • Next in ${Math.floor(minutes / 60)}h ${minutes % 60}m` : `Day ${nextDayIndex + 1} ready: +${dailyRewards[nextDayIndex]} Amber Coins &amp; +1 Shield`}</p>
          <p class="streak-strip">${streakDots}</p></div>
          <button id="btn-daily-claim" class="btn btn-primary btn-sm" ${claimed ? 'disabled' : ''}>${claimed ? 'CLAIMED' : 'CLAIM REWARD'}</button>`;
        const claim = document.getElementById('btn-daily-claim');
        if (claim) {
          claim.addEventListener('click', () => {
            this.triggerButtonFeedback(claim);
            this.claimDailyReward();
          });
        }
      }
      const grid = document.getElementById('outfit-shop-grid');
      if (!grid) return;
      const starterShieldClaimed = p.claimedShieldRewards.has('starter-shield');
      const survivalKitClaimed = p.claimedShieldRewards.has('survival-boost-kit');
      const shieldSectionHtml = `
        <div class="setting-row"><div class="setting-info"><h3>SURVIVAL SHIELD SUPPLY</h3><p>Owned: ${p.shieldCharges} Shield(s) • Press F or 🛡 in-game for protection</p></div></div>
        <div class="setting-row"><div class="setting-info"><h3>FREE SHIELD REWARD (+2)</h3><p>${starterShieldClaimed ? 'Already claimed' : '0 Coins • Free survival shield supply'}</p></div>
          <button id="btn-claim-shield-reward" class="btn btn-primary btn-sm" ${starterShieldClaimed ? 'disabled' : ''}>${starterShieldClaimed ? 'CLAIMED' : 'CLAIM FREE'}</button></div>
        <div class="setting-row"><div class="setting-info"><h3>LEVEL 6–7 SURVIVAL BOOST (+2)</h3><p>${survivalKitClaimed ? 'Already claimed' : '0 Coins • Free Reactor & Memory Vault shields'}</p></div>
          <button id="btn-claim-survival-kit" class="btn btn-primary btn-sm" ${survivalKitClaimed ? 'disabled' : ''}>${survivalKitClaimed ? 'CLAIMED' : 'CLAIM BOOST'}</button></div>
        <div class="setting-row"><div class="setting-info"><h3>1x PROTECTION SHIELD</h3><p>60 coins • Blocks enemy attacks &amp; collisions (8s)</p></div>
          <button class="btn btn-secondary btn-sm" data-shield-pack="1" data-price="60">BUY (60)</button></div>
        <div class="setting-row"><div class="setting-info"><h3>3x SHIELD BUNDLE</h3><p>150 coins • Stock up for tough chambers</p></div>
          <button class="btn btn-secondary btn-sm" data-shield-pack="3" data-price="150">BUY (150)</button></div>
      `;
      const upgradesHtml = `
        <div class="setting-row"><div class="setting-info"><h3>SOLENOID WORKSHOP UPGRADES</h3><p>Permanent gear active across every chamber &amp; boss</p></div></div>
        ${UPGRADE_CATALOG.map((u) => {
          const owned = p.ownedUpgrades.has(u.id);
          return `<div class="setting-row"><div class="setting-info"><h3>${u.label}</h3><p>${owned ? `ACTIVE • ${u.desc}` : `${u.price} coins • ${u.desc}`}</p></div>
            <button class="btn btn-secondary btn-sm" data-upgrade-item="${u.id}" data-price="${u.price}" ${owned ? 'disabled' : ''}>${owned ? 'ACTIVE' : `BUY (${u.price})`}</button></div>`;
        }).join('')}
      `;
      const cosmeticsHtml = `
        <div class="setting-row"><div class="setting-info"><h3>OUTFITS, HAIRSTYLES &amp; ACCESSORIES</h3><p>Customize your explorer coat, hairstyle, crown, and lantern</p></div></div>
        ${COSMETIC_CATALOG.map((item) => {
          const isDefault = item.id === 'outfit-default';
          const owned = isDefault || p.ownedOutfits.has(item.id) || p.ownedHairstyles.has(item.id) || p.ownedAccessories.has(item.id);
          const equipped = p.equippedOutfit === item.id || p.equippedHairstyle === item.id || p.equippedAccessory === item.id;
          const canUnequip = owned && equipped && (item.slot === 'hair' || item.slot === 'accessory');
          const disabledAttr = owned && equipped && !canUnequip ? 'disabled' : '';
          const btnText = owned ? (equipped ? (canUnequip ? 'UNEQUIP' : 'EQUIPPED') : 'EQUIP') : `BUY (${item.price})`;
          return `<div class="setting-row"><div class="setting-info"><h3>${item.label}</h3><p>${owned ? (equipped ? `EQUIPPED • ${item.desc}` : `OWNED • ${item.desc}`) : `${item.price} coins • ${item.desc}`}</p></div>
            <button class="btn btn-secondary btn-sm" data-shop-item="${item.id}" data-price="${item.price}" ${disabledAttr}>${btnText}</button></div>`;
        }).join('')}
      `;
      const charactersHtml = `
        <div class="setting-row"><div class="setting-info"><h3>CHARACTER SELECTION</h3><p>Choose a complete 2D character style</p></div></div>
        ${CHARACTER_CATALOG.map((ch) => {
          const owned = p.ownedCharacters.has(ch.id);
          const equipped = p.equippedCharacter === ch.id;
          const btnLabel = owned ? (equipped ? 'EQUIPPED' : 'EQUIP') : `BUY (${ch.price})`;
          return `<div class="setting-row character-shop-row" data-character-preview="${ch.id}">
            <canvas class="character-preview" width="72" height="72" aria-label="${ch.label} preview"></canvas>
            <div class="setting-info"><h3>${ch.label}</h3><p>${owned ? (equipped ? `EQUIPPED • ${ch.perk}` : `OWNED • ${ch.perk}`) : `${ch.price} coins • ${ch.perk}`}</p></div>
            <button class="btn btn-secondary btn-sm" data-character="${ch.id}" data-price="${ch.price}" ${owned && equipped ? 'disabled' : ''}>${btnLabel}</button>
          </div>`;
        }).join('')}
      `;
      grid.innerHTML = shieldSectionHtml + upgradesHtml + cosmeticsHtml + charactersHtml;
      grid.querySelectorAll('[data-shop-item]').forEach((button) => {
        button.addEventListener('click', () => {
          this.handleCosmeticAction(button.dataset.shopItem, button, () => this.renderShop());
        });
      });
      grid.querySelectorAll('[data-character]').forEach((button) => {
        button.addEventListener('click', () => {
          this.handleCharacterAction(button.dataset.character, button, () => this.renderShop());
        });
      });
      grid.querySelectorAll('[data-character-preview]').forEach((row) => {
        const canvas = row.querySelector('canvas');
        if (canvas) this.drawCharacterPreview(canvas, row.dataset.characterPreview);
      });
      const claimStarterBtn = document.getElementById('btn-claim-shield-reward');
      if (claimStarterBtn) {
        claimStarterBtn.addEventListener('click', () => {
          if (p.claimShieldReward('starter-shield', 2)) {
            this.sound.playShieldActivate();
            this.triggerButtonFeedback(claimStarterBtn);
            this.showRewardNotice('Claimed +2 Free Protection Shields!');
            this.renderShop();
            this.updateHUD();
          } else {
            this.triggerButtonFeedback(claimStarterBtn, true);
          }
        });
      }
      const claimKitBtn = document.getElementById('btn-claim-survival-kit');
      if (claimKitBtn) {
        claimKitBtn.addEventListener('click', () => {
          if (p.claimShieldReward('survival-boost-kit', 2)) {
            this.sound.playShieldActivate();
            this.triggerButtonFeedback(claimKitBtn);
            this.showRewardNotice('Claimed +2 Level 6–7 Survival Shields!');
            this.renderShop();
            this.updateHUD();
          } else {
            this.triggerButtonFeedback(claimKitBtn, true);
          }
        });
      }
      grid.querySelectorAll('[data-shield-pack]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const count = Number(btn.dataset.shieldPack || 1);
          const price = Number(btn.dataset.price || 60);
          if (p.purchaseShield(count, price)) {
            this.sound.playShieldActivate();
            this.triggerButtonFeedback(btn);
            this.showRewardNotice(`Purchased +${count} Protection Shield(s)!`);
            this.renderShop();
            this.updateHUD();
          } else {
            this.sound.playLocked();
            this.triggerButtonFeedback(btn, true);
            this.showRewardNotice(`Need ${price} Amber Coins (you have ${p.coins})`);
          }
        });
      });
      grid.querySelectorAll('[data-upgrade-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.upgradeItem;
          const upg = UPGRADE_CATALOG.find((u) => u.id === id);
          const price = upg ? upg.price : Number(btn.dataset.price || 150);
          if (p.ownedUpgrades.has(id)) return;
          if (p.spendCoins(price)) {
            p.ownedUpgrades.add(id);
            p.save();
            this.sound.playCoreCharge();
            this.triggerButtonFeedback(btn);
            this.showRewardNotice(`Installed Upgrade: ${upg ? upg.label : id.toUpperCase()}!`);
            if (id === 'heart' && this.state === GAME_STATES.PLAYING) {
              this.maxHearts = 4;
              this.hearts = Math.min(4, this.hearts + 1);
            }
            this.renderShop();
            this.updateHUD();
          } else {
            this.sound.playLocked();
            this.triggerButtonFeedback(btn, true);
            this.showRewardNotice(`Need ${price} Amber Coins (you have ${p.coins})`);
          }
        });
      });
    }

    drawCharacterPreview(canvas, style) {
      const ctx = canvas.getContext('2d');
      const p = this.progression;
      ctx.clearRect(0, 0, 72, 72);
      const colors = {
        original: ['#a6743f','#d9b28c','#4a3222'],
        soldier: ['#4b7b52','#d9b28c','#263d2d'],
        police: ['#2f66b3','#d9b28c','#1d3557'],
        ninja: ['#20202a','#d9b28c','#111018'],
        explorer: ['#c18d50','#d9b28c','#6b4a20'],
        knight: ['#aeb4b7','#d9b28c','#7a4b23'],
        ranger: ['#67c7ff','#d9b28c','#24496b'],
        adventurer: ['#e0a64b','#d9b28c','#65431f'],
        'amber-warrior': ['#ffd166','#ffe7a3','#b45309']
      };
      const outfitColors = {
        'outfit-amber': '#ffd166',
        'outfit-emerald': '#52d18a',
        'outfit-crimson': '#fb7185',
        'outfit-royal': '#c4b5fd'
      };
      const c = [...(colors[style] || colors.original)];
      if (style === 'original' && p.equippedOutfit && outfitColors[p.equippedOutfit]) {
        c[0] = outfitColors[p.equippedOutfit];
      }
      ctx.fillStyle = c[2]; ctx.fillRect(24, 12, 24, 12);
      ctx.fillStyle = c[1]; ctx.fillRect(27, 23, 18, 14);
      ctx.fillStyle = c[0]; ctx.fillRect(20, 36, 32, 22);
      ctx.fillStyle = '#2b1d14'; ctx.fillRect(24, 58, 8, 8); ctx.fillRect(40, 58, 8, 8);
      ctx.fillStyle = '#fff7d6'; ctx.fillRect(31, 28, 4, 3); ctx.fillRect(39, 28, 4, 3);
      ctx.strokeStyle = c[0]; ctx.lineWidth = 4;
      if (style === 'ninja') { ctx.strokeStyle = '#111018'; ctx.beginPath(); ctx.moveTo(20,42);ctx.lineTo(12,52);ctx.moveTo(52,42);ctx.lineTo(60,52);ctx.stroke(); }
      if (style === 'knight') { ctx.fillStyle='#dbeafe';ctx.beginPath();ctx.moveTo(36,4);ctx.lineTo(42,15);ctx.lineTo(30,15);ctx.closePath();ctx.fill(); }
      if (style === 'amber-warrior') { ctx.beginPath();ctx.arc(36,36,23,0,Math.PI*2);ctx.strokeStyle='#ffe066';ctx.lineWidth=2;ctx.stroke(); }
      if (p.equippedCharacter === style) {
        if (p.equippedHairstyle === 'hair-silver' || p.equippedHairstyle === 'hair-amber') {
          ctx.fillStyle = p.equippedHairstyle === 'hair-silver' ? '#e2e8f0' : '#fbbf24';
          ctx.fillRect(21, 22, 5, 11);
        }
        if (p.equippedAccessory === 'accessory-crown') {
          ctx.fillStyle = '#fde68a';
          ctx.beginPath(); ctx.moveTo(28, 12); ctx.lineTo(32, 5); ctx.lineTo(36, 11); ctx.lineTo(40, 5); ctx.lineTo(44, 12); ctx.closePath(); ctx.fill();
        } else if (p.equippedAccessory === 'accessory-lantern') {
          ctx.fillStyle = '#67e8f9';
          ctx.beginPath(); ctx.arc(14, 30, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    claimDailyReward() {
      const p = this.progression;
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      if (p.dailyHistory[today]) return false;
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      p.loginStreak = p.dailyHistory[yesterdayKey] ? p.loginStreak + 1 : 1;
      p.loginStreak = Math.min(7, p.loginStreak);
      p.dailyHistory[today] = p.loginStreak;
      p.lastDailyClaim = today;
      const rewards = [50, 75, 100, 125, 150, 200, 350];
      const rewardCoins = rewards[p.loginStreak - 1];
      p.shieldCharges += 1;
      if (p.loginStreak === 7) p.trophyStreak = true;
      const unlocked = p.addCoins(rewardCoins);
      this.sound.playCoreCharge();
      const achText = this.formatAchievementUnlockNotice(unlocked);
      this.showRewardNotice(
        `Day ${p.loginStreak} reward: +${rewardCoins} coins + 1 Shield${achText ? ` • ${achText}` : ''}`
      );
      this.updateHUD();
      this.renderShop();
      return true;
    }

    setState(newState) {
      this.state = newState;

      this.dom.screenTitle.classList.toggle('hidden', newState !== GAME_STATES.TITLE);
      this.dom.screenLevels.classList.toggle('hidden', newState !== GAME_STATES.LEVEL_SELECT);
      this.dom.screenHowToPlay.classList.toggle('hidden', newState !== GAME_STATES.HOW_TO_PLAY);
      this.dom.screenSettings.classList.toggle('hidden', newState !== GAME_STATES.SETTINGS);
      this.dom.screenCredits.classList.toggle('hidden', newState !== GAME_STATES.CREDITS);
      if (this.dom.screenShop) this.dom.screenShop.classList.toggle('hidden', newState !== GAME_STATES.SHOP);
      if (this.dom.screenDashboard) this.dom.screenDashboard.classList.toggle('hidden', newState !== GAME_STATES.DASHBOARD);
      this.dom.screenSpecialModes.classList.toggle('hidden', newState !== GAME_STATES.SPECIAL_MODES);
      this.dom.screenAchievements.classList.toggle('hidden', newState !== GAME_STATES.ACHIEVEMENTS);
      this.dom.screenCharacterSelect.classList.toggle('hidden', newState !== GAME_STATES.CHARACTER_SELECT);
      this.dom.screenPause.classList.toggle('hidden', newState !== GAME_STATES.PAUSED);
      this.dom.screenExitConfirm.classList.toggle('hidden', newState !== GAME_STATES.EXIT_CONFIRM);
      this.dom.screenComplete.classList.toggle(
        'hidden',
        newState !== GAME_STATES.CHAMBER_COMPLETE && newState !== GAME_STATES.GAME_OVER
      );
      if (this.dom.routeOverlay) {
        const showRoute = newState === GAME_STATES.PLAYING && this.routeSelectionOpen;
        this.dom.routeOverlay.classList.toggle('hidden', !showRoute);
      }

      const inGameplay =
        newState === GAME_STATES.PLAYING ||
        newState === GAME_STATES.PAUSED ||
        newState === GAME_STATES.EXIT_CONFIRM;
      this.dom.hud.classList.toggle('hidden', !inGameplay);

      if (newState !== GAME_STATES.PLAYING) {
        this.dom.promptBanner.classList.add('hidden');
        this.dom.puzzleBanner.classList.add('hidden');
        this.dom.solenoidInstruction.classList.add('hidden');
        this.input.clearAllInputs();
        this.stopTimer();
        this.stopLoop();
      } else {
        if (this.puzzleSolved || this.crystalToastTimer > 0) {
          this.dom.puzzleBanner.classList.remove('hidden');
        }
        const pt = this.activeLevel.puzzleType;
        if (pt === 'laser' && !this.laserSolved) {
          this.dom.solenoidInstruction.textContent =
            'Slide mirrors into glowing slots & press E to aim laser at receiver.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'laser_avoid' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Avoid active laser beams and press E at the Override Terminal.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'moving_platforms' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Ride moving brass lifts across the chasm to gather all 3 Sky Crystals.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'crystals_charge' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Collect 4 crystals, then press E at the Central Core Pedestal.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'memory_sequence' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Watch the Rune Pillars glow, then repeat the order with E.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'maze' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Navigate the labyrinth walls to claim both Brass Keys and exit east.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'gravity' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Press E or G on a surface to flip gravity! Collect all 3 Polarity Cores.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (pt === 'castle_finale' && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent =
            'Claim 3 Royal Seals & aim Rampart Mirror to unlock the Citadel Gate!';
          this.dom.solenoidInstruction.classList.remove('hidden');
        } else if (this.solenoidDevice && !this.solenoidDevice.active && !this.puzzleSolved) {
          this.dom.solenoidInstruction.textContent = 'Press E to activate the Solenoid.';
          this.dom.solenoidInstruction.classList.remove('hidden');
        }
      }

      if (newState === GAME_STATES.PAUSED && this.dom.pauseChamberLabel) {
        this.dom.pauseChamberLabel.textContent = `PAUSED // ${this.activeLevel.code}: ${this.activeLevel.name}`;
      }

      if (newState === GAME_STATES.TITLE && this.dom.titleCoinsBadge) {
        this.dom.titleCoinsBadge.textContent = `${this.progression.coins} COINS`;
      }

      if (newState === GAME_STATES.SETTINGS) {
        this.dom.resetConfirmBox.classList.add('hidden');
        this.dom.resetProgressStatus.textContent =
          'Saved level unlocks and best times persist automatically in browser storage.';
        if (this.dom.btnSettingsBack) {
          this.dom.btnSettingsBack.textContent =
            this.settingsReturnState === GAME_STATES.PAUSED ? 'BACK TO PAUSE' : 'MAIN MENU';
        }
      }

      if (newState === GAME_STATES.LEVEL_SELECT) {
        this.buildLevelRegistry();
      }

      if (newState === GAME_STATES.SPECIAL_MODES) {
        this.renderSpecialModes();
      }

      this.syncTouchVisibility();
      if (newState === GAME_STATES.PLAYING) {
        this.input.syncPrevFromHeld();
      }
      this.render();

      if (newState === GAME_STATES.PLAYING && !this.routeSelectionOpen) {
        this.startLoop();
        this.startTimer();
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
        this.sound.playPauseToggle(true);
        this.setState(GAME_STATES.PAUSED);
      } else if (this.state === GAME_STATES.PAUSED) {
        this.sound.playPauseToggle(false);
        this.setState(GAME_STATES.PLAYING);
      }
    }

    get collectedCount() {
      return this.crystals.filter((c) => c.collected).length;
    }

    get collectedMazeKeys() {
      return this.mazeKeys.filter((k) => k.collected).length;
    }

    get activeEnergyNodeCount() {
      return this.energyNodes.filter((n) => n.active).length;
    }

    getActiveExtraSolids() {
      const solids = [];
      for (const pb of this.phaseBarriers) {
        if (!pb.unlocked) {
          solids.push({ x: pb.x, y: pb.y - pb.h, w: pb.w, h: pb.h, phasePassable: true });
        }
      }
      if (this.mazeGate && !this.mazeGate.isPassable) {
        solids.push({
          x: this.mazeGate.x,
          y: this.mazeGate.y - this.mazeGate.h,
          w: this.mazeGate.w,
          h: this.mazeGate.h
        });
      }
      if (this.polarityBridge && this.polarityBridgeActive) {
        solids.push({
          x: this.polarityBridge.x,
          y: this.polarityBridge.y,
          w: this.polarityBridge.w,
          h: this.polarityBridge.h
        });
      }
      if (this.castleGate && !this.castleGate.isPassable) {
        solids.push({
          x: this.castleGate.x,
          y: this.castleGate.y - this.castleGate.h,
          w: this.castleGate.w,
          h: this.castleGate.h
        });
      }
      for (const tg of this.timedGates) {
        if ((tg.openProgress || 0) < 0.82) {
          solids.push({ x: tg.x, y: tg.y - tg.h, w: tg.w, h: tg.h });
        }
      }
      for (const eb of this.energyBarriers) {
        if (!eb.unlocked) {
          solids.push({ x: eb.x, y: eb.y - eb.h, w: eb.w, h: eb.h, shieldPassable: true });
        }
      }
      for (const gb of this.gearBridges) {
        if ((gb.progress || 0) >= 0.72) {
          solids.push({ x: gb.x, y: gb.y, w: gb.w * gb.progress, h: gb.h });
        }
      }
      if (this.gearGate && !this.gearGate.isPassable) {
        solids.push({
          x: this.gearGate.x,
          y: this.gearGate.y - this.gearGate.h,
          w: this.gearGate.w,
          h: this.gearGate.h
        });
      }
      if (this.memoryVisionTimer > 0) {
        for (const vp of this.visionPlatforms) {
          solids.push({ x: vp.x, y: vp.y, w: vp.w, h: vp.h, isVision: true });
        }
      }
      if (this.hiddenPassage && !this.hiddenPassage.revealed) {
        const h = this.hiddenPassage;
        solids.push({ x: h.x, y: h.y - h.h, w: h.w, h: h.h });
      }
      if (this.movingWall && !this.movingWall.open) {
        const w = this.movingWall;
        solids.push({ x: w.x, y: w.y - w.h, w: w.w, h: w.h });
      }
      if (this.environmentState && this.environmentState.floatingObject) {
        const fo = this.environmentState.floatingObject;
        solids.push({ x: fo.x, y: fo.y, w: fo.w, h: fo.h, isMoving: true });
      }
      for (const el of this.elevators) {
        solids.push({ x: el.x, y: el.y, w: el.w, h: el.h, isMoving: true });
      }
      return solids;
    }

    get gateEnergized() {
      return this.door ? this.door.isPassable : this.collectedCount >= this.activeLevel.crystalTarget;
    }

    showRewardNotice(message) {
      let notice = document.getElementById('reward-notice');
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'reward-notice';
        notice.className = 'reward-notice';
        document.body.appendChild(notice);
      }
      notice.textContent = message;
      notice.classList.add('visible');
      clearTimeout(this.rewardNoticeTimer);
      this.rewardNoticeTimer = setTimeout(() => notice.classList.remove('visible'), 2600);
    }

    spawnFloatingText(x, y, text, color = '#fde68a') {
      if (!Array.isArray(this.floatingTexts)) this.floatingTexts = [];
      this.floatingTexts.push({ x, y, text, color, elapsed: 0, duration: 0.78 });
      if (this.floatingTexts.length > 12) this.floatingTexts.shift();
    }

    showTemporaryBanner(text, duration = 1.6) {
      this.crystalToastTimer = duration;
      this.dom.puzzleBanner.textContent = text;
      this.dom.puzzleBanner.classList.remove('hidden');
    }

    activateProtectionShield() {
      if (this.state !== GAME_STATES.PLAYING) return false;
      if (this.survivalShieldTimer > 0) {
        this.showTemporaryBanner(`Protection Shield Already Active (${this.survivalShieldTimer.toFixed(1)}s)!`, 1.2);
        return false;
      }
      if (this.progression.shieldCharges <= 0) {
        this.sound.playLocked();
        this.showTemporaryBanner('No Shields Available! Claim Free Shields in Shop.', 1.6);
        return false;
      }
      this.progression.shieldCharges -= 1;
      this.progression.save();
      const duration = this.progression.ownedUpgrades.has('shield') ? 10.0 : 8.0;
      this.survivalShieldTimer = duration;
      this.shieldPowerTimer = Math.max(this.shieldPowerTimer, duration);
      this.player.shieldTimer = Math.max(this.player.shieldTimer, duration);
      this.sound.playShieldActivate();
      this.player.attackAnimTimer = 0.22;
      this.rewardFlashTimer = Math.max(this.rewardFlashTimer, 0.16);
      this.spawnFloatingText(this.player.centerX, this.player.y - 12, 'SHIELD ACTIVE!', '#67e8f9');
      this.abilityEffects.push({
        x: this.player.centerX,
        y: this.player.centerY,
        elapsed: 0,
        duration: 0.42,
        maxRadius: 85,
        color: '#38bdf8'
      });
      this.showTemporaryBanner(`Protection Shield Activated (${duration.toFixed(1)}s)! Left: ${this.progression.shieldCharges}`, 1.8);
      this.updateHUD();
      return true;
    }

    triggerGameOver(reason = 'Out of Hearts!') {
      if (this.timeoutTriggered || this.state !== GAME_STATES.PLAYING) return;
      this.timeoutTriggered = true;
      this.stopTimer();
      this.stopLoop();
      this.sound.playGameOver();
      this.input.clearAllInputs();
      if (this.countdownRemaining !== null) {
        this.countdownRemaining = Math.max(0, this.countdownRemaining);
      }
      this.updateTimerDisplay();
      this.dom.completeEyebrow.textContent = this.specialMode ? 'SPECIAL MODE ENDED' : 'CHAMBER FAILED';
      this.dom.completeTitle.textContent = 'Game Over';
      this.dom.completeCopy.textContent = `${reason} Progress remains saved—retry chamber or return to menu.`;
      this.dom.completeTime.textContent = formatTime(Math.max(0, this.elapsedSeconds));
      const modeRec = this.specialMode ? this.progression.modeRecords[this.specialMode] : null;
      const bestSeconds = this.specialMode
        ? (modeRec && modeRec.bestTime !== null ? modeRec.bestTime : null)
        : (this.activeLevel ? this.progression.getBestTime(this.activeLevel.id) : null);
      this.dom.completeBestTime.textContent = bestSeconds !== null ? formatTime(bestSeconds) : '--:--';
      this.dom.completeCrystals.textContent = `${this.collectedCount} / ${this.activeLevel ? this.activeLevel.crystalTarget : 0}`;
      this.dom.completeCode.textContent = this.specialMode ? this.specialMode.toUpperCase() : (this.activeLevel ? this.activeLevel.code : 'G0708');
      this.dom.btnNextLevel.classList.add('hidden');
      this.dom.btnPlayAgain.classList.add('hidden');
      this.setState(GAME_STATES.GAME_OVER);
    }

    triggerHazardReset(message, allowShieldBypass = false) {
      if (this.damageProtection > 0 || this.timeoutTriggered || this.state !== GAME_STATES.PLAYING) return;
      if (allowShieldBypass && (this.player.shieldTimer > 0 || this.survivalShieldTimer > 0)) {
        this.damageProtection = 0.5;
        this.sound.playAbilityPulse();
        this.spawnFloatingText(this.player.centerX, this.player.y - 10, 'BLOCKED!', '#67e8f9');
        this.showTemporaryBanner('Shield Blocked Attack!', 1.2);
        return;
      }
      this.sound.playHazardHit();
      this.damageProtection = 1.25;
      this.damageFlashTimer = 0.35;
      this.cameraShakeTimer = 0.22;
      const maxH = this.maxHearts || 3;
      if (this.player.shieldTimer <= 0 && this.survivalShieldTimer <= 0) {
        this.hearts = Math.max(0, this.hearts - 1);
      }
      this.spawnFloatingText(this.player.centerX, this.player.y - 10, '-1 ♥', '#fca5a5');
      this.updateHUD();
      if (this.hearts <= 0) {
        this.triggerGameOver(message || 'Out of Hearts — Vitality Depleted!');
        return;
      }
      this.player.reset(this.checkpointSpawn || this.activeLevel.spawn);
      this.player.hurtFlashTimer = 0.55;
      this.abilityCooldown = 0;
      this.player.shieldTimer = Math.max(this.survivalShieldTimer, 0.8);
      if (!this.puzzleSolved) {
        this.showTemporaryBanner(`${message} (${this.hearts}/${maxH} ♥)`, 1.8);
      } else {
        this.showPrompt(`${message} (${this.hearts}/${maxH} ♥)`);
      }
    }

    updateHUD() {
      this.dom.hudCode.textContent = this.activeLevel.code;
      this.dom.hudName.textContent = this.activeLevel.name;
      const pt = this.activeLevel.puzzleType;
      const nodesDone = this.activeEnergyNodeCount;
      const allNodesDone = this.energyNodes.length === 0 || nodesDone >= this.energyNodes.length;
      const objectiveTextMap = {
        crystals: `Collect ${this.activeLevel.crystalTarget} Crystals`,
        laser:
          this.ringPuzzle && !this.ringPuzzle.solved
            ? `Align 3 Rings & ${this.mirrors.length} Mirrors`
            : `Align ${this.mirrors.length} Mirrors`,
        laser_avoid: 'Gear Drives & Override Terminal',
        moving_platforms: 'Gather 3 Sky Crystals',
        crystals_charge:
          this.collectedCount >= this.activeLevel.crystalTarget && allNodesDone
            ? 'Charge Core Pedestal (E)'
            : '4 Crystals & 3 Nodes',
        memory_sequence: `Vision & ${this.memoryState ? this.memoryState.rounds.length : 3} Rune Rounds`,
        maze:
          this.mazeGate && !this.mazeGate.isOpen
            ? 'Pull Gate, Disable Barriers & Defeat Golem'
            : 'Claim 3 Keys & Defeat Crystal Golem',
        gravity: `Polarity Pylons & ${this.activeLevel.crystalTarget} Cores`,
        castle_finale: '3 Seals, Mirror & Solenoid',
        boss_shadow: 'Defeat the Shadow Titan (Shift to Expose, Stomp)',
        boss_inferno: 'Coolant Turbines & Defeat Inferno Machine',
        boss_overlord: 'Defeat the Amber Overlord!',
        special: this.specialMode === 'time' ? 'Collect 3 crystals before time expires' :
          this.specialMode === 'survival' ? 'Survive the enemy encounter' :
          this.specialMode === 'treasure' ? 'Collect all 6 hidden treasures' : 'Complete the special objective',
        'special-boss-rush': 'Defeat all three bosses in sequence'
      };
      if (this.dom.hudObjective) {
        this.dom.hudObjective.textContent = this.puzzleSolved
          ? 'Enter Exit Gate!'
          : objectiveTextMap[pt] || 'Unlock Exit Door';
      }
      if (this.specialMode) {
        if (this.specialMode === 'survival') {
          this.dom.hudCrystals.textContent = `Wave ${this.specialModeState.wave || 1}/3 • ${Math.floor(this.specialModeState.survived || 0)}/60s`;
        } else if (this.specialMode === 'treasure') {
          const found = this.worldCoins.filter((coin) => coin.collected).length;
          this.dom.hudCrystals.textContent = `Treasures: ${found}/${this.worldCoins.length}`;
        } else if (this.specialMode === 'boss-rush') {
          const bossCfg = LEVEL_CONFIGS.find((l) => l.id === this.specialModeState.bossIndex);
          const bossIdx = Math.max(1, (this.specialModeState.bossIndex || 11) - 10);
          this.dom.hudCrystals.textContent = `Boss ${bossIdx}/3: ${bossCfg ? bossCfg.name : ''}`;
        } else {
          this.dom.hudCrystals.textContent = `Crystals: ${this.collectedCount}/${this.activeLevel.crystalTarget}`;
        }
      } else if (pt === 'laser') {
        if (this.ringPuzzle) {
          const rDone = this.ringPuzzle.rings.filter((r) => Math.round(r.angleDeg) % 360 === 0).length;
          this.dom.hudCrystals.textContent = this.laserSolved
            ? 'Rings & Laser: Solved'
            : `Rings: ${rDone}/3 • Beam: ${this.laserSolved ? 1 : 0}/1`;
        } else {
          this.dom.hudCrystals.textContent = this.laserSolved ? 'Laser: Solved' : 'Laser: 0 / 1';
        }
      } else if (pt === 'laser_avoid') {
        const done = this.overrideTerminal && this.overrideTerminal.active;
        const gDone = this.gearUnits.filter((gu) => gu.engaged).length;
        this.dom.hudCrystals.textContent = done
          ? 'Override: 1/1'
          : `Gears: ${gDone}/${this.gearUnits.length} • Override: 0/1`;
      } else if (pt === 'moving_platforms') {
        this.dom.hudCrystals.textContent = `Sky Crystals: ${this.collectedCount}/${this.activeLevel.crystalTarget}`;
      } else if (pt === 'crystals_charge') {
        const charged = this.energyPedestal && this.energyPedestal.charged;
        const guardian = this.sentinels.find((bot) => bot.type === 'guardian');
        const bossStatus = guardian
          ? guardian.defeated
            ? ' • Guardian: Defeated'
            : ` • Guardian: ${guardian.shielded ? 'Shielded' : 'Exposed'}`
          : '';
        this.dom.hudCrystals.textContent = charged
          ? 'Core: Charged'
          : `Energy: ${this.collectedCount}/${this.activeLevel.crystalTarget} • Nodes: ${nodesDone}/${this.energyNodes.length}${bossStatus}`;
      } else if (pt === 'memory_sequence') {
        const ms = this.memoryState;
        const cur = ms ? Math.min(ms.roundIndex + (ms.solved ? 0 : 1), ms.rounds.length) : 1;
        const curSeqLen = ms && ms.rounds[ms.roundIndex] ? ms.rounds[ms.roundIndex].length : 3;
        const routeDone = this.mazeSwitches.filter((sw) => sw.active).length;
        this.dom.hudCrystals.textContent = ms && ms.solved
          ? `Memory: Solved • Route: ${routeDone}/${this.mazeSwitches.length}`
          : `Round: ${cur}/${ms ? ms.rounds.length : 3} (${ms ? ms.stepIndex : 0}/${curSeqLen}) • Route: ${routeDone}/${this.mazeSwitches.length}`;
      } else if (pt === 'maze') {
        const gStatus = this.mazeGate ? (this.mazeGate.isOpen ? ' • Gate: Open' : ' • Gate: Shut') : '';
        const bossReady = !this.sentinels.some((bot) => bot.type === 'guardian' && !bot.defeated);
        const barriersDone = this.phaseBarriers.filter((pb) => pb.unlocked).length;
        this.dom.hudCrystals.textContent =
          `Keys: ${this.collectedMazeKeys}/${this.mazeKeys.length} • Barriers: ${barriersDone}/${this.phaseBarriers.length} • Golem: ${bossReady ? 'Down' : 'Active'}${gStatus}`;
      } else if (pt === 'gravity') {
        const dirArrow = this.player.gravityDir < 0 ? '▲' : '▼';
        const shiftTxt = this.player.airShiftReady ? 'READY' : 'USED';
        this.dom.hudCrystals.textContent = `Cores: ${this.collectedCount}/${this.activeLevel.crystalTarget} (${dirArrow}) • ${shiftTxt}`;
      } else if (pt === 'castle_finale') {
        const solTxt = this.solenoidDevice && this.solenoidDevice.active ? '1/1' : '0/1';
        this.dom.hudCrystals.textContent = `Seals: ${this.collectedCount}/${this.activeLevel.crystalTarget} • Beam: ${this.laserSolved ? '1/1' : '0/1'} • Sol: ${solTxt}`;
      } else if (pt === 'boss_shadow' || pt === 'boss_inferno' || pt === 'boss_overlord') {
        const boss = this.sentinels.find((bot) => bot.type === 'guardian');
        if (boss && !boss.defeated) {
          const coolants = pt === 'boss_inferno' ? ` • Coolants: ${this.gearUnits.filter((g) => g.engaged).length}/${this.gearUnits.length}` : '';
          this.dom.hudCrystals.textContent = `Boss HP: ${boss.hp}/${boss.maxHp} (Phase ${boss.stage || 1}/3)${coolants}`;
        } else {
          this.dom.hudCrystals.textContent = 'Boss Defeated — Enter Exit Gate!';
        }
      } else {
        this.dom.hudCrystals.textContent = `Crystals: ${this.collectedCount}/${this.activeLevel.crystalTarget}`;
      }
      if (this.dom.btnAbility) {
        const abilityBase = this.activeLevel.abilityName || 'ABILITY (Shift)';
        const hasVision = this.memoryVisionTimer > 0;
        const hasShield = this.player.shieldTimer > 0.7;
        const ready = pt === 'gravity' ? this.player.onGround || this.player.airShiftReady : this.abilityCooldown <= 0;
        this.dom.btnAbility.classList.toggle('ready', ready && !hasVision && !hasShield);
        this.dom.btnAbility.classList.toggle('active-buff', hasVision || hasShield);
        this.dom.btnAbility.classList.toggle('cooldown', !ready && !hasVision && !hasShield);
        let pct = 100;
        let labelText = abilityBase;
        if (hasVision) {
          pct = clamp((this.memoryVisionTimer / 5.0) * 100, 0, 100);
          labelText = `VISION ${this.memoryVisionTimer.toFixed(1)}s`;
        } else if (hasShield && this.activeLevel.id === 5) {
          pct = clamp((this.player.shieldTimer / (this.shieldMaxDuration || 2.4)) * 100, 0, 100);
          labelText = `SHIELD ${this.player.shieldTimer.toFixed(1)}s`;
        } else if (this.abilityCooldown > 0 && pt !== 'gravity') {
          pct = clamp((1 - this.abilityCooldown / Math.max(0.5, this.abilityMaxCooldown)) * 100, 0, 100);
          labelText = `${abilityBase.replace(/ \((?:F|Shift)\)/, '')} (${this.abilityCooldown.toFixed(1)}s)`;
        }
        if (this.dom.btnAbilityText) {
          this.dom.btnAbilityText.textContent = labelText;
        }
        if (this.dom.abilityMeter) {
          this.dom.abilityMeter.style.width = `${pct}%`;
        }
        if (this.dom.touchAbility) {
          this.dom.touchAbility.classList.toggle('active-buff', hasVision || hasShield);
          this.dom.touchAbility.classList.toggle('cooldown', !ready && !hasVision && !hasShield);
          if (this.dom.touchAbilityMeter) {
            this.dom.touchAbilityMeter.style.width = `${pct}%`;
          }
        }
      }
      const modeRecBest = this.specialMode && this.progression.modeRecords[this.specialMode]
        ? this.progression.modeRecords[this.specialMode].bestTime
        : null;
      const best = this.specialMode ? modeRecBest : this.progression.getBestTime(this.activeLevel.id);
      this.dom.hudBestTime.textContent = `Best: ${best !== null ? formatTime(best) : '--:--'}`;
      const maxH = this.maxHearts || 3;
      if (this.dom.hudHearts) {
        this.dom.hudHearts.textContent = '♥'.repeat(this.hearts) + '♡'.repeat(Math.max(0, maxH - this.hearts));
        this.dom.hudHearts.style.color = this.hearts <= 1 ? '#fca5a5' : '';
      }
      if (this.dom.hudCoins) this.dom.hudCoins.textContent = String(this.progression.coins);
      const charges = this.progression.shieldCharges || 0;
      const activeSec = this.survivalShieldTimer;
      if (this.dom.hudShields) {
        this.dom.hudShields.textContent = activeSec > 0 ? `${activeSec.toFixed(1)}s (${charges})` : String(charges);
      }
      if (this.dom.hudPowerups) {
        const activeBoosts = [];
        if (activeSec > 0) activeBoosts.push(`SHIELD ${activeSec.toFixed(1)}s`);
        else if (this.shieldPowerTimer > 0) activeBoosts.push(`SHIELD ${this.shieldPowerTimer.toFixed(1)}s`);
        if (this.speedPowerTimer > 0) activeBoosts.push(`SPD ${this.speedPowerTimer.toFixed(1)}s`);
        if (this.extraJumpPowerTimer > 0) activeBoosts.push(`JMP ${this.extraJumpPowerTimer.toFixed(1)}s`);
        this.dom.hudPowerups.textContent = activeBoosts.length ? activeBoosts.join(' • ') : 'NONE';
      }
      if (this.dom.btnShield) {
        this.dom.btnShield.classList.toggle('active-shield', activeSec > 0);
        this.dom.btnShield.classList.toggle('ready', activeSec <= 0 && charges > 0);
        this.dom.btnShield.classList.toggle('empty', activeSec <= 0 && charges <= 0);
        if (this.dom.btnShieldText) {
          this.dom.btnShieldText.textContent = activeSec > 0 ? `SHIELD ${activeSec.toFixed(1)}s` : `SHIELD (${charges})`;
        }
      }
      if (this.dom.touchShield) {
        this.dom.touchShield.classList.toggle('active-shield', activeSec > 0);
        this.dom.touchShield.classList.toggle('empty', activeSec <= 0 && charges <= 0);
        if (this.dom.touchShieldCount) {
          this.dom.touchShieldCount.textContent = activeSec > 0 ? `${Math.ceil(activeSec)}s` : String(charges);
        }
      }
      this.updateTimerDisplay();
    }

    intersectRaySegment(ox, oy, dx, dy, x1, y1, x2, y2) {
      const rx = x2 - x1;
      const ry = y2 - y1;
      const denom = dx * ry - dy * rx;
      if (Math.abs(denom) < 1e-6) return null;
      const qpx = x1 - ox;
      const qpy = y1 - oy;
      const t = (qpx * ry - qpy * rx) / denom;
      const u = (qpx * dy - qpy * dx) / denom;
      if (t > 2 && u >= 0 && u <= 1) {
        return { t, x: ox + dx * t, y: oy + dy * t };
      }
      return null;
    }

    intersectRayAABB(ox, oy, dx, dy, box) {
      let tMin = -Infinity;
      let tMax = Infinity;
      if (Math.abs(dx) < 1e-6) {
        if (ox < box.x || ox > box.x + box.w) return null;
      } else {
        let tx1 = (box.x - ox) / dx;
        let tx2 = (box.x + box.w - ox) / dx;
        if (tx1 > tx2) {
          const tmp = tx1;
          tx1 = tx2;
          tx2 = tmp;
        }
        tMin = Math.max(tMin, tx1);
        tMax = Math.min(tMax, tx2);
        if (tMin > tMax) return null;
      }
      if (Math.abs(dy) < 1e-6) {
        if (oy < box.y || oy > box.y + box.h) return null;
      } else {
        let ty1 = (box.y - oy) / dy;
        let ty2 = (box.y + box.h - oy) / dy;
        if (ty1 > ty2) {
          const tmp = ty1;
          ty1 = ty2;
          ty2 = tmp;
        }
        tMin = Math.max(tMin, ty1);
        tMax = Math.min(tMax, ty2);
        if (tMin > tMax) return null;
      }
      if (tMax < 2) return null;
      const hitT = tMin > 2 ? tMin : tMax;
      if (hitT <= 2) return null;
      return { t: hitT, x: ox + dx * hitT, y: oy + dy * hitT };
    }

    intersectRayCircle(ox, oy, dx, dy, cx, cy, r) {
      const fx = ox - cx;
      const fy = oy - cy;
      const a = dx * dx + dy * dy;
      const b = 2 * (fx * dx + fy * dy);
      const c = fx * fx + fy * fy - r * r;
      const disc = b * b - 4 * a * c;
      if (disc < 0) return null;
      const sqrtDisc = Math.sqrt(disc);
      const t1 = (-b - sqrtDisc) / (2 * a);
      const t2 = (-b + sqrtDisc) / (2 * a);
      const hitT = t1 > 2 ? t1 : t2 > 2 ? t2 : null;
      if (hitT === null) return null;
      return { t: hitT, x: ox + dx * hitT, y: oy + dy * hitT };
    }

    traceLaserPath() {
      if (!this.laserEmitter) {
        return { segments: [], receiverHit: false };
      }

      const segments = [];
      let ox = this.laserEmitter.x;
      let oy = this.laserEmitter.y;
      let dx = this.laserEmitter.dirX;
      let dy = this.laserEmitter.dirY;
      let lastMirror = null;
      let receiverHit = false;
      const platforms = this.activeLevel.platforms;
      const closedDoorRect =
        this.door && !this.door.isPassable
          ? { x: this.door.x, y: this.door.y - this.door.h, w: this.door.w, h: this.door.h }
          : null;

      for (let bounce = 0; bounce < 10; bounce++) {
        let bestT = Infinity;
        let bestHit = null;
        let hitKind = 'bounds';
        let hitMirror = null;

        // Chamber boundary walls (26..1254, 26..700)
        if (dx > 1e-6) {
          const t = (CONFIG.LOGICAL_WIDTH - 26 - ox) / dx;
          if (t > 2 && t < bestT) {
            bestT = t;
            bestHit = { x: CONFIG.LOGICAL_WIDTH - 26, y: oy + dy * t };
            hitKind = 'bounds';
          }
        } else if (dx < -1e-6) {
          const t = (26 - ox) / dx;
          if (t > 2 && t < bestT) {
            bestT = t;
            bestHit = { x: 26, y: oy + dy * t };
            hitKind = 'bounds';
          }
        }
        if (dy > 1e-6) {
          const t = (CONFIG.LOGICAL_HEIGHT - 20 - oy) / dy;
          if (t > 2 && t < bestT) {
            bestT = t;
            bestHit = { x: ox + dx * t, y: CONFIG.LOGICAL_HEIGHT - 20 };
            hitKind = 'bounds';
          }
        } else if (dy < -1e-6) {
          const t = (26 - oy) / dy;
          if (t > 2 && t < bestT) {
            bestT = t;
            bestHit = { x: ox + dx * t, y: 26 };
            hitKind = 'bounds';
          }
        }

        // Solid non-optical platforms block the beam
        for (const p of platforms) {
          if (p.optical) continue;
          const hit = this.intersectRayAABB(ox, oy, dx, dy, p);
          if (hit && hit.t < bestT) {
            bestT = hit.t;
            bestHit = { x: hit.x, y: hit.y };
            hitKind = 'wall';
            hitMirror = null;
          }
        }

        if (closedDoorRect) {
          const hit = this.intersectRayAABB(ox, oy, dx, dy, closedDoorRect);
          if (hit && hit.t < bestT) {
            bestT = hit.t;
            bestHit = { x: hit.x, y: hit.y };
            hitKind = 'wall';
            hitMirror = null;
          }
        }

        // Mirrors
        const halfL = 22;
        const diag = halfL * Math.SQRT1_2;
        for (const m of this.mirrors) {
          if (m === lastMirror) continue;
          const px = m.x + m.w / 2;
          const py = m.y - m.pivotOffsetY;
          let x1, y1, x2, y2;
          if (m.angleMode === '/') {
            x1 = px - diag;
            y1 = py + diag;
            x2 = px + diag;
            y2 = py - diag;
          } else if (m.angleMode === '\\') {
            x1 = px - diag;
            y1 = py - diag;
            x2 = px + diag;
            y2 = py + diag;
          } else {
            x1 = px;
            y1 = py - halfL;
            x2 = px;
            y2 = py + halfL;
          }
          const hit = this.intersectRaySegment(ox, oy, dx, dy, x1, y1, x2, y2);
          if (hit && hit.t < bestT) {
            bestT = hit.t;
            bestHit = { x: px, y: py };
            hitKind = 'mirror';
            hitMirror = m;
          }
        }

        // Target receiver
        if (this.laserReceiver) {
          const hit = this.intersectRayCircle(
            ox,
            oy,
            dx,
            dy,
            this.laserReceiver.x,
            this.laserReceiver.y,
            this.laserReceiver.r
          );
          if (hit && hit.t < bestT) {
            bestT = hit.t;
            bestHit = { x: hit.x, y: hit.y };
            hitKind = 'receiver';
            hitMirror = null;
          }
        }

        if (!bestHit) break;
        segments.push({ x1: ox, y1: oy, x2: bestHit.x, y2: bestHit.y });

        if (hitKind === 'receiver') {
          receiverHit = true;
          break;
        }
        if (hitKind !== 'mirror' || !hitMirror) {
          break;
        }

        // Reflect direction vector based on mirror angleMode
        const mode = hitMirror.angleMode;
        if (mode === '/') {
          const ndx = -dy;
          const ndy = -dx;
          dx = ndx;
          dy = ndy;
        } else if (mode === '\\') {
          const ndx = dy;
          const ndy = dx;
          dx = ndx;
          dy = ndy;
        } else {
          // '|' vertical reflector bounces horizontal rays back horizontally and stops vertical ones
          if (Math.abs(dx) > 0.5) {
            dx = -dx;
          } else {
            break;
          }
        }

        ox = bestHit.x;
        oy = bestHit.y;
        lastMirror = hitMirror;
      }

      return { segments, receiverHit };
    }

    updateLaserPuzzle(allowAudio = true) {
      const pt = this.activeLevel.puzzleType;
      if ((pt !== 'laser' && pt !== 'castle_finale') || !this.laserEmitter) {
        this.laserSegments = [];
        return;
      }

      const result = this.traceLaserPath();
      this.laserSegments = result.segments;
      const ringLocked = Boolean(pt === 'laser' && this.ringPuzzle && !this.ringPuzzle.solved);
      const effectiveHit = result.receiverHit && !ringLocked;
      if (this.laserReceiver) {
        this.laserReceiver.activated = effectiveHit;
      }

      if (result.receiverHit && ringLocked && allowAudio) {
        this.showTemporaryBanner('Beam Aligned! Solve 3 Ring Relays (Shift) to unlock Receiver!', 1.8);
      }

      if (effectiveHit && !this.laserSolved) {
        this.laserSolved = true;
        if (allowAudio) {
          this.sound.playLaserSolved();
        }
        if (pt === 'laser') {
          this.puzzleSolved = true;
          if (this.door && !this.door.isOpen) {
            this.door.isOpen = true;
            if (allowAudio) this.sound.playDoorOpen();
          }
          this.dom.puzzleBanner.textContent = 'Laser & Ring Puzzle Solved!';
          this.dom.puzzleBanner.classList.remove('hidden');
        } else if (pt === 'castle_finale') {
          this.checkCastleFinaleUnlock(allowAudio);
        }
      }
    }

    checkCastleFinaleUnlock(allowAudio = true) {
      const solenoidReady =
        !this.castleGate || (this.solenoidDevice && this.solenoidDevice.active);
      const bossDefeated = !this.sentinels.some((b) => b.type === 'guardian' && !b.defeated);
      if (
        this.activeLevel.puzzleType === 'castle_finale' &&
        this.laserSolved &&
        this.collectedCount >= this.activeLevel.crystalTarget &&
        solenoidReady &&
        bossDefeated &&
        !this.puzzleSolved
      ) {
        this.puzzleSolved = true;
        if (this.door && !this.door.isOpen) {
          this.door.isOpen = true;
          if (allowAudio) this.sound.playDoorOpen();
        }
        this.crystalToastTimer = 0;
        this.dom.puzzleBanner.textContent = 'Citadel Gate Unlocked!';
        this.dom.puzzleBanner.classList.remove('hidden');
      }
    }

    damageGuardian(bot, dmg = 1) {
      if (!bot || bot.defeated || bot.hitTimer > 0) return false;
      if (bot.shielded && bot.pinLockTimer <= 0) {
        this.showTemporaryBanner('Guardian Shielded! Use Crystal Burst or pin it with the magnetic block!', 1.8);
        bot.stunTimer = 0.18;
        return false;
      }
      bot.hp = Math.max(0, bot.hp - dmg);
      bot.hitTimer = 0.32;
      bot.stunTimer = 0.55;
      bot.shielded = true;
      bot.shieldTimer = 0;
      bot.pinLockTimer = 0;
      this.player.attackAnimTimer = 0.24;
      this.cameraShakeTimer = 0.16;
      this.rewardFlashTimer = Math.max(this.rewardFlashTimer, 0.2);
      this.spawnFloatingText(bot.x + bot.w / 2, bot.y - bot.h - 10, `-${dmg} HP!`, '#fde047');
      this.collectionEffects.push({
        x: bot.x + bot.w / 2,
        y: bot.y - bot.h / 2,
        inverted: false,
        elapsed: 0,
        duration: 0.35
      });
      if (bot.hp <= 0) {
        bot.defeated = true;
        bot.defeatTimer = 1.65;
        bot.shielded = false;
        bot.activeAttack = null;
        bot.warningTimer = 0;
        this.rewardFlashTimer = Math.max(this.rewardFlashTimer, 0.42);
        this.abilityEffects.push({
          x: bot.x + bot.w / 2,
          y: bot.y - bot.h / 2,
          elapsed: 0,
          duration: 0.65,
          maxRadius: 210,
          color: '#ffe066'
        });
        this.spawnFloatingText(bot.x + bot.w / 2, bot.y - bot.h - 24, 'VICTORY!', '#86efac');
        this.sound.playCoreCharge();
        const defeatLabel = this.activeLevel.puzzleType === 'crystals_charge'
          ? 'Amber Guardian Defeated!'
          : `${bot.label || 'Crystal Guardian'} Defeated!`;
        this.showTemporaryBanner(defeatLabel, 2.2);
        if (this.activeLevel.puzzleType === 'castle_finale') {
          this.checkCastleFinaleUnlock(true);
        } else if (this.activeLevel.puzzleType === 'maze') {
          this.checkMazeUnlock(true);
        } else if (this.activeLevel.puzzleType === 'crystals_charge' && !this.specialMode) {
          const bossRes = this.progression.markBossDefeated(this.activeLevel.id);
          this.buildLevelRegistry();
          this.updateHUD();
          if (bossRes.bounty > 0) {
            const ach = this.formatAchievementUnlockNotice(bossRes.achievements);
            this.showRewardNotice(`Guardian Bounty: +${bossRes.bounty} Amber Coins!${ach ? ` • ${ach}` : ''}`);
          }
          const nodesReady = this.activeEnergyNodeCount >= this.energyNodes.length;
          if (this.collectedCount >= this.activeLevel.crystalTarget && nodesReady) {
            this.showTemporaryBanner('Guardian Down! Charge the Central Core Pedestal (E)!', 2.2);
          }
        } else if (!this.specialMode && (this.activeLevel.puzzleType === 'boss_shadow' ||
                   this.activeLevel.puzzleType === 'boss_inferno' ||
                   this.activeLevel.puzzleType === 'boss_overlord')) {
          const bossRes = this.progression.markBossDefeated(this.activeLevel.id);
          this.puzzleSolved = true;
          this.door.isOpen = true;
          this.buildLevelRegistry();
          this.updateHUD();
          const ach = this.formatAchievementUnlockNotice(bossRes.achievements);
          if (bossRes.bounty > 0 || ach) {
            this.showRewardNotice(
              `${bossRes.bounty > 0 ? `Boss Bounty: +${bossRes.bounty} Amber Coins!` : 'Boss Victory!'}${ach ? ` • ${ach}` : ''}`
            );
          }
          this.showTemporaryBanner(
            this.activeLevel.id === 13 ? 'AMBER OVERLORD VANQUISHED — STEP INTO EXIT GATE →' : `${bot.label || 'BOSS'} DEFEATED — ENTER EXIT GATE →`,
            3.5
          );
        }
      } else {
        const prevStage = bot.stage || 1;
        const ratio = clamp(bot.hp / bot.maxHp, 0, 1);
        const nextStage = ratio > 0.66 ? 1 : ratio > 0.33 ? 2 : 3;
        bot.stage = nextStage;
        this.sound.playAbilityPulse();
        if (nextStage > prevStage) {
          this.abilityEffects.push({
            x: bot.x + bot.w / 2,
            y: bot.y - bot.h / 2,
            elapsed: 0,
            duration: 0.45,
            maxRadius: 155,
            color: bot.id === 'SHADOW_TITAN' ? '#818cf8' : bot.id === 'INFERNO_MACHINE' ? '#ef4444' : '#ffe066'
          });
          this.spawnFloatingText(bot.x + bot.w / 2, bot.y - bot.h - 26, `STAGE ${nextStage}!`, '#fde047');
          this.showTemporaryBanner(`STAGE ${nextStage}: ${bot.label || 'Boss'} Enraged! HP: ${bot.hp}/${bot.maxHp}`, 2.0);
        } else {
          this.showTemporaryBanner(`${bot.label || 'Crystal Guardian'} Hit! HP: ${bot.hp}/${bot.maxHp}`, 1.4);
        }
      }
      return true;
    }

    isNearInteractiveUI() {
      if (this.routeSelectionOpen) return true;
      if (this.memoryState && this.memoryState.isPlayingSeq && !this.memoryState.solved) return true;
      return Boolean(
        this.isNearPowerSwitch() ||
        this.findNearbyMirror() ||
        this.isNearOverrideTerminal() ||
        this.findNearbyEnergyNode() ||
        this.isNearEnergyPedestal() ||
        this.findNearbyMazeSwitch() ||
        this.findNearbyMazeLever() ||
        this.findNearbyGearUnit(56) ||
        this.findNearbyRingRelay(56)
      );
    }

    updateGuardianBossAttacks(dt) {
      const pt = this.activeLevel.puzzleType;
      if (pt !== 'crystals_charge' && pt !== 'boss_shadow' && pt !== 'boss_inferno' && pt !== 'boss_overlord' && pt !== 'special-boss-rush') return;
      for (const bot of this.sentinels) {
        if (bot.type !== 'guardian') continue;
        if (bot.defeated) {
          bot.defeatTimer = Math.max(0, (bot.defeatTimer || 0) - dt);
          continue;
        }

        const ratio = clamp(bot.hp / bot.maxHp, 0, 1);
        bot.stage = ratio > 0.66 ? 1 : ratio > 0.33 ? 2 : 3;

        if (bot.warningTimer > 0) {
          bot.warningTimer = Math.max(0, bot.warningTimer - dt);
          if (bot.warningTimer === 0) {
            bot.activeAttack = bot.warningPattern;
            bot.activeTimer = bot.activeAttack === 1 ? 0.72 : 0.9;
            if (bot.id === 'SHADOW_TITAN' && bot.activeAttack === 2 && typeof bot.blinkTargetX === 'number') {
              bot.x = clamp(bot.blinkTargetX - bot.w / 2, bot.minX, bot.maxX - bot.w);
              this.abilityEffects.push({
                x: bot.x + bot.w / 2,
                y: bot.y - bot.h / 2,
                elapsed: 0,
                duration: 0.35,
                maxRadius: 120,
                color: '#818cf8'
              });
            }
          }
          continue;
        }

        if (bot.activeAttack !== null) {
          bot.activeTimer = Math.max(0, bot.activeTimer - dt);
          const cx = bot.x + bot.w / 2;
          const px = this.player.centerX;
          const py = this.player.centerY;
          const isShadow = bot.id === 'SHADOW_TITAN';
          const isInferno = bot.id === 'INFERNO_MACHINE';
          const isOverlord = bot.id === 'AMBER_OVERLORD';

          if (bot.activeAttack === 0 && bot.activeTimer > 0.16) {
            if (isShadow) {
              if (py > bot.y - 68 && Math.abs(px - cx) < 285) {
                this.triggerHazardReset('Void Shockwave! Jump onto a Shadow Ledge!', true);
              }
            } else if (isInferno) {
              if (Math.abs(py - (bot.y - bot.h * 0.48)) < 52 && Math.abs(px - cx) < 330) {
                this.triggerHazardReset('Magma Sweep! Dodge or leap over!', true);
              }
            } else if (isOverlord) {
              if (Math.abs(py - (bot.y - bot.h / 2)) < 68 && Math.abs(px - cx) < 310) {
                this.triggerHazardReset('Sovereign Resonance Beam!', true);
              }
            } else {
              const onPulseLine = Math.abs(py - (bot.y - bot.h / 2)) < 70 && Math.abs(px - cx) < 230;
              if (onPulseLine) this.triggerHazardReset('Amber Pulse! Returned to Start', true);
            }
          } else if (bot.activeAttack === 1 && bot.activeTimer > 0.16) {
            const span = isShadow ? 175 : isInferno ? 150 : 155;
            const halfW = isShadow ? 55 : isInferno ? 62 : 70;
            const zone1 = cx - span;
            const zone2 = cx + span;
            const tall = isOverlord ? 210 : isInferno ? 175 : 145;
            if ((Math.abs(px - zone1) < halfW || Math.abs(px - zone2) < halfW) && py > bot.y - tall) {
              const msg = isShadow ? 'Eclipse Pillar!' : isInferno ? 'Crucible Geyser!' : isOverlord ? 'Royal Guillotine!' : 'Amber Slam! Returned to Start';
              this.triggerHazardReset(msg, true);
            }
          } else if (bot.activeAttack === 2) {
            if (isShadow) {
              if (bot.activeTimer > 0.25 && Math.hypot(px - cx, py - (bot.y - bot.h / 2)) < 125) {
                this.triggerHazardReset('Umbral Blink Nova!', true);
              }
            } else {
              const pullRadius = isOverlord ? 295 : 270;
              if (Math.abs(px - cx) < pullRadius && this.player.shieldTimer <= 0 && this.survivalShieldTimer <= 0) {
                this.player.x += Math.sign(cx - px) * (isOverlord ? 85 : 75) * dt;
                if (Math.abs(px - cx) < (isInferno ? 85 : 78)) {
                  this.triggerHazardReset(isInferno ? 'Overheat Core Eruption!' : 'Magnetic Lock! Returned to Start', true);
                }
              }
            }
          }

          if (bot.activeTimer === 0) {
            bot.activeAttack = null;
            bot.blinkTargetX = null;
            if (pt === 'crystals_charge') {
              bot.attackTimer = bot.stage === 1 ? 3.8 : bot.stage === 2 ? 3.1 : 2.5;
            } else {
              bot.attackTimer = bot.stage === 1 ? 2.5 : bot.stage === 2 ? 1.95 : 1.5;
            }
          }
          continue;
        }

        bot.attackTimer = Math.max(0, bot.attackTimer - dt);
        if (bot.attackTimer === 0) {
          let pattern = (bot.lastPattern + 1 + Math.floor(Math.random() * 2)) % 3;
          if (pattern === bot.lastPattern) pattern = (pattern + 1) % 3;
          bot.lastPattern = pattern;
          bot.warningPattern = pattern;
          if (bot.id === 'SHADOW_TITAN' && pattern === 2) {
            bot.blinkTargetX = clamp(this.player.centerX, bot.minX + bot.w / 2, bot.maxX - bot.w / 2);
          }
          bot.warningTimer = pt === 'crystals_charge'
            ? (bot.stage === 3 ? 1.0 : 1.25)
            : (bot.stage === 3 ? 0.78 : bot.stage === 2 ? 0.92 : 1.08);
          const labelMap = bot.id === 'SHADOW_TITAN'
            ? ['Shadow Titan: Void Shockwave!', 'Shadow Titan: Eclipse Pillars!', 'Shadow Titan: Umbral Blink!']
            : bot.id === 'INFERNO_MACHINE'
              ? ['Inferno Machine: Magma Sweep!', 'Inferno Machine: Crucible Geysers!', 'Inferno Machine: Overheat Vortex!']
              : bot.id === 'AMBER_OVERLORD'
                ? ['Amber Overlord: Sovereign Beam!', 'Amber Overlord: Royal Guillotine!', 'Amber Overlord: Solenoid Graviton!']
                : ['Guardian: Amber Pulse!', 'Guardian: Amber Slam!', 'Guardian: Magnetic Lock!'];
          this.showTemporaryBanner(labelMap[pattern], bot.warningTimer);
        }
      }
    }

    renderGuardianBossWarnings(ctx) {
      const pt = this.activeLevel.puzzleType;
      if (pt !== 'crystals_charge' && pt !== 'boss_shadow' && pt !== 'boss_inferno' && pt !== 'boss_overlord' && pt !== 'special-boss-rush') return;
      for (const bot of this.sentinels) {
        if (bot.type !== 'guardian' || bot.defeated) continue;
        const cx = bot.x + bot.w / 2;
        const isShadow = bot.id === 'SHADOW_TITAN';
        const isInferno = bot.id === 'INFERNO_MACHINE';
        const isOverlord = bot.id === 'AMBER_OVERLORD';
        const accent = isShadow ? '#818cf8' : isInferno ? '#ef4444' : '#ffe066';

        // Sleek top-center Boss Health Plate for Boss Levels 11-13 & Boss Rush
        if (pt !== 'crystals_charge') {
          ctx.save();
          const plateW = 360;
          const px0 = 640 - plateW / 2;
          ctx.fillStyle = 'rgba(10, 7, 5, 0.88)';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(px0, 56, plateW, 28, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = 'rgba(40, 28, 18, 0.9)';
          ctx.fillRect(px0 + 10, 73, plateW - 20, 6);
          ctx.fillStyle = bot.shielded ? accent : '#38bdf8';
          ctx.fillRect(px0 + 10, 73, (plateW - 20) * clamp(bot.hp / bot.maxHp, 0, 1), 6);
          ctx.fillStyle = '#fff7d6';
          ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
          ctx.textAlign = 'center';
          const status = bot.shielded ? 'SHIELD [PRESS F]' : 'CORE EXPOSED — STOMP!';
          ctx.fillText(`${bot.label} • STAGE ${bot.stage || 1}/3 (${bot.hp}/${bot.maxHp}) • ${status}`, 640, 68);
          ctx.restore();
        }

        if (bot.warningTimer > 0) {
          ctx.save();
          ctx.fillStyle = isShadow ? 'rgba(129, 140, 248, 0.22)' : isInferno ? 'rgba(239, 68, 68, 0.22)' : 'rgba(251, 191, 36, 0.18)';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 3;
          if (bot.warningPattern === 0) {
            const halfW = isShadow ? 285 : isInferno ? 330 : isOverlord ? 310 : 230;
            const yTop = isShadow ? bot.y - 68 : bot.y - bot.h / 2 - 28;
            ctx.fillRect(cx - halfW, yTop, halfW * 2, 64);
            ctx.strokeRect(cx - halfW, yTop, halfW * 2, 64);
          } else if (bot.warningPattern === 1) {
            const span = isShadow ? 175 : isInferno ? 150 : isOverlord ? 155 : 145;
            const halfW = isShadow ? 55 : isInferno ? 62 : 70;
            const tall = isOverlord ? 210 : isInferno ? 175 : isShadow ? 145 : 90;
            for (const x of [cx - span, cx + span]) {
              ctx.fillRect(x - halfW, bot.y - tall, halfW * 2, tall);
              ctx.strokeRect(x - halfW, bot.y - tall, halfW * 2, tall);
            }
          } else if (isShadow && typeof bot.blinkTargetX === 'number') {
            ctx.beginPath();
            ctx.arc(bot.blinkTargetX, bot.y - bot.h / 2, 125, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(cx, bot.y - bot.h / 2, isOverlord ? 295 : 270, 0, Math.PI * 2);
            ctx.fillStyle = isInferno ? 'rgba(249, 115, 22, 0.16)' : 'rgba(56, 189, 248, 0.12)';
            ctx.fill();
            ctx.strokeStyle = isInferno ? '#f97316' : '#67e8f9';
            ctx.stroke();
          }
          ctx.fillStyle = '#fff7d6';
          ctx.font = 'bold 13px "Cascadia Mono", Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('WARNING', cx, bot.y - bot.h - 26);
          ctx.restore();
        } else if (bot.activeAttack !== null) {
          ctx.save();
          ctx.fillStyle = isShadow ? 'rgba(99, 102, 241, 0.34)' : isInferno ? 'rgba(239, 68, 68, 0.36)' : 'rgba(250, 204, 21, 0.30)';
          if (bot.activeAttack === 0) {
            const halfW = isShadow ? 285 : isInferno ? 330 : isOverlord ? 310 : 230;
            const yTop = isShadow ? bot.y - 68 : bot.y - bot.h / 2 - 28;
            ctx.fillRect(cx - halfW, yTop, halfW * 2, 64);
          } else if (bot.activeAttack === 1) {
            const span = isShadow ? 175 : isInferno ? 150 : isOverlord ? 155 : 145;
            const halfW = isShadow ? 55 : isInferno ? 62 : 70;
            const tall = isOverlord ? 210 : isInferno ? 175 : isShadow ? 145 : 90;
            for (const x of [cx - span, cx + span]) {
              ctx.fillRect(x - halfW, bot.y - tall, halfW * 2, tall);
            }
          }
          ctx.restore();
        }
      }
    }

    collectCrystalItem(c) {
      if (!c || c.collected) return false;
      if (c.hidden) {
        this.showPrompt('Veiled Crystal — Press [F] CRYSTAL POWER near it to awaken!');
        return false;
      }
      c.collected = true;
      this.rewardFlashTimer = Math.max(this.rewardFlashTimer, 0.22);
      this.spawnFloatingText(c.x, c.inverted ? c.y + 18 : c.y - 26, '+1 CRYSTAL', '#ffd166');
      this.collectionEffects.push({
        x: c.x,
        y: c.y,
        inverted: Boolean(c.inverted),
        elapsed: 0,
        duration: 0.35
      });
      const count = this.collectedCount;
      this.sound.playCrystalCollect(count - 1);
      if (!this.specialMode) {
        this.progression.recordCrystalCount(this.activeLevel.id, count);
      }

      const pt = this.activeLevel.puzzleType;
      if (pt === 'crystals_charge') {
        const allNodes = this.activeEnergyNodeCount >= this.energyNodes.length;
        if (count >= this.activeLevel.crystalTarget && allNodes) {
          this.showTemporaryBanner('All Energy Ready! Charge Core Pedestal (E)!', 2.4);
        } else if (count >= this.activeLevel.crystalTarget) {
          this.showTemporaryBanner('4 Crystals Ready! Activate Energy Nodes (E or F)!', 2.4);
        } else {
          this.showTemporaryBanner('Crystal Collected! (+Energy)');
        }
      } else if (pt === 'castle_finale') {
        if (
          this.laserSolved &&
          count >= this.activeLevel.crystalTarget &&
          (!this.castleGate || (this.solenoidDevice && this.solenoidDevice.active))
        ) {
          this.checkCastleFinaleUnlock(true);
        } else {
          this.showTemporaryBanner(`Royal Seal ${count}/${this.activeLevel.crystalTarget} Claimed!`);
        }
      } else if (pt === 'gravity') {
        const pylonsReady = this.polarityPylons.length > 0 &&
          this.polarityPylons.every((pylon) => pylon.triggered);
        if (count >= this.activeLevel.crystalTarget && pylonsReady && this.polarityBridgeActive) {
          this.puzzleSolved = true;
          if (this.door && !this.door.isOpen) {
            this.door.isOpen = true;
            this.sound.playDoorOpen();
          }
          this.crystalToastTimer = 0;
          this.dom.puzzleBanner.textContent = 'Polarity Cores Synced! Door Unlocked!';
          this.dom.puzzleBanner.classList.remove('hidden');
        } else if (count >= this.activeLevel.crystalTarget) {
          this.showTemporaryBanner('All Cores Found! Sync both Polarity Pylons to bridge the exit!', 2.2);
        } else {
          this.showTemporaryBanner(`Polarity Core ${count}/${this.activeLevel.crystalTarget} Claimed!`);
        }
      } else if (this.activeLevel.id === 1 && count >= this.activeLevel.crystalTarget) {
        this.showTemporaryBanner('All Crystals Awakened! Activate the Solenoid (E)!', 2.4);
      } else if (count >= this.activeLevel.crystalTarget) {
        this.puzzleSolved = true;
        if (this.door && !this.door.isOpen) {
          this.door.isOpen = true;
          this.sound.playDoorOpen();
        }
        this.crystalToastTimer = 0;
        this.dom.puzzleBanner.textContent = 'All Crystals Collected! Energy Door Unlocked!';
        this.dom.puzzleBanner.classList.remove('hidden');
      } else {
        this.showTemporaryBanner('Crystal Collected!');
      }
      return true;
    }

    updateBlocksAndPuzzles(dt) {
      const platforms = this.activeLevel.platforms;
      const closedDoorRect =
        this.door && !this.door.isPassable
          ? { x: this.door.x, y: this.door.y - this.door.h, w: this.door.w, h: this.door.h }
          : null;

      // 0. Solenoid power magnetic field transition & horizontal block attraction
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
            const dist = Math.hypot(dx, sol.y + 40 - blockCenterY);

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

      // 1. Gravity & ground/platform/stack collision for magnetic blocks (supports gravityLinked blocks in Level 9)
      for (const b of this.blocks) {
        const bGrav = b.gravityLinked ? this.player.gravityDir : 1;
        b.vy = clamp(b.vy + CONFIG.GRAVITY * bGrav * dt, -CONFIG.MAX_FALL_SPEED, CONFIG.MAX_FALL_SPEED);
        b.y += b.vy * dt;

        for (const p of platforms) {
          if (rectsOverlap(b, p)) {
            if (b.vy > 0) {
              b.y = p.y - b.h;
              b.vy = 0;
            } else if (b.vy < 0) {
              b.y = p.y + p.h;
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

        if (b.y < 24) {
          b.y = 24;
          if (b.vy < 0) b.vy = 0;
        } else if (b.y > CONFIG.LOGICAL_HEIGHT - b.h) {
          b.y = CONFIG.LOGICAL_HEIGHT - b.h;
          if (b.vy > 0) b.vy = 0;
        }
      }

      // 2. Smooth magnetic slot detent on mirrors when released near alignment marker
      for (const m of this.mirrors) {
        if (!m.beingPushed && typeof m.slotX === 'number') {
          const diff = m.slotX - m.x;
          if (Math.abs(diff) > 0.5 && Math.abs(diff) <= 14) {
            const step = Math.min(Math.abs(diff), 130 * dt);
            m.x += Math.sign(diff) * step;
          }
        }
      }

      // 3. Touch-to-collect crystals / Polarity Cores / Royal Seals
      const pt = this.activeLevel.puzzleType;
      const usesCrystals =
        pt === 'crystals' ||
        pt === 'moving_platforms' ||
        pt === 'crystals_charge' ||
        pt === 'gravity' ||
        pt === 'castle_finale';
      // Touch & optional Amber Core Magnet attraction for unhidden crystals
      const hasMagnet = this.progression.ownedUpgrades.has('magnet');
      const hasDrone = this.progression.ownedUpgrades.has('drone');
      if (usesCrystals) {
        for (const c of this.crystals) {
          if (c.collected) continue;
          if (!c.hidden && hasMagnet) {
            const cy = c.inverted ? c.y + 20 : c.y - 20;
            const d = Math.hypot(this.player.centerX - c.x, this.player.centerY - cy);
            if (d <= 95 && d > 2) {
              c.x += Math.sign(this.player.centerX - c.x) * 165 * dt;
            }
          }
          const crystalBox = c.inverted
            ? { x: c.x - 18 * c.scale, y: c.y, w: 36 * c.scale, h: 46 * c.scale }
            : { x: c.x - 18 * c.scale, y: c.y - 46 * c.scale, w: 36 * c.scale, h: 46 * c.scale };
          if (rectsOverlap(this.player, crystalBox)) {
            this.collectCrystalItem(c);
          }
        }
      }

      // Coins exist in the chamber world and are only awarded on actual collection.
      for (const coin of this.worldCoins) {
        if (coin.collected) continue;
        if (hasMagnet) {
          const dCoin = Math.hypot(this.player.centerX - coin.x, this.player.centerY - (coin.y - 10));
          if (dCoin <= 95 && dCoin > 2) {
            coin.x += Math.sign(this.player.centerX - coin.x) * 185 * dt;
            coin.y += Math.sign(this.player.feetY - coin.y) * 120 * dt;
          }
        }
        const dronePickup = hasDrone && Math.hypot(this.player.centerX - coin.x, this.player.centerY - (coin.y - 10)) <= 62;
        const box = { x: coin.x - 10, y: coin.y - 20, w: 20, h: 20 };
        if (dronePickup || rectsOverlap(this.player, box)) {
          coin.collected = true;
          const coinKey = this.specialMode
            ? `special-${this.specialMode}:${coin.id}`
            : `${this.activeLevel.id}:${coin.id}`;
          const isSecCoin = Boolean(coin.hidden || coin.id.includes('SECRET'));
          this.sound.playCoinCollect(isSecCoin);
          if (!this.progression.collectedWorldCoins.has(coinKey)) {
            this.progression.collectedWorldCoins.add(coinKey);
            if (isSecCoin && !this.specialMode) this.progression.secretCollectibles.add(coinKey);
            const achUnlocked = this.progression.addCoins(coin.value || 10);
            const achMsg = this.formatAchievementUnlockNotice(achUnlocked);
            this.showRewardNotice(
              `${isSecCoin ? `Secret Relic! +${coin.value || 10} Amber Coins` : `+${coin.value || 10} Amber Coins — coin collected`}${achMsg ? ` • ${achMsg}` : ''}`
            );
            this.updateHUD();
          } else if (this.specialMode) {
            this.progression.addCoins(5);
            this.updateHUD();
          } else {
            this.progression.save();
          }
          this.rewardFlashTimer = Math.max(this.rewardFlashTimer, isSecCoin ? 0.28 : 0.14);
          this.spawnFloatingText(
            coin.x,
            coin.y - 16,
            isSecCoin ? `SECRET +${coin.value || 10}` : `+${coin.value || 10}`,
            isSecCoin ? '#67e8f9' : '#fde68a'
          );
          this.collectionEffects.push({ x: coin.x, y: coin.y, elapsed: 0, duration: 0.45 });
        }
      }

      // Mechanical elevators move on activated controls and carry the player.
      for (const elevator of this.elevators) {
        const target = elevator.active ? elevator.yMin : elevator.yMax;
        const diff = target - elevator.y;
        if (Math.abs(diff) > 1) {
          elevator.vy = clamp(diff * 2.4, -110, 110);
          const oldY = elevator.y;
          elevator.y += elevator.vy * dt;
          if ((elevator.vy > 0 && elevator.y > target) || (elevator.vy < 0 && elevator.y < target)) elevator.y = target;
          elevator.dy = elevator.y - oldY;
          const onLift = rectsOverlap(this.player, elevator) &&
            Math.abs(this.player.feetY - elevator.y) < 12;
          if (onLift) this.player.y += elevator.dy;
        } else {
          elevator.vy = 0;
          elevator.dy = 0;
        }
      }

      // Underwater zones reduce gravity-driven speed and jump response.
      if (this.underwaterZone) {
        const underwater = rectsOverlap(this.player, this.underwaterZone);
        if (underwater) {
          this.player.vy *= 1 - Math.min(0.75, dt * 1.8);
          this.player.vx *= 1 - Math.min(0.35, dt * 2.2);
        }
      }

      // 3B. Moving Platforms update
      for (const mp of this.movingPlatforms) {
        const prevX = mp.x;
        const prevY = mp.y;
        if (mp.controlled && !mp.enabled) {
          mp.dx = 0;
          mp.dy = 0;
          continue;
        }
        const speedMult = mp.gravityResponsive && this.player.gravityDir < 0 ? 1.2 : 1;
        if (mp.axis === 'x') {
          mp.x += mp.dir * mp.speed * speedMult * dt;
          if (mp.x >= mp.max) {
            mp.x = mp.max;
            mp.dir = -1;
          } else if (mp.x <= mp.min) {
            mp.x = mp.min;
            mp.dir = 1;
          }
        } else {
          mp.y += mp.dir * mp.speed * speedMult * dt;
          if (mp.y >= mp.max) {
            mp.y = mp.max;
            mp.dir = -1;
          } else if (mp.y <= mp.min) {
            mp.y = mp.min;
            mp.dir = 1;
          }
        }
        mp.dx = mp.x - prevX;
        mp.dy = mp.y - prevY;
      }

      // 3C. Hazard Lasers, Timed Gates, Gear Bridges & Concentric Ring easing
      if (this.memoryVisionTimer > 0) {
        this.memoryVisionTimer = Math.max(0, this.memoryVisionTimer - dt);
      }
      for (const gu of this.gearUnits) {
        if (typeof gu.targetAngle === 'number' && Math.abs(gu.targetAngle - gu.angle) > 0.01) {
          const diff = gu.targetAngle - gu.angle;
          gu.angle += Math.sign(diff) * Math.min(Math.abs(diff), dt * 4.2);
        }
      }
      for (const gb of this.gearBridges) {
        const target = gb.extended ? 1 : 0;
        const diff = target - (gb.progress || 0);
        if (Math.abs(diff) > 0.01) {
          gb.progress = clamp((gb.progress || 0) + Math.sign(diff) * dt * 3.0, 0, 1);
        }
      }
      if (this.ringPuzzle) {
        for (const r of this.ringPuzzle.rings) {
          const diff = r.angleDeg - (r.animDeg ?? r.angleDeg);
          if (Math.abs(diff) > 0.5) {
            r.animDeg = (r.animDeg ?? r.angleDeg) + Math.sign(diff) * Math.min(Math.abs(diff), dt * 420);
          } else {
            r.animDeg = r.angleDeg;
          }
        }
      }
      if (this.hazardLasers.length > 0 || this.timedGates.length > 0) {
        this.hazardClock += dt;
      }
      for (const tg of this.timedGates) {
        const t = (this.hazardClock + (tg.phase || 0)) % tg.cycle;
        tg.isOpen = t < tg.openTime;
        const target = tg.isOpen ? 1 : 0;
        const diff = target - (tg.openProgress || 0);
        if (Math.abs(diff) > 0.01) {
          tg.openProgress = clamp((tg.openProgress || 0) + Math.sign(diff) * dt * 4.5, 0, 1);
        }
      }

      const playerHitbox = {
        x: this.player.x + 4,
        y: this.player.y + 4,
        w: Math.max(8, this.player.w - 8),
        h: Math.max(8, this.player.h - 8)
      };
      if (this.hazardLasers.length > 0) {
        for (const beam of this.hazardLasers) {
          if (beam.jamTimer > 0) {
            beam.jamTimer = Math.max(0, beam.jamTimer - dt);
            beam.active = false;
            beam.warning = false;
            continue;
          }
          if (beam.disabled) {
            beam.active = false;
            beam.warning = false;
            continue;
          }
          if (beam.cycle === 0) {
            beam.active = true;
            beam.warning = false;
          } else {
            const t = (this.hazardClock + (beam.phase || 0)) % beam.cycle;
            beam.active = t < beam.onTime;
            beam.warning = !beam.active && t >= beam.cycle - 0.35;
          }
          if (beam.active && this.player.shieldTimer <= 0) {
            const beamRect = {
              x: Math.min(beam.x1, beam.x2) - 4,
              y: Math.min(beam.y1, beam.y2) - 4,
              w: Math.abs(beam.x2 - beam.x1) + 8,
              h: Math.abs(beam.y2 - beam.y1) + 8
            };
            if (rectsOverlap(playerHitbox, beamRect)) {
              this.triggerHazardReset('Laser Hit! Returned to Start', true);
              if (this.damageProtection > 0) break;
            }
          }
        }
      }

      // 3D. Hazard Floors / Abyss Trenches / Ceiling Spikes
      for (const hz of this.hazards) {
        if (rectsOverlap(playerHitbox, hz)) {
          this.triggerHazardReset(hz.label || 'Hazard Hit! Returned to Start', false);
          break;
        }
      }

      // 3E. Enemies: Patrol, Guard, and Crystal Guardian
      const extraSolids = this.getActiveExtraSolids();
      this.updateGuardianBossAttacks(dt);
      for (const bot of this.sentinels) {
        if (bot.defeated) continue;
        if (bot.hitTimer > 0) {
          bot.hitTimer = Math.max(0, bot.hitTimer - dt);
        }
        if (bot.type === 'guardian') {
          if (bot.shieldTimer > 0) {
            bot.shieldTimer = Math.max(0, bot.shieldTimer - dt);
          }
          if (bot.pinLockTimer > 0) {
            bot.pinLockTimer = Math.max(0, bot.pinLockTimer - dt);
            if (bot.pinLockTimer === 0) bot.shielded = true;
          }
          if (bot.shieldTimer === 0 && bot.pinLockTimer === 0) bot.shielded = true;

          if (this.activeLevel.puzzleType === 'crystals_charge') {
            const bossBox = { x: bot.x - 8, y: bot.y - bot.h - 8, w: bot.w + 16, h: bot.h + 16 };
            for (const b of this.blocks) {
              if (rectsOverlap(b, bossBox)) {
                bot.shielded = false;
                bot.pinLockTimer = 2.8;
                bot.shieldTimer = 0;
                bot.stunTimer = 0.5;
                this.showTemporaryBanner('Magnetic Pin-Lock Engaged! Guardian exposed!', 1.2);
                break;
              }
            }
          }
        }
        if (bot.stunTimer > 0) {
          bot.stunTimer = Math.max(0, bot.stunTimer - dt);
          continue;
        }

        const kind = bot.type || 'patrol';
        const prevBotX = bot.x;
        const uiSafe = this.isNearInteractiveUI();
        if (bot.pauseTimer > 0) {
          bot.pauseTimer = Math.max(0, bot.pauseTimer - dt);
          continue;
        }
        if (kind === 'guard') {
          const botCx = bot.x + bot.w / 2;
          const botCy = bot.y - bot.h / 2;
          const dist = Math.hypot(this.player.centerX - botCx, this.player.centerY - botCy);
          const inZone =
            !uiSafe &&
            this.player.centerX >= bot.minX - 24 &&
            this.player.centerX <= bot.maxX + 24 &&
            Math.abs(this.player.centerY - botCy) <= 90;
          if (inZone && dist <= bot.detectRange) {
            if (!bot.alerted) {
              bot.alerted = true;
              bot.alertDelay = 0.2;
            }
            if (bot.alertDelay > 0) {
              bot.alertDelay = Math.max(0, bot.alertDelay - dt);
            } else {
              const rainDampen = this.environmentState && this.environmentState.rainActive ? 0.72 : 1;
              const targetX = clamp(this.player.centerX - bot.w / 2, bot.minX, bot.maxX - bot.w);
              if (Math.abs(targetX - bot.x) > 3) {
                bot.dir = targetX > bot.x ? 1 : -1;
                bot.x += bot.dir * bot.chaseSpeed * rainDampen * dt;
              }
            }
          } else {
            bot.alerted = false;
            bot.alertDelay = 0;
            const homeClamp = clamp(bot.homeX, bot.minX, bot.maxX - bot.w);
            if (Math.abs(homeClamp - bot.x) > 3) {
              bot.dir = homeClamp > bot.x ? 1 : -1;
              bot.x += bot.dir * bot.speed * (uiSafe ? 0.35 : 1) * dt;
            }
          }
        } else {
          const stageMult = kind === 'guardian'
            ? (!bot.shielded || bot.pinLockTimer > 0 ? 0.65 : (bot.stage === 3 ? 1.3 : bot.stage === 2 ? 1.15 : 1))
            : (uiSafe ? 0.35 : 1);
          bot.x += bot.dir * bot.speed * stageMult * dt;
          if (bot.x <= bot.minX) {
            bot.x = bot.minX;
            bot.dir = 1;
            if (kind === 'patrol') bot.pauseTimer = 0.24;
          } else if (bot.x + bot.w >= bot.maxX) {
            bot.x = bot.maxX - bot.w;
            bot.dir = -1;
            if (kind === 'patrol') bot.pauseTimer = 0.24;
          }
        }

        const botBox = { x: bot.x, y: bot.y - bot.h, w: bot.w, h: bot.h };
        for (const b of [...this.blocks, ...extraSolids, ...this.activeLevel.platforms]) {
          if (Math.abs(b.y - bot.y) <= 2) continue;
          if (rectsOverlap(botBox, b)) {
            bot.x = bot.x >= prevBotX ? b.x - bot.w : b.x + b.w;
            bot.x = clamp(bot.x, bot.minX, bot.maxX - bot.w);
            bot.dir *= -1;
            botBox.x = bot.x;
          }
        }

        if (rectsOverlap(playerHitbox, botBox)) {
          const prevFeet = this.player.feetY - this.player.vy * dt;
          if (kind === 'guardian' && this.player.vy > 0 && prevFeet <= botBox.y + 24) {
            this.damageGuardian(bot, 1);
            this.player.vy = -440;
            this.player.onGround = false;
            this.player.shieldTimer = Math.max(this.player.shieldTimer, 0.55);
          } else if (this.player.shieldTimer > 0 || this.survivalShieldTimer > 0) {
            bot.stunTimer = 1.1;
            this.sound.playAbilityPulse();
            this.showTemporaryBanner('Shield Blocked Enemy!', 1.2);
          } else if ((kind === 'guardian' || !uiSafe) && this.damageProtection <= 0) {
            const msg =
              kind === 'guardian'
                ? 'Blocked by Crystal Guardian!'
                : kind === 'guard'
                  ? 'Intercepted by Chamber Guard!'
                  : 'Caught by Patrol Drone!';
            this.triggerHazardReset(msg, true);
          }
        }
      }

      // 3F. Maze Brass Keys (Level 8)
      if (pt === 'maze') {
        for (const k of this.mazeKeys) {
          if (k.collected) continue;
          const kBox = { x: k.x - 16, y: k.y - 38, w: 32, h: 38 };
          if (rectsOverlap(this.player, kBox)) {
            k.collected = true;
            this.sound.playKeyPickup();
            if (this.collectedMazeKeys >= this.mazeKeys.length) {
              this.checkMazeUnlock(true);
            } else {
              this.showTemporaryBanner(`${k.label} Collected!`);
            }
          }
        }
      }

      // 3G. Memory Sequence playback (Level 7)
      if (this.memoryState) {
        const ms = this.memoryState;
        if (ms.wrongTimer > 0) {
          ms.wrongTimer = Math.max(0, ms.wrongTimer - dt);
          if (ms.wrongTimer === 0) ms.wrongPillarId = -1;
        }
        if (ms.flashTimer > 0) {
          ms.flashTimer = Math.max(0, ms.flashTimer - dt);
          if (ms.flashTimer === 0 && !ms.isPlayingSeq) {
            ms.litPillarId = -1;
          }
        }
        if (ms.isPlayingSeq && !ms.solved) {
          ms.seqTimer -= dt;
          if (ms.seqTimer <= 0) {
            const seq = ms.rounds[ms.roundIndex];
            if (ms.litPillarId !== -1) {
              ms.litPillarId = -1;
              ms.seqTimer = ms.roundIndex >= 2 ? 0.18 : 0.18;
            } else if (ms.seqCursor < seq.length) {
              ms.litPillarId = seq[ms.seqCursor];
              this.sound.playChimeNote(ms.litPillarId);
              ms.seqCursor += 1;
              ms.seqTimer = ms.roundIndex >= 2 ? 0.42 : 0.48;
            } else {
              ms.isPlayingSeq = false;
              ms.litPillarId = -1;
            }
          }
        }
      }

      // Advance short one-shot collection ring effects, ability waves, cooldown & toast timer
      if (this.abilityCooldown > 0) {
        this.abilityCooldown = Math.max(0, this.abilityCooldown - dt);
      }
      if (this.damageProtection > 0) this.damageProtection = Math.max(0, this.damageProtection - dt);
      if (this.survivalShieldTimer > 0) {
        this.survivalShieldTimer = Math.max(0, this.survivalShieldTimer - dt);
        if (this.survivalShieldTimer > 0) {
          this.player.shieldTimer = Math.max(this.player.shieldTimer, this.survivalShieldTimer);
        } else {
          this.sound.playShieldExpire();
          this.showTemporaryBanner('Protection Shield Expired!', 1.5);
        }
      }
      this.shieldPowerTimer = Math.max(0, this.shieldPowerTimer - dt);
      this.speedPowerTimer = Math.max(0, this.speedPowerTimer - dt);
      this.extraJumpPowerTimer = Math.max(0, this.extraJumpPowerTimer - dt);
      for (const power of this.powerUps || []) {
        if (power.active) {
          if (power.respawn && power.respawn > 0) {
            power.respawnTimer = (power.respawnTimer || 0) - dt;
            if (power.respawnTimer <= 0) {
              power.active = false;
              power.respawnTimer = 0;
            }
          }
          continue;
        }
        const box = { x: power.x - 12, y: power.y - 34, w: 24, h: 24 };
        if (rectsOverlap(this.player, box)) {
          power.active = true;
          if (power.respawn && power.respawn > 0) power.respawnTimer = power.respawn;
          if (power.type === 'shield') {
            const dur = power.duration + (this.progression.ownedUpgrades.has('shield') ? 2.0 : 0);
            this.shieldPowerTimer = dur;
            this.survivalShieldTimer = Math.max(this.survivalShieldTimer, dur);
            this.player.shieldTimer = Math.max(this.player.shieldTimer, dur);
            this.sound.playShieldActivate();
          } else if (power.type === 'speed') {
            this.speedPowerTimer = power.duration;
            this.sound.playNodeActivate();
          } else {
            this.extraJumpPowerTimer = power.duration;
            this.sound.playNodeActivate();
          }
          this.showTemporaryBanner(`${power.type.toUpperCase()} POWER-UP ACTIVE (${power.duration}s)`, 1.6);
        }
      }
      for (const gu of this.gearUnits || []) {
        if (gu.cooldownTimer && gu.cooldownTimer > 0) {
          gu.cooldownTimer = Math.max(0, gu.cooldownTimer - dt);
          if (gu.cooldownTimer === 0 && (gu.id === 'INFERNO_G1' || gu.id === 'INFERNO_G2')) {
            gu.engaged = false;
          }
        }
      }
      if (this.droneState) {
        this.droneState.cooldown = Math.max(0, this.droneState.cooldown - dt);
        this.droneState.active = Math.max(0, this.droneState.active - dt);
        this.droneState.x += (this.player.centerX - 38 - this.droneState.x) * Math.min(1, dt * 4);
        this.droneState.y += (this.player.y - 62 - this.droneState.y) * Math.min(1, dt * 4);
      }
      for (let i = this.abilityEffects.length - 1; i >= 0; i--) {
        this.abilityEffects[i].elapsed += dt;
        if (this.abilityEffects[i].elapsed >= this.abilityEffects[i].duration) {
          this.abilityEffects.splice(i, 1);
        }
      }
      for (let i = this.collectionEffects.length - 1; i >= 0; i--) {
        this.collectionEffects[i].elapsed += dt;
        if (this.collectionEffects[i].elapsed >= this.collectionEffects[i].duration) {
          this.collectionEffects.splice(i, 1);
        }
      }
      for (let i = (this.floatingTexts || []).length - 1; i >= 0; i--) {
        this.floatingTexts[i].elapsed += dt;
        if (this.floatingTexts[i].elapsed >= this.floatingTexts[i].duration) {
          this.floatingTexts.splice(i, 1);
        }
      }
      if (this.chamberFadeTimer > 0) this.chamberFadeTimer = Math.max(0, this.chamberFadeTimer - dt);
      if (this.damageFlashTimer > 0) this.damageFlashTimer = Math.max(0, this.damageFlashTimer - dt);
      if (this.rewardFlashTimer > 0) this.rewardFlashTimer = Math.max(0, this.rewardFlashTimer - dt);
      if (this.cameraShakeTimer > 0) this.cameraShakeTimer = Math.max(0, this.cameraShakeTimer - dt);
      if (this.crystalToastTimer > 0 && !this.puzzleSolved) {
        this.crystalToastTimer = Math.max(0, this.crystalToastTimer - dt);
        if (this.crystalToastTimer === 0) {
          this.dom.puzzleBanner.classList.add('hidden');
        }
      }

      // Portable energy core follows the player until placed in pedestal (Level 6).
      if (this.energyCore && this.energyCore.held) {
        this.energyCore.x = this.player.centerX - 14;
        this.energyCore.y = this.player.y - 24;
      }

      // Temporary clone routes toward target switch and activates it once (Level 8).
      if (this.cloneCharacter) {
        this.cloneCharacter.timer -= dt;
        const cdx = this.cloneCharacter.targetX - this.cloneCharacter.x;
        if (Math.abs(cdx) > 4) this.cloneCharacter.x += Math.sign(cdx) * 120 * dt;
        if (this.cloneMechanism && Math.abs(cdx) <= 8 && !this.cloneMechanism.active) {
          this.cloneMechanism.active = true;
          this.showTemporaryBanner('Clone activated the distant switch!', 1.8);
          if (this.mazeGate) this.mazeGate.isOpen = true;
        }
        if (this.cloneCharacter.timer <= 0) this.cloneCharacter = null;
      }

      // Magnetic polarity pulls blocks matching player polarity (Level 9).
      for (const zone of this.magneticPolarityZones) {
        for (const block of this.blocks) {
          const cx = block.x + block.w / 2;
          const cy = block.y + block.h / 2;
          const zx = zone.x + zone.w / 2;
          const zy = zone.y - zone.h / 2;
          if (Math.hypot(cx - zx, cy - zy) < 150 && zone.polarity === this.playerPolarity) {
            block.x = clamp(block.x + Math.sign(zx - cx) * 28 * dt, 26, 1254 - block.w);
          }
        }
      }

      // Moving wall opens after Gear Drive II raises the override shutter (Level 3).
      if (this.movingWall && this.gearGate && this.gearGate.isOpen) {
        this.movingWall.open = true;
      }

      // Ordered pressure plates accept I -> II -> III in sequence (Level 10).
      if (this.pressurePlates.length > 0) {
        for (const plate of this.pressurePlates) {
          const box = { x: plate.x, y: plate.y - plate.h, w: plate.w, h: plate.h };
          const pressed = rectsOverlap(this.player, box);
          if (pressed && !plate.active) {
            if (plate.order === this.pressurePlateStep) {
              plate.active = true;
              this.pressurePlateStep += 1;
              if (this.pressurePlateStep >= this.pressurePlates.length) {
                this.pressurePlateStep = this.pressurePlates.length;
                if (this.castleGate) this.castleGate.isOpen = true;
                this.showTemporaryBanner('Pressure combination solved! Citadel lock released.', 2);
              }
            } else {
              for (const p of this.pressurePlates) p.active = false;
              this.pressurePlateStep = 0;
              this.showTemporaryBanner('Pressure plates reset — begin at I', 1.4);
            }
            break;
          }
        }
      }

      // 4. Laser raycast update for laser & castle finale challenge rooms
      if (pt === 'laser' || pt === 'castle_finale') {
        this.updateLaserPuzzle(true);
      }

      // 5. Locked Amber Door & Level 8/10 Gate slide animations
      if (this.door) {
        if (this.door.isOpen && this.door.openProgress < 1) {
          this.door.openProgress = Math.min(1, this.door.openProgress + dt * 2.4);
        }
        this.door.isPassable = this.door.openProgress >= 0.85;
      }
      for (const gateObj of [this.mazeGate, this.castleGate, this.gearGate]) {
        if (gateObj) {
          if (gateObj.isOpen && gateObj.openProgress < 1) {
            gateObj.openProgress = Math.min(1, gateObj.openProgress + dt * 2.8);
          }
          gateObj.isPassable = gateObj.openProgress >= 0.85;
        }
      }
    }

    isNearPowerSwitch() {
      if (!this.powerSwitch) return false;
      const sx = this.powerSwitch.x + this.powerSwitch.w / 2;
      const sy = this.powerSwitch.y - this.powerSwitch.h / 2;
      return Math.hypot(this.player.centerX - sx, this.player.centerY - sy) <= CONFIG.POWER_SWITCH_RADIUS;
    }

    findNearbyMirror() {
      let near = null;
      let minDist = Infinity;
      for (const m of this.mirrors) {
        const mx = m.x + m.w / 2;
        const my = m.y - m.pivotOffsetY;
        const dist = Math.hypot(this.player.centerX - mx, this.player.centerY - my);
        if (dist <= 72 && dist < minDist) {
          minDist = dist;
          near = m;
        }
      }
      return near;
    }

    isNearOverrideTerminal() {
      if (!this.overrideTerminal || this.overrideTerminal.active) return false;
      const cx = this.overrideTerminal.x + this.overrideTerminal.w / 2;
      const cy = this.overrideTerminal.y - this.overrideTerminal.h / 2;
      return Math.hypot(this.player.centerX - cx, this.player.centerY - cy) <= 68;
    }

    isNearEnergyPedestal() {
      if (!this.energyPedestal || this.energyPedestal.charged) return false;
      const cx = this.energyPedestal.x + this.energyPedestal.w / 2;
      const cy = this.energyPedestal.y - this.energyPedestal.h / 2;
      return Math.hypot(this.player.centerX - cx, this.player.centerY - cy) <= 72;
    }

    findNearbyMemoryPillar() {
      if (!this.memoryState || this.memoryState.isPlayingSeq || this.memoryState.solved) return null;
      let near = null;
      let minDist = Infinity;
      for (const p of this.memoryState.pillars) {
        const px = p.x + p.w / 2;
        const py = p.y - p.h / 2;
        const d = Math.hypot(this.player.centerX - px, this.player.centerY - py);
        if (d <= 64 && d < minDist) {
          minDist = d;
          near = p;
        }
      }
      return near;
    }

    findNearbyObject(list, maxDist = 68, isEligible = null) {
      let near = null;
      let minDist = Infinity;
      for (const obj of list || []) {
        if (isEligible && !isEligible(obj)) continue;
        const cx = obj.x + obj.w / 2;
        const cy = obj.inverted ? obj.y + obj.h / 2 : obj.y - obj.h / 2;
        const d = Math.hypot(this.player.centerX - cx, this.player.centerY - cy);
        if (d <= maxDist && d < minDist) {
          minDist = d;
          near = obj;
        }
      }
      return near;
    }

    findNearbyEnergyNode() {
      return this.findNearbyObject(this.energyNodes, 72, (n) => !n.active);
    }

    findNearbyMazeSwitch() {
      return this.findNearbyObject(this.mazeSwitches, 68, (s) => !s.active);
    }

    findNearbyMazeLever() {
      return this.findNearbyObject(this.mazeLevers, 68, (l) => !l.active);
    }

    findNearbyPolarityPylon() {
      return this.findNearbyObject(this.polarityPylons, 72);
    }

    findNearbyGearUnit(maxDist = 72) {
      let near = null;
      let minDist = Infinity;
      for (const gu of this.gearUnits || []) {
        const d = Math.hypot(this.player.centerX - gu.x, this.player.centerY - (gu.y - gu.r));
        if (d <= maxDist && d < minDist) {
          minDist = d;
          near = gu;
        }
      }
      return near;
    }

    findNearbyRingRelay(maxDist = 72) {
      if (!this.ringPuzzle) return null;
      let near = null;
      let minDist = Infinity;
      for (const r of this.ringPuzzle.rings) {
        const d = Math.hypot(this.player.centerX - r.x, this.player.centerY - (r.y - 22));
        if (d <= maxDist && d < minDist) {
          minDist = d;
          near = r;
        }
      }
      return near;
    }

    rotateRingRelay(ring) {
      if (!this.ringPuzzle || !ring) return false;
      ring.angleDeg += 90;
      this.sound.playMirrorRotate();
      const aligned = Math.round(ring.angleDeg) % 360 === 0;
      const allAligned = this.ringPuzzle.rings.every((r) => Math.round(r.angleDeg) % 360 === 0);
      this.ringPuzzle.solved = allAligned;
      this.abilityEffects.push({
        x: ring.x,
        y: ring.y - 22,
        elapsed: 0,
        duration: 0.3,
        maxRadius: 90,
        color: aligned ? '#52d18a' : ring.color
      });
      if (allAligned) {
        this.sound.playCoreCharge();
        this.showTemporaryBanner('3 Concentric Rings Aligned! Optical Receiver Unsealed!', 2.2);
        this.updateLaserPuzzle(true);
      } else {
        const doneCount = this.ringPuzzle.rings.filter((r) => Math.round(r.angleDeg) % 360 === 0).length;
        this.showTemporaryBanner(`Ring ${ring.label} Rotated! (${doneCount}/3 Aligned)`, 1.3);
      }
      return true;
    }

    engageGearUnit(unit) {
      if (!unit) return false;
      if (unit.engaged) {
        this.showTemporaryBanner(`${unit.label} Already Engaged`, 1.0);
        return false;
      }
      unit.engaged = true;
      unit.targetAngle = (unit.targetAngle || 0) + Math.PI * 0.75;
      if (unit.targetBridgeId) {
        for (const gb of this.gearBridges) {
          if (gb.id === unit.targetBridgeId) gb.extended = true;
        }
      }
      if (unit.targetGateId && this.gearGate && this.gearGate.id === unit.targetGateId) {
        if (!this.gearGate.isOpen) {
          this.gearGate.isOpen = true;
          this.sound.playDoorOpen();
        }
      }
      this.sound.playNodeActivate();
      this.abilityEffects.push({
        x: unit.x,
        y: unit.y - unit.r - 8,
        elapsed: 0,
        duration: 0.34,
        maxRadius: 110,
        color: '#fde047'
      });
      if (unit.id === 'INFERNO_G1' || unit.id === 'INFERNO_G2') {
        unit.cooldownTimer = 10.0;
        const targetBeamId = unit.id === 'INFERNO_G1' ? 'IF1' : 'IF2';
        for (const beam of this.hazardLasers || []) {
          if (beam.id === targetBeamId) {
            beam.jamTimer = 8.0;
            beam.active = false;
          }
        }
        for (const bot of this.sentinels || []) {
          if (bot.type === 'guardian' && !bot.defeated) {
            bot.shielded = false;
            bot.pinLockTimer = Math.max(bot.pinLockTimer || 0, 4.0);
            bot.stunTimer = Math.max(bot.stunTimer || 0, 0.85);
          }
        }
        this.rewardFlashTimer = Math.max(this.rewardFlashTimer, 0.2);
        this.spawnFloatingText(unit.x, unit.y - unit.r - 12, 'COOLANT ON!', '#67e8f9');
        this.showTemporaryBanner(`${unit.label} Engaged! Flame Beam Cooled & Core Exposed (4s)!`, 2.0);
        return true;
      }
      this.showTemporaryBanner(
        unit.targetGateId
          ? `${unit.label} Engaged! Override Shutter Raised!`
          : `${unit.label} Engaged! Clockwork Bridge Extended!`,
        1.8
      );
      return true;
    }

    checkMazeUnlock(allowAudio = true) {
      if (this.activeLevel.puzzleType !== 'maze' || this.puzzleSolved) return false;
      const gateReady = !this.mazeGate || this.mazeGate.isOpen;
      const barriersReady = this.phaseBarriers.every((pb) => pb.unlocked);
      const keysReady = this.collectedMazeKeys >= this.mazeKeys.length;
      const bossReady = !this.sentinels.some((bot) => bot.type === 'guardian' && !bot.defeated);
      if (!keysReady) return false;
      if (!gateReady || !barriersReady || !bossReady) {
        const missing = [];
        if (!gateReady) missing.push('open the upper gate');
        if (!barriersReady) missing.push('disable both phase barriers');
        if (!bossReady) missing.push('defeat the Crystal Golem');
        this.showTemporaryBanner(`Keys ready — ${missing.join(' & ')}!`, 2.2);
        return false;
      }
      this.puzzleSolved = true;
      if (this.door && !this.door.isOpen) {
        this.door.isOpen = true;
        if (allowAudio) this.sound.playDoorOpen();
      }
      this.crystalToastTimer = 0;
      this.dom.puzzleBanner.textContent = 'Maze Sequence Complete! Door Unlocked!';
      this.dom.puzzleBanner.classList.remove('hidden');
      return true;
    }

    checkLevel7RouteUnlock(allowAudio = true) {
      if (this.activeLevel.puzzleType !== 'memory_sequence' || this.puzzleSolved) return false;
      const memoryReady = Boolean(this.memoryState && this.memoryState.solved);
      if (memoryReady && this.hiddenPassage) {
        this.hiddenPassage.revealed = true;
      }
      const routeReady = this.mazeSwitches.length >= 3 &&
        this.mazeSwitches.every((sw) => sw.active);
      if (!memoryReady || !routeReady) return false;

      if (this.hiddenPassage) this.hiddenPassage.revealed = true;
      this.puzzleSolved = true;
      if (this.door && !this.door.isOpen) {
        this.door.isOpen = true;
        if (allowAudio) this.sound.playDoorOpen();
      }
      this.crystalToastTimer = 0;
      this.dom.puzzleBanner.textContent = 'Memory Route Stabilized! Exit Unlocked!';
      this.dom.puzzleBanner.classList.remove('hidden');
      return true;
    }

    isNearReplaySwitch() {
      if (!this.memoryState || this.memoryState.solved) return false;
      const sw = this.memoryState.replaySwitch;
      return Math.hypot(this.player.centerX - (sw.x + sw.w / 2), this.player.centerY - (sw.y - sw.h / 2)) <= 64;
    }

    flipPlayerGravity(allowAir = false) {
      if (this.activeLevel.puzzleType !== 'gravity') return false;
      if (!allowAir && !this.player.onGround) return false;
      this.player.gravityDir *= -1;
      this.player.onGround = false;
      this.player.ridingPlatform = null;
      this.sound.playGravityFlip(this.player.gravityDir);
      this.abilityEffects.push({
        x: this.player.centerX,
        y: this.player.centerY,
        elapsed: 0,
        duration: 0.28,
        maxRadius: 85,
        color: this.player.gravityDir < 0 ? '#fdba74' : '#67e8f9'
      });
      return true;
    }

    checkGravityUnlock(allowAudio = true) {
      if (this.activeLevel.puzzleType !== 'gravity' || this.puzzleSolved) return false;
      const pylonsReady = this.polarityPylons.every((pylon) => pylon.triggered);
      const coresReady = this.collectedCount >= this.activeLevel.crystalTarget;
      if (!pylonsReady || !coresReady || !this.polarityBridgeActive) return false;
      this.puzzleSolved = true;
      if (this.door && !this.door.isOpen) {
        this.door.isOpen = true;
        if (allowAudio) this.sound.playDoorOpen();
      }
      this.crystalToastTimer = 0;
      this.dom.puzzleBanner.textContent = 'Polarity Sanctum Stabilized! Door Unlocked!';
      this.dom.puzzleBanner.classList.remove('hidden');
      return true;
    }

    handleAbilityAction() {
      if (this.state !== GAME_STATES.PLAYING || !this.activeLevel) return;
      if (this.progression.ownedUpgrades.has('drone')) {
        if (!this.droneState) this.droneState = { cooldown: 0, active: 0 };
        if (this.droneState.cooldown <= 0) {
          this.droneState.cooldown = 8;
          this.droneState.active = 3;
          this.showTemporaryBanner('Robot Scan: nearby switches, exit, and hidden objects revealed (3s)', 2.0);
        }
      }
      const levelId = this.activeLevel.id;
      const pt = this.activeLevel.puzzleType;
      const castCooldown = (sec) => {
        this.abilityCooldown = sec;
        this.abilityMaxCooldown = sec;
        this.player.attackAnimTimer = 0.22;
      };

      if (pt === 'boss_shadow' || pt === 'boss_inferno' || pt === 'boss_overlord' || pt === 'special-boss-rush') {
        castCooldown(1.1);
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 0.8);
        for (const bot of this.sentinels) {
          if (bot.type !== 'guardian' || bot.defeated) continue;
          const dist = Math.hypot(this.player.centerX - (bot.x + bot.w / 2), this.player.centerY - (bot.y - bot.h / 2));
          if (dist <= 260) {
            bot.shielded = false;
            bot.pinLockTimer = 2.2;
            bot.stunTimer = 0.5;
            this.showTemporaryBanner('Weak point exposed — stomp or strike!', 1.8);
          }
        }
        this.sound.playAbilityPulse();
        return;
      }
      if (pt === 'special') {
        castCooldown(1.2);
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.4);
        this.player.startDash(this.player.facing, 0.16, 760);
        this.sound.playAbilityDash();
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.32,
          maxRadius: 110,
          color: '#67e8f9'
        });
        for (const bot of this.sentinels || []) {
          if (!bot.defeated && Math.hypot(this.player.centerX - (bot.x + bot.w / 2), this.player.centerY - (bot.y - bot.h / 2)) <= 200) {
            bot.stunTimer = 2.0;
          }
        }
        this.showTemporaryBanner('Mode Surge Dash + Shield Active!', 1.3);
        return;
      }

      // Level 9: Gravity Control (ground or 1 mid-air flip per landing)
      if (pt === 'gravity') {
        if (this.player.onGround) {
          if (this.flipPlayerGravity(false)) {
            this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.0);
            this.showTemporaryBanner(
              this.player.gravityDir < 0 ? 'Gravity Control: ▲ Inverted!' : 'Gravity Control: ▼ Normalized!',
              1.0
            );
          }
        } else if (this.player.airShiftReady) {
          this.player.airShiftReady = false;
          this.player.vy *= 0.25;
          this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.2);
          this.flipPlayerGravity(true);
          this.showTemporaryBanner(
            this.player.gravityDir < 0 ? 'Gravity Control: ▲ Ceiling Shift!' : 'Gravity Control: ▼ Floor Shift!',
            1.2
          );
        }
        return;
      }

      if (this.abilityCooldown > 0) return;

      // Level 1: Crystal Power — reveals veiled hidden crystals & activates Crystal Shield
      if (levelId === 1) {
        castCooldown(1.6);
        this.shieldMaxDuration = 1.5;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.5);
        this.sound.playAbilityPulse();
        const radius = 240;
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.36,
          maxRadius: radius,
          color: '#fbbf24'
        });
        let revealed = 0;
        for (const c of this.crystals) {
          if (c.hidden && !c.collected) {
            const cy = c.inverted ? c.y + 20 : c.y - 20;
            if (Math.hypot(this.player.centerX - c.x, this.player.centerY - cy) <= radius) {
              c.hidden = false;
              revealed += 1;
              this.sound.playNodeActivate();
              this.collectionEffects.push({ x: c.x, y: c.y, inverted: Boolean(c.inverted), elapsed: 0, duration: 0.35 });
            }
          }
        }
        this.showTemporaryBanner(
          revealed > 0 ? `Crystal Power! ${revealed} Hidden Crystal(s) Awakened!` : 'Crystal Power Shield Active (1.5s)!',
          1.6
        );
        return;
      }

      // Level 2: Mirror Control — remotely slides & redirects nearest mirror + Optical Shield
      if (levelId === 2) {
        castCooldown(1.3);
        this.shieldMaxDuration = 1.2;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.2);
        this.sound.playAbilityDash();
        let nearest = null;
        let minDist = Infinity;
        for (const m of this.mirrors) {
          const d = Math.hypot(this.player.centerX - (m.x + m.w / 2), this.player.centerY - (m.y - m.pivotOffsetY));
          if (d <= 310 && d < minDist) {
            minDist = d;
            nearest = m;
          }
        }
        if (nearest) {
          if (typeof nearest.slotX === 'number') {
            const diff = nearest.slotX - nearest.x;
            nearest.x += Math.sign(diff) * Math.min(Math.abs(diff), 65);
          }
          const cycle = ['|', '/', '\\'];
          nearest.angleMode = cycle[(cycle.indexOf(nearest.angleMode) + 1) % cycle.length];
          this.sound.playMirrorRotate();
          this.abilityEffects.push({
            x: nearest.x + nearest.w / 2,
            y: nearest.y - nearest.pivotOffsetY,
            elapsed: 0,
            duration: 0.34,
            maxRadius: 95,
            color: '#ffd166'
          });
          this.updateLaserPuzzle(true);
          if (!this.puzzleSolved) {
            this.showTemporaryBanner(`Mirror Control! ${nearest.id} Shifted & Rotated [${nearest.angleMode}]`, 1.4);
          }
        } else {
          this.abilityEffects.push({
            x: this.player.centerX,
            y: this.player.centerY,
            elapsed: 0,
            duration: 0.3,
            maxRadius: 110,
            color: '#ffd166'
          });
          this.showTemporaryBanner('Mirror Control Aura (Move closer to focus Mirror)!', 1.2);
        }
        return;
      }

      // Level 3: Gear Control — engages mechanical gears, bridges/shutters & jams nearby lasers
      if (levelId === 3) {
        castCooldown(1.4);
        this.shieldMaxDuration = 1.1;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.1);
        this.sound.playAbilityPulse();
        const radius = 260;
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.36,
          maxRadius: radius,
          color: '#fde047'
        });
        let toggled = 0;
        for (const gu of this.gearUnits) {
          if (Math.hypot(this.player.centerX - gu.x, this.player.centerY - (gu.y - gu.r)) <= radius) {
            this.engageGearUnit(gu);
            toggled += 1;
          }
        }
        for (const beam of this.hazardLasers) {
          const bx = (beam.x1 + beam.x2) / 2;
          const by = (beam.y1 + beam.y2) / 2;
          if (!beam.disabled && Math.hypot(this.player.centerX - bx, this.player.centerY - by) <= radius) {
            beam.jamTimer = 2.2;
          }
        }
        for (const bot of this.sentinels) {
          if (!bot.defeated && Math.hypot(this.player.centerX - (bot.x + bot.w / 2), this.player.centerY - (bot.y - bot.h / 2)) <= 200) {
            bot.stunTimer = 2.0;
          }
        }
        if (toggled === 0) {
          this.showTemporaryBanner('Gear Control Pulse! Nearby Vault Lasers Jammed (2.2s)!', 1.4);
        }
        return;
      }

      // Level 4: Ring Manipulation — rotates nearest Concentric Ring Relay (+90 deg)
      if (levelId === 4 && this.ringPuzzle) {
        castCooldown(0.75);
        this.shieldMaxDuration = 0.9;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 0.9);
        const nearR = this.findNearbyRingRelay(240);
        if (nearR) {
          this.rotateRingRelay(nearR);
        } else {
          this.sound.playAbilityDash();
          this.abilityEffects.push({
            x: this.player.centerX,
            y: this.player.centerY,
            elapsed: 0,
            duration: 0.3,
            maxRadius: 95,
            color: '#fb923c'
          });
          this.showTemporaryBanner('Ring Control Ready — Stand near a Ring Relay (F / E)!', 1.2);
        }
        return;
      }

      // Level 5: Energy Shield — long protective amber barrier against lasers & plasma walls
      if (levelId === 5) {
        castCooldown(3.3);
        this.shieldMaxDuration = 2.4;
        this.shieldMaxDuration += this.progression.ownedUpgrades.has('shield') ? 1.2 : 0;
        this.player.shieldTimer = this.shieldMaxDuration;
        this.sound.playAbilityDash();
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.35,
          maxRadius: 105,
          color: '#fbbf24'
        });
        this.showTemporaryBanner('Energy Shield Active (2.4s) — Safe vs Beams & Barriers!', 1.5);
        return;
      }

      // Level 6: Crystal Burst — activates multiple Crystals & Energy Nodes together + hits Guardian
      if (pt === 'crystals_charge') {
        castCooldown(1.2);
        this.shieldMaxDuration = 1.4;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.4);
        const radius = 185;
        this.sound.playAbilityPulse();
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.36,
          maxRadius: radius,
          color: '#fbbf24'
        });
        let hits = 0;
        for (const c of this.crystals) {
          if (!c.collected) {
            const cy = c.inverted ? c.y + 20 : c.y - 20;
            if (Math.hypot(this.player.centerX - c.x, this.player.centerY - cy) <= radius) {
              c.hidden = false;
              if (this.collectCrystalItem(c)) hits += 1;
            }
          }
        }
        for (const n of this.energyNodes) {
          if (!n.active && Math.hypot(this.player.centerX - (n.x + n.w / 2), this.player.centerY - (n.y - n.h / 2)) <= radius) {
            n.active = true;
            hits += 1;
            this.sound.playNodeActivate();
            this.collectionEffects.push({ x: n.x + n.w / 2, y: n.y - n.h / 2, inverted: false, elapsed: 0, duration: 0.35 });
          }
        }
        let struckGuardian = false;
        for (const bot of this.sentinels) {
          if (bot.defeated) continue;
          const dist = Math.hypot(this.player.centerX - (bot.x + bot.w / 2), this.player.centerY - (bot.y - bot.h / 2));
          if (dist <= radius + 15) {
            if (bot.type === 'guardian') {
              bot.shielded = false;
              bot.pinLockTimer = 2.6;
              bot.shieldTimer = 0;
              bot.stunTimer = 0.35;
              for (const b of this.blocks) {
                const bossCx = bot.x + bot.w / 2;
                const blockCx = b.x + b.w / 2;
                b.x += Math.sign(bossCx - blockCx) * Math.min(48, Math.abs(bossCx - blockCx));
              }
              this.showTemporaryBanner('Guardian Shield Disrupted! Strike now or magnetic-pin its core!', 1.8);
              struckGuardian = true;
            } else {
              bot.stunTimer = 1.8;
            }
          }
        }
        for (const b of this.blocks) {
          const dx = this.player.centerX - (b.x + b.w / 2);
          if (Math.hypot(dx, this.player.centerY - (b.y + b.h / 2)) <= 165) {
            b.x = clamp(b.x + Math.sign(dx || this.player.facing) * 18, 26, CONFIG.LOGICAL_WIDTH - 26 - b.w);
          }
        }
        if (hits > 0 && !struckGuardian && !this.puzzleSolved) {
          const nodesDone = this.activeEnergyNodeCount;
          this.showTemporaryBanner(`Crystal Burst! (${this.collectedCount}/${this.activeLevel.crystalTarget} Crystals, ${nodesDone}/${this.energyNodes.length} Nodes)`, 1.8);
        }
      } else if (pt === 'memory_sequence' && this.memoryState) {
        // Level 7: Memory Vision — reveals hidden Rune sequence clues & spectral platforms (5.0s)
        castCooldown(5.5);
        this.memoryVisionTimer = 5.0;
        this.shieldMaxDuration = 1.8;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.8);
        this.sound.playAbilityPulse();
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.38,
          maxRadius: 170,
          color: '#67e8f9'
        });
        const ms = this.memoryState;
        if (!ms.solved && !ms.isPlayingSeq) {
          const seq = ms.rounds[ms.roundIndex];
          const targetId = seq[ms.stepIndex];
          if (typeof targetId === 'number') {
            ms.litPillarId = targetId;
            ms.flashTimer = 0.75;
            this.sound.playChimeNote(targetId);
          }
        }
        this.showTemporaryBanner('Memory Vision (5s) — Clues & Spectral Platforms Revealed!', 1.8);
      } else if (pt === 'maze') {
        // Level 8: Phase Shift — dash cleanly through Cyan Phase Barriers
        castCooldown(1.2);
        this.shieldMaxDuration = 1.2;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.2);
        this.player.startDash(this.player.facing, 0.2, 860);
        this.sound.playAbilityDash();
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.28,
          maxRadius: 85,
          color: '#67e8f9'
        });
        this.showTemporaryBanner('Phase Shift!', 0.9);
      } else if (pt === 'castle_finale') {
        // Level 10: Solenoid Master Power — combines Phase Dash, Shield, Vision, Crystal Reveal, Mirror Control & EMP
        castCooldown(1.3);
        this.shieldMaxDuration = 1.5;
        this.player.shieldTimer = Math.max(this.player.shieldTimer, 1.5);
        this.memoryVisionTimer = Math.max(this.memoryVisionTimer, 5.0);
        for (const barrier of this.phaseBarriers) {
          barrier.unlocked = true;
        }
        this.player.startDash(this.player.facing, 0.15, 780);
        this.sound.playAbilityDash();
        const empRadius = 210;
        this.abilityEffects.push({
          x: this.player.centerX,
          y: this.player.centerY,
          elapsed: 0,
          duration: 0.38,
          maxRadius: empRadius,
          color: '#ffe066'
        });
        let revealed = 0;
        for (const c of this.crystals) {
          if (c.hidden && !c.collected && Math.hypot(this.player.centerX - c.x, this.player.centerY - (c.y - 20)) <= 270) {
            c.hidden = false;
            revealed += 1;
            this.sound.playNodeActivate();
            this.collectionEffects.push({ x: c.x, y: c.y, inverted: false, elapsed: 0, duration: 0.35 });
          }
        }
        let stunnedAny = false;
        let hitGuardian = false;
        for (const bot of this.sentinels) {
          if (bot.defeated) continue;
          const dist = Math.hypot(this.player.centerX - (bot.x + bot.w / 2), this.player.centerY - (bot.y - bot.h / 2));
          if (dist <= empRadius) {
            if (bot.type === 'guardian') {
              if (this.damageGuardian(bot, 1)) hitGuardian = true;
            } else {
              bot.stunTimer = 3.0;
              stunnedAny = true;
            }
          }
        }
        if (revealed > 0 && !hitGuardian && !this.puzzleSolved) {
          this.showTemporaryBanner('Master Power! Veiled Seal & Spectral Bridge Revealed!', 1.8);
        } else if (stunnedAny && !hitGuardian && !this.puzzleSolved) {
          this.showTemporaryBanner('Master Power! Sentinel Stunned & Spectral Bridge Active!', 1.8);
        } else if (!hitGuardian && !this.puzzleSolved) {
          this.showTemporaryBanner('Master Power: Phase Shield + Spectral Vision (5s)!', 1.4);
        }
      }
    }

    handleInteractAction() {
      if (this.state !== GAME_STATES.PLAYING) return;
      this.player.attackAnimTimer = 0.18;

      // Phase 17-style puzzle interactions: portable core, clone switch, polarity, hidden passage and moving wall.
      if (this.energyCore) {
        const cx = this.energyCore.x + this.energyCore.w / 2;
        const cy = this.energyCore.y - this.energyCore.h / 2;
        if (!this.energyCore.held && !this.energyCore.placed && Math.hypot(this.player.centerX - cx, this.player.centerY - cy) <= 72) {
          this.energyCore.held = true;
          this.showTemporaryBanner('Portable Energy Core picked up — carry it to the pedestal!', 2);
          return;
        }
        if (this.energyCore.held && this.isNearEnergyPedestal()) {
          this.energyCore.held = false;
          this.energyCore.placed = true;
          this.progression.addCoins(30);
          this.hearts = Math.min(this.maxHearts || 3, this.hearts + 1);
          for (const bot of this.sentinels || []) {
            if (bot.type === 'guardian' && !bot.defeated) {
              bot.shielded = false;
              bot.pinLockTimer = Math.max(bot.pinLockTimer || 0, 5.0);
              bot.stunTimer = Math.max(bot.stunTimer || 0, 1.0);
            }
          }
          const nodesDone = this.activeEnergyNodeCount;
          const nodesTarget = this.energyNodes.length;
          const guardianAlive = this.sentinels.some((b) => b.type === 'guardian' && !b.defeated);
          if (this.collectedCount >= this.activeLevel.crystalTarget && nodesDone >= nodesTarget && !guardianAlive) {
            this.energyPedestal.charged = true;
            this.puzzleSolved = true;
            if (this.door && !this.door.isOpen) {
              this.door.isOpen = true;
              this.sound.playDoorOpen();
            }
            this.dom.puzzleBanner.textContent = 'Energy Core Charged! Door Unlocked!';
            this.dom.puzzleBanner.classList.remove('hidden');
          }
          this.sound.playCoreCharge();
          this.rewardFlashTimer = Math.max(this.rewardFlashTimer, 0.28);
          this.spawnFloatingText(this.energyPedestal.x + 21, this.energyPedestal.y - 45, 'OVERCHARGE +30!', '#67e8f9');
          this.showTemporaryBanner('Energy Core Overcharge! +30 Coins, +1 ♥ & Guardian Core Exposed!', 2.4);
          return;
        }
      }
      if (this.cloneMechanism) {
        const c = this.cloneMechanism;
        if (Math.hypot(this.player.centerX - (c.x + c.w / 2), this.player.centerY - (c.y - c.h / 2)) <= 72) {
          this.cloneCharacter = { x: this.player.centerX, y: this.player.y, timer: c.duration, targetX: c.targetX, targetY: c.targetY };
          this.showTemporaryBanner('Temporary clone created — it is activating the distant switch!', 2);
          return;
        }
      }
      if (this.magneticPolarityZones.length > 0) {
        const nearZone = this.magneticPolarityZones.some((zone) =>
          Math.hypot(this.player.centerX - (zone.x + zone.w / 2), this.player.centerY - (zone.y - zone.h / 2)) <= 90
        );
        if (nearZone) {
          this.playerPolarity *= -1;
          this.showTemporaryBanner(this.playerPolarity > 0 ? 'Magnetic Polarity: Positive +' : 'Magnetic Polarity: Negative -', 1.4);
          return;
        }
      }
      if (this.hiddenPassage) {
        const h = this.hiddenPassage;
        if (!h.revealed && !this.findNearbyMazeSwitch() && this.memoryState && this.memoryState.solved && Math.abs(this.player.centerX - h.x) <= 90) {
          h.revealed = true;
          this.showTemporaryBanner('Hidden Passage revealed beyond the resonance wall!', 2);
          return;
        }
      }

      // World-feature interactions: cave mechanism, elevator controls, shop and mission board.
      if (this.environmentSwitch) {
        const sw = this.environmentSwitch;
        const near = Math.hypot(this.player.centerX - (sw.x + sw.w / 2), this.player.centerY - (sw.y - sw.h / 2)) <= 72;
        if (near) {
          sw.active = !sw.active;
          this.environmentState.windDirection = sw.active ? -1 : 1;
          this.showTemporaryBanner(sw.active ? 'Wind reversed: ← Gale active' : 'Wind restored: → Gale active', 1.5);
          return;
        }
      }
      for (const elevator of this.elevators) {
        const near = Math.abs(this.player.centerX - (elevator.x + elevator.w / 2)) < 72 &&
          Math.abs(this.player.feetY - elevator.y) < 80;
        if (near) {
          elevator.active = !elevator.active;
          elevator.floor = elevator.active ? 2 : 1;
          this.showTemporaryBanner(elevator.active ? 'Elevator rising!' : 'Elevator descending!', 1.2);
          return;
        }
      }

      // 0. Enter open exit gate first if standing right in it
      const gate = this.activeLevel.gate;
      const nearGate =
        Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45)) <=
        CONFIG.GATE_INTERACT_RADIUS;
      if (nearGate && this.gateEnergized) {
        this.sound.playGateActivate();
        if (this.specialMode) this.completeSpecialMode(true);
        else this.completeChamber();
        return;
      }

      // 1. Toggle Solenoid Power Switch if near it (Levels 1 & 10)
      if (this.isNearPowerSwitch() && this.solenoidDevice) {
        this.powerSwitch.active = !this.powerSwitch.active;
        this.solenoidDevice.active = this.powerSwitch.active;
        this.sound.playSolenoidToggle(this.solenoidDevice.active);
        if (this.activeLevel.puzzleType === 'castle_finale' && this.castleGate) {
          if (this.solenoidDevice.active) {
            if (!this.castleGate.isOpen) {
              this.castleGate.isOpen = true;
              this.sound.playDoorOpen();
            }
            this.showTemporaryBanner('Citadel Solenoid Online! Portcullis Raised!', 1.8);
            this.checkCastleFinaleUnlock(true);
          } else {
            this.showTemporaryBanner('Citadel Solenoid Powered Off', 1.2);
          }
        }
        if (this.activeLevel.id === 1) {
          if (this.solenoidDevice.active && this.collectedCount >= this.activeLevel.crystalTarget) {
            this.puzzleSolved = true;
            if (this.door && !this.door.isOpen) {
              this.door.isOpen = true;
              this.sound.playDoorOpen();
            }
            this.dom.puzzleBanner.textContent = 'Crystal Array Powered! Door Unlocked!';
            this.dom.puzzleBanner.classList.remove('hidden');
          } else if (!this.solenoidDevice.active) {
            this.showTemporaryBanner('Solenoid Powered Off', 1.2);
          } else {
            this.showTemporaryBanner(
              `Solenoid Online — collect ${this.activeLevel.crystalTarget - this.collectedCount} more Crystal(s)!`,
              1.8
            );
          }
        }
        return;
      }

      // 2. Override Terminal (Level 3 Laser Avoidance)
      if (this.isNearOverrideTerminal()) {
        this.overrideTerminal.active = true;
        for (const beam of this.hazardLasers) {
          beam.disabled = true;
          beam.active = false;
        }
        this.puzzleSolved = true;
        if (this.door && !this.door.isOpen) {
          this.door.isOpen = true;
          this.sound.playDoorOpen();
        }
        this.dom.puzzleBanner.textContent = 'Lasers Disabled! Door Unlocked!';
        this.dom.puzzleBanner.classList.remove('hidden');
        return;
      }

      // 3A. Energy Resonator Nodes (Level 6)
      const nearNode = this.findNearbyEnergyNode();
      if (nearNode) {
        nearNode.active = true;
        this.sound.playNodeActivate();
        this.collectionEffects.push({
          x: nearNode.x + nearNode.w / 2,
          y: nearNode.y - nearNode.h / 2,
          inverted: false,
          elapsed: 0,
          duration: 0.35
        });
        const done = this.activeEnergyNodeCount;
        if (done >= this.energyNodes.length && this.collectedCount >= this.activeLevel.crystalTarget) {
          this.showTemporaryBanner('All Energy Ready! Charge Core Pedestal (E)!', 2.2);
        } else {
          this.showTemporaryBanner(`Energy Node Activated! (${done}/${this.energyNodes.length})`, 1.6);
        }
        return;
      }

      // 3B. Central Energy Core Pedestal (Level 6)
      if (this.isNearEnergyPedestal()) {
        const nodesDone = this.activeEnergyNodeCount;
        const nodesTarget = this.energyNodes.length;
        const guardianAlive = this.sentinels.some((b) => b.type === 'guardian' && !b.defeated);
        if (this.collectedCount < this.activeLevel.crystalTarget) {
          this.showTemporaryBanner(`Need ${this.activeLevel.crystalTarget - this.collectedCount} More Crystals!`);
        } else if (nodesDone < nodesTarget) {
          this.showTemporaryBanner(`Activate ${nodesTarget - nodesDone} More Energy Node(s) (E / F)!`);
        } else if (guardianAlive) {
          this.showTemporaryBanner('Defeat the Crystal Guardian first (Stomp or F)!');
        } else {
          this.energyPedestal.charged = true;
          this.puzzleSolved = true;
          this.sound.playCoreCharge();
          if (this.door && !this.door.isOpen) {
            this.door.isOpen = true;
            this.sound.playDoorOpen();
          }
          this.dom.puzzleBanner.textContent = 'Energy Core Charged! Door Unlocked!';
          this.dom.puzzleBanner.classList.remove('hidden');
        }
        return;
      }

      // 4. Memory Sequence Replay & Chime Pillars (Level 7 — yield to Route Switches once solved)
      if (this.memoryState && !this.memoryState.solved && this.isNearReplaySwitch()) {
        const ms = this.memoryState;
        ms.stepIndex = 0;
        ms.isPlayingSeq = true;
        ms.seqCursor = 0;
        ms.seqTimer = 0.25;
        ms.litPillarId = -1;
        ms.wrongPillarId = -1;
        ms.wrongTimer = 0;
        ms.flashTimer = 0;
        this.sound.playClick();
        return;
      }
      const nearPillar = this.findNearbyMemoryPillar();
      if (nearPillar && this.memoryState && !this.memoryState.solved) {
        const ms = this.memoryState;
        const seq = ms.rounds[ms.roundIndex];
        if (nearPillar.id === seq[ms.stepIndex]) {
          this.sound.playChimeNote(nearPillar.id);
          ms.litPillarId = nearPillar.id;
          ms.flashTimer = 0.35;
          ms.stepIndex += 1;
          if (ms.stepIndex >= seq.length) {
            if (ms.roundIndex + 1 >= ms.rounds.length) {
              ms.solved = true;
              this.checkLevel7RouteUnlock(true);
              if (!this.puzzleSolved) {
                this.dom.puzzleBanner.textContent = 'Harmonic Vault Mastered! Activate all 3 Route Switches!';
                this.dom.puzzleBanner.classList.remove('hidden');
              }
            } else {
              const clearedRound = ms.roundIndex + 1;
              ms.roundIndex += 1;
              ms.stepIndex = 0;
              ms.isPlayingSeq = true;
              ms.seqCursor = 0;
              ms.seqTimer = 0.65;
              this.showTemporaryBanner(`Round ${clearedRound} Cleared! Watch Round ${ms.roundIndex + 1}!`, 1.6);
            }
          } else {
            this.showTemporaryBanner(`Harmony Matched (${ms.stepIndex}/${seq.length})`, 0.9);
          }
        } else {
          this.sound.playHazardHit();
          ms.wrongPillarId = nearPillar.id;
          ms.wrongTimer = 0.45;
          ms.stepIndex = 0;
          ms.isPlayingSeq = true;
          ms.seqCursor = 0;
          ms.seqTimer = 0.55;
          ms.litPillarId = -1;
          this.showTemporaryBanner(`Wrong Rune! Replaying Round ${ms.roundIndex + 1}...`, 1.6);
        }
        return;
      }

      // 4B. Labyrinth Phase Switch & Gate Lever (Level 8)
      const nearMazeSwitch = this.findNearbyMazeSwitch();
      if (nearMazeSwitch) {
        nearMazeSwitch.active = true;
        if (this.activeLevel.puzzleType === 'memory_sequence') {
          for (const platform of this.movingPlatforms) {
            if (platform.id === nearMazeSwitch.targetId) {
              platform.enabled = true;
              platform.isMoving = true;
            }
          }
          if (this.hiddenPassage) this.hiddenPassage.revealed = true;
          this.sound.playNodeActivate();
          this.showTemporaryBanner(`${nearMazeSwitch.label} Platform Route Activated!`, 1.5);
          this.checkLevel7RouteUnlock(true);
          return;
        }
        for (const pb of this.phaseBarriers) {
          if (pb.id === nearMazeSwitch.targetId) pb.unlocked = true;
        }
        this.sound.playNodeActivate();
        this.showTemporaryBanner('Phase Barrier Disabled!', 1.5);
        this.checkMazeUnlock(true);
        return;
      }
      const nearMazeLever = this.findNearbyMazeLever();
      if (nearMazeLever) {
        nearMazeLever.active = true;
        if (this.mazeGate && !this.mazeGate.isOpen) {
          this.mazeGate.isOpen = true;
          this.sound.playDoorOpen();
        }
        this.showTemporaryBanner('Labyrinth Portcullis Raised!', 1.6);
        this.checkMazeUnlock(true);
        return;
      }

      // 5. Rotate nearby laser mirror ('|' -> '/' -> '\' -> '|')
      const nearMirror = this.findNearbyMirror();
      if (nearMirror) {
        const cycle = ['|', '/', '\\'];
        const nextIdx = (cycle.indexOf(nearMirror.angleMode) + 1) % cycle.length;
        nearMirror.angleMode = cycle[nextIdx];
        this.sound.playMirrorRotate();
        this.updateLaserPuzzle(true);
        return;
      }

      // 5B. Gear Unit & Ring Relay interaction via E as well
      const nearGear = this.findNearbyGearUnit(72);
      if (nearGear) {
        this.engageGearUnit(nearGear);
        return;
      }
      const nearRing = this.findNearbyRingRelay(72);
      if (nearRing) {
        this.rotateRingRelay(nearRing);
        return;
      }

      // 6. Gravity Control Pylons & Direct Inversion (Level 9) via E / Interact
      const nearPylon = this.findNearbyPolarityPylon();
      if (nearPylon) {
        nearPylon.triggered = true;
        this.polarityBridgeActive = this.polarityPylons.every((pylon) => pylon.triggered);
        this.flipPlayerGravity(true);
        if (this.polarityBridgeActive) {
          this.showTemporaryBanner('Both Pylons Synced! Abyss Bridge Active!', 1.8);
        } else {
          const remaining = this.polarityPylons.filter((pylon) => !pylon.triggered).length;
          this.showTemporaryBanner(`Pylon Synced! Activate ${remaining} remaining Pylon!`, 1.8);
        }
        this.checkGravityUnlock(true);
        return;
      }

      if (this.activeLevel.puzzleType === 'gravity') {
        if (this.flipPlayerGravity(false)) {
          this.showTemporaryBanner(
            this.player.gravityDir < 0 ? '▲ Polarity Inverted!' : '▼ Gravity Normalized!',
            1.0
          );
        }
      }
    }

    updateEnvironmentSystems(dt) {
      const env = this.environmentState;
      if (!env || !this.activeLevel.environment) return;
      const config = this.activeLevel.environment;
      env.clock += dt;
      env.active = true;

      if (config.type === 'rain') {
        const wet = env.clock % config.cycle < config.wetTime;
        env.rainActive = wet;
        for (const beam of this.hazardLasers) {
          if (beam.rainSensitive) beam.disabled = wet;
        }
      } else if (config.type === 'rising_water') {
        env.waterY = config.maxY + (config.minY - config.maxY) * (0.5 - 0.5 * Math.cos(env.clock * config.speed / 18));
        env.active = true;
        if (env.floatingObject) {
          env.floatingObject.y = env.waterY - 55 + Math.sin(env.clock * 1.4) * 8;
        }
      } else if (config.type === 'wind') {
        const reversed = Boolean(this.environmentSwitch && this.environmentSwitch.active);
        env.windDirection = reversed ? -1 : (config.direction || 1);
        this.player.vx += env.windDirection * config.strength * dt;
        for (const block of this.blocks) {
          block.x = clamp(block.x + env.windDirection * config.strength * dt * 0.12, 26, CONFIG.LOGICAL_WIDTH - block.w - 26);
        }
      } else if (config.type === 'day_night') {
        const cycle = env.clock % config.cycle;
        env.night = cycle >= config.cycle - config.nightTime;
        for (const gate of this.timedGates) {
          gate.isOpen = env.night;
          gate.openProgress = env.night ? 1 : 0;
        }
      } else if (config.type === 'earthquake') {
        const cycle = env.clock % config.cycle;
        env.warning = cycle >= config.cycle - config.warning;
        env.quake = cycle < 1.0;
        if (env.quake) {
          this.player.vx += (Math.sin(env.clock * 28) * 20) * dt;
        }
        for (const platform of this.movingPlatforms) {
          if (config.platformIds && config.platformIds.includes(platform.id) && env.quake) {
            platform.y = clamp(platform.y + Math.sin(env.clock * 30) * 3 * dt, platform.min || 220, platform.max || 560);
          }
        }
      }
    }

    updateGameplay(dt) {
      if (this.input.justPressed.reset) {
        if (this.specialMode) this.startSpecialMode(this.specialMode);
        else this.startChamber(this.activeLevel.id);
        return;
      }

      if (this.countdownRemaining !== null && !this.specialMode) {
        this.countdownRemaining = Math.max(0, this.countdownRemaining - dt);
        if (this.countdownRemaining <= 0 && !this.timeoutTriggered) {
          this.countdownRemaining = 0;
          this.updateTimerDisplay();
          this.triggerGameOver('Chamber Timer Expired!');
          return;
        }
      }
      this.updateEnvironmentSystems(dt);

      if (this.progression.ownedUpgrades.has('drone')) {
        if (Math.abs(this.player.centerX - (this.robotLastHintX || this.player.centerX)) < 6) {
          this.robotStuckTimer = (this.robotStuckTimer || 0) + dt;
        } else {
          this.robotStuckTimer = 0;
          this.robotLastHintX = this.player.centerX;
        }
        if (this.robotStuckTimer > 7) {
          this.robotStuckTimer = 0;
          const hint = this.environmentState
            ? `${(this.environmentState.type || 'CHALLENGE').replace('_', ' ').toUpperCase()}: activate the nearby mechanism or controlled route`
            : 'Look for the nearest glowing switch or accessible exit';
          this.showTemporaryBanner(`Robot Hint: ${hint}`, 2.4);
        }
      }

      const bootsMult = this.progression.ownedUpgrades.has('boots') ? 1.12 : 1.0;
      this.player.speedMultiplier = (this.speedPowerTimer > 0 ? 1.45 : 1) * bootsMult;
      this.player.extraJumpPower = this.extraJumpPowerTimer > 0;
      this.player.update(
        dt,
        this.input,
        this.activeLevel.platforms,
        this.blocks,
        this.door,
        this.sound,
        this.mirrors,
        this.movingPlatforms.filter((mp) => !mp.controlled || mp.enabled),
        this.getActiveExtraSolids()
      );
      if (this.player.justLandedDust) {
        this.collectionEffects.push({
          x: this.player.justLandedDust.x,
          y: this.player.justLandedDust.y,
          inverted: this.player.justLandedDust.inverted,
          elapsed: 0,
          duration: 0.24
        });
      }
      if (this.player.onGround && !this.player.ridingPlatform && this.player.gravityDir > 0 && this.activeLevel.id <= 10) {
        const snapX = clamp(Math.round(this.player.centerX), 60, CONFIG.LOGICAL_WIDTH - 60);
        const bucket = Math.floor(snapX / 320);
        if (bucket >= 1 && bucket <= 3) {
          const onHazard = this.hazards.some((hz) => snapX >= hz.x - 16 && snapX <= hz.x + hz.w + 16);
          const cp = { x: snapX - this.player.w * 0.5, y: this.player.feetY };
          if (!onHazard && Math.abs((this.checkpointSpawn ? this.checkpointSpawn.x : 0) - cp.x) >= 180) {
            this.checkpointSpawn = cp;
            this.progression.checkpoints[this.activeLevel.id] = cp;
            this.progression.save();
            this.showTemporaryBanner('Safe Checkpoint Saved!', 1.1);
          }
        }
      }
      this.updateBlocksAndPuzzles(dt);

      if (this.specialMode) {
        this.updateSpecialMode(dt);
      }

      if (this.input.justPressed.gravityFlip) {
        if (this.flipPlayerGravity(false)) {
          this.showTemporaryBanner(
            this.player.gravityDir < 0 ? '▲ Polarity Inverted!' : '▼ Gravity Normalized!',
            1.0
          );
        }
      }

      if (this.input.justPressed.shieldKey) {
        if (this.input.touch.shield) {
          this.activateProtectionShield();
        } else if (this.progression.shieldCharges > 0 && this.survivalShieldTimer <= 0) {
          this.activateProtectionShield();
        } else {
          this.handleAbilityAction();
        }
      }

      if (this.input.justPressed.ability) {
        this.handleAbilityAction();
      }

      const nearPowerSwitch = this.isNearPowerSwitch();
      const nearMirror = this.findNearbyMirror();
      const nearOverride = this.isNearOverrideTerminal();
      const nearNode = this.findNearbyEnergyNode();
      const nearPedestal = this.isNearEnergyPedestal();
      const nearPillar = this.findNearbyMemoryPillar();
      const nearReplay = this.isNearReplaySwitch();
      const nearMazeSwitch = this.findNearbyMazeSwitch();
      const nearMazeLever = this.findNearbyMazeLever();
      const nearPylon = this.findNearbyPolarityPylon();
      const nearGear = this.findNearbyGearUnit(72);
      const nearRing = this.findNearbyRingRelay(72);
      const gate = this.activeLevel.gate;
      const distToGate = Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45));
      const nearGate = distToGate <= CONFIG.GATE_INTERACT_RADIUS;

      // Stepping into the open exit gate completes the level
      if (
        this.gateEnergized &&
        Math.abs(this.player.centerX - gate.x) <= 24 &&
        Math.abs(this.player.feetY - gate.y) <= 28
      ) {
        this.sound.playGateActivate();
        if (this.specialMode) this.completeSpecialMode(true);
        else this.completeChamber();
        return;
      }

      if (this.input.justPressed.interact) {
        this.handleInteractAction();
        if (this.state !== GAME_STATES.PLAYING) return;
      }

      const pt = this.activeLevel.puzzleType;

      // Highlight on-screen interaction button when any interactable is in range
      this.dom.btnInteract.classList.toggle(
        'ready',
        nearPowerSwitch ||
          Boolean(nearMirror) ||
          nearOverride ||
          Boolean(nearNode) ||
          nearPedestal ||
          Boolean(nearPillar) ||
          nearReplay ||
          Boolean(nearMazeSwitch) ||
          Boolean(nearMazeLever) ||
          Boolean(nearPylon) ||
          Boolean(nearGear) ||
          Boolean(nearRing) ||
          (pt === 'gravity' && this.player.onGround) ||
          (nearGate && this.gateEnergized)
      );

      // Clear on-screen objective instructions
      if (pt === 'laser' && !this.laserSolved) {
        this.dom.solenoidInstruction.textContent = this.ringPuzzle
          ? 'Solve 3 Ring Relays (Shift / E), slide & align 4 Mirrors into the Receiver.'
          : 'Use Mirror Control (Shift) or walk & press E to aim laser at receiver.';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'laser_avoid' && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          'Use Gear Control (Shift) at Drives I & II to bridge & open Override Terminal (E).';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'moving_platforms' && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          'Activate Energy Shield (Shift) to cross barriers & plasma beams for 3 Sky Crystals.';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'crystals_charge' && !this.puzzleSolved) {
        const allNodes = this.activeEnergyNodeCount >= this.energyNodes.length;
        this.dom.solenoidInstruction.textContent =
          this.collectedCount >= this.activeLevel.crystalTarget && allNodes
            ? 'All Energy Ready! Press E at the Central Core Pedestal.'
            : 'Crystal Burst (Shift) disrupts the Guardian. Pin it with the block, then strike to defeat it!';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'memory_sequence' && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          this.memoryState && this.memoryState.isPlayingSeq
            ? `Watch Round ${this.memoryState.roundIndex + 1} of ${this.memoryState.rounds.length}...`
            : 'Repeat 3 Rune Rounds, then activate Route A/B/C switches for the timed exit route!';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'maze' && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          'Claim 3 Keys, pull the Gate Lever, disable both Phase Barriers, then defeat the Crystal Golem.';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'gravity' && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          'Press Gravity Control (Shift / G) or Pylons (E) to invert gravity & gather 4 Cores!';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (pt === 'castle_finale' && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          'Cast Master Power (Shift) for Phase/Vision/Crystal/EMP, align Mirror & Solenoid (E)!';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if ((pt === 'boss_shadow' || pt === 'boss_inferno' || pt === 'boss_overlord') && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          pt === 'boss_inferno'
            ? 'Engage Coolant Turbines (E) or press Shift to expose core, then jump-stomp!'
            : 'Press Shift / Q near boss to expose its core, then jump-stomp to deal damage!';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else if (this.solenoidDevice && !this.solenoidDevice.active && !this.puzzleSolved) {
        this.dom.solenoidInstruction.textContent =
          this.crystals.some((c) => c.hidden && !c.collected)
            ? 'Cast Crystal Power (Shift) near veiled crystals to awaken all 5, then Solenoid (E)!'
            : 'Press E to activate the Solenoid.';
        this.dom.solenoidInstruction.classList.remove('hidden');
      } else {
        this.dom.solenoidInstruction.classList.add('hidden');
      }

      // Contextual guidance banner
      if (nearPowerSwitch && this.solenoidDevice) {
        this.showPrompt(
          this.solenoidDevice.active
            ? 'SOLENOID ON — PRESS [E] OR INTERACT TO POWER OFF'
            : pt === 'castle_finale'
              ? 'CITADEL SOLENOID — PRESS [E] TO RAISE COURTYARD PORTCULLIS'
              : 'POWER SWITCH — PRESS [E] OR INTERACT TO ACTIVATE SOLENOID'
        );
      } else if (nearMirror) {
        this.showPrompt(
          `MIRROR [${nearMirror.angleMode}] — WALK TO SLIDE, PRESS [E] OR INTERACT TO ROTATE`
        );
      } else if (nearOverride) {
        this.showPrompt('OVERRIDE TERMINAL — PRESS [E] OR INTERACT TO DISABLE LASERS');
      } else if (nearNode) {
        this.showPrompt(`${nearNode.label} — PRESS [E] OR [F] PULSE TO ACTIVATE`);
      } else if (nearPedestal) {
        const missingC = Math.max(0, this.activeLevel.crystalTarget - this.collectedCount);
        const missingN = Math.max(0, this.energyNodes.length - this.activeEnergyNodeCount);
        this.showPrompt(
          missingC === 0 && missingN === 0
            ? 'ENERGY CORE — PRESS [E] OR INTERACT TO CHARGE DOOR'
            : `ENERGY CORE — NEED ${missingC} CRYSTALS & ${missingN} NODES`
        );
      } else if (nearReplay) {
        this.showPrompt('REPLAY CUE — PRESS [E] TO REWATCH RUNE SEQUENCE');
      } else if (nearPillar) {
        this.showPrompt(`RUNE PILLAR ${nearPillar.label} — PRESS [E] OR INTERACT TO PLAY NOTE`);
      } else if (nearMazeSwitch) {
        this.showPrompt('PHASE SWITCH — PRESS [E] TO DISABLE CYAN BARRIER');
      } else if (
        pt === 'maze' &&
        this.phaseBarriers.some(
          (pb) => !pb.unlocked && Math.abs(this.player.centerX - pb.x) <= 68 && this.player.feetY >= pb.y - pb.h
        )
      ) {
        this.showPrompt('CYAN PHASE BARRIER — PRESS [F] OR [SHIFT] TO PHASE DASH THROUGH');
      } else if (
        this.energyBarriers.some(
          (eb) => !eb.unlocked && Math.abs(this.player.centerX - eb.x) <= 68 && this.player.feetY >= eb.y - eb.h
        )
      ) {
        this.showPrompt('AMBER ENERGY BARRIER — PRESS [F] / [SHIFT] TO SHIELD PASS');
      } else if (this.environmentSwitch && Math.hypot(this.player.centerX - (this.environmentSwitch.x + this.environmentSwitch.w / 2), this.player.centerY - (this.environmentSwitch.y - this.environmentSwitch.h / 2)) <= 72) {
        this.showPrompt('WIND SWITCH — PRESS [E] TO REVERSE WIND DIRECTION');
      } else if (this.elevators.some((e) => Math.abs(this.player.centerX - (e.x + e.w / 2)) < 72 && Math.abs(this.player.feetY - e.y) < 80)) {
        this.showPrompt('ELEVATOR — PRESS [E] TO CHANGE FLOORS');
      } else if (nearGear) {
        this.showPrompt(`${nearGear.label} — PRESS [F] GEAR CONTROL OR [E] TO ENGAGE`);
      } else if (nearRing) {
        this.showPrompt(`${nearRing.label} RING RELAY — PRESS [F] RING CONTROL OR [E] TO ROTATE`);
      } else if (nearMazeLever) {
        this.showPrompt('GATE SWITCH — PRESS [E] TO RAISE LABYRINTH PORTCULLIS');
      } else if (nearPylon) {
        this.showPrompt('POLARITY PYLON — PRESS [E] TO FLIP GRAVITY & ACTIVATE BRIDGE');
      } else if (nearGate && this.gateEnergized) {
        this.showPrompt('EXIT GATE OPEN — WALK IN OR PRESS [E] TO COMPLETE LEVEL');
      } else if (this.door && !this.door.isOpen && Math.abs(this.player.centerX - this.door.x) <= 70) {
        this.showPrompt('AMBER DOOR LOCKED — COMPLETE CHAMBER CHALLENGE TO UNSEAL');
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
      if (this.state === GAME_STATES.GAME_OVER) return;
      this.timeoutTriggered = true;
      this.stopTimer();
      this.stopLoop();
      const levelId = this.activeLevel.id;
      const isFinalLevel = levelId >= LEVEL_CONFIGS.length;
      const runSeconds = this.elapsedSeconds;

      let earnedCoins = 0;
      const unlockedAchievements = [];
      const firstCompletion = !this.progression.rewardedLevels.has(levelId);
      unlockedAchievements.push(...this.progression.markCompleted(levelId, runSeconds, this.collectedCount));
      const target = this.activeLevel.targetCompletionSeconds || this.activeLevel.parTimeSeconds || 90;
      const maxH = this.maxHearts || 3;
      const coinRatio = this.worldCoins.length ? this.worldCoins.filter((c) => c.collected).length / this.worldCoins.length : 1;
      let stars = 1;
      if (runSeconds <= target && this.hearts >= 2 && coinRatio >= 0.5) stars = 2;
      if (runSeconds <= target * 0.75 && this.hearts >= Math.min(3, maxH) && coinRatio >= 0.75) stars = 3;
      const previousStars = Number(this.progression.starRatings[levelId] || 0);
      this.progression.starRatings[levelId] = Math.max(previousStars, stars);
      if (this.hearts >= maxH && runSeconds <= target && coinRatio >= 0.65 && !this.progression.optionalChallenges[levelId]) {
        this.progression.optionalChallenges[levelId] = 'PERFECT_CLEAR';
        earnedCoins += 35;
        unlockedAchievements.push(...this.progression.addCoins(35));
      }
      if (firstCompletion) {
        this.progression.rewardedLevels.add(levelId);
        const clearBonus = 25 + this.collectedCount * 5;
        earnedCoins += clearBonus;
        unlockedAchievements.push(...this.progression.addCoins(clearBonus));
      }
      if (runSeconds <= target && !this.progression.rewardedTargetTimes.has(levelId)) {
        this.progression.rewardedTargetTimes.add(levelId);
        earnedCoins += 50;
        unlockedAchievements.push(...this.progression.addCoins(50));
      }
      const achBonusTotal = unlockedAchievements.reduce((s, a) => s + (a.rewardCoins || 0), 0);
      const totalEarnedWithAch = earnedCoins + achBonusTotal;
      const par = this.activeLevel.parTimeSeconds || 90;
      const rank = runSeconds <= par * 0.75 ? 'Gold' : runSeconds <= par ? 'Silver' : 'Bronze';
      this.progression.timerRankings[levelId] = rank;
      this.progression.save();
      this.buildLevelRegistry();
      this.updateHUD();
      this.sound.playVictory();
      if (totalEarnedWithAch > 0) {
        const achText = this.formatAchievementUnlockNotice(unlockedAchievements);
        this.showRewardNotice(`+${totalEarnedWithAch} Amber Coins Earned!${achText ? ` • ${achText}` : ''}`);
        this.showTemporaryBanner(`Chamber Reward: +${totalEarnedWithAch} Amber Coins`, 2.2);
      }

      const bestSeconds = this.progression.getBestTime(levelId);
      this.dom.completeTime.textContent = formatTime(runSeconds);
      this.dom.completeBestTime.textContent =
        bestSeconds !== null ? formatTime(bestSeconds) : formatTime(runSeconds);
      const pt = this.activeLevel.puzzleType;
      const summaryLabel = {
        laser: 'Laser Solved',
        laser_avoid: 'Lasers Disabled',
        memory_sequence: `${this.memoryState ? this.memoryState.rounds.length : 3}/${this.memoryState ? this.memoryState.rounds.length : 3} Sequences`,
        maze: `${this.collectedMazeKeys}/${this.mazeKeys.length} Keys`,
        crystals_charge: 'Core Charged',
        castle_finale: `${this.collectedCount}/${this.activeLevel.crystalTarget} Seals`,
        boss_shadow: 'Titan Defeated',
        boss_inferno: 'Inferno Cooled',
        boss_overlord: 'Overlord Vanquished'
      };
      this.dom.completeCrystals.textContent =
        summaryLabel[pt] || `${this.collectedCount} / ${this.activeLevel.crystalTarget}`;
      this.dom.completeCode.textContent = this.activeLevel.code;

      const rewardSuffix = totalEarnedWithAch > 0 ? ` (+${totalEarnedWithAch}c earned)` : '';
      if (isFinalLevel) {
        this.dom.completeEyebrow.textContent = levelId === 13 ? 'THE AMBER OVERLORD IS DEFEATED' : 'ALL CHAMBERS MASTERED';
        this.dom.completeTitle.textContent = levelId === 13 ? 'Amber Fortress Restored!' : 'Congratulations! Game Completed!';
        this.dom.completeCopy.textContent =
          levelId === 13
            ? `The Shadow, Inferno, and Amber crises are ended (${stars}★ • ${rank})${rewardSuffix}. Your victory is saved!`
            : `Every solenoid chamber in Sector G0708 is online${rewardSuffix}. Play again or replay any unlocked chamber.`;
        this.dom.btnNextLevel.classList.add('hidden');
        this.dom.btnPlayAgain.classList.remove('hidden');
      } else {
        const nextCfg = LEVEL_CONFIGS.find((l) => l.id === levelId + 1);
        this.dom.completeEyebrow.textContent = nextCfg && nextCfg.id >= 11 ? 'BOSS CHAMBER UNLOCKED' : 'CONDUIT ENERGIZED';
        this.dom.completeTitle.textContent = 'Level Completed!';
        this.dom.completeCopy.textContent = nextCfg
          ? `Chamber ${this.activeLevel.code} cleared (${stars}★ • ${rank})${rewardSuffix}. ${nextCfg.code}: ${nextCfg.name} unlocked!`
          : `Chamber ${this.activeLevel.code} cleared${rewardSuffix}. Level ${levelId + 1} is now unlocked!`;
        this.dom.btnNextLevel.classList.remove('hidden');
        this.dom.btnPlayAgain.classList.add('hidden');
      }

      this.setState(GAME_STATES.CHAMBER_COMPLETE);
    }

    loop(now) {
      const frameNow = typeof now === 'number' && Number.isFinite(now) ? now : performance.now();
      const dt = Math.max(0, Math.min((frameNow - this.lastFrameTime) / 1000, CONFIG.MAX_DT));
      this.lastFrameTime = frameNow;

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
      let shakeX = 0;
      let shakeY = 0;
      if (this.cameraShakeTimer > 0) {
        const amp = Math.min(3.5, (this.cameraShakeTimer / 0.22) * 3.5);
        shakeX = Math.sin(this.cameraShakeTimer * 85) * amp;
        shakeY = Math.cos(this.cameraShakeTimer * 65) * amp * 0.6;
      }
      ctx.setTransform(scaleX, 0, 0, scaleY, shakeX * scaleX, shakeY * scaleY);

      // 1. Pre-rendered static ancient cavern rock, arches, gears, solenoids, and stone platforms
      this.cavern.renderStatic(ctx);

      // 2. Static conduit illumination
      const conduitCount =
        this.activeLevel.puzzleType === 'castle_finale'
          ? this.laserSolved
            ? 5
            : 0
          : this.activeLevel.puzzleType === 'crystals_charge'
            ? this.puzzleSolved
              ? 5
              : Math.min(4, this.collectedCount + this.activeEnergyNodeCount)
            : this.puzzleSolved
              ? 5
              : this.collectedCount;
      this.cavern.renderConduitPulses(ctx, this.activeLevel, conduitCount);

      // 2B. Hazard zones, moving platforms, polarity bridges, terminals, pedestals, nodes, memory pillars, maze objects
      for (const hz of this.hazards) {
        this.cavern.renderHazardZone(ctx, hz);
      }
      if (this.polarityBridge) {
        this.cavern.renderPolarityBridge(ctx, this.polarityBridge, this.polarityBridgeActive);
      }
      for (const mp of this.movingPlatforms) {
        if (!mp.controlled || mp.enabled) {
          this.cavern.renderMovingPlatform(ctx, mp);
        }
      }
      for (const gb of this.gearBridges) {
        this.cavern.renderGearBridge(ctx, gb);
      }
      const nearGearUnit = this.state === GAME_STATES.PLAYING ? this.findNearbyGearUnit(72) : null;
      for (const gu of this.gearUnits) {
        this.cavern.renderGearUnit(ctx, gu, nearGearUnit === gu);
      }
      if (this.gearGate) {
        this.cavern.renderMazeGate(ctx, this.gearGate, false);
      }
      if (this.ringPuzzle) {
        const nearRelay = this.state === GAME_STATES.PLAYING ? this.findNearbyRingRelay(72) : null;
        this.cavern.renderRingPuzzle(ctx, this.ringPuzzle, nearRelay);
      }
      for (const vp of this.visionPlatforms) {
        this.cavern.renderVisionPlatform(ctx, vp, this.memoryVisionTimer > 0);
      }
      if (this.overrideTerminal) {
        this.cavern.renderOverrideTerminal(
          ctx,
          this.overrideTerminal,
          this.overrideTerminal.active,
          this.state === GAME_STATES.PLAYING && this.isNearOverrideTerminal()
        );
      }
      for (const node of this.energyNodes) {
        this.cavern.renderEnergyNode(
          ctx,
          node,
          this.state === GAME_STATES.PLAYING && !node.active && this.findNearbyEnergyNode() === node
        );
      }
      if (this.energyPedestal) {
        this.cavern.renderEnergyPedestal(
          ctx,
          this.energyPedestal,
          this.collectedCount,
          this.activeLevel.crystalTarget,
          this.energyPedestal.charged,
          this.state === GAME_STATES.PLAYING && this.isNearEnergyPedestal()
        );
      }
      if (this.memoryState) {
        this.cavern.renderReplaySwitch(
          ctx,
          this.memoryState.replaySwitch,
          this.state === GAME_STATES.PLAYING && this.isNearReplaySwitch()
        );
        const nearPillar = this.state === GAME_STATES.PLAYING ? this.findNearbyMemoryPillar() : null;
        for (const p of this.memoryState.pillars) {
          this.cavern.renderMemoryPillar(
            ctx,
            p,
            this.memoryState.litPillarId === p.id,
            nearPillar === p,
            this.memoryState.wrongPillarId === p.id
          );
        }
        if (this.memoryVisionTimer > 0) {
          this.cavern.renderVisionClues(ctx, this.memoryState);
        }
      }
      for (const pb of this.phaseBarriers) {
        this.cavern.renderPhaseBarrier(ctx, pb);
      }
      const nearMazeSw = this.state === GAME_STATES.PLAYING ? this.findNearbyMazeSwitch() : null;
      for (const sw of this.mazeSwitches) {
        this.cavern.renderLeverSwitch(ctx, sw, sw.active, nearMazeSw === sw, sw.label);
      }
      const nearMazeLv = this.state === GAME_STATES.PLAYING ? this.findNearbyMazeLever() : null;
      for (const lv of this.mazeLevers) {
        this.cavern.renderLeverSwitch(ctx, lv, lv.active, nearMazeLv === lv, lv.label);
      }
      if (this.mazeGate) {
        this.cavern.renderMazeGate(ctx, this.mazeGate, false);
      }
      const nearPylon = this.state === GAME_STATES.PLAYING ? this.findNearbyPolarityPylon() : null;
      for (const pylon of this.polarityPylons) {
        this.cavern.renderPolarityPylon(ctx, pylon, nearPylon === pylon);
      }
      for (const k of this.mazeKeys) {
        this.cavern.renderMazeKey(ctx, k);
      }
      if (this.castleGate) {
        this.cavern.renderMazeGate(ctx, this.castleGate, true);
      }
      for (const tg of this.timedGates) {
        this.cavern.renderTimedGate(ctx, tg);
      }
      for (const eb of this.energyBarriers) {
        this.cavern.renderEnergyBarrier(ctx, eb, this.player.shieldTimer > 0);
      }
      for (const beam of this.hazardLasers) {
        this.cavern.renderHazardLaser(ctx, beam);
      }
      if (this.environmentState) {
        const env = this.environmentState;
        const cfg = this.activeLevel.environment;
        ctx.save();
        if (cfg && cfg.type === 'rain' && env.rainActive) {
          ctx.strokeStyle = 'rgba(103, 232, 249, 0.34)';
          ctx.lineWidth = 1;
          for (let i = 0; i < 28; i++) {
            const x = (i * 47 + env.clock * 90) % 1280;
            const y = (i * 83 + env.clock * 260) % 720;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 18); ctx.stroke();
          }
          ctx.fillStyle = '#bae6fd';
          ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('GEODE RAIN — GUARD DAMPENED', 640, 68);
        } else if (cfg && cfg.type === 'rising_water') {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.20)';
          ctx.fillRect(0, env.waterY, 1280, 720 - env.waterY);
          ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
          ctx.fillRect(0, env.waterY, 1280, 2.5);
          if (env.floatingObject) {
            const fo = env.floatingObject;
            ctx.fillStyle = '#5c3b1e';
            ctx.fillRect(fo.x, fo.y, fo.w, fo.h);
            ctx.fillStyle = '#d6a25e';
            ctx.fillRect(fo.x + 4, fo.y + 3, fo.w - 8, 5);
            ctx.strokeStyle = '#fde68a';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(fo.x + 0.5, fo.y + 0.5, fo.w - 1, fo.h - 1);
          }
        } else if (cfg && cfg.type === 'wind') {
          ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
          ctx.font = 'bold 12px "Cascadia Mono", Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(env.windDirection > 0 ? 'WIND → [E AT SWITCH]' : 'WIND ← [E AT SWITCH]', 640, 68);
        } else if (cfg && cfg.type === 'day_night') {
          if (env.night) {
            ctx.fillStyle = 'rgba(30, 41, 59, 0.28)';
            ctx.fillRect(0, 0, 1280, 720);
            ctx.fillStyle = '#fde68a';
            ctx.font = 'bold 12px Consolas';
            ctx.fillText('NIGHT — HIDDEN RELAY ACTIVE', 500, 70);
          }
        } else if (cfg && cfg.type === 'earthquake') {
          if (env.warning) {
            ctx.fillStyle = 'rgba(239, 68, 68, 0.20)';
            ctx.fillRect(0, 0, 1280, 720);
            ctx.fillStyle = '#fecaca';
            ctx.font = 'bold 14px Consolas';
            ctx.textAlign = 'center';
            ctx.fillText('EARTHQUAKE WARNING', 640, 90);
          }
        }
        ctx.restore();
      }
      this.renderGuardianBossWarnings(ctx);
      for (const bot of this.sentinels) {
        this.cavern.renderSentinel(ctx, bot);
      }

      // 3. Laser emitter, target receiver, mirrors & beam (Level 2)
      if (this.laserEmitter) {
        this.cavern.renderLaserEmitter(ctx, this.laserEmitter);
      }
      if (this.laserReceiver) {
        const ringLocked = Boolean(this.activeLevel.puzzleType === 'laser' && this.ringPuzzle && !this.ringPuzzle.solved);
        this.cavern.renderTargetReceiver(ctx, this.laserReceiver, this.laserReceiver.activated, ringLocked);
      }
      for (const m of this.mirrors) {
        const near =
          this.state === GAME_STATES.PLAYING &&
          Math.hypot(this.player.centerX - (m.x + m.w / 2), this.player.centerY - (m.y - m.pivotOffsetY)) <= 72;
        this.cavern.renderMirror(ctx, m, near);
      }
      if (this.laserSegments.length > 0) {
        this.cavern.renderLaserBeam(ctx, this.laserSegments, this.laserSolved);
      }

      // 4. Solenoid Power Device, Power Switch & locked amber door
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

      // 5. Solenoid exit gate
      const gate = this.activeLevel.gate;
      const nearGate =
        this.state === GAME_STATES.PLAYING &&
        Math.hypot(this.player.centerX - gate.x, this.player.centerY - (gate.y - 45)) <=
          CONFIG.GATE_INTERACT_RADIUS;
      this.cavern.renderSolenoidGate(ctx, gate, this.gateEnergized, nearGate);

      // 6. Collectible amber crystals & brief collection rings
      for (const crystal of this.crystals) {
        this.cavern.renderAmberCrystal(ctx, crystal);
      }
      for (const fx of this.collectionEffects) {
        this.cavern.renderCrystalCollectEffect(ctx, fx);
      }
      for (const wave of this.abilityEffects) {
        this.cavern.renderAbilityWave(ctx, wave);
      }

      // Phase 18 world collectibles and mechanisms
      for (const coin of this.worldCoins) {
        if (coin.collected) continue;
        const isSecret = Boolean(coin.hidden || coin.id.includes('SECRET'));
        ctx.save();
        if (isSecret) {
          ctx.fillStyle = '#67e8f9';
          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(coin.x, coin.y - 21);
          ctx.lineTo(coin.x + 10, coin.y - 10);
          ctx.lineTo(coin.x, coin.y + 1);
          ctx.lineTo(coin.x - 10, coin.y - 10);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = '#ffd166';
          ctx.strokeStyle = '#fff7d6';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(coin.x, coin.y - 10, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      for (const elevator of this.elevators) {
        ctx.save();
        ctx.strokeStyle = 'rgba(214, 162, 94, 0.36)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(elevator.x + elevator.w / 2, elevator.yMin);
        ctx.lineTo(elevator.x + elevator.w / 2, elevator.y);
        ctx.stroke();
        ctx.fillStyle = '#4a3517';
        ctx.fillRect(elevator.x, elevator.y, elevator.w, elevator.h);
        ctx.fillStyle = '#d6a25e';
        ctx.fillRect(elevator.x + 2, elevator.y + 2, elevator.w - 4, 6);
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(elevator.x + 0.5, elevator.y + 0.5, elevator.w - 1, elevator.h - 1);
        ctx.fillStyle = '#fff7d6';
        ctx.font = 'bold 9px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ELV FL${elevator.floor || 1} [E]`, elevator.x + elevator.w / 2, elevator.y + 18);
        ctx.restore();
      }
      if (this.underwaterZone) {
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.fillRect(this.underwaterZone.x, this.underwaterZone.y, this.underwaterZone.w, this.underwaterZone.h);
        ctx.restore();
      }
      if (this.droneState && this.progression.ownedUpgrades.has('drone')) {
        ctx.save();
        ctx.fillStyle = this.droneState.active > 0 ? '#67e8f9' : '#d6a25e';
        ctx.beginPath();
        ctx.arc(this.droneState.x, this.droneState.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(this.droneState.x - 14, this.droneState.y - 2, 28, 4);
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 8px Consolas';
        ctx.fillText('ROBOT', this.droneState.x - 14, this.droneState.y - 12);
        ctx.restore();
      }

      // Phase 17 generic puzzle objects
      if (this.energyCore && (!this.energyCore.held || this.playerPolarity)) {
        ctx.save();
        ctx.fillStyle = '#67e8f9';
        ctx.beginPath();
        ctx.arc(this.energyCore.x + 14, this.energyCore.held ? this.player.y - 24 : this.energyCore.y - 14, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (this.cloneMechanism) {
        ctx.save();
        ctx.fillStyle = this.cloneMechanism.active ? '#52d18a' : '#d6a25e';
        ctx.fillRect(this.cloneMechanism.x, this.cloneMechanism.y - this.cloneMechanism.h, this.cloneMechanism.w, this.cloneMechanism.h);
        ctx.restore();
      }
      if (this.cloneCharacter) {
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = '#67e8f9';
        ctx.beginPath();
        ctx.arc(this.cloneCharacter.x, this.cloneCharacter.y - 22, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const zone of this.magneticPolarityZones) {
        ctx.save();
        ctx.fillStyle = zone.polarity > 0 ? 'rgba(239,68,68,0.18)' : 'rgba(56,189,248,0.18)';
        ctx.fillRect(zone.x, zone.y - zone.h, zone.w, zone.h);
        ctx.restore();
      }
      if (this.movingWall && !this.movingWall.open) {
        ctx.save();
        ctx.fillStyle = '#7a5228';
        ctx.fillRect(this.movingWall.x, this.movingWall.y - this.movingWall.h, this.movingWall.w, this.movingWall.h);
        ctx.restore();
      }
      if (this.hiddenPassage && !this.hiddenPassage.revealed) {
        ctx.save();
        ctx.fillStyle = '#4a3829';
        ctx.fillRect(this.hiddenPassage.x, this.hiddenPassage.y - this.hiddenPassage.h, this.hiddenPassage.w, this.hiddenPassage.h);
        ctx.restore();
      }
      for (const plate of this.pressurePlates) {
        ctx.save();
        ctx.fillStyle = plate.active ? '#52d18a' : '#d97706';
        ctx.fillRect(plate.x, plate.y - plate.h, plate.w, plate.h);
        ctx.strokeStyle = '#fff7d6';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(plate.x + 0.5, plate.y - plate.h + 0.5, plate.w - 1, plate.h - 1);
        ctx.fillStyle = plate.active ? '#bbf7d0' : '#fde68a';
        ctx.font = 'bold 10px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        const roman = ['I', 'II', 'III'][plate.order] || String((plate.order || 0) + 1);
        ctx.fillText(roman, plate.x + plate.w / 2, plate.y - plate.h - 5);
        ctx.restore();
      }

      for (const power of this.powerUps || []) {
        if (power.active) continue;
        const orbColor = power.type === 'shield' ? '#38bdf8' : power.type === 'speed' ? '#facc15' : '#52d18a';
        const glyph = power.type === 'shield' ? 'S' : power.type === 'speed' ? '»' : '▲';
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(power.x, power.y + 1, 10, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = orbColor;
        ctx.strokeStyle = '#fff7d6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(power.x, power.y - 22, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0d0907';
        ctx.font = 'bold 11px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(glyph, power.x, power.y - 21);
        ctx.restore();
      }

      // 7. Pushable magnetic blocks
      const isMagnetized = Boolean(this.solenoidDevice && this.solenoidDevice.active);
      for (const block of this.blocks) {
        this.cavern.renderMagneticBlock(ctx, block, isMagnetized);
      }

      // 8. Small explorer character
      if (
        this.state === GAME_STATES.PLAYING ||
        this.state === GAME_STATES.PAUSED ||
        this.state === GAME_STATES.EXIT_CONFIRM ||
        this.state === GAME_STATES.CHAMBER_COMPLETE
      ) {
        this.player.render(ctx);
      }

      // Floating 2D damage/reward/action callouts
      for (const ft of this.floatingTexts || []) {
        const t = clamp(ft.elapsed / ft.duration, 0, 1);
        ctx.save();
        ctx.globalAlpha = 1 - t * t;
        ctx.font = 'bold 12px "Cascadia Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(8, 6, 5, 0.85)';
        ctx.fillText(ft.text, ft.x + 1, ft.y - t * 24 + 1);
        ctx.fillStyle = ft.color || '#fde68a';
        ctx.fillText(ft.text, ft.x, ft.y - t * 24);
        ctx.restore();
      }

      // 9. Static atmospheric vignette + impact/reward pulses + chamber fade transition
      this.cavern.renderVignette(ctx, this.damageFlashTimer || 0, this.rewardFlashTimer || 0);
      if (this.chamberFadeTimer > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(8, 6, 5, ${clamp(this.chamberFadeTimer / 0.28, 0, 1).toFixed(3)})`;
        ctx.fillRect(0, 0, CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);
        ctx.restore();
      }
    }
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP ENGINE ON DOM READY
     ------------------------------------------------------------------------ */
  window.addEventListener('DOMContentLoaded', () => {
    window.AmberSolenoidGame = new AmberSolenoidEngine();
  });
})();
