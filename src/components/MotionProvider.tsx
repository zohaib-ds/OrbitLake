"use client";

import { MotionConfig } from "motion/react";

/** If a visitor's device asks for reduced motion, movement animations are skipped site-wide. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
