"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useTransform } from "motion/react";

/** Every example screen is designed on a fixed 1200 × 750 canvas, then scaled to fit its frame. */
export const W = 1200;
export const H = 750;
export const TOP = 48; // app bar height
export const RAIL = 52; // left icon rail width

export const C = {
  navy: "#0A1C3D",
  slate: "#4F5D75",
  rule: "#DCE3EC",
  mist: "#EEF2F7",
  snow: "#FAFBFD",
  orange: "#F26A1B",
  ice: "#8FB0E3",
  green: "#1F9D6B",
  amber: "#E0AD3A",
  bronze: "#C8834B",
  silver: "#9AA7BA",
  gold: "#E0AD3A",
};

/** 0 → 1 between two points of the scroll progress. */
export function useSeg(p: MotionValue<number>, a: number, b: number) {
  const lo = Math.max(0, a);
  return useTransform(p, [lo, Math.max(b, lo + 0.001)], [0, 1], { clamp: true });
}

/** Scales the 1200 × 750 canvas to whatever width the frame has. */
export function Fit({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.6);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}

/** Zooms the whole screen toward one point as the reader scrolls. */
export function Camera({ p, from, to, zoom, fx, fy, children }: { p: MotionValue<number>; from: number; to: number; zoom: number; fx: number; fy: number; children: React.ReactNode }) {
  const scale = useTransform(p, [from, to], [1, zoom], { clamp: true });
  return (
    <motion.div className="absolute inset-0" style={{ scale, transformOrigin: `${fx}px ${fy}px` }}>
      {children}
    </motion.div>
  );
}

/** A count that rises as the reader scrolls. */
export function Count({ p, a, b, to, fmt }: { p: MotionValue<number>; a: number; b: number; to: number; fmt: (n: number) => string }) {
  const v = useTransform(p, [a, b], [0, to], { clamp: true });
  const text = useTransform(v, fmt);
  return <motion.span>{text}</motion.span>;
}

/** Text that types itself out as the reader scrolls. */
export function Typed({ p, a, b, text }: { p: MotionValue<number>; a: number; b: number; text: string }) {
  const t = useTransform(p, (x) => text.slice(0, Math.round(text.length * Math.min(1, Math.max(0, (x - a) / (b - a))))));
  return <motion.span>{t}</motion.span>;
}

export const fmtMoney = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmtInt = (n: number) => Math.round(n).toLocaleString("en-US");

/** The app window: a title bar with breadcrumbs, an icon rail, and the content area. */
export function Chrome({ crumbs, right, children }: { crumbs: string[]; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[15px] text-[#0A1C3D]" style={{ fontStretch: "100%" }}>
      <div className="flex shrink-0 items-center justify-between border-b px-5" style={{ height: TOP, borderColor: C.rule }}>
        <div className="flex items-center gap-2" style={{ color: C.slate }}>
          {crumbs.map((c, i) => (
            <span key={c} className="flex items-center gap-2">
              {i > 0 && <span style={{ color: C.rule }}>/</span>}
              <span style={i === crumbs.length - 1 ? { color: C.navy, fontWeight: 600 } : undefined}>{c}</span>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">{right}</div>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="flex shrink-0 flex-col items-center gap-4 border-r pt-4" style={{ width: RAIL, borderColor: C.rule, background: C.snow }}>
          {[1, 0, 0, 0, 0].map((on, i) => (
            <span key={i} className="h-7 w-7 rounded-lg" style={{ background: on ? C.navy : C.mist }} />
          ))}
        </div>
        <div className="relative min-w-0 flex-1" style={{ background: C.snow }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Check({ size = 18, color = C.green }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r="10" fill={color} />
      <path d="M5.5 10.3l3 3 6-6.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Spinner({ size = 18, color = C.orange }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" className="animate-spin" aria-hidden>
      <circle cx="10" cy="10" r="8" fill="none" stroke={C.rule} strokeWidth="3" />
      <path d="M10 2a8 8 0 0 1 8 8" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Shows a spinner until the progress passes `at`, then a check. */
export function Status({ p, at, size = 18, warn }: { p: MotionValue<number>; at: number; size?: number; warn?: boolean }) {
  const done = useTransform(p, [Math.max(0, at - 0.001), Math.max(at, 0.001)], [0, 1], { clamp: true });
  const running = useTransform(done, (d) => 1 - d);
  return (
    <span className="relative inline-block" style={{ width: size, height: size }}>
      <motion.span className="absolute inset-0" style={{ opacity: running }}>
        <Spinner size={size} />
      </motion.span>
      <motion.span className="absolute inset-0" style={{ opacity: done }}>
        <Check size={size} color={warn ? C.amber : C.green} />
      </motion.span>
    </span>
  );
}
