"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { nav, site } from "@/content/site";

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 160 && y > prev && !open);
  });

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const book = site.bookingUrl || "#contact";

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? -96 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`mx-auto mt-3 flex max-w-[1320px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled ? "mx-3 border border-rule/80 bg-snow/80 shadow-[0_8px_30px_-12px_rgba(10,28,61,.18)] backdrop-blur-xl md:mx-auto" : "mx-3 border border-transparent md:mx-auto"
          }`}
        >
          <a href="#top" className="wide text-[1.15rem] font-semibold tracking-tight" aria-label="OrbitLake, back to top">
            OrbitLake
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a key={item.href} href={item.href} className="relative rounded-full px-4 py-2 text-[0.9rem] text-navy/80 transition-colors hover:text-navy">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-mist"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={book}
              className="hidden rounded-full bg-orange px-5 py-2.5 text-[0.9rem] font-medium text-white transition-colors hover:bg-orange-deep sm:inline-flex"
            >
              Book a call
            </a>
            <button
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-rule md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <motion.span className="absolute h-[1.5px] w-5 bg-navy" animate={{ rotate: open ? 45 : 0, y: open ? 0 : -4 }} />
              <motion.span className="absolute h-[1.5px] w-5 bg-navy" animate={{ rotate: open ? -45 : 0, y: open ? 0 : 4 }} />
            </button>
          </div>
        </div>
        <motion.div
          aria-hidden
          className="absolute left-0 top-0 h-[2px] w-full origin-left bg-orange"
          style={{ scaleX: progress }}
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-snow px-6 pb-12 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="heading border-b border-rule py-3 text-[2.2rem]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <a
              href={book}
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex justify-center rounded-full bg-orange px-6 py-4 font-medium text-white"
            >
              Book a call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
