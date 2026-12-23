"use client";

import { useEffect, useRef } from "react";
import {
  IconBolt, IconBrandDocker, IconBrandGithub, IconBrandNextjs,
  IconBrandPython, IconBrandReact, IconChartDots, IconDatabase,
} from "@tabler/icons-react";
import LineOrb, { type OrbFrame } from "@/components/sculpture/LineOrb";
import { skills, toolNames, type Tool } from "@/data/skills";

export const toolIcons = {
  Python: IconBrandPython,
  React: IconBrandReact,
  FastAPI: IconBolt,
  PostgreSQL: IconDatabase,
  Docker: IconBrandDocker,
  "scikit-learn": IconChartDots,
  GitHub: IconBrandGithub,
  "Next.js": IconBrandNextjs,
};

// size, incline, roll and speed of each ring
const ORBITS = [
  { size: 1, incline: 0.36, roll: -0.24, speed: 0.0032 },
  { size: 0.76, incline: 0.3, roll: 0.34, speed: -0.0042 },
  { size: 0.9, incline: 0.55, roll: 0.02, speed: 0.0024 },
];
const TAU = Math.PI * 2;
const nodes = toolNames.map((name, i) => ({
  name,
  ring: i % 3,
  start: Math.floor(i / 3) * 2.1 + (i % 3) * 0.7,
}));

export default function SkillOrbit({ active }: { active: Tool | null }) {
  const icons = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(active);
  const phase = useRef([0, 0, 0]);
  const lastTurn = useRef(0);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const layer = (g: CanvasRenderingContext2D, f: OrbFrame) => {
    const selected = nodes.find((n) => n.name === activeRef.current);
    const flick = f.still ? f.turn - lastTurn.current : f.spin - 0.006;
    lastTurn.current = f.turn;
    const cx = f.width / 2, cy = f.height / 2;
    const radius = Math.min(f.width * 0.41, 270);
    const core = f.size * 1.1;
    const leanX = f.pointer ? f.pointer.x / f.width - 0.5 : 0;
    const leanY = f.pointer ? f.pointer.y / f.height - 0.5 : 0;

    ORBITS.forEach((o, i) => {
      if (selected?.ring === i) {
        // Bring the chosen tool to the front.
        const gap = Math.PI / 2 - selected.start - phase.current[i];
        phase.current[i] += Math.atan2(Math.sin(gap), Math.cos(gap)) * (f.still ? 1 : 0.08);
      } else {
        phase.current[i] += (f.still ? 0 : o.speed) + flick * (o.speed < 0 ? -1 : 1);
      }
    });

    const point = (ring: number, a: number) => {
      const o = ORBITS[ring];
      const r = radius * o.size * (1 + f.burst * 0.15) + Math.sin(a * 5 + f.time * 2 + ring) * (2 + f.burst * 14);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * Math.sin(o.incline + leanY * 0.35) + Math.sin(a * 3 - f.time + ring) * 3;
      const q = o.roll + leanX * 0.25;
      const p = f.warp(cx + x * Math.cos(q) - y * Math.sin(q), cy + x * Math.sin(q) + y * Math.cos(q));
      return { ...p, z: Math.sin(a) };
    };
    const hidden = (p: { x: number; y: number; z: number }) =>
      p.z < 0 && Math.hypot(p.x - cx, p.y - cy) < core;

    const line = (front: boolean) => {
      ORBITS.forEach((_, ring) => {
        let prev = point(ring, 0);
        for (let k = 1; k <= 120; k++) {
          const p = point(ring, (k / 120) * TAU);
          if (p.z > 0 === front && !hidden(p)) {
            const lit = selected?.ring === ring || p.glow > 0.25;
            g.beginPath();
            g.moveTo(prev.x, prev.y);
            g.lineTo(p.x, p.y);
            g.strokeStyle = lit ? "#2997ff" : "#f5f5f7";
            g.globalAlpha = front ? 0.3 : 0.12;
            g.lineWidth = 1;
            g.stroke();
          }
          prev = p;
        }
      });
      g.globalAlpha = 1;
    };

    line(false);

    // Drawn after the sphere.
    return () => {
      line(true);
      nodes.forEach((n, i) => {
        const a = n.start + phase.current[n.ring];
        const chosen = selected === n;
        const direction = Math.sign(ORBITS[n.ring].speed);
        const length = 0.55 + Math.min(0.8, Math.abs(flick) * 12);
        let prev = point(n.ring, a);
        for (let k = 1; k <= 18; k++) {
          const p = point(n.ring, a - direction * (k / 18) * length);
          if (!hidden(p)) {
            g.beginPath();
            g.moveTo(prev.x, prev.y);
            g.lineTo(p.x, p.y);
            g.strokeStyle = chosen ? "#2997ff" : "#f5f5f7";
            g.globalAlpha = (1 - k / 19) * (p.z > 0 ? 0.8 : 0.3);
            g.lineWidth = 2;
            g.stroke();
          }
          prev = p;
        }
        g.globalAlpha = 1;

        const el = icons.current[i];
        if (!el) return;
        const p = point(n.ring, a);
        const scale = chosen ? 1.35 : 0.85 + p.z * 0.15;
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${scale})`;
        el.style.zIndex = chosen || p.z > 0 ? "1" : "0";
        el.style.opacity = !chosen && hidden(p) ? "0.08" : "1";
        el.style.borderColor = chosen ? "#2997ff" : "#2c2c2e";
      });
    };
  };

  return (
    <div className="relative isolate overflow-hidden">
      <LineOrb label={skills.orbitLabel} layer={layer} scale={0.6} className="h-90 md:h-120" />
      {nodes.map((n, i) => {
        const Icon = toolIcons[n.name];
        return (
          <div
            key={n.name}
            ref={(el) => { icons.current[i] = el; }}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 flex size-9 items-center justify-center rounded-full border border-border bg-surface opacity-0 md:size-11"
          >
            <Icon size={20} />
          </div>
        );
      })}
    </div>
  );
}