"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { architectures, type ArchNode, type Architecture as Arch } from "@/content/site";
import Stretch from "../Stretch";

const ease = [0.22, 1, 0.36, 1] as const;
const NODE_W = 150;
const NODE_H = 58;
const RAIL_H = 48;

const medal: Record<string, string> = { bronze: "#C8834B", silver: "#9AA7BA", gold: "#E0AD3A" };

function box(n: ArchNode) {
  const w = n.w ?? NODE_W;
  const h = n.kind === "rail" ? RAIL_H : NODE_H;
  return { x: n.x - w / 2, y: n.y - h / 2, w, h };
}

function edgePath(a: ArchNode, b: ArchNode) {
  const A = box(a);
  const B = box(b);
  if (Math.abs(a.x - b.x) < 10) {
    const x = a.x;
    const y1 = A.y + A.h;
    const y2 = B.y;
    return `M${x} ${y1} L${x} ${y2}`;
  }
  const x1 = A.x + A.w;
  const y1 = a.y;
  const x2 = B.x;
  const y2 = b.y;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

function Diagram({ arch, active, setActive }: { arch: Arch; active: string | null; setActive: (id: string | null) => void }) {
  const byId = Object.fromEntries(arch.nodes.map((n) => [n.id, n]));
  const rails = arch.nodes.filter((n) => n.kind === "rail");
  const layers = arch.nodes.filter((n) => n.kind === "bronze" || n.kind === "silver" || n.kind === "gold");
  const connected = new Set<string>();
  if (active) {
    connected.add(active);
    arch.edges.forEach(([a, b]) => {
      if (a === active) connected.add(b);
      if (b === active) connected.add(a);
    });
  }

  return (
    <svg viewBox="-20 0 1190 440" className="h-auto w-full" role="img" aria-label={`${arch.label} reference architecture`}>
      {/* rail connectors */}
      {rails.map((r) =>
        layers.map((l) => {
          const R = box(r);
          const L = box(l);
          const top = r.y < l.y;
          return (
            <line
              key={r.id + l.id}
              x1={l.x}
              x2={l.x}
              y1={top ? R.y + R.h : R.y}
              y2={top ? L.y : L.y + L.h}
              stroke="#8FB0E3"
              strokeOpacity={active && active !== r.id && active !== l.id ? 0.12 : 0.4}
              className="dash-flow"
            />
          );
        })
      )}

      {/* data edges */}
      {arch.edges.map(([a, b], i) => {
        const d = edgePath(byId[a], byId[b]);
        const lit = !active || (connected.has(a) && connected.has(b));
        return (
          <g key={a + b}>
            <motion.path
              d={d}
              fill="none"
              stroke={lit ? "#8FB0E3" : "#8FB0E3"}
              strokeOpacity={lit ? 0.55 : 0.12}
              strokeWidth="1.4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
            />
            <g opacity={lit ? 1 : 0.15}>
              {[0, 1].map((k) => {
                const begin = `${(i * 0.3 + k * 1.2).toFixed(2)}s`;
                return (
                  <circle key={k} r="3.4" fill="#F26A1B" opacity="0">
                    <set attributeName="opacity" to="1" begin={begin} />
                    <animateMotion dur="2.4s" begin={begin} repeatCount="indefinite" path={d} />
                  </circle>
                );
              })}
            </g>
          </g>
        );
      })}

      {/* nodes */}
      {arch.nodes.map((n, i) => {
        const B = box(n);
        const isActive = active === n.id;
        const dim = active && !connected.has(n.id) && !(n.kind === "rail" && active === n.id);
        const rail = n.kind === "rail";
        const accent = n.kind === "serve" || n.kind === "consume";
        return (
          <motion.g
            key={n.id}
            tabIndex={0}
            role="button"
            aria-label={`${n.label}: ${n.detail}`}
            onPointerEnter={() => setActive(n.id)}
            onFocus={() => setActive(n.id)}
            onClick={() => setActive(n.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(n.id);
              }
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease }}
            style={{ cursor: "pointer", outline: "none" }}
            data-cursor
          >
            <g style={{ opacity: dim ? 0.35 : 1, transition: "opacity .3s ease" }}>
            {isActive && (
              <rect x={B.x - 6} y={B.y - 6} width={B.w + 12} height={B.h + 12} rx="16" fill="none" stroke="#F26A1B" strokeOpacity="0.5" />
            )}
            <rect
              x={B.x}
              y={B.y}
              width={B.w}
              height={B.h}
              rx="11"
              fill={rail ? "rgba(18,40,79,.55)" : "#12284F"}
              stroke={isActive || accent ? "#F26A1B" : "rgba(143,176,227,.35)"}
              strokeDasharray={rail ? "5 5" : undefined}
              strokeWidth={isActive ? 1.6 : 1}
            />
            {n.kind && medal[n.kind] && <rect x={B.x} y={B.y + 10} width="3.5" height={B.h - 20} rx="1.75" fill={medal[n.kind]} />}
            <text x={n.x} y={n.y - (n.sub ? 3 : -5)} textAnchor="middle" fontSize="14.5" fill="#FFFFFF" style={{ fontStretch: "110%", fontWeight: 600 }}>
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x} y={n.y + 15} textAnchor="middle" fontSize="11.5" fill="#8FB0E3">
                {n.sub}
              </text>
            )}
            </g>
          </motion.g>
        );
      })}
    </svg>
  );
}

export default function Architecture() {
  const [archId, setArchId] = useState(architectures[0].id);
  const arch = architectures.find((a) => a.id === archId)!;
  const [active, setActive] = useState<string | null>(null);
  const node = active ? arch.nodes.find((n) => n.id === active) : null;
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !ref.current) return;
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={ref}
      id="architecture"
      data-theme="dark"
      data-pause-offscreen
      onPointerMove={onMove}
      className="relative isolate scroll-mt-0 overflow-hidden bg-navy py-28 text-white md:py-36"
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "30%" }}
    >
      <div aria-hidden className="chart-grid-dark absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(520px circle at var(--mx) var(--my), rgba(143,176,227,.13), transparent 65%)" }}
      />

      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)] lg:col-span-7">Architectures we build</Stretch>
          <p className="measure self-end text-[1.05rem] leading-relaxed text-ice lg:col-span-5">
            Three reference designs. Each project starts from one of them and is redrawn around your own systems, data volumes and budget.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Reference architectures">
          {architectures.map((a) => {
            const selected = a.id === archId;
            return (
              <button
                key={a.id}
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setArchId(a.id);
                  setActive(null);
                }}
                className={`relative rounded-full border px-5 py-2.5 text-[0.92rem] transition-colors duration-300 ${selected ? "border-white text-navy" : "border-white/20 text-white hover:border-white/50"}`}
              >
                {selected && <motion.span layoutId="arch-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                <span className="wide relative">{a.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={arch.id + "-sum"}
            className="mt-6 max-w-[42em] text-ice"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {arch.summary}
          </motion.p>
        </AnimatePresence>

        <div className="-mx-5 mt-10 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0" data-lenis-prevent-horizontal>
          <div className="min-w-[880px] rounded-3xl border border-white/10 bg-navy-2/40 p-4 md:p-8" onMouseLeave={() => setActive(null)}>
            <AnimatePresence mode="wait">
              <motion.div key={arch.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                <Diagram arch={arch} active={active} setActive={setActive} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-3 text-[0.8rem] text-ice/70 md:hidden">Swipe sideways to see the whole diagram.</p>

        <div className="mt-8 grid min-h-[96px] gap-4 border-t border-white/10 pt-6 md:grid-cols-12" aria-live="polite">
          <AnimatePresence mode="wait">
            {node ? (
              <motion.div key={node.id} className="grid gap-4 md:col-span-12 md:grid-cols-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.div className="md:col-span-4" initial={{ x: -12 }} animate={{ x: 0 }} transition={{ duration: 0.4, ease }}>
                  <p className="wide text-[1.25rem] font-semibold">{node.label}</p>
                  {node.sub && <p className="text-[0.9rem] text-ice">{node.sub}</p>}
                </motion.div>
                <motion.p className="leading-relaxed text-white/85 md:col-span-8" initial={{ x: 12 }} animate={{ x: 0 }} transition={{ duration: 0.4, ease }}>
                  {node.detail}
                </motion.p>
              </motion.div>
            ) : (
              <motion.p key="hint" className="text-ice md:col-span-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Point at any step in the diagram, or tap it on a phone, to see what happens there.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
