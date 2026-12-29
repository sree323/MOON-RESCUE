"use strict";

const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;
const WALK_SPEED = 190;
const WALK_FRAME_RATE = 8;
const JUMP_DURATION = 0.62;
const JUMP_HEIGHT = 42;
const PLAYER_COLLISION_RADIUS = 22;
const SURVIVOR_COLLISION_RADIUS = 20;
const RESCUE_RADIUS = 88;
const MAX_OXYGEN = 180;
const OXYGEN_DRAIN_RATE = 1;
const OXYGEN_TANK_REFILL = 45;
const OXYGEN_TANK_INTERACTION_RADIUS = 68;
const RESCUE_SCORE = 1000;
const OXYGEN_TIME_BONUS = 10;
const SCAN_DURATION = 2.8;
const FALL_DURATION = 1.05;
const RESCUE_DURATION = 1.1;
const LEVELS = {
  "1": {
    name: "Level 1",
    subtitle: "Level 1: locate Leena Park and bring her back safely.",
    hudLabel: "LEVEL 1  /  MAIN RESCUE",
    mapTitle: "LEVEL 1 / LEENA PARK RESCUE",
    briefing: "Level 1: locate Leena Park with F, then rescue her with E.",
    completeMessage: "Level 1 complete! Leena Park is safe.",
    start: { x: 190, y: 545 },
    craters: [{ x: 590, y: 365, radiusX: 76, radiusY: 28, label: "NORTH CRATER" }],
    gaps: [],
    platforms: [],
    ramps: [],
    dangerZones: [],
    movingHazards: [],
    survivors: [
      { name: "Leena Park", x: 1070, y: 475, injured: true }
    ],
    oxygenTanks: [{ x: 550, y: 574 }],
    obstacles: [
      { x: 430, y: 510, radius: 32, sprite: [4, 2], jumpable: true },
      { x: 670, y: 435, radius: 42, sprite: [5, 2], jumpable: false },
      { x: 840, y: 610, radius: 30, sprite: [4, 2], jumpable: true },
      { x: 960, y: 390, radius: 38, sprite: [5, 2], jumpable: false },
      { x: 560, y: 325, radius: 28, sprite: [4, 2], jumpable: true }
    ]
  },
  "2": {
    name: "Level 2",
    subtitle: "Level 2: cross the crater field and rescue all three crew members.",
    hudLabel: "LEVEL 2  /  CRATER-FIELD RESCUE",
    mapTitle: "LEVEL 2 / CRATER-FIELD RESCUE",
    briefing: "Level 2: jump the chasm, time the patrol boulder and dust front, then rescue three crew members.",
    completeMessage: "Level 2 complete! All three astronauts are safe.",
    start: { x: 190, y: 545 },
    craters: [
      { x: 355, y: 430, radiusX: 78, radiusY: 28, label: "MAIN CRATER" },
      { x: 615, y: 320, radiusX: 48, radiusY: 22, label: "SHALLOW CRATER" },
      { x: 1120, y: 490, radiusX: 54, radiusY: 24, label: "RIM CRATER" }
    ],
    gaps: [{ x: 485, y: 545, width: 72, height: 62 }],
    platforms: [{ x: 820, y: 235, width: 225, height: 155, elevation: 1 }],
    ramps: [{ startX: 730, startY: 475, endX: 825, endY: 365, width: 58 }],
    dangerZones: [
      { id: "loose-regolith", x: 625, y: 610, radiusX: 100, radiusY: 48, label: "loose regolith", speedMultiplier: 0.62 },
      { id: "dust-plume", x: 970, y: 520, radiusX: 78, radiusY: 48, label: "dust plume", speedMultiplier: 0.72 }
    ],
    movingHazards: [
      { id: "patrol-boulder", type: "boulder", label: "patrol boulder", startX: 590, endX: 790, y: 545, radius: 32, period: 6.4 },
      { id: "sweeping-dust", type: "dust", label: "sweeping dust front", startX: 805, endX: 1080, y: 585, radiusX: 85, radiusY: 42, period: 8.2, speedMultiplier: 0.48 }
    ],
    survivors: [
      { name: "Leena Park", x: 700, y: 355, injured: true },
      { name: "Nia Velez", x: 1015, y: 330, injured: false },
      { name: "Omar Chen", x: 1005, y: 565, injured: false }
    ],
    oxygenTanks: [{ x: 550, y: 574 }],
    obstacles: [
      { x: 430, y: 440, radius: 34, sprite: [4, 2], jumpable: true },
      { x: 570, y: 400, radius: 40, sprite: [5, 2], jumpable: false },
      { x: 825, y: 540, radius: 34, sprite: [4, 2], jumpable: true },
      { x: 890, y: 415, radius: 42, sprite: [5, 2], jumpable: false },
      { x: 315, y: 315, radius: 28, sprite: [4, 2], jumpable: true },
      { x: 650, y: 635, radius: 30, sprite: [4, 2], jumpable: true },
      { x: 1140, y: 585, radius: 36, sprite: [5, 2], jumpable: false }
    ]
  }
};

let currentLevelId = "1";
let CRATERS = [];
let GAPS = [];
let PLATFORMS = [];
let RAMPS = [];
let DANGER_ZONES = [];
let movingHazards = [];
let hazardWarningCooldown = 0;

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const liveStatus = document.querySelector("#live-status");
const oxygenStatus = document.querySelector("#oxygen-status");
const assetStatus = document.querySelector("#asset-status");
const scoreStatus = document.querySelector("#score-status");
const rescueStatus = document.querySelector("#rescue-status");
const missionSubtitle = document.querySelector("#mission-subtitle");
const levelButtons = document.querySelectorAll("[data-level]");
const soundToggle = document.querySelector("#sound-toggle");
const audioStatus = document.querySelector("#audio-status");
const gameOverlay = document.querySelector("#game-overlay");
const overlayTitle = document.querySelector("#overlay-title");
const overlayDescription = document.querySelector("#overlay-description");
const resumeButton = document.querySelector("#resume-button");
const restartButton = document.querySelector("#restart-button");

const assets = {
  background: loadImage("assets/moon_rescue_background.svg", "lunar background"),
  sprites: loadImage("assets/moon_rescue_sprite_sheet.svg", "game sprite atlas"),
  rin: loadImage("assets/rin_character_sheet.svg", "Rin's astronaut sprite sheet")
};

const player = {
  x: 190,
  y: 545,
  safeX: 190,
  safeY: 545,
  elevation: 0,
  facing: "down",
  animationState: "standing",
  moving: false,
  walkTime: 0,
  idleTime: 0,
  jumpTime: 0,
  falling: false,
  fallTime: 0,
  rescueTarget: null,
  dangerZoneId: null,
  oxygen: MAX_OXYGEN
};

const survivors = [];
const oxygenTanks = [];
const obstacles = [];

const keys = new Set();
const pressed = new Set();
let scannerTime = 0;
let message = "";
let messageTime = 7;
let paused = false;
let mapOpen = false;
let missionFailed = false;
let missionComplete = false;
let oxygenWarningLevel = 0;
let displayedOxygenSecond = -1;
let scannerTarget = null;
let lastFrameTime = 0;
let score = 0;
let timeBonusAwarded = false;
let audioContext = null;
let audioEnabled = false;
let musicTimer = null;
let musicNoteIndex = 0;

const MUSIC_NOTES = [146.83, 174.61, 220, 196, 164.81, 146.83, 130.81, 174.61];

function loadImage(source, label) {
  const image = new Image();
  image.addEventListener("error", function () {
    const warning = label + " could not be loaded (" + source + ").";
    assetStatus.textContent = warning;
    setMessage(warning, 6);
  });
  image.src = source;
  return image;
}

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(LOGICAL_WIDTH * pixelRatio);
  canvas.height = Math.round(LOGICAL_HEIGHT * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function setMessage(text, duration) {
  message = text;
  messageTime = duration;
  liveStatus.textContent = text;
}

function syncGameOverlay(focusAction) {
  const visible = paused || missionFailed || missionComplete;
  gameOverlay.hidden = !visible;
  if (!visible) {
    resumeButton.hidden = true;
    return;
  }

  if (paused) {
    gameOverlay.dataset.state = "paused";
    overlayTitle.textContent = "Mission paused";
    overlayDescription.textContent = "The oxygen countdown is frozen. Resume the mission or restart this level.";
    resumeButton.hidden = false;
    restartButton.textContent = "Restart Level";
  } else if (missionFailed) {
    gameOverlay.dataset.state = "failure";
    overlayTitle.textContent = "Mission failed";
    overlayDescription.textContent = "Suit oxygen depleted. Score: " + formatScore(score)
      + " points. Retry this level to try again.";
    resumeButton.hidden = true;
    restartButton.textContent = "Retry Level";
  } else {
    gameOverlay.dataset.state = "victory";
    overlayTitle.textContent = "Mission complete";
    overlayDescription.textContent = "All required astronauts are safe. Final score: "
      + formatScore(score) + " points.";
    resumeButton.hidden = true;
    restartButton.textContent = "Play Again";
  }

  if (focusAction) (paused ? resumeButton : restartButton).focus();
}

function resumeMission() {
  if (!paused) return;
  paused = false;
  syncGameOverlay(false);
  setMessage("Rescue operation resumed.", 3);
  canvas.focus();
}

function restartMission() {
  resetGame();
  canvas.focus();
}

function playTone(frequency, duration, volume, type, endFrequency) {
  if (!audioEnabled || !audioContext || audioContext.state !== "running") return;

  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type || "sine";
  oscillator.frequency.setValueAtTime(frequency, now);
  if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.exponentialRampToValueAtTime(volume, now + Math.min(0.04, duration / 3));
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(envelope);
  envelope.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function playSoundEffect(effect) {
  if (effect === "scan") {
    playTone(680, 0.2, 0.035);
    playTone(1040, 0.28, 0.022);
  } else if (effect === "jump") {
    playTone(250, 0.2, 0.025, "triangle", 420);
  } else if (effect === "rescue-start") {
    playTone(330, 0.18, 0.025, "sine", 460);
  } else if (effect === "rescue") {
    playTone(523.25, 0.45, 0.035);
    playTone(659.25, 0.55, 0.025);
    playTone(783.99, 0.65, 0.02);
  } else if (effect === "oxygen") {
    playTone(740, 0.16, 0.03);
    playTone(988, 0.28, 0.022);
  } else if (effect === "warning") {
    playTone(185, 0.3, 0.035, "triangle");
    playTone(145, 0.45, 0.03, "triangle");
  } else if (effect === "fall") {
    playTone(360, 0.6, 0.04, "sawtooth", 95);
  }
}

function playMusicStep() {
  const frequency = MUSIC_NOTES[musicNoteIndex % MUSIC_NOTES.length];
  playTone(frequency, 0.95, 0.016, "sine");
  if (musicNoteIndex % 4 === 0) playTone(frequency / 2, 1.25, 0.01, "triangle");
  musicNoteIndex += 1;
}

function startBackgroundMusic() {
  if (musicTimer !== null) window.clearInterval(musicTimer);
  musicNoteIndex = 0;
  playMusicStep();
  musicTimer = window.setInterval(playMusicStep, 850);
}

async function toggleSound() {
  if (audioEnabled) {
    audioEnabled = false;
    if (musicTimer !== null) {
      window.clearInterval(musicTimer);
      musicTimer = null;
    }
    soundToggle.setAttribute("aria-pressed", "false");
    soundToggle.textContent = "Sound: Off";
    try {
      if (audioContext && audioContext.state !== "closed") await audioContext.suspend();
      audioStatus.textContent = "Sound is off.";
    } catch (error) {
      audioStatus.textContent = "Sound turned off, but the audio device could not be suspended: " + error.message;
    }
    return;
  }

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    soundToggle.disabled = true;
    audioStatus.textContent = "Audio is not supported by this browser.";
    return;
  }

  try {
    if (!audioContext) audioContext = new AudioContextConstructor();
    await audioContext.resume();
  } catch (error) {
    audioStatus.textContent = "Audio could not start: " + error.message;
    return;
  }

  audioEnabled = true;
  soundToggle.setAttribute("aria-pressed", "true");
  soundToggle.textContent = "Sound: On";
  audioStatus.textContent = "Sound is on. Ambient music and game effects are enabled.";
  startBackgroundMusic();
}

function loadLevel(levelId) {
  const definition = LEVELS[levelId];
  if (!definition) throw new RangeError("Unknown Moon Rescue level: " + levelId);

  currentLevelId = levelId;
  CRATERS = definition.craters;
  GAPS = definition.gaps;
  PLATFORMS = definition.platforms;
  RAMPS = definition.ramps;
  DANGER_ZONES = definition.dangerZones;
  movingHazards = definition.movingHazards.map(function (hazard) {
    return { ...hazard, x: hazard.startX, time: 0 };
  });
  hazardWarningCooldown = 0;
  survivors.splice(0, survivors.length, ...definition.survivors.map(function (survivor) {
    return {
      ...survivor,
      locationKnown: false,
      rescued: false,
      rescuing: false,
      rescueTime: 0
    };
  }));
  oxygenTanks.splice(0, oxygenTanks.length, ...definition.oxygenTanks.map(function (tank) {
    return { ...tank, collected: false };
  }));
  obstacles.splice(0, obstacles.length, ...definition.obstacles);

  levelButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.level === levelId));
  });
  missionSubtitle.textContent = definition.subtitle;
  document.title = "Moon Rescue — " + definition.name;
  resetGame();
  setMessage(definition.briefing, 7);
}

function keyDown(event) {
  const code = event.code;
  const handled = [
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "KeyF", "KeyM",
    "KeyR", "Space", "Escape"
  ];

  if (!handled.includes(code)) return;
  event.preventDefault();
  if (event.repeat) return;
  if (!keys.has(code)) pressed.add(code);
  keys.add(code);

  if (code === "Escape" && pressed.has(code) && !missionFailed && !missionComplete) {
    paused = !paused;
    setMessage(paused ? "Paused. Press Escape to resume." : "Rescue operation resumed.", 3);
    syncGameOverlay(paused);
    if (!paused) canvas.focus();
  }
}

function keyUp(event) {
  keys.delete(event.code);
}

function isDown(...codes) {
  return codes.some(function (code) { return keys.has(code); });
}

function isPressed(...codes) {
  return codes.some(function (code) { return pressed.has(code); });
}

function distance(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

function currentJumpHeight() {
  if (player.jumpTime <= 0) return 0;
  const progress = 1 - player.jumpTime / JUMP_DURATION;
  return Math.sin(progress * Math.PI) * JUMP_HEIGHT;
}

function movingBoulderAt(x, y) {
  return movingHazards.find(function (hazard) {
    return hazard.type === "boulder"
      && distance(x, y, hazard.x, hazard.y) < hazard.radius + PLAYER_COLLISION_RADIUS;
  }) || null;
}

function warnMovingBoulder(hazard) {
  if (!hazard || hazardWarningCooldown > 0) return;
  hazardWarningCooldown = 1.8;
  setMessage("The patrol boulder blocks the route. Step aside to let it pass.", 2.5);
}

function collidesWithSolidObject(x, y) {
  const airborne = currentJumpHeight() > 14;
  const obstacleCollision = obstacles.some(function (obstacle) {
    if (airborne && obstacle.jumpable) return false;
    return distance(x, y, obstacle.x, obstacle.y) < obstacle.radius + PLAYER_COLLISION_RADIUS;
  });
  if (obstacleCollision) return true;
  if (movingBoulderAt(x, y)) return true;

  return survivors.some(function (survivor) {
    if (!survivor.locationKnown || survivor.rescued || survivor.rescuing) return false;
    const sameElevation = Math.abs(elevationAt(x, y) - elevationAt(survivor.x, survivor.y)) <= 0.18;
    return sameElevation
      && distance(x, y, survivor.x, survivor.y) < SURVIVOR_COLLISION_RADIUS + PLAYER_COLLISION_RADIUS;
  });
}

function isInsideCrater(x, y) {
  return CRATERS.some(function (crater) {
    const horizontal = (x - crater.x) / crater.radiusX;
    const vertical = (y - crater.y) / crater.radiusY;
    return horizontal * horizontal + vertical * vertical < 1;
  });
}

function dangerZoneAt(x, y) {
  const staticZone = DANGER_ZONES.find(function (zone) {
    const horizontal = (x - zone.x) / zone.radiusX;
    const vertical = (y - zone.y) / zone.radiusY;
    return horizontal * horizontal + vertical * vertical < 1;
  });
  if (staticZone) return staticZone;

  return movingHazards.find(function (hazard) {
    if (hazard.type !== "dust") return false;
    const horizontal = (x - hazard.x) / hazard.radiusX;
    const vertical = (y - hazard.y) / hazard.radiusY;
    return horizontal * horizontal + vertical * vertical < 1;
  }) || null;
}

function isInsideGap(x, y) {
  return GAPS.some(function (gap) {
    return Math.abs(x - gap.x) < gap.width / 2 && Math.abs(y - gap.y) < gap.height / 2;
  });
}

function elevationAt(x, y) {
  const platform = PLATFORMS.find(function (surface) {
    return x >= surface.x && x <= surface.x + surface.width
      && y >= surface.y && y <= surface.y + surface.height;
  });
  if (platform) return platform.elevation;

  for (const ramp of RAMPS) {
    const vx = ramp.endX - ramp.startX;
    const vy = ramp.endY - ramp.startY;
    const lengthSquared = vx * vx + vy * vy;
    const projection = ((x - ramp.startX) * vx + (y - ramp.startY) * vy) / lengthSquared;
    if (projection < 0 || projection > 1) continue;
    const closestX = ramp.startX + projection * vx;
    const closestY = ramp.startY + projection * vy;
    if (distance(x, y, closestX, closestY) <= ramp.width / 2) return projection;
  }
  return 0;
}

function canTraverseElevation(x, y) {
  return Math.abs(elevationAt(x, y) - player.elevation) <= 0.18;
}

function canInteractWith(survivor) {
  return Math.abs(player.elevation - elevationAt(survivor.x, survivor.y)) <= 0.18
    && distance(player.x, player.y, survivor.x, survivor.y) <= RESCUE_RADIUS;
}

function compassBearing(dx, dy) {
  const directions = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"];
  const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
  return directions[Math.round(angle / 45) % directions.length];
}

function scanForSurvivors() {
  playSoundEffect("scan");
  const undiscovered = survivors
    .filter(function (survivor) { return !survivor.locationKnown && !survivor.rescued; })
    .sort(function (a, b) {
      return distance(player.x, player.y, a.x, a.y) - distance(player.x, player.y, b.x, b.y);
    });
  let target = undiscovered[0];

  if (target) {
    target.locationKnown = true;
  } else {
    target = survivors
      .filter(function (survivor) { return survivor.locationKnown && !survivor.rescued; })
      .sort(function (a, b) {
        return distance(player.x, player.y, a.x, a.y) - distance(player.x, player.y, b.x, b.y);
      })[0];
  }

  scannerTarget = target || null;
  scannerTime = SCAN_DURATION;
  if (!target) {
    setMessage("MIRA: no unanswered distress signals remain.", 3);
    return;
  }

  const dx = target.x - player.x;
  const dy = target.y - player.y;
  const meters = Math.round(distance(player.x, player.y, target.x, target.y) * 2);
  setMessage("MIRA: " + target.name + " signal " + (undiscovered.length ? "located" : "tracked")
    + " " + compassBearing(dx, dy) + ", approx. " + meters + " m. Press M for map.", 4);
}

function startFalling(x, y, reason) {
  player.x = x;
  player.y = y;
  player.falling = true;
  player.fallTime = 0;
  player.jumpTime = 0;
  player.moving = false;
  player.animationState = "falling";
  keys.clear();
  playSoundEffect("fall");
  setMessage(reason, 2);
}

function tryInteraction() {
  const nearby = survivors
    .filter(function (survivor) {
      return survivor.locationKnown && !survivor.rescued && !survivor.rescuing && canInteractWith(survivor);
    })
    .map(function (survivor) {
      return { survivor: survivor, distance: distance(player.x, player.y, survivor.x, survivor.y) };
    })
    .sort(function (a, b) { return a.distance - b.distance; })[0];

  if (nearby) {
    const survivor = nearby.survivor;
    survivor.rescuing = true;
    survivor.rescueTime = 0;
    player.rescueTarget = survivor;
    player.moving = false;
    player.jumpTime = 0;
    const dx = survivor.x - player.x;
    const dy = survivor.y - player.y;
    player.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    player.animationState = "rescuing";
    playSoundEffect("rescue-start");
    setMessage("Rescue in progress: " + survivor.name + ".", 2.5);
    return;
  }

  const tank = oxygenTanks
    .filter(function (oxygenTank) {
      return !oxygenTank.collected
        && Math.abs(player.elevation - elevationAt(oxygenTank.x, oxygenTank.y)) <= 0.18
        && distance(player.x, player.y, oxygenTank.x, oxygenTank.y) <= OXYGEN_TANK_INTERACTION_RADIUS;
    })
    .sort(function (a, b) {
      return distance(player.x, player.y, a.x, a.y) - distance(player.x, player.y, b.x, b.y);
    })[0];

  if (tank) {
    tank.collected = true;
    player.oxygen = Math.min(MAX_OXYGEN, player.oxygen + OXYGEN_TANK_REFILL);
    oxygenWarningLevel = player.oxygen > 30 ? 0 : oxygenWarningLevel;
    playSoundEffect("oxygen");
    setMessage("Oxygen tank collected. Suit reserve replenished by 45 seconds.", 4);
    return;
  }

  setMessage("Scan first, then move close to a located astronaut or oxygen tank.", 2.5);
}

function completeRescue(survivor) {
  survivor.rescuing = false;
  survivor.rescued = true;
  if (scannerTarget === survivor) scannerTarget = null;
  player.rescueTarget = null;
  player.animationState = "standing";
  score += RESCUE_SCORE;
  const rescuedCount = survivors.filter(function (crewMember) { return crewMember.rescued; }).length;
  rescueStatus.textContent = rescuedCount + " / " + survivors.length + " safe";
  scoreStatus.textContent = formatScore(score) + " points";
  playSoundEffect("rescue");
  if (rescuedCount === survivors.length) {
    const timeBonus = timeBonusAwarded ? 0 : Math.ceil(player.oxygen) * OXYGEN_TIME_BONUS;
    score += timeBonus;
    timeBonusAwarded = true;
    scoreStatus.textContent = formatScore(score) + " points";
    missionComplete = true;
    setMessage(LEVELS[currentLevelId].completeMessage + " +" + formatScore(RESCUE_SCORE)
      + " rescue, +" + formatScore(timeBonus) + " time bonus. Final score: " + formatScore(score) + ".", 8);
    syncGameOverlay(true);
  } else {
    scoreStatus.textContent = formatScore(score) + " points";
    setMessage(survivor.name + " is aboard and safe. +" + formatScore(RESCUE_SCORE)
      + " points. " + (survivors.length - rescuedCount) + " still need rescue. Score: "
      + formatScore(score) + ".", 4);
  }
}

function drainOxygen(deltaTime) {
  const previousOxygen = player.oxygen;
  player.oxygen = Math.max(0, player.oxygen - deltaTime * OXYGEN_DRAIN_RATE);

  if (player.oxygen <= 0) {
    missionFailed = true;
    player.moving = false;
    player.jumpTime = 0;
    player.animationState = "standing";
    keys.clear();
    playSoundEffect("warning");
    setMessage("Suit oxygen depleted. Press R to restart the rescue.", 3600);
    syncGameOverlay(true);
    return false;
  }

  if (player.oxygen <= 10 && previousOxygen > 10 && oxygenWarningLevel < 2) {
    oxygenWarningLevel = 2;
    playSoundEffect("warning");
    setMessage("Critical oxygen: less than 10 seconds remain!", 5);
  } else if (player.oxygen <= 30 && previousOxygen > 30 && oxygenWarningLevel < 1) {
    oxygenWarningLevel = 1;
    playSoundEffect("warning");
    setMessage("Low oxygen: find a refill tank or rescue the crew quickly.", 5);
  }

  return true;
}

function resetGame() {
  const start = LEVELS[currentLevelId].start;
  score = 0;
  timeBonusAwarded = false;
  scoreStatus.textContent = "0 points";
  rescueStatus.textContent = "0 / " + survivors.length + " safe";
  Object.assign(player, {
    x: start.x,
    y: start.y,
    safeX: start.x,
    safeY: start.y,
    elevation: 0,
    facing: "down",
    animationState: "standing",
    moving: false,
    walkTime: 0,
    idleTime: 0,
    jumpTime: 0,
    falling: false,
    fallTime: 0,
    rescueTarget: null,
    dangerZoneId: null,
    oxygen: MAX_OXYGEN
  });
  survivors.forEach(function (survivor) {
    survivor.locationKnown = false;
    survivor.rescued = false;
    survivor.rescuing = false;
    survivor.rescueTime = 0;
  });
  oxygenTanks.forEach(function (tank) {
    tank.collected = false;
  });
  movingHazards.forEach(function (hazard) {
    hazard.time = 0;
    hazard.x = hazard.startX;
  });
  hazardWarningCooldown = 0;
  scannerTime = 0;
  scannerTarget = null;
  mapOpen = false;
  paused = false;
  missionFailed = false;
  missionComplete = false;
  oxygenWarningLevel = 0;
  displayedOxygenSecond = -1;
  keys.clear();
  pressed.clear();
  setMessage(LEVELS[currentLevelId].briefing, 5);
  syncGameOverlay(false);
}

function updateMovingHazards(deltaTime) {
  hazardWarningCooldown = Math.max(0, hazardWarningCooldown - deltaTime);
  movingHazards.forEach(function (hazard) {
    const previousTime = hazard.time;
    const nextTime = (previousTime + deltaTime) % (hazard.period * 2);
    const cycle = nextTime <= hazard.period
      ? nextTime / hazard.period
      : 2 - nextTime / hazard.period;
    const nextX = hazard.startX + (hazard.endX - hazard.startX) * cycle;

    if (hazard.type === "boulder") {
      const collisionRadius = hazard.radius + PLAYER_COLLISION_RADIUS;
      const currentlyTouching = distance(hazard.x, hazard.y, player.x, player.y) < collisionRadius;
      const aboutToTouch = distance(nextX, hazard.y, player.x, player.y) < collisionRadius;
      if (aboutToTouch && !currentlyTouching) return;
    }

    hazard.time = nextTime;
    hazard.x = nextX;
  });
}

function update(deltaTime) {
  if (paused) {
    if (isPressed("KeyR")) {
      resetGame();
      canvas.focus();
    }
    pressed.clear();
    return;
  }

  if (missionFailed || missionComplete) {
    if (isPressed("KeyR")) {
      resetGame();
      canvas.focus();
    }
    pressed.clear();
    return;
  }

  if (!drainOxygen(deltaTime)) {
    pressed.clear();
    return;
  }

  updateMovingHazards(deltaTime);
  if (scannerTime > 0) scannerTime = Math.max(0, scannerTime - deltaTime);
  if (messageTime > 0) messageTime = Math.max(0, messageTime - deltaTime);

  if (player.falling) {
    player.fallTime += deltaTime;
    if (player.fallTime >= FALL_DURATION) {
      player.falling = false;
      player.fallTime = 0;
      player.x = player.safeX;
      player.y = player.safeY;
      player.animationState = "standing";
      keys.clear();
      setMessage("Rin is back on safe ground. Try another route around the crater.", 4);
    }
    pressed.clear();
    return;
  }

  if (player.rescueTarget) {
    const survivor = player.rescueTarget;
    survivor.rescueTime += deltaTime;
    player.idleTime += deltaTime;
    if (survivor.rescueTime >= RESCUE_DURATION) completeRescue(survivor);
    else player.animationState = "rescuing";
    pressed.clear();
    return;
  }

  if (isPressed("KeyM")) {
    mapOpen = !mapOpen;
    keys.clear();
    setMessage(mapOpen ? "Survey map open. Press M to return to the lunar surface." : "Survey map closed.", 3);
  }
  if (isPressed("KeyF")) scanForSurvivors();
  if (mapOpen) {
    pressed.clear();
    return;
  }

  if (player.jumpTime > 0) {
    player.jumpTime = Math.max(0, player.jumpTime - deltaTime);
    if (player.jumpTime === 0 && isInsideGap(player.x, player.y)) {
      startFalling(player.x, player.y, "Rin missed the landing and fell into the gap.");
      pressed.clear();
      return;
    }
  }
  if (isPressed("Space") && player.jumpTime <= 0) {
    player.jumpTime = JUMP_DURATION;
    playSoundEffect("jump");
    setMessage("Jump!", 0.8);
  }

  if (isPressed("KeyE")) {
    tryInteraction();
    if (player.rescueTarget) {
      player.idleTime = 0;
      pressed.clear();
      return;
    }
  }

  let dx = Number(isDown("KeyD", "ArrowRight")) - Number(isDown("KeyA", "ArrowLeft"));
  let dy = Number(isDown("KeyS", "ArrowDown")) - Number(isDown("KeyW", "ArrowUp"));
  const magnitude = Math.hypot(dx, dy);
  player.moving = magnitude > 0 && !player.rescueTarget;
  const previousElevation = player.elevation;
  const previousDangerZoneId = player.dangerZoneId;
  const currentDangerZone = dangerZoneAt(player.x, player.y);
  const movementSpeed = currentDangerZone ? WALK_SPEED * currentDangerZone.speedMultiplier : WALK_SPEED;

  if (player.moving) {
    dx /= magnitude;
    dy /= magnitude;
    if (Math.abs(dx) > Math.abs(dy)) {
      player.facing = dx < 0 ? "left" : "right";
    } else {
      player.facing = dy < 0 ? "up" : "down";
    }

    const nextX = Math.max(42, Math.min(LOGICAL_WIDTH - 42, player.x + dx * movementSpeed * deltaTime));
    const nextY = Math.max(285, Math.min(LOGICAL_HEIGHT - 30, player.y + dy * movementSpeed * deltaTime));
    const horizontalBoulder = movingBoulderAt(nextX, player.y);
    if (!collidesWithSolidObject(nextX, player.y) && canTraverseElevation(nextX, player.y)) {
      if (isInsideCrater(nextX, player.y)) {
        startFalling(nextX, player.y, "The crater floor gives way. Rin is falling!");
        pressed.clear();
        return;
      }
      if (isInsideGap(nextX, player.y) && currentJumpHeight() <= 4) {
        startFalling(nextX, player.y, "Rin stepped into a gap. Jump across the marked chasm.");
        pressed.clear();
        return;
      }
      player.x = nextX;
      player.elevation = elevationAt(player.x, player.y);
      if (!isInsideGap(player.x, player.y)) {
        player.safeX = player.x;
        player.safeY = player.y;
      }
    } else {
      warnMovingBoulder(horizontalBoulder);
    }
    const verticalBoulder = movingBoulderAt(player.x, nextY);
    if (!collidesWithSolidObject(player.x, nextY) && canTraverseElevation(player.x, nextY)) {
      if (isInsideCrater(player.x, nextY)) {
        startFalling(player.x, nextY, "The crater floor gives way. Rin is falling!");
        pressed.clear();
        return;
      }
      if (isInsideGap(player.x, nextY) && currentJumpHeight() <= 4) {
        startFalling(player.x, nextY, "Rin stepped into a gap. Jump across the marked chasm.");
        pressed.clear();
        return;
      }
      player.y = nextY;
      player.elevation = elevationAt(player.x, player.y);
      if (!isInsideGap(player.x, player.y)) {
        player.safeX = player.x;
        player.safeY = player.y;
      }
    } else {
      warnMovingBoulder(verticalBoulder);
    }
    player.walkTime += deltaTime;
    player.idleTime = 0;
  } else {
    player.walkTime = 0;
    player.idleTime += deltaTime;
  }

  if (previousElevation <= 0.75 && player.elevation > 0.75) {
    setMessage("Rin reached the elevated ridge. Return by the ramp.", 3);
  } else if (previousElevation > 0.75 && player.elevation <= 0.75) {
    setMessage("Rin is back on the lowland.", 3);
  }

  const nextDangerZone = dangerZoneAt(player.x, player.y);
  player.dangerZoneId = nextDangerZone ? nextDangerZone.id : null;
  if (nextDangerZone && nextDangerZone.id !== previousDangerZoneId) {
    setMessage("Warning: " + nextDangerZone.label + " slows movement.", 3);
  } else if (!nextDangerZone && previousDangerZoneId) {
    setMessage("Rin is clear of the dangerous ground.", 2);
  }

  player.animationState = player.jumpTime > 0 ? "jumping" : (player.moving ? "walking" : "standing");

  if (scannerTime <= 0 && messageTime <= 0) {
    message = "";
  }
  pressed.clear();
}

function updateOxygenReadout() {
  const remaining = Math.ceil(player.oxygen);
  if (remaining === displayedOxygenSecond) return;
  displayedOxygenSecond = remaining;
  oxygenStatus.textContent = formatOxygen(remaining);
}

function drawAtlasCell(image, column, row, x, y, width, height) {
  if (!image.complete || image.naturalWidth === 0) return;
  context.drawImage(
    image,
    (column - 1) * 128, (row - 1) * 128, 128, 128,
    x, y, width, height
  );
}

function drawBackground() {
  const background = assets.background;
  if (background.complete && background.naturalWidth > 0) {
    context.drawImage(background, 0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  } else {
    context.fillStyle = "#141b28";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  }
}

function drawSurfaceFeatures() {
  GAPS.forEach(function (gap) {
    const left = gap.x - gap.width / 2;
    const top = gap.y - gap.height / 2;
    context.fillStyle = "#151a25";
    context.fillRect(left, top, gap.width, gap.height);
    context.fillStyle = "rgba(4, 8, 14, .72)";
    context.fillRect(left + 8, top + 8, gap.width - 16, gap.height - 16);
    context.strokeStyle = "#e7a954";
    context.lineWidth = 3;
    context.setLineDash([8, 6]);
    context.strokeRect(left, top, gap.width, gap.height);
    context.setLineDash([]);
    context.fillStyle = "#ffe0a2";
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText("JUMP GAP", gap.x, top - 8);
    context.textAlign = "left";
  });

  CRATERS.forEach(function (crater, index) {
    if (index > 0) {
      context.beginPath();
      context.ellipse(crater.x, crater.y, crater.radiusX + 10, crater.radiusY + 7, 0, 0, Math.PI * 2);
      context.fillStyle = "rgba(151, 158, 168, .52)";
      context.fill();
      context.beginPath();
      context.ellipse(crater.x, crater.y, crater.radiusX, crater.radiusY, 0, 0, Math.PI * 2);
      context.fillStyle = "#1c222d";
      context.fill();
      context.beginPath();
      context.ellipse(crater.x, crater.y - 2, crater.radiusX * 0.7, crater.radiusY * 0.55, 0, 0, Math.PI * 2);
      context.fillStyle = "#303744";
      context.fill();
    }

    context.beginPath();
    context.ellipse(crater.x, crater.y, crater.radiusX, crater.radiusY, 0, 0, Math.PI * 2);
    context.strokeStyle = "rgba(231, 169, 84, .82)";
    context.lineWidth = 3;
    context.setLineDash([7, 7]);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = "#ffe0a2";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(crater.label, crater.x, crater.y - crater.radiusY - 10);
    context.textAlign = "left";
  });

  DANGER_ZONES.forEach(function (zone) {
    context.beginPath();
    context.ellipse(zone.x, zone.y, zone.radiusX, zone.radiusY, 0, 0, Math.PI * 2);
    context.fillStyle = "rgba(190, 145, 83, .16)";
    context.fill();
    context.strokeStyle = "rgba(234, 176, 93, .8)";
    context.lineWidth = 3;
    context.setLineDash([5, 7]);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = "#f4c778";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(zone.label.toUpperCase(), zone.x, zone.y - zone.radiusY - 9);
    context.textAlign = "left";
  });

  movingHazards.forEach(function (hazard) {
    context.beginPath();
    context.moveTo(hazard.startX, hazard.y);
    context.lineTo(hazard.endX, hazard.y);
    context.strokeStyle = hazard.type === "boulder" ? "rgba(246, 180, 95, .75)" : "rgba(232, 184, 102, .55)";
    context.lineWidth = 3;
    context.setLineDash([6, 8]);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = "#f4c778";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(hazard.type === "boulder" ? "BOULDER PATROL" : "MOVING DUST FRONT",
      (hazard.startX + hazard.endX) / 2, hazard.y - (hazard.type === "boulder" ? 45 : 54));
    context.textAlign = "left";
  });

  RAMPS.forEach(function (ramp) {
    const vx = ramp.endX - ramp.startX;
    const vy = ramp.endY - ramp.startY;
    const length = Math.hypot(vx, vy);
    const normalX = -vy / length * ramp.width / 2;
    const normalY = vx / length * ramp.width / 2;
    context.beginPath();
    context.moveTo(ramp.startX + normalX, ramp.startY + normalY);
    context.lineTo(ramp.endX + normalX, ramp.endY + normalY);
    context.lineTo(ramp.endX - normalX, ramp.endY - normalY);
    context.lineTo(ramp.startX - normalX, ramp.startY - normalY);
    context.closePath();
    context.fillStyle = "#4c5664";
    context.fill();
    context.strokeStyle = "#aab2bb";
    context.lineWidth = 3;
    context.stroke();
    context.beginPath();
    context.moveTo(ramp.startX, ramp.startY);
    context.lineTo(ramp.endX, ramp.endY);
    context.strokeStyle = "rgba(205, 215, 222, .48)";
    context.lineWidth = 2;
    context.setLineDash([9, 8]);
    context.stroke();
    context.setLineDash([]);
  });

  PLATFORMS.forEach(function (platform) {
    const x = platform.x;
    const y = platform.y;
    const w = platform.width;
    const h = platform.height;
    context.beginPath();
    context.moveTo(x + 24, y + 14);
    context.lineTo(x + w - 24, y + 14);
    context.lineTo(x + w, y + 42);
    context.lineTo(x + w, y + h);
    context.lineTo(x, y + h);
    context.lineTo(x, y + 42);
    context.closePath();
    context.fillStyle = "#252d39";
    context.fill();
    context.strokeStyle = "#7b8795";
    context.lineWidth = 4;
    context.stroke();

    context.beginPath();
    context.moveTo(x + 24, y);
    context.lineTo(x + w - 24, y);
    context.quadraticCurveTo(x + w, y, x + w, y + 24);
    context.lineTo(x + w, y + h - 24);
    context.quadraticCurveTo(x + w, y + h, x + w - 24, y + h);
    context.lineTo(x + 24, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - 24);
    context.lineTo(x, y + 24);
    context.quadraticCurveTo(x, y, x + 24, y);
    context.closePath();
    context.fillStyle = "#555e6a";
    context.fill();
    context.strokeStyle = "#c0c6ce";
    context.lineWidth = 3;
    context.stroke();
    context.beginPath();
    context.moveTo(x + 20, y + 46);
    context.lineTo(x + w - 20, y + 46);
    context.strokeStyle = "rgba(211, 220, 226, .35)";
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = "#e0e5e9";
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText("ELEVATED RIDGE  +1", x + w / 2, y + 25);
    context.textAlign = "left";
  });
}

function drawObjects() {
  const spriteAtlas = assets.sprites;

  drawAtlasCell(spriteAtlas, 1, 1, 145, 574, 95, 78);
  drawAtlasCell(spriteAtlas, 6, 1, 1095, 594, 108, 92);
  drawAtlasCell(spriteAtlas, 7, 1, 846, 242, 64, 70);
  drawAtlasCell(spriteAtlas, 8, 1, 644, 284, 58, 64);
  drawAtlasCell(spriteAtlas, 1, 2, 370, 340, 48, 48);
  drawAtlasCell(spriteAtlas, 2, 2, 780, 315, 50, 50);
  drawAtlasCell(spriteAtlas, 3, 2, 930, 610, 56, 48);

  oxygenTanks.forEach(function (tank) {
    if (tank.collected) return;
    const tankY = tank.y - elevationAt(tank.x, tank.y) * 18;
    drawAtlasCell(spriteAtlas, 4, 1, tank.x - 27, tankY - 34, 54, 68);
    if (Math.abs(player.elevation - elevationAt(tank.x, tank.y)) <= 0.18
      && distance(player.x, player.y, tank.x, tank.y) <= OXYGEN_TANK_INTERACTION_RADIUS) {
      drawAtlasCell(spriteAtlas, 3, 3, tank.x - 28, tankY - 98, 56, 56);
    }
  });

  obstacles.forEach(function (obstacle) {
    const size = obstacle.jumpable ? 70 : 92;
    drawAtlasCell(spriteAtlas, obstacle.sprite[0], obstacle.sprite[1], obstacle.x - size / 2, obstacle.y - size / 2, size, size);
  });

  movingHazards.forEach(function (hazard) {
    if (hazard.type === "boulder") {
      context.beginPath();
      context.arc(hazard.x, hazard.y, hazard.radius + 8, 0, Math.PI * 2);
      context.strokeStyle = "rgba(247, 185, 97, .8)";
      context.lineWidth = 3;
      context.stroke();
      drawAtlasCell(spriteAtlas, 5, 2, hazard.x - 46, hazard.y - 46, 92, 92);
      return;
    }

    const pulse = 0.4 + (Math.sin(hazard.time * 2.5) + 1) * 0.12;
    context.beginPath();
    context.ellipse(hazard.x, hazard.y, hazard.radiusX, hazard.radiusY, 0, 0, Math.PI * 2);
    context.fillStyle = "rgba(221, 175, 111, " + pulse + ")";
    context.fill();
    context.strokeStyle = "rgba(255, 215, 151, .9)";
    context.lineWidth = 3;
    context.setLineDash([7, 5]);
    context.stroke();
    context.setLineDash([]);
  });

  survivors.forEach(function (survivor) {
    if (!survivor.locationKnown || survivor.rescued) return;
    const spriteColumn = survivor.injured ? 3 : 2;
    const survivorGroundY = survivor.y - elevationAt(survivor.x, survivor.y) * 18;
    let drawX = survivor.x;
    let drawY = survivorGroundY;
    let drawSize = 84;

    if (survivor.rescuing) {
      const progress = Math.min(survivor.rescueTime / RESCUE_DURATION, 1);
      const eased = progress * progress * (3 - 2 * progress);
      drawX += (player.x - survivor.x) * eased * 0.72;
      const playerGroundY = player.y - player.elevation * 18;
      drawY += (playerGroundY - survivorGroundY) * eased * 0.72 - Math.sin(progress * Math.PI) * 25;
      drawSize *= 1 - eased * 0.24;
      context.beginPath();
      context.arc(drawX, drawY - 8, 34 + progress * 25, 0, Math.PI * 2);
      context.strokeStyle = "rgba(110, 241, 231, " + (0.9 - progress * 0.35) + ")";
      context.lineWidth = 4;
      context.stroke();
    }

    context.save();
    context.globalAlpha = survivor.rescuing ? 1 - Math.min(survivor.rescueTime / RESCUE_DURATION, 1) * 0.15 : 1;
    drawAtlasCell(spriteAtlas, spriteColumn, 1, drawX - drawSize / 2, drawY - drawSize / 2 - 7, drawSize, drawSize);
    context.restore();

    if (scannerTime > 0 && scannerTarget === survivor) {
      const pulse = (SCAN_DURATION - scannerTime) / SCAN_DURATION;
      context.beginPath();
      context.arc(drawX, drawY - 8, 30 + pulse * 48, 0, Math.PI * 2);
      context.strokeStyle = "rgba(110, 241, 231, " + (1 - pulse * .7) + ")";
      context.lineWidth = 4;
      context.stroke();
    }

    const close = !survivor.rescuing && canInteractWith(survivor);
    if (close) drawAtlasCell(spriteAtlas, 3, 3, survivor.x - 28, survivor.y - 108, 56, 56);
  });
}

function drawFallingPlayer() {
  const progress = Math.min(player.fallTime / FALL_DURATION, 1);
  const size = 96 * (1 - progress * 0.7);
  const yOffset = progress * 28;
  const radius = 24 + progress * 38;
  const groundY = player.y - player.elevation * 18;

  context.beginPath();
  context.ellipse(player.x, groundY + 12, 24 + progress * 14, 8, 0, 0, Math.PI * 2);
  context.fillStyle = "rgba(12, 17, 26, .48)";
  context.fill();

  context.beginPath();
  context.arc(player.x, groundY - 10, radius, progress * Math.PI, progress * Math.PI + Math.PI * 1.55);
  context.strokeStyle = "rgba(245, 180, 95, " + (0.9 - progress * 0.5) + ")";
  context.lineWidth = 5;
  context.stroke();

  context.save();
  context.globalAlpha = 1 - progress * 0.75;
  drawAtlasCell(assets.rin, 1, { down: 1, left: 2, right: 3, up: 4 }[player.facing],
    player.x - size / 2, groundY - 82 + yOffset, size, size);
  context.restore();
}

function drawPlayer() {
  const directionRows = { down: 1, left: 2, right: 3, up: 4 };
  const column = player.animationState === "walking" ? 2 + Math.floor(player.walkTime * WALK_FRAME_RATE) % 4 : 1;
  const row = directionRows[player.facing];
  const hop = player.animationState === "jumping" ? currentJumpHeight() : 0;
  const groundY = player.y - player.elevation * 18;
  const image = assets.rin;
  if (player.animationState === "falling") {
    drawFallingPlayer();
    return;
  }

  if (hop > 1) {
    context.beginPath();
    context.ellipse(player.x, groundY + 12, 21 + hop * .12, 7 + hop * .04, 0, 0, Math.PI * 2);
    context.fillStyle = "rgba(12, 17, 26, .38)";
    context.fill();
  }

  if (image.complete && image.naturalWidth > 0) {
    const idleBob = player.animationState === "standing" ? Math.sin(player.idleTime * 2.7) * 1.5 : 0;
    const walkBob = player.animationState === "walking" ? Math.sin(player.walkTime * Math.PI * 2) * 1.4 : 0;
    drawAtlasCell(image, column, row, player.x - 48, groundY - 83 - hop - idleBob - walkBob, 96, 96);
  } else {
    context.fillStyle = "#dce6eb";
    context.beginPath();
    context.arc(player.x, groundY - 12 - hop, 18, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#202a36";
    context.fillRect(player.x - 12, groundY + 3 - hop, 24, 21);
  }

  if (player.animationState === "standing") {
    const glow = 0.2 + (Math.sin(player.idleTime * 2.7) + 1) * 0.12;
    context.beginPath();
    context.arc(player.x + 7, groundY - 23, 8, 0, Math.PI * 2);
    context.fillStyle = "rgba(90, 235, 225, " + glow + ")";
    context.fill();
  }

  if (player.animationState === "rescuing" && player.rescueTarget) {
    const target = player.rescueTarget;
    const targetGroundY = target.y - elevationAt(target.x, target.y) * 18;
    context.beginPath();
    context.moveTo(player.x, groundY - 24);
    context.lineTo(target.x, targetGroundY - 26);
    context.strokeStyle = "rgba(118, 241, 231, .7)";
    context.lineWidth = 3;
    context.setLineDash([8, 7]);
    context.stroke();
    context.setLineDash([]);
    context.beginPath();
    context.arc(player.x, groundY - 24, 13 + Math.sin(player.idleTime * 9) * 3, 0, Math.PI * 2);
    context.strokeStyle = "#a9fff5";
    context.lineWidth = 3;
    context.stroke();
  }
}

function formatOxygen(seconds) {
  const totalSeconds = Math.ceil(Math.max(0, seconds));
  const minutes = Math.floor(totalSeconds / 60);
  const remainder = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(remainder).padStart(2, "0");
}

function formatScore(points) {
  return Math.floor(points).toLocaleString("en-US");
}

function drawHud() {
  const rescuedCount = survivors.filter(function (survivor) { return survivor.rescued; }).length;
  const locatedCount = survivors.filter(function (survivor) { return survivor.locationKnown; }).length;
  context.fillStyle = "rgba(8, 14, 23, .86)";
  context.fillRect(20, 18, 420, 72);
  context.strokeStyle = "rgba(128, 224, 224, .52)";
  context.strokeRect(20.5, 18.5, 419, 71);
  context.textBaseline = "top";
  context.fillStyle = "#74e1df";
  context.font = "700 14px Segoe UI, Arial, sans-serif";
  context.fillText(LEVELS[currentLevelId].hudLabel, 38, 31);
  context.textAlign = "right";
  context.fillStyle = "#ffd06e";
  context.font = "700 14px Segoe UI, Arial, sans-serif";
  context.fillText("SCORE " + formatScore(score), 422, 31);
  context.textAlign = "left";
  context.fillStyle = "#f0f3f5";
  context.font = "600 18px Segoe UI, Arial, sans-serif";
  context.fillText("Signals located: " + locatedCount + " / " + survivors.length
    + "   Safe: " + rescuedCount + " / " + survivors.length, 38, 55);
  context.textAlign = "right";
  context.fillStyle = "#b9c9d4";
  context.font = "700 12px Segoe UI, Arial, sans-serif";
  context.fillText(player.elevation > 0.75 ? "ELEVATED RIDGE +1" : (player.elevation > 0.1 ? "RAMP" : "LOWLAND"), 422, 36);
  context.textAlign = "left";

  const oxygenPanelX = LOGICAL_WIDTH - 298;
  context.fillStyle = "rgba(8, 14, 23, .86)";
  context.fillRect(oxygenPanelX, 18, 278, 72);
  context.strokeStyle = player.oxygen <= 30 ? "rgba(246, 169, 91, .75)" : "rgba(128, 224, 224, .52)";
  context.strokeRect(oxygenPanelX + .5, 18.5, 277, 71);
  context.textBaseline = "top";
  context.fillStyle = "#dce5eb";
  context.font = "700 14px Segoe UI, Arial, sans-serif";
  context.fillText("MISSION TIME / SUIT OXYGEN", oxygenPanelX + 16, 31);
  context.textAlign = "right";
  context.fillStyle = player.oxygen <= 10 ? "#ff7168" : "#f0f3f5";
  context.font = "700 17px Segoe UI, Arial, sans-serif";
  context.fillText(formatOxygen(player.oxygen), oxygenPanelX + 260, 28);
  context.textAlign = "left";
  context.fillStyle = "rgba(198, 211, 221, .2)";
  context.fillRect(oxygenPanelX + 16, 57, 246, 14);
  const oxygenRatio = Math.max(0, player.oxygen / MAX_OXYGEN);
  context.fillStyle = player.oxygen <= 10 ? "#e85852" : (player.oxygen <= 30 ? "#f0a94f" : "#58d6cb");
  context.fillRect(oxygenPanelX + 16, 57, 246 * oxygenRatio, 14);
  context.strokeStyle = "rgba(236, 242, 245, .5)";
  context.strokeRect(oxygenPanelX + 16.5, 57.5, 245, 13);

  if (message) {
    context.font = "600 17px Segoe UI, Arial, sans-serif";
    const textWidth = Math.min(context.measureText(message).width + 44, LOGICAL_WIDTH - 44);
    context.fillStyle = "rgba(8, 14, 23, .88)";
    context.fillRect((LOGICAL_WIDTH - textWidth) / 2, LOGICAL_HEIGHT - 70, textWidth, 44);
    context.strokeStyle = "rgba(128, 224, 224, .42)";
    context.strokeRect((LOGICAL_WIDTH - textWidth) / 2 + .5, LOGICAL_HEIGHT - 69.5, textWidth - 1, 43);
    context.fillStyle = "#f3f5f6";
    context.textAlign = "center";
    context.fillText(message, LOGICAL_WIDTH / 2, LOGICAL_HEIGHT - 59, textWidth - 24);
    context.textAlign = "left";
  }

}

function drawMapOverlay() {
  const panel = { x: 190, y: 92, width: 900, height: 536 };
  const plot = { x: 228, y: 148, width: 824, height: 438 };
  const mapX = function (x) { return plot.x + x / LOGICAL_WIDTH * plot.width; };
  const mapY = function (y) { return plot.y + y / LOGICAL_HEIGHT * plot.height; };

  context.fillStyle = "rgba(5, 9, 15, .78)";
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  context.fillStyle = "#141e2a";
  context.fillRect(panel.x, panel.y, panel.width, panel.height);
  context.strokeStyle = "#7de1de";
  context.lineWidth = 2;
  context.strokeRect(panel.x + 1, panel.y + 1, panel.width - 2, panel.height - 2);

  context.fillStyle = "#f0f5f6";
  context.font = "700 20px Segoe UI, Arial, sans-serif";
  context.fillText(LEVELS[currentLevelId].mapTitle, panel.x + 24, panel.y + 32);
  context.textAlign = "right";
  context.fillStyle = "#9eafbc";
  context.font = "14px Segoe UI, Arial, sans-serif";
  context.fillText("F: scan next signal   M: close map", panel.x + panel.width - 24, panel.y + 34);
  context.textAlign = "left";

  context.fillStyle = "#333d49";
  context.fillRect(plot.x, plot.y, plot.width, plot.height);
  context.strokeStyle = "rgba(221, 231, 236, .12)";
  context.lineWidth = 1;
  for (let column = 1; column < 8; column += 1) {
    const x = plot.x + column * plot.width / 8;
    context.beginPath();
    context.moveTo(x, plot.y);
    context.lineTo(x, plot.y + plot.height);
    context.stroke();
  }
  for (let row = 1; row < 5; row += 1) {
    const y = plot.y + row * plot.height / 5;
    context.beginPath();
    context.moveTo(plot.x, y);
    context.lineTo(plot.x + plot.width, y);
    context.stroke();
  }

  PLATFORMS.forEach(function (platform) {
    context.fillStyle = "rgba(143, 156, 169, .72)";
    context.fillRect(mapX(platform.x), mapY(platform.y),
      platform.width / LOGICAL_WIDTH * plot.width, platform.height / LOGICAL_HEIGHT * plot.height);
  });
  RAMPS.forEach(function (ramp) {
    context.beginPath();
    context.moveTo(mapX(ramp.startX), mapY(ramp.startY));
    context.lineTo(mapX(ramp.endX), mapY(ramp.endY));
    context.strokeStyle = "#9ae4df";
    context.lineWidth = 8;
    context.stroke();
  });
  GAPS.forEach(function (gap) {
    context.fillStyle = "#090e18";
    context.fillRect(mapX(gap.x - gap.width / 2), mapY(gap.y - gap.height / 2),
      gap.width / LOGICAL_WIDTH * plot.width, gap.height / LOGICAL_HEIGHT * plot.height);
  });
  CRATERS.forEach(function (crater) {
    context.beginPath();
    context.ellipse(mapX(crater.x), mapY(crater.y),
      crater.radiusX / LOGICAL_WIDTH * plot.width, crater.radiusY / LOGICAL_HEIGHT * plot.height,
      0, 0, Math.PI * 2);
    context.strokeStyle = "#e7a954";
    context.lineWidth = 2;
    context.setLineDash([5, 4]);
    context.stroke();
    context.setLineDash([]);
  });
  obstacles.forEach(function (obstacle) {
    context.beginPath();
    context.arc(mapX(obstacle.x), mapY(obstacle.y), obstacle.radius * plot.width / LOGICAL_WIDTH, 0, Math.PI * 2);
    context.fillStyle = obstacle.jumpable ? "#bdc5cc" : "#7f8994";
    context.fill();
  });
  DANGER_ZONES.forEach(function (zone) {
    context.beginPath();
    context.ellipse(mapX(zone.x), mapY(zone.y),
      zone.radiusX / LOGICAL_WIDTH * plot.width, zone.radiusY / LOGICAL_HEIGHT * plot.height,
      0, 0, Math.PI * 2);
    context.strokeStyle = "#e8b866";
    context.lineWidth = 2;
    context.setLineDash([4, 4]);
    context.stroke();
    context.setLineDash([]);
  });

  movingHazards.forEach(function (hazard) {
    context.beginPath();
    context.moveTo(mapX(hazard.startX), mapY(hazard.y));
    context.lineTo(mapX(hazard.endX), mapY(hazard.y));
    context.strokeStyle = hazard.type === "boulder" ? "#f0aa58" : "#dfc084";
    context.lineWidth = 3;
    context.setLineDash([5, 5]);
    context.stroke();
    context.setLineDash([]);
    if (hazard.type === "dust") {
      context.beginPath();
      context.ellipse(mapX(hazard.x), mapY(hazard.y),
        hazard.radiusX / LOGICAL_WIDTH * plot.width,
        hazard.radiusY / LOGICAL_HEIGHT * plot.height, 0, 0, Math.PI * 2);
      context.fillStyle = "rgba(228, 185, 116, .35)";
      context.fill();
    }
    context.beginPath();
    context.arc(mapX(hazard.x), mapY(hazard.y), hazard.type === "boulder" ? 7 : 5, 0, Math.PI * 2);
    context.fillStyle = hazard.type === "boulder" ? "#f5b963" : "#e4c084";
    context.fill();
  });

  survivors.forEach(function (survivor) {
    if (!survivor.locationKnown || survivor.rescued) return;
    const x = mapX(survivor.x);
    const y = mapY(survivor.y);
    if (scannerTarget === survivor && scannerTime > 0) {
      context.beginPath();
      context.arc(x, y, 14 + (1 - scannerTime / SCAN_DURATION) * 7, 0, Math.PI * 2);
      context.strokeStyle = "#b9fff5";
      context.lineWidth = 2;
      context.stroke();
    }
    context.beginPath();
    context.arc(x, y, 8, 0, Math.PI * 2);
    context.fillStyle = survivor.injured ? "#f0a94f" : "#70e7ed";
    context.fill();
    context.strokeStyle = "#101722";
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = "#f4f6f7";
    context.font = "12px Segoe UI, Arial, sans-serif";
    context.fillText(survivor.name, x + 12, y - 7);
  });

  const playerX = mapX(player.x);
  const playerY = mapY(player.y);
  context.beginPath();
  context.moveTo(playerX, playerY - 10);
  context.lineTo(playerX + 8, playerY + 7);
  context.lineTo(playerX - 8, playerY + 7);
  context.closePath();
  context.fillStyle = "#ffd06e";
  context.fill();
  context.strokeStyle = "#111923";
  context.lineWidth = 2;
  context.stroke();
}

function render() {
  context.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawBackground();
  drawSurfaceFeatures();
  drawObjects();
  drawPlayer();
  if (mapOpen) drawMapOverlay();
  drawHud();
}

function frame(timestamp) {
  const deltaTime = lastFrameTime ? Math.min((timestamp - lastFrameTime) / 1000, 0.05) : 0;
  lastFrameTime = timestamp;
  update(deltaTime);
  updateOxygenReadout();
  if (!paused && !missionFailed && !missionComplete) render();
  requestAnimationFrame(frame);
}

canvas.addEventListener("pointerdown", function () {
  canvas.focus();
});
gameOverlay.addEventListener("keydown", function (event) {
  if (event.key !== "Tab" || gameOverlay.hidden) return;
  const actions = [resumeButton, restartButton].filter(function (button) {
    return !button.hidden && !button.disabled;
  });
  if (actions.length === 0) return;

  const activeIndex = actions.indexOf(document.activeElement);
  if (event.shiftKey && activeIndex <= 0) {
    event.preventDefault();
    actions[actions.length - 1].focus();
  } else if (!event.shiftKey && (activeIndex < 0 || activeIndex === actions.length - 1)) {
    event.preventDefault();
    actions[0].focus();
  }
});
window.addEventListener("keydown", keyDown);
window.addEventListener("keyup", keyUp);
window.addEventListener("blur", function () {
  keys.clear();
  pressed.clear();
});
window.addEventListener("resize", resizeCanvas);
soundToggle.addEventListener("click", toggleSound);
resumeButton.addEventListener("click", resumeMission);
restartButton.addEventListener("click", restartMission);
levelButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    loadLevel(button.dataset.level);
  });
});

loadLevel(currentLevelId);
resizeCanvas();
requestAnimationFrame(frame);
