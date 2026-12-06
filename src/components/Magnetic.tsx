"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  external?: boolean;
};

/**
 * A button that leans toward the pointer, with an orange fill that rises from
 * where the pointer entered.
 */
export default function Magnetic({ href, children, variant = "solid", className = "", external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18 });
  const y = useSpring(my, { stiffness: 220, damping: 18 });
  const fx = useMotionValue(50);
  const fy = useMotionValue(50);
  const left = useTransform(fx, (v) => `${v}%`);
  const top = useTransform(fy, (v) => `${v}%`);

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const onEnter = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    fx.set(((e.clientX - r.left) / r.width) * 100);
    fy.set(((e.clientY - r.top) / r.height) * 100);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-[0.95rem] font-medium wide transition-colors duration-300";
  const styles = {
    solid: "bg-navy text-white",
    outline: "border border-navy/25 text-navy hover:text-white",
    light: "bg-white text-navy hover:text-white",
  }[variant];

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      style={{ x, y }}
      className={`${base} ${styles} ${className}`}
    >
      <motion.span
        aria-hidden
        className="absolute h-[260%] w-[160%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-orange transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100"
        style={{ left, top }}
      />
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}
