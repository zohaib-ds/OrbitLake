"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A small orbiting cursor: an orange dot with a ring that trails behind it.
 * The ring grows over anything clickable. Desktop only (mouse/trackpad).
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [onDark, setOnDark] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const t = e.target as HTMLElement;
      const interactive = t.closest("a, button, [role='button'], summary, label, [data-cursor]");
      setHovering(!!interactive);
      const labelled = t.closest("[data-cursor-label]") as HTMLElement | null;
      setLabel(labelled?.dataset.cursorLabel ?? "");
      setOnDark(!!t.closest("[data-theme='dark']"));
    };
    const leave = () => setHidden(true);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = label ? 84 : hovering ? 52 : 30;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: hidden ? 0 : 1 }}>
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border"
        style={{
          x: rx,
          y: ry,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: onDark ? "rgba(143,176,227,.7)" : "rgba(10,28,61,.45)",
          backgroundColor: label ? "#F26A1B" : hovering ? "rgba(242,106,27,.08)" : "transparent",
        }}
        animate={{ width: ringSize, height: ringSize }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {label && <span className="wide text-[11px] font-medium text-white">{label}</span>}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-orange"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 0 : 1 }}
      />
    </div>
  );
}
