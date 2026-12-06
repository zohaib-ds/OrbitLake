"use client";

import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { problem } from "@/content/site";

const scattered = [
  { label: "ERP export.xlsx", x: -170, y: -175, r: -9 },
  { label: "Sales_final_v3.xlsx", x: 150, y: -140, r: 7 },
  { label: "stock_count.csv", x: 205, y: 15, r: -5 },
  { label: "CRM report", x: -210, y: -5, r: 6 },
  { label: "Bank statement.pdf", x: -130, y: 170, r: -4 },
  { label: "Invoices folder", x: 140, y: 165, r: 9 },
];

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = 0.04 + (i / total) * 0.52;
  const opacity = useTransform(progress, [start, start + 0.06], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

function Chip({ c, i, progress }: { c: (typeof scattered)[number]; i: number; progress: MotionValue<number> }) {
  const s = 0.36 + i * 0.03;
  const x = useTransform(progress, [0, s, 0.78], [c.x * 1.15, c.x, 0]);
  const y = useTransform(progress, [0, s, 0.78], [c.y * 1.15, c.y, 0]);
  const rotate = useTransform(progress, [s, 0.78], [c.r, 0]);
  const scale = useTransform(progress, [0.7, 0.82], [1, 0.4]);
  const opacity = useTransform(progress, [0, 0.08, 0.76, 0.84], [0, 1, 1, 0]);
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-xl border border-rule bg-white px-3.5 py-2.5 text-[0.82rem] shadow-[0_14px_34px_-18px_rgba(10,28,61,.35)]"
      style={{ x, y, rotate, scale, opacity }}
    >
      <span className="h-2 w-2 rounded-[3px] bg-slate/40" />
      {c.label}
    </motion.div>
  );
}

export default function Problem() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = problem.split(" ");

  const lakeScale = useTransform(scrollYProgress, [0.76, 0.9], [0.5, 1]);
  const lakeOpacity = useTransform(scrollYProgress, [0.76, 0.86], [0, 1]);
  const ring = useTransform(scrollYProgress, [0.78, 1], [0.6, 1.6]);
  const ringOpacity = useTransform(scrollYProgress, [0.78, 0.84, 1], [0, 0.6, 0]);

  return (
    <>
    {/* Calm version for people who ask their device for reduced motion */}
    <section className="mx-auto hidden max-w-[1320px] px-5 py-28 motion-reduce:block md:px-8" aria-label="The problem we solve">
      <p className="heading max-w-[24em] text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.2]">{problem}</p>
    </section>
    <section ref={ref} className="relative h-[230vh] motion-reduce:hidden" aria-label="The problem we solve">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 md:px-8 lg:grid-cols-12">
          <p className="heading text-[clamp(1.5rem,2.9vw,2.6rem)] leading-[1.22] lg:col-span-7" style={{ fontStretch: "108%" }}>
            {words.map((w, i) => (
              <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />
            ))}
          </p>

          <div className="relative mx-auto h-[300px] w-full max-w-[460px] scale-[.8] sm:scale-100 lg:col-span-5 lg:h-[460px]" aria-hidden>
            {scattered.map((c, i) => (
              <Chip key={c.label} c={c} i={i} progress={scrollYProgress} />
            ))}
            <motion.div className="absolute left-1/2 top-1/2 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-orange" style={{ scale: ring, opacity: ringOpacity }} />
            <motion.div
              className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl bg-navy px-7 py-5 text-center text-white shadow-[0_30px_60px_-24px_rgba(10,28,61,.6)]"
              style={{ scale: lakeScale, opacity: lakeOpacity }}
            >
              <span className="wide whitespace-nowrap text-[1.05rem] font-semibold">One set of numbers</span>
              <span className="whitespace-nowrap text-[0.8rem] text-ice">Refreshed, reconciled, shared</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
