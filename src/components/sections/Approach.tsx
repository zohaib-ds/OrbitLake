"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { approach } from "@/content/site";
import Stretch from "../Stretch";

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)");
    const set = () => setWide(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return wide;
}

function Intro() {
  return (
    <div className="max-w-[26rem]">
      <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)]">How a project runs</Stretch>
      <p className="mt-6 text-[1.05rem] leading-relaxed text-slate">
        The same six steps every time, so you always know what happens next and what it costs.
      </p>
    </div>
  );
}

/** Desktop: the steps slide sideways while you scroll down. Mobile: a simple vertical list. */
export default function Approach() {
  const wide = useWide();
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const fill = useTransform(scrollYProgress, [0, 1], [0.02, 1]);

  useEffect(() => {
    if (!wide) return;
    const measure = () => {
      const el = trackRef.current;
      if (el) setDist(Math.max(0, el.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [wide]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(approach.length - 1, Math.max(0, Math.floor(p * approach.length * 0.999 + 0.15))));
  });

  if (!wide) {
    return (
      <section id="approach" ref={ref} className="mx-auto max-w-[1320px] scroll-mt-24 px-5 py-28 md:px-8">
        <Intro />
        <ol className="relative mt-14 space-y-10 border-l border-rule pl-8">
          {approach.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.6 }}
            >
              <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-snow bg-orange" />
              <p className="text-[0.85rem] text-slate">Step {i + 1}</p>
              <h3 className="heading mt-1 text-[1.8rem]">{s.title}</h3>
              <p className="mt-2 max-w-[30em] leading-relaxed text-slate">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section id="approach" ref={ref} className="relative" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} className="flex w-max items-stretch pl-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))] pr-[10vw]" style={{ x }}>
          <div className="flex w-[34vw] max-w-[520px] shrink-0 items-start pr-16 pt-10">
            <Intro />
          </div>

          <ol className="relative flex">
            <div aria-hidden className="absolute left-0 right-0 top-0 h-px bg-rule" />
            <motion.div aria-hidden className="absolute left-0 right-0 top-0 h-[2px] origin-left bg-orange" style={{ scaleX: fill }} />
            {approach.map((s, i) => {
              const on = i <= active;
              return (
                <li key={s.title} className="relative flex h-[56vh] min-h-[380px] w-[min(400px,30vw)] shrink-0 flex-col border-r border-rule px-9 pt-12">
                  <motion.span
                    aria-hidden
                    className="absolute -top-[7px] left-9 h-3.5 w-3.5 rounded-full border-2"
                    animate={{ backgroundColor: on ? "#F26A1B" : "#FAFBFD", borderColor: on ? "#F26A1B" : "#DCE3EC", scale: i === active ? 1.35 : 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.span
                    className="display text-[clamp(4rem,8vw,7.5rem)]"
                    animate={{ color: i === active ? "#F26A1B" : on ? "#0A1C3D" : "#DCE3EC" }}
                    transition={{ duration: 0.5 }}
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <h3 className="heading mt-auto text-[clamp(1.6rem,2.4vw,2.3rem)]">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mb-10 mt-3 max-w-[26em] leading-relaxed text-slate">{s.body}</p>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
