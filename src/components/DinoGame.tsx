"use client";

import { useEffect, useRef, useCallback } from "react";

const W = 600;
const H = 200;
const GROUND = 170;
const PX = 3;

const GRAVITY = 0.6;
const JUMP_VEL = -11;
const BASE_SPEED = 5;
const MAX_SPEED = 13;
const SPEED_ACCEL = 0.002;
const DINO_X = 50;

type Sprite = readonly (readonly number[])[];

const DINO_BODY: Sprite = [
  [0, 0, 0, 0, 0, 1, 1, 1, 1, 0],
  [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 1, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
  [0, 1, 0, 0, 1, 1, 1, 1, 0, 0],
  [0, 1, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
];

const DINO_LEGS: Sprite[] = [
  // Run frame 1
  [
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
  ],
  // Run frame 2
  [
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
  ],
  // Jump / standing
  [
    [0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 1, 1, 0, 0],
  ],
];

const CACTUS_SMALL: Sprite = [
  [0, 1, 0],
  [0, 1, 0],
  [1, 1, 0],
  [0, 1, 1],
  [0, 1, 0],
  [0, 1, 0],
  [0, 1, 0],
  [1, 1, 1],
];

const CACTUS_LARGE: Sprite = [
  [0, 0, 1, 0, 0],
  [0, 1, 1, 0, 0],
  [0, 1, 1, 1, 0],
  [1, 1, 1, 1, 0],
  [1, 1, 0, 1, 1],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0],
];

const CACTI = [CACTUS_SMALL, CACTUS_LARGE] as const;
const DINO_H = (DINO_BODY.length + 2) * PX;
const GROUND_Y = GROUND - DINO_H;

interface Obstacle {
  x: number;
  type: number;
}

interface GameState {
  status: "idle" | "running" | "over";
  dinoY: number;
  dinoVY: number;
  legFrame: number;
  obstacles: Obstacle[];
  speed: number;
  score: number;
  highScore: number;
  tick: number;
  nextSpawn: number;
  groundOffset: number;
}

function createState(highScore = 0): GameState {
  return {
    status: "idle",
    dinoY: GROUND_Y,
    dinoVY: 0,
    legFrame: 0,
    obstacles: [],
    speed: BASE_SPEED,
    score: 0,
    highScore,
    tick: 0,
    nextSpawn: 80,
    groundOffset: 0,
  };
}

function drawSprite(
  ctx: CanvasRenderingContext2D,
  sprite: Sprite,
  x: number,
  y: number,
  size: number,
  color: string,
) {
  ctx.fillStyle = color;
  for (let ry = 0; ry < sprite.length; ry++) {
    for (let rx = 0; rx < sprite[ry].length; rx++) {
      if (sprite[ry][rx]) {
        ctx.fillRect(x + rx * size, y + ry * size, size, size);
      }
    }
  }
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

function overlap(a: Box, b: Box): boolean {
  return (
    a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
  );
}

function update(s: GameState) {
  if (s.status !== "running") return;

  s.tick++;
  s.score = Math.floor(s.tick / 5);
  s.speed = Math.min(BASE_SPEED + s.tick * SPEED_ACCEL, MAX_SPEED);
  s.groundOffset = (s.groundOffset + s.speed) % 24;

  s.dinoVY += GRAVITY;
  s.dinoY += s.dinoVY;
  if (s.dinoY >= GROUND_Y) {
    s.dinoY = GROUND_Y;
    s.dinoVY = 0;
  }

  s.legFrame =
    s.dinoY < GROUND_Y ? 2 : Math.floor(s.tick / 6) % 2;

  for (const o of s.obstacles) o.x -= s.speed;
  s.obstacles = s.obstacles.filter((o) => o.x > -50);

  s.nextSpawn -= s.speed;
  if (s.nextSpawn <= 0) {
    s.obstacles.push({ x: W + 10, type: Math.random() > 0.4 ? 0 : 1 });
    s.nextSpawn = 50 + Math.random() * 80;
  }

  const dinoBox: Box = {
    x: DINO_X + PX * 3,
    y: s.dinoY + PX,
    w: 10 * PX - PX * 6,
    h: DINO_H - PX * 2,
  };

  for (const o of s.obstacles) {
    const sprite = CACTI[o.type];
    const ow = sprite[0].length * PX;
    const oh = sprite.length * PX;
    const obsBox: Box = {
      x: o.x + PX,
      y: GROUND - oh + PX,
      w: ow - PX * 2,
      h: oh - PX * 2,
    };
    if (overlap(dinoBox, obsBox)) {
      s.status = "over";
      if (s.score > s.highScore) s.highScore = s.score;
      break;
    }
  }
}

function draw(ctx: CanvasRenderingContext2D, s: GameState) {
  const ink = "#535353";
  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = ink;
  ctx.fillRect(0, GROUND, W, 1);
  for (let i = 0; i < W + 24; i += 12) {
    const x = i - s.groundOffset;
    if (x >= 0 && x < W) ctx.fillRect(x, GROUND + 5, 5, 1);
  }
  for (let i = 6; i < W + 24; i += 18) {
    const x = i - s.groundOffset;
    if (x >= 0 && x < W) ctx.fillRect(x, GROUND + 9, 2, 1);
  }

  const bodyY = s.dinoY;
  drawSprite(ctx, DINO_BODY, DINO_X, bodyY, PX, ink);
  drawSprite(
    ctx,
    DINO_LEGS[s.legFrame],
    DINO_X,
    bodyY + DINO_BODY.length * PX,
    PX,
    ink,
  );

  for (const o of s.obstacles) {
    const cactus = CACTI[o.type];
    const ch = cactus.length * PX;
    drawSprite(ctx, cactus, o.x, GROUND - ch, PX, ink);
  }

  ctx.fillStyle = ink;
  ctx.font = "bold 16px monospace";
  ctx.textAlign = "right";
  ctx.fillText(String(s.score).padStart(5, "0"), W - 12, 24);
  if (s.highScore > 0) {
    ctx.font = "12px monospace";
    ctx.fillStyle = "#999";
    ctx.fillText(`HI ${String(s.highScore).padStart(5, "0")}`, W - 80, 24);
  }

  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  if (s.status === "idle") {
    ctx.font = "16px monospace";
    ctx.fillText("Press Space or Tap to Start", W / 2, H / 2);
  } else if (s.status === "over") {
    ctx.font = "bold 20px monospace";
    ctx.fillText("G A M E  O V E R", W / 2, H / 2 - 12);
    ctx.font = "14px monospace";
    ctx.fillText("Press Space or Tap to Restart", W / 2, H / 2 + 16);
  }
}

export default function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>(createState());
  const rafRef = useRef<number>(0);

  const handleAction = useCallback(() => {
    const s = stateRef.current;
    if (s.status === "idle") {
      s.status = "running";
      s.dinoVY = JUMP_VEL;
    } else if (s.status === "running" && s.dinoY >= GROUND_Y - 1) {
      s.dinoVY = JUMP_VEL;
    } else if (s.status === "over") {
      const hi = s.highScore;
      Object.assign(stateRef.current, createState(hi));
      stateRef.current.status = "running";
      stateRef.current.dinoVY = JUMP_VEL;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    stateRef.current = createState();

    function loop() {
      update(stateRef.current);
      draw(ctx, stateRef.current);
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        handleAction();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("keydown", handleKey);
    };
  }, [handleAction]);

  return (
    <canvas
      ref={canvasRef}
      onClick={handleAction}
      style={{
        display: "block",
        width: "100%",
        maxWidth: W,
        height: "auto",
        cursor: "pointer",
        aspectRatio: `${W} / ${H}`,
      }}
    />
  );
}
