"use client";

import { motion } from "motion/react";
import { principles } from "@/content/site";
import Stretch from "../Stretch";

export default function Principles() {
  return (
    <section className="border-y border-rule bg-white">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)]">How we treat your data</Stretch>
            <p className="measure mt-6 text-[1.05rem] leading-relaxed text-slate">
              Letting someone new near your numbers is a big step. These rules apply to every project, large or small.
            </p>
            <svg viewBox="0 0 240 160" className="mt-12 hidden w-60 lg:block" aria-hidden>
              <ellipse cx="120" cy="96" rx="110" ry="40" fill="none" stroke="#0A1C3D" strokeOpacity=".15" />
              <ellipse cx="120" cy="96" rx="70" ry="25" fill="none" stroke="#0A1C3D" strokeOpacity=".25" />
              <ellipse cx="120" cy="96" rx="34" ry="12" fill="#0A1C3D" />
              <circle r="5" fill="#F26A1B">
                <animateMotion dur="9s" repeatCount="indefinite" path="M230 96 A110 40 0 1 1 10 96 A110 40 0 1 1 230 96" />
              </circle>
              <rect x="104" y="40" width="32" height="26" rx="6" fill="#0A1C3D" />
              <path d="M111 40v-8a9 9 0 0 1 18 0v8" fill="none" stroke="#0A1C3D" strokeWidth="3" />
              <circle cx="120" cy="53" r="3.5" fill="#F26A1B" />
            </svg>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {principles.map((p, i) => (
            <motion.li
              key={p.title}
              className="group relative border-b border-rule py-9 pl-8 first:pt-0 md:pl-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span aria-hidden className="absolute bottom-9 left-0 top-0 w-[3px] origin-top scale-y-[.15] rounded-full bg-rule transition-all duration-500 group-first:top-0 group-hover:scale-y-100 group-hover:bg-orange" />
              <h3 className="stretch-hover heading text-[clamp(1.45rem,2.5vw,2.2rem)] group-hover:[font-stretch:125%]">{p.title}</h3>
              <p className="mt-3 max-w-[32em] leading-relaxed text-slate">{p.body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
