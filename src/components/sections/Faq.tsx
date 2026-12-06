"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs } from "@/content/site";
import Stretch from "../Stretch";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-[1320px] scroll-mt-24 gap-12 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)]">Questions people ask first</Stretch>
      </div>
      <ul className="border-t border-rule lg:col-span-7">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q} className="border-b border-rule">
              <button
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="wide text-[1.12rem] font-medium transition-colors group-hover:text-orange-deep">{f.q}</span>
                <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${isOpen ? "border-orange bg-orange" : "border-rule group-hover:border-navy/40"}`}>
                  <span className={`absolute h-[1.5px] w-3.5 ${isOpen ? "bg-white" : "bg-navy"}`} />
                  <motion.span className={`absolute h-3.5 w-[1.5px] ${isOpen ? "bg-white" : "bg-navy"}`} animate={{ scaleY: isOpen ? 0 : 1 }} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[36em] pb-7 leading-relaxed text-slate">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
