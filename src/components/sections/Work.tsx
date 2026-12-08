"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { work } from "@/content/site";
import Stretch from "../Stretch";
import ImageSlot from "../ImageSlot";

function Item({ item, i, available }: { item: (typeof work)[number]; i: number; available: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(18% 10% 18% 10% round 28px)", "inset(0% 0% 0% 0% round 28px)"]);
  const flip = i % 2 === 1;

  const Wrapper = item.link ? "a" : "div";

  return (
    <article ref={ref} className="grid items-center gap-10 lg:grid-cols-12">
      <motion.div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`} style={{ clipPath: clip }}>
        <Wrapper
          {...(item.link ? { href: item.link, target: "_blank", rel: "noreferrer" } : {})}
          className="group block overflow-hidden rounded-[28px]"
          data-cursor-label={item.link ? "Open" : undefined}
        >
          <motion.div style={{ y }} className="scale-[1.03] transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]">
            <ImageSlot src={item.image} alt={item.title} available={available} className="aspect-[16/11] w-full" sizes="(min-width: 1024px) 58vw, 100vw" />
          </motion.div>
        </Wrapper>
      </motion.div>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="flex items-center gap-2 text-[0.85rem] text-slate">
          <span className={`h-2 w-2 rounded-full ${item.status === "In progress" ? "live-dot bg-orange" : "bg-navy"}`} />
          {item.status}
        </p>
        <h3 className="heading mt-4 text-[clamp(1.7rem,2.8vw,2.6rem)]">{item.title}</h3>
        <p className="mt-5 max-w-[32em] leading-relaxed text-slate">{item.body}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <li key={t} className="rounded-full border border-rule px-3 py-1.5 text-[0.8rem]">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Work({ images }: { images: Record<string, boolean> }) {
  return (
    <section id="work" className="mx-auto max-w-[1320px] scroll-mt-24 px-5 py-28 md:px-8 md:py-36">
      <div className="grid gap-8 lg:grid-cols-12">
        <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)] lg:col-span-7">Recent work</Stretch>
        <p className="measure self-end text-[1.05rem] leading-relaxed text-slate lg:col-span-5">
          One client build in progress and one sample build that shows how we work.
        </p>
      </div>
      <div className="mt-16 space-y-24 md:space-y-32">
        {work.map((w, i) => (
          <Item key={w.title} item={w} i={i} available={images[w.image] ?? false} />
        ))}
      </div>
    </section>
  );
}
