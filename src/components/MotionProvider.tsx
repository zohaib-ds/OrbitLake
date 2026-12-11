"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";

/**
 * - If a visitor's device asks for reduced motion, movement animations are skipped site-wide.
 * - Blocks marked data-pause-offscreen stop their looping animations while they are off screen,
 *   so they don't slow down scrolling elsewhere on the page.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).toggleAttribute("data-offscreen", !e.isIntersecting);
    });
    document.querySelectorAll("[data-pause-offscreen]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
