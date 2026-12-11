"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useTransform } from "motion/react";

/**
 * Shared building blocks for the example product screens.
 * Every screen is laid out on a fixed 1280 × 800 canvas and scaled with CSS zoom,
 * which keeps text sharp (a transform scale makes small text blurry).
 */
export const W = 1280;
export const H = 800;
export const BAR = 44; // app bar
export const RIBBON = 40; // ribbon / toolbar
export const BODY = BAR + RIBBON;

export const G = {
  text: "#1F2328",
  sub: "#59636E",
  faint: "#8C959F",
  border: "#D1D9E0",
  line: "#E8ECF0",
  bg: "#F6F8FA",
  panel: "#FFFFFF",
  blue: "#0969DA",
  blueBg: "#DDF4FF",
  green: "#1A7F37",
  greenBg: "#DAFBE1",
  red: "#CF222E",
  redBg: "#FFEBE9",
  amber: "#9A6700",
  amberBg: "#FFF8C5",
  navy: "#0A1C3D",
  orange: "#F26A1B",
  orangeBg: "#FFE8DA",
  bronze: "#B87333",
  silver: "#8C9BB0",
  gold: "#C9A227",
};

export function useSeg(p: MotionValue<number>, a: number, b: number) {
  const lo = Math.max(0, Math.min(0.998, a));
  return useTransform(p, [lo, Math.max(b, lo + 0.001)], [0, 1], { clamp: true });
}

/** 1 once the progress has passed `at`, otherwise 0. */
export function useOn(p: MotionValue<number>, at: number) {
  return useTransform(p, (v) => (v >= at ? 1 : 0));
}

export function Fit({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [z, setZ] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setZ(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${W} / ${H}` }}>
      {z > 0 && (
        <div className="ui-screen absolute left-0 top-0" style={{ width: W, height: H, zoom: z }}>
          {children}
        </div>
      )}
    </div>
  );
}

/** Zooms the screen toward one point as the reader scrolls. */
export function Camera({ p, from, to, zoom, fx, fy, children }: { p: MotionValue<number>; from: number; to: number; zoom: number; fx: number; fy: number; children: React.ReactNode }) {
  const scale = useTransform(p, [from, to], [1, zoom], { clamp: true });
  const ref = useRef<HTMLDivElement>(null);
  // While the zoom is moving, let the graphics card scale the screen (smooth, no redraw each frame).
  // A moment after it stops, hand it back so the text is redrawn sharp at the new size.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const off = scale.on("change", () => {
      const el = ref.current;
      if (!el) return;
      el.style.willChange = "transform";
      clearTimeout(t);
      t = setTimeout(() => {
        el.style.willChange = "auto";
      }, 160);
    });
    return () => {
      off();
      clearTimeout(t);
    };
  }, [scale]);
  return (
    <motion.div ref={ref} className="absolute inset-0" style={{ scale, transformOrigin: `${fx}px ${fy}px` }}>
      {children}
    </motion.div>
  );
}

export function Num({ p, a, b, to, fmt, from = 0 }: { p: MotionValue<number>; a: number; b: number; to: number; fmt: (n: number) => string; from?: number }) {
  const s = useSeg(p, a, b);
  const t = useTransform(s, (v) => fmt(from + (to - from) * v));
  return <motion.span className="tabular-nums">{t}</motion.span>;
}

export function Typed({ p, a, b, text, caret }: { p: MotionValue<number>; a: number; b: number; text: string; caret?: boolean }) {
  const t = useTransform(p, (x) => {
    const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
    const n = Math.round(text.length * k);
    return text.slice(0, n) + (caret && k > 0 && k < 1 ? "▍" : "");
  });
  return <motion.span>{t}</motion.span>;
}

export const int = (n: number) => Math.round(n).toLocaleString("en-US");
export const money = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const dur = (sec: number) => `${Math.floor(sec / 60)}m ${String(Math.round(sec % 60)).padStart(2, "0")}s`;

/* ── icons (simple, generic) ── */
const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const Icon = {
  search: <path d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM14 14l-3.5-3.5" {...ic} />,
  bell: <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11zM6.5 14a1.5 1.5 0 0 0 3 0" {...ic} />,
  gear: <path d="M8 10.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" {...ic} />,
  play: <path d="M5 3.5v9l7-4.5-7-4.5z" {...ic} />,
  save: <path d="M3 2.5h8l2.5 2.5v8.5h-10.5zM5 2.5v3.5h5V2.5M5 13.5v-4h6v4" {...ic} />,
  check: <path d="M3 8.5l3 3 7-7" {...ic} />,
  clock: <path d="M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 4.5V8l2.5 1.5" {...ic} />,
  table: <path d="M2 3h12v10H2zM2 6.5h12M2 10h12M6 3v10" {...ic} />,
  folder: <path d="M2 4.5h4l1.5 1.5H14v7H2z" {...ic} />,
  chev: <path d="M6 4l4 4-4 4" {...ic} />,
  chevDown: <path d="M4 6l4 4 4-4" {...ic} />,
  filter: <path d="M2 3h12l-4.5 5.5V13l-3-1.5V8.5z" {...ic} />,
  code: <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5" {...ic} />,
  copy: <path d="M5 5h8v8H5zM3 11V3h8" {...ic} />,
  loop: <path d="M3 8a5 5 0 0 1 9-3M13 8a5 5 0 0 1-9 3M12 2v3h-3M4 14v-3h3" {...ic} />,
  branch: <path d="M4 2v12M4 8h4a4 4 0 0 0 4-4V2" {...ic} />,
  refresh: <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5V5h-2.5" {...ic} />,
  db: <path d="M3 4c0-1.1 2.2-2 5-2s5 .9 5 2-2.2 2-5 2-5-.9-5-2zM3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" {...ic} />,
  share: <path d="M11 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM11 14.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6.8 7l2.4-1.5M6.8 9l2.4 1.5" {...ic} />,
  spark: <path d="M8 1.5v13M1.5 8h13M3.5 3.5l9 9M12.5 3.5l-9 9" {...ic} />,
  lock: <path d="M4 7h8v6.5H4zM5.5 7V5a2.5 2.5 0 0 1 5 0v2" {...ic} />,
  shield: <path d="M8 1.5l5 2v4c0 3-2.2 5.5-5 6.5-2.8-1-5-3.5-5-6.5v-4z" {...ic} />,
  chart: <path d="M2 14h12M4 14V9M8 14V5M12 14V2.5" {...ic} />,
  sparkle: <path d="M8 2l1.4 3.6L13 7l-3.6 1.4L8 12l-1.4-3.6L3 7l3.6-1.4z" {...ic} />,
  key: <path d="M5.5 10.5a3 3 0 1 1 2.1-.9L13 15M10.5 12.5l1.5-1.5" {...ic} />,
  dots: <path d="M4 8h.01M8 8h.01M12 8h.01" {...ic} strokeWidth={2.6} />,
};

export function I({ name, size = 14, color }: { name: keyof typeof Icon; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ color: color ?? "currentColor", flexShrink: 0 }} aria-hidden>
      {Icon[name]}
    </svg>
  );
}

/* ── status icons ── */
function Spin({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="animate-spin" aria-hidden>
      <circle cx="8" cy="8" r="6" fill="none" stroke={G.line} strokeWidth="2" />
      <path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke={G.blue} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function Ok({ size = 14, color = G.green }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="8" fill={color} />
      <path d="M4.6 8.2l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Queued({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="6.5" fill="none" stroke={G.faint} strokeWidth="1.5" strokeDasharray="2.5 2" />
    </svg>
  );
}

/** Queued until `s`, running until `e`, then done. */
export function Stat({ p, s, e, size = 14, done = "ok" }: { p: MotionValue<number>; s: number; e: number; size?: number; done?: "ok" | "warn" | "skip" }) {
  const q = useTransform(p, (v) => (v < s ? "block" : "none"));
  const r = useTransform(p, (v) => (v >= s && v < e ? "block" : "none"));
  const d = useTransform(p, (v) => (v >= e ? "block" : "none"));
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <motion.span className="absolute inset-0" style={{ display: q }}>
        <Queued size={size} />
      </motion.span>
      <motion.span className="absolute inset-0" style={{ display: r }}>
        <Spin size={size} />
      </motion.span>
      <motion.span className="absolute inset-0" style={{ display: d }}>
        {done === "ok" && <Ok size={size} />}
        {done === "warn" && <Ok size={size} color="#BF8700" />}
        {done === "skip" && (
          <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
            <circle cx="8" cy="8" r="7" fill={G.line} />
            <path d="M5 8h6" stroke={G.sub} strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        )}
      </motion.span>
    </span>
  );
}

/** A status word that changes with the progress (Queued → In progress → Succeeded). */
export function StatText({ p, s, e, done = "Succeeded", doneColor = G.green, doneBg = G.greenBg }: { p: MotionValue<number>; s: number; e: number; done?: string; doneColor?: string; doneBg?: string }) {
  const q = useTransform(p, (v) => (v < s ? 1 : 0));
  const r = useTransform(p, (v) => (v >= s && v < e ? 1 : 0));
  const d = useTransform(p, (v) => (v >= e ? 1 : 0));
  const pill = "absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-[1px] text-[11.5px] font-medium";
  return (
    <span className="relative inline-block h-5 w-[92px]">
      <motion.span className={pill} style={{ opacity: q, background: G.bg, color: G.sub }}>Queued</motion.span>
      <motion.span className={pill} style={{ opacity: r, background: G.blueBg, color: G.blue }}>In progress</motion.span>
      <motion.span className={pill} style={{ opacity: d, background: doneBg, color: doneColor }}>{done}</motion.span>
    </span>
  );
}

/** The application window: top bar, ribbon with tabs and actions, then the body. */
export function AppFrame({ app, crumbs, tabs, active, actions, children }: { app: string; crumbs: string[]; tabs: string[]; active: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[12.5px]">
      <div className="flex shrink-0 items-center justify-between px-3" style={{ height: BAR, background: G.navy, color: "#fff" }}>
        <div className="flex items-center gap-2.5">
          <span className="grid h-6 w-6 grid-cols-2 gap-[2px] rounded-md p-[5px]" style={{ background: "rgba(255,255,255,.12)" }}>
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="rounded-[1px]" style={{ background: k === 3 ? G.orange : "#fff" }} />
            ))}
          </span>
          <span className="font-semibold">{app}</span>
          {crumbs.map((c, i) => (
            <span key={c} className="flex items-center gap-2.5" style={{ color: i === crumbs.length - 1 ? "#fff" : "rgba(255,255,255,.7)" }}>
              <span style={{ color: "rgba(255,255,255,.35)" }}>/</span>
              {c}
            </span>
          ))}
        </div>
        <div className="flex h-7 w-[300px] items-center gap-2 rounded-md px-2.5" style={{ background: "rgba(255,255,255,.1)", color: "rgba(255,255,255,.6)" }}>
          <I name="search" size={13} /> Search
        </div>
        <div className="flex items-center gap-3.5" style={{ color: "rgba(255,255,255,.75)" }}>
          <I name="bell" />
          <I name="gear" />
          <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10.5px] font-semibold" style={{ background: G.orange, color: "#fff" }}>OL</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between border-b px-3" style={{ height: RIBBON, borderColor: G.border, background: G.panel }}>
        <div className="flex h-full items-end gap-5">
          {tabs.map((t) => (
            <span key={t} className="pb-2.5 font-medium" style={t === active ? { color: G.text, boxShadow: `inset 0 -2px 0 ${G.orange}` } : { color: G.sub }}>
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1.5">{actions}</div>
      </div>
      <div className="relative min-h-0 flex-1" style={{ background: G.bg }}>
        {children}
      </div>
    </div>
  );
}

export function Btn({ icon, children, primary }: { icon?: keyof typeof Icon; children: React.ReactNode; primary?: boolean }) {
  return (
    <span
      className="flex h-[26px] items-center gap-1.5 rounded-md border px-2.5 text-[12px] font-medium"
      style={primary ? { background: G.navy, borderColor: G.navy, color: "#fff" } : { borderColor: G.border, color: G.text, background: "#fff" }}
    >
      {icon && <I name={icon} size={12} />}
      {children}
    </span>
  );
}

export function Panel({ x, y, w, h, title, sub, right, children, className = "" }: { x: number; y: number; w: number; h: number; title?: string; sub?: string; right?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={`absolute overflow-hidden rounded-lg border bg-white ${className}`} style={{ left: x, top: y, width: w, height: h, borderColor: G.border }}>
      {title && (
        <div className="flex items-start justify-between px-3.5 pt-2.5">
          <div>
            <div className="text-[12.5px] font-semibold">{title}</div>
            {sub && <div className="text-[11px]" style={{ color: G.sub }}>{sub}</div>}
          </div>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function Tag({ children, tone = "gray" }: { children: React.ReactNode; tone?: "gray" | "blue" | "green" | "red" | "amber" | "orange" | "navy" }) {
  const t = {
    gray: [G.bg, G.sub],
    blue: [G.blueBg, G.blue],
    green: [G.greenBg, G.green],
    red: [G.redBg, G.red],
    amber: [G.amberBg, G.amber],
    orange: [G.orangeBg, "#B4470B"],
    navy: [G.navy, "#fff"],
  }[tone];
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-[1px] text-[11px] font-medium" style={{ background: t[0], color: t[1] }}>
      {children}
    </span>
  );
}

/** Fades and lifts children in once progress passes `at`. */
export function Appear({ p, at, span = 0.04, children, className = "", style }: { p: MotionValue<number>; at: number; span?: number; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const s = useSeg(p, at, at + span);
  const y = useTransform(s, [0, 1], [6, 0]);
  return (
    <motion.div className={className} style={{ ...style, opacity: s, y }}>
      {children}
    </motion.div>
  );
}
