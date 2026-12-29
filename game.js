"use strict";

const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;
const WALK_SPEED = 190;
const WALK_FRAME_RATE = 8;
const JUMP_DURATION = 0.62;
const JUMP_HEIGHT = 42;
const RESCUE_RADIUS = 88;
const FALL_DURATION = 1.05;
const RESCUE_DURATION = 1.1;
const CRATER = { x: 355, y: 430, radiusX: 78, radiusY: 28 };

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const liveStatus = document.querySelector("#live-status");
const assetStatus = document.querySelector("#asset-status");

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
  facing: "down",
  animationState: "standing",
  moving: false,
  walkTime: 0,
  idleTime: 0,
  jumpTime: 0,
  falling: false,
  fallTime: 0,
  rescueTarget: null
};

const survivors = [
  { name: "Leena Park", x: 700, y: 355, injured: true, rescued: false, rescuing: false, rescueTime: 0 },
  { name: "Nia Velez", x: 1015, y: 330, injured: false, rescued: false, rescuing: false, rescueTime: 0 },
  { name: "Omar Chen", x: 1005, y: 565, injured: false, rescued: false, rescuing: false, rescueTime: 0 }
];

const obstacles = [
  { x: 430, y: 440, radius: 34, sprite: [4, 2], jumpable: true },
  { x: 570, y: 400, radius: 40, sprite: [5, 2], jumpable: false },
  { x: 825, y: 540, radius: 34, sprite: [4, 2], jumpable: true },
  { x: 890, y: 415, radius: 42, sprite: [5, 2], jumpable: false }
];

const keys = new Set();
const pressed = new Set();
let scannerTime = 0;
let message = "Find the stranded crew. Jump over small rocks; large boulders block your route.";
let messageTime = 7;
let paused = false;
let lastFrameTime = 0;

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

function keyDown(event) {
  const code = event.code;
  const handled = [
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "KeyF",
    "Space", "Escape"
  ];

  if (!handled.includes(code)) return;
  event.preventDefault();
  if (event.repeat) return;
  if (!keys.has(code)) pressed.add(code);
  keys.add(code);

  if (code === "Escape" && pressed.has(code)) {
    paused = !paused;
    setMessage(paused ? "Paused. Press Escape to resume." : "Rescue operation resumed.", 3);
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

function collidesWithObstacle(x, y) {
  const airborne = currentJumpHeight() > 14;
  return obstacles.some(function (obstacle) {
    if (airborne && obstacle.jumpable) return false;
    return distance(x, y, obstacle.x, obstacle.y) < obstacle.radius + 22;
  });
}

function isInsideCrater(x, y) {
  const horizontal = (x - CRATER.x) / CRATER.radiusX;
  const vertical = (y - CRATER.y) / CRATER.radiusY;
  return horizontal * horizontal + vertical * vertical < 1;
}

function startFalling(x, y) {
  player.x = x;
  player.y = y;
  player.falling = true;
  player.fallTime = 0;
  player.jumpTime = 0;
  player.moving = false;
  player.animationState = "falling";
  keys.clear();
  setMessage("The crater floor gives way. Rin is falling!", 2);
}

function tryRescue() {
  const nearby = survivors
    .filter(function (survivor) { return !survivor.rescued && !survivor.rescuing; })
    .map(function (survivor) {
      return { survivor: survivor, distance: distance(player.x, player.y, survivor.x, survivor.y) };
    })
    .sort(function (a, b) { return a.distance - b.distance; })[0];

  if (!nearby || nearby.distance > RESCUE_RADIUS) {
    setMessage("Move closer to a stranded astronaut to assist them.", 2.5);
    return;
  }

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
  setMessage("Rescue in progress: " + survivor.name + ".", 2.5);
}

function completeRescue(survivor) {
  survivor.rescuing = false;
  survivor.rescued = true;
  player.rescueTarget = null;
  player.animationState = "standing";
  const rescuedCount = survivors.filter(function (crewMember) { return crewMember.rescued; }).length;
  if (rescuedCount === survivors.length) {
    setMessage("All astronauts rescued. Return to Selene Station!", 8);
  } else {
    setMessage(survivor.name + " is aboard and safe. " + (survivors.length - rescuedCount) + " still need rescue.", 4);
  }
}

function update(deltaTime) {
  if (paused) {
    pressed.clear();
    return;
  }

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

  if (player.jumpTime > 0) player.jumpTime = Math.max(0, player.jumpTime - deltaTime);
  if (isPressed("Space") && player.jumpTime <= 0) {
    player.jumpTime = JUMP_DURATION;
    setMessage("Jump!", 0.8);
  }

  if (isPressed("KeyF")) {
    scannerTime = 2.4;
    const remaining = survivors.filter(function (survivor) { return !survivor.rescued; }).length;
    setMessage(remaining ? "Scanner ping: " + remaining + " distress signal" + (remaining === 1 ? "" : "s") + " detected." : "No unanswered distress signals.", 2.6);
  }

  if (isPressed("KeyE")) {
    tryRescue();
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

  if (player.moving) {
    dx /= magnitude;
    dy /= magnitude;
    if (Math.abs(dx) > Math.abs(dy)) {
      player.facing = dx < 0 ? "left" : "right";
    } else {
      player.facing = dy < 0 ? "up" : "down";
    }

    const nextX = Math.max(42, Math.min(LOGICAL_WIDTH - 42, player.x + dx * WALK_SPEED * deltaTime));
    const nextY = Math.max(285, Math.min(LOGICAL_HEIGHT - 30, player.y + dy * WALK_SPEED * deltaTime));
    if (!collidesWithObstacle(nextX, player.y)) {
      if (isInsideCrater(nextX, player.y)) {
        startFalling(nextX, player.y);
        pressed.clear();
        return;
      }
      player.x = nextX;
      player.safeX = nextX;
      player.safeY = player.y;
    }
    if (!collidesWithObstacle(player.x, nextY)) {
      if (isInsideCrater(player.x, nextY)) {
        startFalling(player.x, nextY);
        pressed.clear();
        return;
      }
      player.y = nextY;
      player.safeX = player.x;
      player.safeY = nextY;
    }
    player.walkTime += deltaTime;
    player.idleTime = 0;
  } else {
    player.walkTime = 0;
    player.idleTime += deltaTime;
  }

  player.animationState = player.jumpTime > 0 ? "jumping" : (player.moving ? "walking" : "standing");

  if (scannerTime <= 0 && messageTime <= 0) {
    message = "";
  }
  pressed.clear();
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

function drawObjects() {
  const spriteAtlas = assets.sprites;
  context.beginPath();
  context.ellipse(CRATER.x, CRATER.y, CRATER.radiusX, CRATER.radiusY, 0, 0, Math.PI * 2);
  context.setLineDash([7, 7]);
  context.strokeStyle = "rgba(248, 179, 91, .76)";
  context.lineWidth = 3;
  context.stroke();
  context.setLineDash([]);

  drawAtlasCell(spriteAtlas, 1, 1, 145, 574, 95, 78);
  drawAtlasCell(spriteAtlas, 6, 1, 1095, 594, 108, 92);
  drawAtlasCell(spriteAtlas, 7, 1, 846, 242, 64, 70);
  drawAtlasCell(spriteAtlas, 8, 1, 644, 284, 58, 64);
  drawAtlasCell(spriteAtlas, 4, 1, 550, 574, 54, 68);
  drawAtlasCell(spriteAtlas, 1, 2, 370, 340, 48, 48);
  drawAtlasCell(spriteAtlas, 2, 2, 780, 315, 50, 50);
  drawAtlasCell(spriteAtlas, 3, 2, 930, 610, 56, 48);

  obstacles.forEach(function (obstacle) {
    const size = obstacle.jumpable ? 70 : 92;
    drawAtlasCell(spriteAtlas, obstacle.sprite[0], obstacle.sprite[1], obstacle.x - size / 2, obstacle.y - size / 2, size, size);
  });

  survivors.forEach(function (survivor) {
    if (survivor.rescued) return;
    const spriteColumn = survivor.injured ? 3 : 2;
    let drawX = survivor.x;
    let drawY = survivor.y;
    let drawSize = 84;

    if (survivor.rescuing) {
      const progress = Math.min(survivor.rescueTime / RESCUE_DURATION, 1);
      const eased = progress * progress * (3 - 2 * progress);
      drawX += (player.x - survivor.x) * eased * 0.72;
      drawY += (player.y - survivor.y) * eased * 0.72 - Math.sin(progress * Math.PI) * 25;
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

    if (scannerTime > 0) {
      const pulse = (2.4 - scannerTime) / 2.4;
      context.beginPath();
      context.arc(drawX, drawY - 8, 30 + pulse * 48, 0, Math.PI * 2);
      context.strokeStyle = "rgba(110, 241, 231, " + (1 - pulse * .7) + ")";
      context.lineWidth = 4;
      context.stroke();
    }

    const close = !survivor.rescuing && distance(player.x, player.y, survivor.x, survivor.y) <= RESCUE_RADIUS;
    if (close) drawAtlasCell(spriteAtlas, 3, 3, survivor.x - 28, survivor.y - 108, 56, 56);
  });
}

function drawFallingPlayer() {
  const progress = Math.min(player.fallTime / FALL_DURATION, 1);
  const size = 96 * (1 - progress * 0.7);
  const yOffset = progress * 28;
  const radius = 24 + progress * 38;

  context.beginPath();
  context.ellipse(player.x, player.y + 12, 24 + progress * 14, 8, 0, 0, Math.PI * 2);
  context.fillStyle = "rgba(12, 17, 26, .48)";
  context.fill();

  context.beginPath();
  context.arc(player.x, player.y - 10, radius, progress * Math.PI, progress * Math.PI + Math.PI * 1.55);
  context.strokeStyle = "rgba(245, 180, 95, " + (0.9 - progress * 0.5) + ")";
  context.lineWidth = 5;
  context.stroke();

  context.save();
  context.globalAlpha = 1 - progress * 0.75;
  drawAtlasCell(assets.rin, 1, { down: 1, left: 2, right: 3, up: 4 }[player.facing],
    player.x - size / 2, player.y - 82 + yOffset, size, size);
  context.restore();
}

function drawPlayer() {
  const directionRows = { down: 1, left: 2, right: 3, up: 4 };
  const column = player.animationState === "walking" ? 2 + Math.floor(player.walkTime * WALK_FRAME_RATE) % 4 : 1;
  const row = directionRows[player.facing];
  const hop = player.animationState === "jumping" ? currentJumpHeight() : 0;
  const image = assets.rin;
  if (player.animationState === "falling") {
    drawFallingPlayer();
    return;
  }

  if (hop > 1) {
    context.beginPath();
    context.ellipse(player.x, player.y + 12, 21 + hop * .12, 7 + hop * .04, 0, 0, Math.PI * 2);
    context.fillStyle = "rgba(12, 17, 26, .38)";
    context.fill();
  }

  if (image.complete && image.naturalWidth > 0) {
    const idleBob = player.animationState === "standing" ? Math.sin(player.idleTime * 2.7) * 1.5 : 0;
    const walkBob = player.animationState === "walking" ? Math.sin(player.walkTime * Math.PI * 2) * 1.4 : 0;
    drawAtlasCell(image, column, row, player.x - 48, player.y - 83 - hop - idleBob - walkBob, 96, 96);
  } else {
    context.fillStyle = "#dce6eb";
    context.beginPath();
    context.arc(player.x, player.y - 12 - hop, 18, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#202a36";
    context.fillRect(player.x - 12, player.y + 3 - hop, 24, 21);
  }

  if (player.animationState === "standing") {
    const glow = 0.2 + (Math.sin(player.idleTime * 2.7) + 1) * 0.12;
    context.beginPath();
    context.arc(player.x + 7, player.y - 23, 8, 0, Math.PI * 2);
    context.fillStyle = "rgba(90, 235, 225, " + glow + ")";
    context.fill();
  }

  if (player.animationState === "rescuing" && player.rescueTarget) {
    const target = player.rescueTarget;
    context.beginPath();
    context.moveTo(player.x, player.y - 24);
    context.lineTo(target.x, target.y - 26);
    context.strokeStyle = "rgba(118, 241, 231, .7)";
    context.lineWidth = 3;
    context.setLineDash([8, 7]);
    context.stroke();
    context.setLineDash([]);
    context.beginPath();
    context.arc(player.x, player.y - 24, 13 + Math.sin(player.idleTime * 9) * 3, 0, Math.PI * 2);
    context.strokeStyle = "#a9fff5";
    context.lineWidth = 3;
    context.stroke();
  }
}

function drawHud() {
  const rescuedCount = survivors.filter(function (survivor) { return survivor.rescued; }).length;
  context.fillStyle = "rgba(8, 14, 23, .86)";
  context.fillRect(20, 18, 420, 72);
  context.strokeStyle = "rgba(128, 224, 224, .52)";
  context.strokeRect(20.5, 18.5, 419, 71);
  context.textBaseline = "top";
  context.fillStyle = "#74e1df";
  context.font = "700 14px Segoe UI, Arial, sans-serif";
  context.fillText("SELENE RESCUE  /  FIELD TEST", 38, 31);
  context.fillStyle = "#f0f3f5";
  context.font = "600 21px Segoe UI, Arial, sans-serif";
  context.fillText("Astronauts safe: " + rescuedCount + " / " + survivors.length, 38, 53);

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

  if (paused) {
    context.fillStyle = "rgba(6, 10, 17, .7)";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.fillStyle = "#f3f6f7";
    context.textAlign = "center";
    context.font = "700 42px Segoe UI, Arial, sans-serif";
    context.fillText("PAUSED", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 30);
    context.font = "18px Segoe UI, Arial, sans-serif";
    context.fillText("Press Esc to continue the rescue.", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 25);
    context.textAlign = "left";
  }
}

function render() {
  context.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawBackground();
  drawObjects();
  drawPlayer();
  drawHud();
}

function frame(timestamp) {
  const deltaTime = lastFrameTime ? Math.min((timestamp - lastFrameTime) / 1000, 0.05) : 0;
  lastFrameTime = timestamp;
  update(deltaTime);
  render();
  requestAnimationFrame(frame);
}

canvas.addEventListener("pointerdown", function () {
  canvas.focus();
});
window.addEventListener("keydown", keyDown);
window.addEventListener("keyup", keyUp);
window.addEventListener("blur", function () {
  keys.clear();
  pressed.clear();
});
window.addEventListener("resize", resizeCanvas);

resizeCanvas();
requestAnimationFrame(frame);
