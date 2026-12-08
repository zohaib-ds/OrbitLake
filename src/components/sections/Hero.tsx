"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { certifications, hero, site } from "@/content/site";
import OrbitInstrument from "./OrbitInstrument";
import Magnetic from "../Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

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

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1320px] flex-col justify-center px-5 pb-10 pt-28 md:px-8 lg:pt-32">
        {/* Text sits in its own row and the orbit in the next, so they can never overlap at any zoom level */}
        <motion.div style={{ y: textY }} className="relative z-10 grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="@container lg:col-span-7">
            <motion.h1 className="display text-[clamp(2.3rem,10.5cqi,3.6rem)] lg:text-[min(8.6cqi,6rem)]" style={{ fontStretch }}>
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
          </div>

          <div className="lg:col-span-5 lg:pb-3">
            <motion.p
              className="max-w-[34em] text-[1.05rem] leading-relaxed text-slate md:text-[1.12rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.9, ease }}
            >
              {hero.intro}
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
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
          </div>
        </motion.div>

        <div className="relative left-1/2 mt-10 w-[170%] -translate-x-1/2 sm:w-[125%] lg:mt-6 lg:w-full lg:max-w-[1120px]">
          <div className="relative aspect-[890/380]">
            <motion.div className="h-full w-full" style={{ y: orbitY, scale: orbitScale, rotate: orbitRotate, opacity: orbitOpacity }}>
              <motion.div
                className="h-full w-full"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, delay: 0.3, ease }}
              >
                <OrbitInstrument rings={hero.orbit} />
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.ul
          className="relative z-10 mt-4 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[0.82rem] text-slate"
          aria-label="How to read the animation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.9 }}
        >
          <li className="flex items-center gap-2.5">
            <span className="h-3.5 w-7 rounded-full bg-navy" />
            Platforms we build on
          </li>
          <li className="flex items-center gap-2.5">
            <span className="h-3.5 w-7 rounded-full border border-rule bg-white" />
            Systems your data comes from
          </li>
          <li className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-orange" />
            Data flowing into one lake
          </li>
        </motion.ul>

        <motion.div
          className="relative z-10 mt-10 border-t border-rule pt-5"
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
