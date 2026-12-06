"use client";

import { motion } from "motion/react";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  children: React.ReactNode;
  className?: string;
  from?: number;
  to?: number;
  delay?: number;
};

/**
 * Section headings arrive by widening: the type itself stretches from narrow
 * to wide (Archivo's width axis) as it comes into view.
 */
export default function Stretch({ as = "h2", children, className = "", from = 72, to = 118, delay = 0 }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ fontStretch: `${from}%`, opacity: 0, y: 18 }}
      whileInView={{ fontStretch: `${to}%`, opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ fontStretch: `${to}%` }}
    >
      {children}
    </Tag>
  );
}
