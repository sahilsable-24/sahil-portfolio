"use client";

import { useEffect, useRef } from "react";
import { isPaused } from "@/lib/motion";

const RINGS = 28;
const POINTS = 110;
const CAMERA = 2.8; // smaller = stronger perspective
const TILT = 0.5; // resting tilt, so the rings read as 3D
const TAU = Math.PI * 2;

type Point = { x: number; y: number; depth: number; glow: number };
type Press = { x: number; y: number; lastX: number; at: number; moved: boolean };

export type OrbFrame = {
  width: number;
  height: number;
  size: number; // sphere radius before effects
  time: number;
  turn: number;
  spin: number;
  burst: number;
  still: boolean;
  pointer: { x: number; y: number } | null;
  warp: (x: number, y: number) => { x: number; y: number; glow: number };
};

// Draws behind the sphere, and may return a function that draws in front of it.
export type OrbLayer = (g: CanvasRenderingContext2D, frame: OrbFrame) => void | (() => void);

type Props = { label: string; layer?: OrbLayer; scale?: number; className?: string };

export default function LineOrb({
  label,
  layer,
  scale: orbScale = 1,
  className = "h-85 md:h-130",
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef(layer);

  useEffect(() => {
    layerRef.current = layer;
  });

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, frame = 0, last = performance.now();
    let time = 0, age = reduced ? 10 : 0, turn = 0, spin = 0.006, pitch = TILT;
    let burst = 0, burstSpeed = 0, visible = true;
    let pointer: { x: number; y: number } | null = null;
    let press: Press | null = null;
    let waves: { x: number; y: number; age: number }[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const down = (e: PointerEvent) => {
      pointer = { x: e.offsetX, y: e.offsetY };
      press = { ...pointer, lastX: e.offsetX, at: performance.now(), moved: false };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      pointer = { x: e.offsetX, y: e.offsetY };
      if (!press) return;
      if (Math.hypot(e.offsetX - press.x, e.offsetY - press.y) > 8) press.moved = true;
      if (press.moved) {
        spin = (e.offsetX - press.lastX) * 0.008;
        turn += spin;
      }
      press.lastX = e.offsetX;
    };
    const up = () => {
      if (press && !press.moved && performance.now() - press.at < 220) {
        waves.push({ x: press.x, y: press.y, age: 0 });
        // Light the hero headline as the wave reaches it.
        const hero = canvas.closest<HTMLElement>("[data-hero]");
        if (hero) {
          delete hero.dataset.lit;
          void hero.offsetWidth; // restarts the sweep on repeat taps
          hero.dataset.lit = "";
        }
      }
      press = null;
    };
    const leave = () => {
      press = null;
      pointer = null;
    };

    // Cursor push and tap shockwaves, shared by the sphere and any extra layer.
    const warp = (x: number, y: number) => {
      let glow = 0;
      if (pointer && !press) {
        const dx = x - pointer.x, dy = y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        const force = Math.exp((-d * d) / 3600) * 34;
        x += (dx / d) * force;
        y += (dy / d) * force;
        glow = (force / 34) * 0.7;
      }
      for (const w of waves) {
        const dx = x - w.x, dy = y - w.y;
        const d = Math.hypot(dx, dy) || 1;
        const bump = Math.exp(-(((d - w.age * 420) / 30) ** 2)) * (1 - w.age / 1.3);
        x += (dx / d) * bump * 30;
        y += (dy / d) * bump * 30;
        glow = Math.max(glow, bump * 1.6);
      }
      return { x, y, glow };
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
      const still = reduced || isPaused();
      if (still) age = Math.max(age, 10); // never freeze a half-built sphere
      const step = dt * 60; // same speed on 60 Hz and 120 Hz screens

      const holding = press && !press.moved && now - press.at > 220;
      burstSpeed += ((holding ? 1 : 0) - burst) * 0.07 * step;
      burstSpeed *= Math.pow(0.84, step);
      burst += burstSpeed * step;

      if (!still) {
        time += dt;
        age += dt;
        if (!press?.moved) {
          spin += (0.006 - spin) * 0.03 * step;
          turn += spin * step;
        }
      }
      const lean = pointer ? (pointer.y / height - 0.5) * 0.9 : 0;
      pitch += (TILT + lean - pitch) * 0.06 * step;
      waves.forEach((w) => (w.age += dt));
      waves = waves.filter((w) => w.age < 1.3);

      g.clearRect(0, 0, width, height);
      const size = Math.min(width, height) * 0.33 * orbScale;
      // Lines ease off before this radius, so a burst never clips at the canvas edge.
      const limit = Math.min(width, height) * 0.49;
      const soft = limit * 0.76;
      const front = layerRef.current?.(g, {
        width, height, size, time, turn, spin, burst, still, pointer, warp,
      });
      const breathe = 0.5 - 0.5 * Math.cos(time * 0.7);
      const scan = still ? -10 : ((time * 0.45) % 1.6) * RINGS;
      const fast = Math.min(Math.abs(spin) * 5, 0.5);
      const ct = Math.cos(turn), st = Math.sin(turn), cp = Math.cos(pitch), sp = Math.sin(pitch);

      for (let j = 1; j < RINGS; j++) {
        const v = (j / RINGS) * Math.PI;
        const intro = Math.max(0, Math.min(1, age * 1.4 - j * 0.04));
        const ease = 1 - Math.pow(1 - intro, 3);
        const scanned = Math.max(0, 1 - Math.abs(j - scan) / 2.2);
        const points: Point[] = [];

        for (let i = 0; i <= POINTS; i++) {
          const u = (i / POINTS) * TAU;
          const wave = Math.sin(5 * u + time * 2) * Math.sin(4 * v) + Math.sin(3 * u - 7 * v + time);
          let r = 1 + (0.12 + breathe * 0.2 + fast * 0.3) * wave * 0.8;
          r *= 1 + burst * (0.35 + 0.35 * Math.sin(j * 2.4));
          const x = r * Math.sin(v) * Math.cos(u);
          const y = r * Math.cos(v) * (1 + burst * 0.5);
          const z = r * Math.sin(v) * Math.sin(u);

          // Turn, tilt, then apply perspective.
          const X = x * ct - z * st;
          const Z = x * st + z * ct;
          const Y = y * cp + Z * sp;
          const depth = Z * cp - y * sp;
          const scale = (CAMERA / (CAMERA + depth)) * size;
          const bent = warp(
            width / 2 + X * scale * ease + (1 - ease) * (j % 2 ? width : -width),
            height / 2 + Y * scale,
          );
          let { x: px, y: py } = bent;

          const dx = px - width / 2, dy = py - height / 2;
          const d = Math.hypot(dx, dy);
          if (ease === 1 && d > soft) {
            const eased = soft + (limit - soft) * Math.tanh((d - soft) / (limit - soft));
            const k = eased / d;
            px = width / 2 + dx * k;
            py = height / 2 + dy * k;
          }
          points.push({ x: px, y: py, depth, glow: bent.glow });
        }

        for (let i = 0; i < POINTS; i++) {
          const a = points[i], b = points[i + 1];
          const near = Math.max(0, Math.min(1, 0.5 - a.depth * 0.45)); // 1 = front
          const glow = Math.max(a.glow, scanned, burst * 0.8);
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.strokeStyle = glow > 0.25 ? "#2997ff" : "#f5f5f7";
          g.globalAlpha = Math.max(0, Math.min(1, 0.08 + near * near * 0.9 + glow * 0.4) * ease);
          g.lineWidth = (0.4 + near * 1.8 + glow) * Math.max(0.7, orbScale);
          g.stroke();
        }
      }
      g.globalAlpha = 1;
      front?.();
    };

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [orbScale]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      className={`block w-full cursor-pointer touch-pan-y select-none ${className}`}
    />
  );
}