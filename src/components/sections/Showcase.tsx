"use client";

import { createRef, useMemo, type RefObject } from "react";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { showcase } from "@/content/site";
import Stretch from "../Stretch";
import { Fit } from "../showcase/ui";
import { PipelineScreen } from "../showcase/PipelineScreen";
import { NotebookScreen } from "../showcase/NotebookScreen";
import { LineageScreen } from "../showcase/LineageScreen";
import { ReportScreen } from "../showcase/ReportScreen";
import { ModelScreen } from "../showcase/ModelScreen";
import { HealthScreen } from "../showcase/HealthScreen";

type Item = (typeof showcase.items)[number];

const screens: Record<string, (props: { p: MotionValue<number> }) => React.ReactNode> = {
  pipelines: PipelineScreen,
  notebook: NotebookScreen,
  lineage: LineageScreen,
  report: ReportScreen,
  model: ModelScreen,
  health: HealthScreen,
};

/**
 * One card. It sticks near the top of the screen while you scroll.
 * - While it is pinned, the scroll drives the screen inside it: the pipeline runs,
 *   numbers count up, and the view zooms into the interesting part.
 * - When the next card slides up over it, it tilts back, shrinks a little and dims.
 */
function Card({ item, i, total, selfRef, nextRef, dwellRef }: { item: Item; i: number; total: number; selfRef: RefObject<HTMLDivElement | null>; nextRef: RefObject<HTMLDivElement | null>; dwellRef: RefObject<HTMLDivElement | null> }) {
  const last = i === total - 1;
  const { scrollYProgress: enter } = useScroll({ target: selfRef, offset: ["start end", "start start"] });
  const { scrollYProgress: exit } = useScroll({ target: nextRef, offset: ["start end", "start start"] });
  const { scrollYProgress: dwell } = useScroll({ target: dwellRef, offset: ["start end", "end end"] });

  const scale = useTransform(exit, [0, 1], [1, last ? 1 : 0.92]);
  const y = useTransform(exit, [0, 1], [0, last ? 0 : -28]);
  const rotEnter = useTransform(enter, [0, 1], [1.2, 0]);
  const rotExit = useTransform(exit, [0, 1], [0, last ? 0 : -0.8]);
  const rotate = useTransform([rotEnter, rotExit], ([a, b]: number[]) => a + b);
  const shade = useTransform(exit, [0, 1], [0, last ? 0 : 0.38]);
  const screenY = useTransform(enter, [0, 1], [80, 0]);

  const Screen = screens[item.id];

  return (
    <>
      <div ref={selfRef} className="sticky top-[4vh] h-[92vh] px-3 md:px-6" style={{ zIndex: i + 1 }}>
        <motion.article
          className="relative mx-auto h-full max-w-[1500px] overflow-hidden rounded-[32px] border border-rule bg-mist shadow-[0_-24px_60px_-34px_rgba(10,28,61,.45)]"
          style={{ scale, y, rotate, transformOrigin: "50% 0%" }}
          aria-labelledby={`showcase-${item.id}`}
        >
          <div className="relative z-10 flex h-full flex-col p-6 md:p-10 lg:w-[31%] lg:p-12">
            <ul className="flex flex-wrap gap-2" aria-label="Tools">
              {item.tags.map((t) => (
                <li key={t} className="rounded-full border border-rule bg-white px-3 py-1 text-[0.78rem] text-slate">
                  {t}
                </li>
              ))}
            </ul>
            <h3 id={`showcase-${item.id}`} className="heading mt-5 text-[clamp(1.7rem,2.7vw,2.7rem)] [text-wrap:balance]">
              {item.title}
            </h3>
            <p className="mt-4 max-w-[30em] leading-relaxed text-slate">{item.body}</p>
            <ul className="mt-6 hidden space-y-3 md:block">
              {item.points.map((pt) => (
                <li key={pt} className="flex items-center gap-3 text-[0.98rem]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange">
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                      <path d="M2.5 6.2l2.2 2.2 4.8-5" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <ol className="mt-auto hidden flex-wrap gap-x-4 gap-y-1 pt-8 text-[0.82rem] lg:flex" aria-label="Sections">
              {showcase.items.map((it, k) => (
                <li key={it.id} className={k === i ? "font-semibold text-navy" : "text-slate/45"}>
                  {it.label}
                </li>
              ))}
            </ol>
          </div>

          <div className="absolute left-[5%] top-[47%] w-[175%] sm:top-[44%] sm:w-[120%] md:left-[8%] lg:left-[33.5%] lg:top-1/2 lg:w-[63.5%] lg:-translate-y-1/2">
            <motion.div style={{ y: screenY }}>
              <div className="overflow-hidden rounded-xl border border-[#D1D9E0] bg-white shadow-[0_1px_0_rgba(255,255,255,.6)_inset,0_50px_90px_-45px_rgba(10,28,61,.55),0_12px_24px_-16px_rgba(10,28,61,.25)]">
                <Fit>
                  <Screen p={dwell} />
                </Fit>
              </div>
            </motion.div>
          </div>

          <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-navy" style={{ opacity: shade }} />
        </motion.article>
      </div>
      <div ref={dwellRef} aria-hidden className={last ? "h-[55vh]" : "h-[65vh]"} />
    </>
  );
}

export default function Showcase() {
  const items = showcase.items;
  const refs = useMemo(
    () => items.map(() => ({ self: createRef<HTMLDivElement>(), dwell: createRef<HTMLDivElement>() })),
    [items]
  );

  return (
    <section id="what-we-build" aria-label={showcase.heading} className="relative">
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 pb-12 pt-24 md:px-8 md:pt-32 lg:grid-cols-12">
        <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)] lg:col-span-7">{showcase.heading}</Stretch>
        <p className="measure self-end text-[1.05rem] leading-relaxed text-slate lg:col-span-5">{showcase.intro}</p>
      </div>
      <div className="relative">
        {items.map((item, i) => (
          <Card
            key={item.id}
            item={item}
            i={i}
            total={items.length}
            selfRef={refs[i].self}
            nextRef={i < items.length - 1 ? refs[i + 1].self : refs[i].dwell}
            dwellRef={refs[i].dwell}
          />
        ))}
      </div>
    </section>
  );
}
