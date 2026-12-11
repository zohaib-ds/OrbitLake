"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import type { OrbitIcon, OrbitRing } from "@/content/site";

/**
 * The hero "instrument".
 * Inner ring (navy chips): the platforms OrbitLake builds on.
 * Outer rings (white chips): the systems a business already runs on.
 * Every so often a system sends a packet of data down into the lake, which
 * ripples as it lands. Hovering speeds everything up; the mouse tilts it in 3D.
 *
 * All rings turn at the same speed, so the layout is rigid and the labels
 * never collide. The phases below were found by checking every position of a
 * full turn for overlapping labels.
 */

type OrbitSpec = { rx: number; ry: number; tilt: number; phase: number };

const ORBITS: OrbitSpec[] = [
  { rx: 170, ry: 62, tilt: -6, phase: 0 },
  { rx: 272, ry: 100, tilt: 4, phase: 5.2918 },
  { rx: 370, ry: 138, tilt: -3, phase: 2.9792 },
];
const SPEED = 0.085; // radians per second
const LAKE = { rx: 108, ry: 36 };
const PARTICLES = 14;
const SPLASHES = 6;

function rotate(x: number, y: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
}

function halfPath(o: OrbitSpec, front: boolean) {
  const pts: string[] = [];
  const steps = 56;
  for (let i = 0; i <= steps; i++) {
    const th = (front ? 0 : Math.PI) + (Math.PI * i) / steps;
    const p = rotate(o.rx * Math.cos(th), o.ry * Math.sin(th), o.tilt);
    pts.push(`${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return pts.join(" ");
}

/** Simple, generic glyphs (not product logos), drawn in a 16×16 box. */
function Glyph({ icon, color }: { icon: OrbitIcon; color: string }) {
  const p = { fill: "none", stroke: color, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (icon) {
    case "layers":
      return (
        <g>
          <rect x="2" y="2.5" width="12" height="3" rx="1.5" fill="#E0AD3A" />
          <rect x="2" y="6.5" width="12" height="3" rx="1.5" fill="#9AA7BA" />
          <rect x="2" y="10.5" width="12" height="3" rx="1.5" fill="#C8834B" />
        </g>
      );
    case "spark":
      return <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" {...p} />;
    case "cloud":
      return <path d="M4.5 12.5h7.2a3 3 0 0 0 .3-6A4 4 0 0 0 4.3 7.3a2.6 2.6 0 0 0 .2 5.2z" {...p} />;
    case "chart":
      return <path d="M2 14h12M4 14V9M8 14V5M12 14V2.5" {...p} />;
    case "erp":
      return <path d="M2 14V6.5l4 2.5V6.5l4 2.5V3h4v11z" {...p} />;
    case "crm":
      return <path d="M5.5 7.5a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM1.5 13.5a4 4 0 0 1 8 0M11 7a2 2 0 1 0 0-4M12 13.5h2.5a3.5 3.5 0 0 0-3-3.4" {...p} />;
    case "sheet":
      return <path d="M2.5 2.5h11v11h-11zM2.5 6.2h11M2.5 9.8h11M6.2 2.5v11" {...p} />;
    case "db":
      return <path d="M2.5 4c0-1.1 2.5-2 5.5-2s5.5.9 5.5 2-2.5 2-5.5 2-5.5-.9-5.5-2zM2.5 4v8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V4M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" {...p} />;
    case "file":
      return <path d="M4 1.5h5l3.5 3.5v9.5H4zM9 1.5V5h3.5M6 8.5h4.5M6 11h4.5" {...p} />;
    case "api":
      return <path d="M5.5 2C4 2 4 3 4 4.5S3.6 7.5 2 8c1.6.5 2 2 2 3.5S4 14 5.5 14M10.5 2C12 2 12 3 12 4.5s.4 3 2 3.5c-1.6.5-2 2-2 3.5s0 2.5-1.5 2.5" {...p} />;
  }
}

export default function OrbitInstrument({ rings }: { rings: OrbitRing[] }) {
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
      rings.flatMap((ring, oi) =>
        ring.nodes.map((n, j) => ({
          ...n,
          platform: ring.kind === "platform",
          orbit: Math.min(oi, ORBITS.length - 1),
          theta0: (Math.PI * 2 * j) / ring.nodes.length,
          w: Math.round(n.label.length * 7.3 + 46),
        }))
      ),
    [rings]
  );

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotX = useSpring(rx, { stiffness: 60, damping: 18 });
  const rotY = useSpring(ry, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      ry.set((e.clientX / window.innerWidth - 0.5) * 12);
      rx.set(-(e.clientY / window.innerHeight - 0.5) * 9);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rx, ry]);

  useEffect(() => {
    const place = (t: number) => {
      const positions: { x: number; y: number; source: boolean }[] = [];
      nodes.forEach((n, k) => {
        const o = ORBITS[n.orbit];
        const th = o.phase + n.theta0 + SPEED * t;
        const depth = Math.sin(th);
        const p = rotate(o.rx * Math.cos(th), o.ry * depth, o.tilt);
        const s = 0.8 + 0.2 * ((depth + 1) / 2);
        const g = nodeRefs.current[k];
        if (g) {
          g.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(${s.toFixed(3)})`);
          g.style.opacity = (0.55 + 0.45 * ((depth + 1) / 2)).toFixed(3);
          const parent = depth > 0 ? frontRef.current : backRef.current;
          if (parent && g.parentNode !== parent) parent.appendChild(g);
        }
        positions.push({ x: p.x, y: p.y, source: !n.platform });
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

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (targetSpeed.current - speed) * 0.04;
      t += dt * speed;
      const pos = place(t);
      const sources = pos.filter((q) => q.source);

      spawn -= dt * speed;
      if (spawn <= 0 && sources.length) {
        spawn = 0.4 + Math.random() * 0.6;
        const p = parts.find((q) => !q.active);
        if (p) {
          const src = sources[Math.floor(Math.random() * sources.length)];
          p.active = true;
          p.life = 0;
          p.dur = 1.2 + Math.random() * 0.5;
          p.sx = src.x;
          p.sy = src.y;
          p.ex = (Math.random() - 0.5) * LAKE.rx * 0.9;
          p.ey = (Math.random() - 0.5) * LAKE.ry * 0.6;
          p.cx = src.x * 0.35;
          p.cy = Math.min(src.y, 0) - 90 - Math.random() * 50;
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
        el.setAttribute("rx", (4 + u * 50).toFixed(1));
        el.setAttribute("ry", (1.4 + u * 16).toFixed(1));
        el.style.opacity = (0.9 * (1 - u)).toFixed(3);
        if (s.life >= 1) s.active = false;
      });

      if (visible) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    if (wrapRef.current) io.observe(wrapRef.current);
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
      data-pause-offscreen
      onPointerEnter={() => (targetSpeed.current = 2.6)}
      onPointerLeave={() => (targetSpeed.current = 1)}
    >
      <motion.div className="h-full w-full" style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
        <svg
          viewBox="-445 -215 890 380"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Systems such as SAP, Odoo, Excel and SQL Server orbiting a data lake and sending data into it, with Microsoft Fabric, Databricks, Azure and Power BI on the inner ring"
        >
          <defs>
            <radialGradient id="lake-fill" cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#1C3664" />
              <stop offset="100%" stopColor="#0A1C3D" />
            </radialGradient>
            <radialGradient id="lake-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F26A1B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F26A1B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g fill="none" stroke="#0A1C3D" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="2 5">
            {ORBITS.map((o, i) => (
              <path key={i} d={halfPath(o, false)} />
            ))}
          </g>

          <g ref={backRef} />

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

          <g fill="none" stroke="#0A1C3D" strokeOpacity="0.32" strokeWidth="1.1">
            {ORBITS.map((o, i) => (
              <path key={i} d={halfPath(o, true)} />
            ))}
          </g>

          <g ref={frontRef}>
            {nodes.map((n, k) => (
              <g key={n.label} ref={(el) => { nodeRefs.current[k] = el; }}>
                <line x1="0" y1="0" x2="0" y2="-14" stroke="#0A1C3D" strokeOpacity="0.35" />
                <rect
                  x={-n.w / 2}
                  y={-40}
                  width={n.w}
                  height={26}
                  rx={13}
                  fill={n.platform ? "#0A1C3D" : "#FFFFFF"}
                  stroke={n.platform ? "#0A1C3D" : "#DCE3EC"}
                />
                <g transform={`translate(${-n.w / 2 + 9} -35)`}>
                  <Glyph icon={n.icon} color={n.platform ? "#F26A1B" : "#4F5D75"} />
                </g>
                <text
                  x={-n.w / 2 + 31}
                  y="-22.5"
                  fontSize="12.5"
                  fill={n.platform ? "#FFFFFF" : "#0A1C3D"}
                  style={{ fontStretch: "110%", fontWeight: n.platform ? 600 : 500 }}
                >
                  {n.label}
                </text>
                <circle r={n.platform ? 5 : 4.5} fill={n.platform ? "#F26A1B" : "#0A1C3D"} />
                <circle r="9" fill="none" stroke={n.platform ? "#F26A1B" : "#0A1C3D"} strokeOpacity="0.25" />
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
