"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { tracks } from "@/content/site";
import Stretch from "../Stretch";
import { VisualBody, visualCaption } from "./ServiceVisual";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const [trackId, setTrackId] = useState(tracks[0].id);
  const track = tracks.find((t) => t.id === trackId)!;
  const [open, setOpen] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const active = track.services[hover ?? open] ?? track.services[0];

  const switchTrack = (id: string) => {
    setTrackId(id);
    setOpen(0);
    setHover(null);
  };

  return (
    <section id="services" className="relative mx-auto max-w-[1320px] scroll-mt-24 px-5 py-28 md:px-8 md:py-36">
      <div className="grid gap-8 lg:grid-cols-12">
        <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)] lg:col-span-7">Services sized to where you are</Stretch>
        <p className="measure self-end text-[1.05rem] leading-relaxed text-slate lg:col-span-5">
          Start with one dashboard, or bring us in to design the whole platform. Every engagement has a written scope and a fixed price before work begins.
        </p>
      </div>

      <div className="mt-14 flex flex-wrap gap-2" role="tablist" aria-label="Service tracks">
        {tracks.map((t) => {
          const selected = t.id === trackId;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              onClick={() => switchTrack(t.id)}
              className={`relative rounded-full border px-5 py-2.5 text-[0.92rem] transition-colors duration-300 ${selected ? "border-navy text-white" : "border-rule text-navy hover:border-navy/40"}`}
            >
              {selected && <motion.span layoutId="track-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              <span className="wide relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={track.id + "-aud"}
          className="mt-6 max-w-[40em] text-[1rem] text-slate"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
        >
          {track.audience}
        </motion.p>
      </AnimatePresence>

      <div className="mt-10 grid gap-10 lg:grid-cols-12" id={`panel-${track.id}`} role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.ul
            key={track.id}
            className="border-t border-rule lg:col-span-7"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{ show: { transition: { staggerChildren: 0.06 } }, exit: { opacity: 0, transition: { duration: 0.2 } } }}
            onPointerLeave={() => setHover(null)}
          >
            {track.services.map((s, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={s.title}
                  className="group relative border-b border-rule"
                  variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
                  onPointerEnter={() => setHover(i)}
                >
                  <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-mist transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
                  <button
                    className="relative flex w-full items-center gap-4 py-6 text-left md:px-4"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${isOpen ? "bg-orange" : "bg-rule group-hover:bg-orange"}`} />
                    <span className="heading flex-1 text-[clamp(1.2rem,2vw,1.6rem)] transition-transform duration-500 group-hover:translate-x-1.5" style={{ fontStretch: "110%" }}>
                      {s.title}
                    </span>
                    <span className="hidden text-[0.82rem] text-slate sm:block">{s.length}</span>
                    <motion.span className="relative h-4 w-4 shrink-0" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease }}>
                      <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-navy" />
                      <span className="absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 bg-navy" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="relative overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                      >
                        <div className="pb-7 pl-6 md:px-10">
                          <p className="max-w-[36em] leading-relaxed text-slate">{s.summary}</p>
                          <ul className="mt-5 flex flex-wrap gap-2" aria-label="What you get">
                            {s.deliverables.map((d) => (
                              <li key={d} className="rounded-full border border-rule bg-white px-3 py-1.5 text-[0.82rem]">
                                {d}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-4 text-[0.82rem] text-slate sm:hidden">{s.length}</p>
                          <div className="mt-6 h-56 rounded-2xl border border-rule bg-white lg:hidden" aria-hidden>
                            <VisualBody kind={s.visual} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[400/340] overflow-hidden rounded-3xl border border-rule bg-snow chart-grid">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.visual + active.title}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease }}
                  aria-hidden
                >
                  <VisualBody kind={active.visual} />
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={active.title}
                className="mt-4 text-[0.92rem] text-slate"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <span className="font-medium text-navy">{active.title}.</span> {visualCaption(active.visual)}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
