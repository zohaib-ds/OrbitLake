"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { certifications, hero, site } from "@/content/site";
import OrbitInstrument from "./OrbitInstrument";
import Magnetic from "../Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

const checks = ["New invoices loaded", "Duplicates removed", "Totals match the ERP", "Dashboard refreshed"];

function StatusCard() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) {
      setStep(checks.length);
      return;
    }
    const id = setInterval(() => setStep((s) => (s >= checks.length + 1 ? 0 : s + 1)), 1100);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <motion.div
      className="w-[260px] rounded-2xl border border-rule bg-white/90 p-4 shadow-[0_24px_60px_-28px_rgba(10,28,61,.35)] backdrop-blur"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.9, ease }}
      aria-hidden
    >
      <div className="flex items-center justify-between">
        <span className="wide text-[0.8rem] font-semibold">Nightly refresh</span>
        <span className="flex items-center gap-1.5 text-[0.72rem] text-slate">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-orange" />
          Running
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {checks.map((c, i) => {
          const done = step > i;
          return (
            <li key={c} className="flex items-center gap-2.5 text-[0.8rem]">
              <span className={`relative flex h-4 w-4 items-center justify-center rounded-full border transition-colors duration-500 ${done ? "border-orange bg-orange" : "border-rule"}`}>
                <AnimatePresence>
                  {done && (
                    <motion.svg key="tick" viewBox="0 0 12 12" className="h-2.5 w-2.5" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <motion.path d="M2.5 6.2l2.2 2.2 4.8-5" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </span>
              <span className={done ? "text-navy" : "text-slate/70"}>{c}</span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-mist">
        <motion.div className="h-full rounded-full bg-navy" animate={{ width: `${(Math.min(step, checks.length) / checks.length) * 100}%` }} transition={{ duration: 0.6, ease }} />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const width = useMotionValue(66);
  const fontStretch = useTransform(width, (v) => `${v}%`);
  useEffect(() => {
    if (reduce) {
      width.set(125);
      return;
    }
    const c = animate(width, 125, { duration: 2, delay: 0.2, ease });
    return () => c.stop();
  }, [reduce, width]);

  const book = site.bookingUrl || "#contact";

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="chart-grid absolute inset-0 -z-10"
        style={{ maskImage: "radial-gradient(ellipse 80% 70% at 65% 45%, black 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 65% 45%, black 20%, transparent 75%)" }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1320px] flex-col px-5 pb-10 pt-32 md:px-8 lg:pt-40">
        <motion.div style={{ y: textY }} className="relative z-10 max-w-[48rem]">
          <motion.h1 className="display text-[clamp(2.6rem,6.4vw,6.1rem)]" style={{ fontStretch }}>
            {hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1 + i * 0.12, duration: 1.15, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="measure mt-8 text-[1.08rem] leading-relaxed text-slate md:text-[1.15rem]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease }}
          >
            {hero.intro}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.9, ease }}
          >
            <Magnetic href={book} external={!!site.bookingUrl}>
              {hero.primaryCta}
            </Magnetic>
            <Magnetic href="#services" variant="outline">
              {hero.secondaryCta}
            </Magnetic>
          </motion.div>
        </motion.div>

        <div className="relative -mx-[50%] mt-2 aspect-[860/500] sm:-mx-[30%] lg:absolute lg:right-[-13%] lg:top-[58%] lg:mx-0 lg:mt-0 lg:w-[66%] lg:-translate-y-1/2">
          <motion.div className="h-full w-full" style={{ y: orbitY, scale: orbitScale, rotate: orbitRotate, opacity: orbitOpacity }}>
            <motion.div
              className="h-full w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.3, ease }}
            >
              <OrbitInstrument sources={hero.orbitSources} />
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute right-[2%] top-[15%] z-10 hidden xl:block">
          <StatusCard />
        </div>

        <motion.div
          className="relative z-10 mt-auto border-t border-rule pt-5 lg:mt-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
            <p className="text-[0.82rem] text-slate">Microsoft Certified</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {certifications.map((c) => (
                <li key={c.code} className="flex items-center gap-2.5 text-[0.88rem]">
                  <span className="rounded-md bg-navy px-1.5 py-0.5 text-[0.7rem] font-semibold text-white wide">{c.code}</span>
                  <span>{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
