"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/**
 * The hero "instrument": source systems travel on tilted orbits around a lake.
 * Every so often a system sends a packet of data down into the lake, which
 * ripples as it lands. Hovering speeds the whole system up; moving the mouse
 * tilts it in 3D.
 *
 * Positions are updated directly on the SVG every frame (requestAnimationFrame)
 * instead of through React, which keeps it smooth.
 */

type OrbitSpec = { rx: number; ry: number; tilt: number; speed: number };

const ORBITS: OrbitSpec[] = [
  { rx: 178, ry: 60, tilt: -9, speed: 0.17 },
  { rx: 268, ry: 92, tilt: 5, speed: -0.115 },
  { rx: 362, ry: 126, tilt: -3, speed: 0.08 },
];

const LAKE = { rx: 112, ry: 37 };
const PARTICLES = 16;
const SPLASHES = 6;

function rotate(x: number, y: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
}

function halfPath(o: OrbitSpec, front: boolean) {
  const pts: string[] = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const th = (front ? 0 : Math.PI) + (Math.PI * i) / steps;
    const p = rotate(o.rx * Math.cos(th), o.ry * Math.sin(th), o.tilt);
    pts.push(`${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export default function OrbitInstrument({ sources }: { sources: string[][] }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<SVGGElement>(null);
  const frontRef = useRef<SVGGElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const particleRefs = useRef<(SVGGElement | null)[]>([]);
  const splashRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const targetSpeed = useRef(1);

  const nodes = useMemo(
    () =>
      sources.flatMap((list, oi) =>
        list.map((label, j) => ({
          label,
          orbit: oi,
          theta0: (Math.PI * 2 * j) / list.length + oi * 0.8 + 0.4,
          w: Math.round(label.length * 7.3 + 26),
        }))
      ),
    [sources]
  );

  // Mouse tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotX = useSpring(rx, { stiffness: 60, damping: 18 });
  const rotY = useSpring(ry, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      ry.set(nx * 14);
      rx.set(-ny * 10);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rx, ry]);

  useEffect(() => {
    const place = (t: number) => {
      const positions: { x: number; y: number; front: boolean }[] = [];
      nodes.forEach((n, k) => {
        const o = ORBITS[n.orbit];
        const th = n.theta0 + o.speed * t;
        const depth = Math.sin(th); // +1 = nearest to viewer
        const p = rotate(o.rx * Math.cos(th), o.ry * depth, o.tilt);
        const front = depth > 0;
        const s = 0.8 + 0.2 * ((depth + 1) / 2);
        const g = nodeRefs.current[k];
        if (g) {
          g.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(${s.toFixed(3)})`);
          g.style.opacity = (0.5 + 0.5 * ((depth + 1) / 2)).toFixed(3);
          const parent = front ? frontRef.current : backRef.current;
          if (parent && g.parentNode !== parent) parent.appendChild(g);
        }
        positions.push({ x: p.x, y: p.y, front });
      });
      return positions;
    };

    if (reduce) {
      place(0);
      return;
    }

    type P = { active: boolean; life: number; dur: number; sx: number; sy: number; cx: number; cy: number; ex: number; ey: number };
    const parts: P[] = Array.from({ length: PARTICLES }, () => ({ active: false, life: 0, dur: 1, sx: 0, sy: 0, cx: 0, cy: 0, ex: 0, ey: 0 }));
    type S = { active: boolean; life: number; x: number; y: number };
    const splashes: S[] = Array.from({ length: SPLASHES }, () => ({ active: false, life: 0, x: 0, y: 0 }));

    let raf = 0;
    let last = performance.now();
    let t = 0;
    let speed = 1;
    let spawn = 0.4;
    let visible = true;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    if (wrapRef.current) io.observe(wrapRef.current);

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (targetSpeed.current - speed) * 0.04;
      t += dt * speed;
      const pos = place(t);

      spawn -= dt * speed;
      if (spawn <= 0) {
        spawn = 0.35 + Math.random() * 0.55;
        const p = parts.find((q) => !q.active);
        if (p) {
          const k = Math.floor(Math.random() * pos.length);
          const src = pos[k];
          p.active = true;
          p.life = 0;
          p.dur = 1.15 + Math.random() * 0.5;
          p.sx = src.x;
          p.sy = src.y;
          p.ex = (Math.random() - 0.5) * LAKE.rx * 0.9;
          p.ey = (Math.random() - 0.5) * LAKE.ry * 0.6;
          p.cx = src.x * 0.35;
          p.cy = Math.min(src.y, 0) - 110 - Math.random() * 60;
        }
      }

      parts.forEach((p, i) => {
        const el = particleRefs.current[i];
        if (!el) return;
        if (!p.active) {
          el.style.opacity = "0";
          return;
        }
        p.life += (dt * speed) / p.dur;
        const u = Math.min(1, p.life);
        const e = u * u * (3 - 2 * u);
        const x = (1 - e) * (1 - e) * p.sx + 2 * (1 - e) * e * p.cx + e * e * p.ex;
        const y = (1 - e) * (1 - e) * p.sy + 2 * (1 - e) * e * p.cy + e * e * p.ey;
        el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        el.style.opacity = (u < 0.12 ? u / 0.12 : u > 0.9 ? (1 - u) / 0.1 : 1).toFixed(3);
        if (p.life >= 1) {
          p.active = false;
          const s = splashes.find((q) => !q.active);
          if (s) {
            s.active = true;
            s.life = 0;
            s.x = p.ex;
            s.y = p.ey;
          }
        }
      });

      splashes.forEach((s, i) => {
        const el = splashRefs.current[i];
        if (!el) return;
        if (!s.active) {
          el.style.opacity = "0";
          return;
        }
        s.life += dt / 0.9;
        const u = Math.min(1, s.life);
        el.setAttribute("cx", s.x.toFixed(1));
        el.setAttribute("cy", s.y.toFixed(1));
        el.setAttribute("rx", (4 + u * 52).toFixed(1));
        el.setAttribute("ry", (1.4 + u * 17).toFixed(1));
        el.style.opacity = (0.9 * (1 - u)).toFixed(3);
        if (s.life >= 1) s.active = false;
      });

      if (visible) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [nodes, reduce]);

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full"
      style={{ perspective: 1400 }}
      onPointerEnter={() => (targetSpeed.current = 2.6)}
      onPointerLeave={() => (targetSpeed.current = 1)}
      data-cursor-label="Faster"
    >
      <motion.div className="h-full w-full" style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
        <svg viewBox="-430 -250 860 500" className="h-full w-full overflow-visible" role="img" aria-label="Business systems such as SAP, Odoo, Excel and SQL Server orbiting a central data lake and sending data into it">
          <defs>
            <radialGradient id="lake-fill" cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#1C3664" />
              <stop offset="100%" stopColor="#0A1C3D" />
            </radialGradient>
            <radialGradient id="lake-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F26A1B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F26A1B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* far halves of the orbits */}
          <g fill="none" stroke="#0A1C3D" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="2 5">
            {ORBITS.map((o, i) => (
              <path key={i} d={halfPath(o, false)} />
            ))}
          </g>

          <g ref={backRef} />

          {/* the lake */}
          <ellipse cx="0" cy="0" rx={LAKE.rx * 1.9} ry={LAKE.ry * 2.2} fill="url(#lake-glow)" />
          <ellipse cx="0" cy="0" rx={LAKE.rx} ry={LAKE.ry} fill="url(#lake-fill)" />
          <g fill="none" strokeWidth="1.2">
            <ellipse cx="0" cy="2" rx={LAKE.rx * 0.78} ry={LAKE.ry * 0.7} stroke="#C8834B" strokeOpacity="0.85" />
            <ellipse cx="0" cy="4" rx={LAKE.rx * 0.55} ry={LAKE.ry * 0.48} stroke="#9AA7BA" strokeOpacity="0.9" />
            <ellipse cx="0" cy="6" rx={LAKE.rx * 0.32} ry={LAKE.ry * 0.27} stroke="#E0AD3A" />
          </g>
          <g fill="none" stroke="#8FB0E3" strokeWidth="1">
            {[0, 1.6, 3.2].map((d) => (
              <ellipse key={d} className="ripple" cx="0" cy="0" rx={LAKE.rx} ry={LAKE.ry} style={{ animationDelay: `${d}s` }} />
            ))}
          </g>
          <g fill="none" stroke="#F26A1B" strokeWidth="1.5">
            {Array.from({ length: SPLASHES }).map((_, i) => (
              <ellipse key={i} ref={(el) => { splashRefs.current[i] = el; }} cx="0" cy="0" rx="0" ry="0" style={{ opacity: 0 }} />
            ))}
          </g>

          {/* near halves of the orbits */}
          <g fill="none" stroke="#0A1C3D" strokeOpacity="0.34" strokeWidth="1.1">
            {ORBITS.map((o, i) => (
              <path key={i} d={halfPath(o, true)} />
            ))}
          </g>

          <g ref={frontRef}>
            {nodes.map((n, k) => (
              <g key={n.label} ref={(el) => { nodeRefs.current[k] = el; }}>
                <line x1="0" y1="0" x2="0" y2="-14" stroke="#0A1C3D" strokeOpacity="0.35" />
                <rect x={-n.w / 2} y={-40} width={n.w} height={26} rx={13} fill="#FFFFFF" stroke="#DCE3EC" />
                <text x="0" y="-22.5" textAnchor="middle" fontSize="12.5" fill="#0A1C3D" style={{ fontStretch: "112%", fontWeight: 500 }}>
                  {n.label}
                </text>
                <circle r="4.5" fill="#0A1C3D" />
                <circle r="9" fill="none" stroke="#0A1C3D" strokeOpacity="0.2" />
              </g>
            ))}
          </g>

          <g>
            {Array.from({ length: PARTICLES }).map((_, i) => (
              <g key={i} ref={(el) => { particleRefs.current[i] = el; }} style={{ opacity: 0 }}>
                <circle r="8" fill="#F26A1B" fillOpacity="0.16" />
                <circle r="3.2" fill="#F26A1B" />
              </g>
            ))}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
