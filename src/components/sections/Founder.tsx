"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { certifications, founder, site } from "@/content/site";
import ImageSlot from "../ImageSlot";
import Stretch from "../Stretch";

function CertCard({ c, hasBadge, i }: { c: (typeof certifications)[number]; hasBadge: boolean; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const sheen = useTransform([px, py], ([x, y]: number[]) => `radial-gradient(240px circle at ${x * 100}% ${y * 100}%, rgba(242,106,27,.22), rgba(143,176,227,.18) 40%, transparent 70%)`);
  const glint = useTransform(px, [0, 1], ["-120%", "220%"]);
  const glow = useMotionValue(0);
  const glowS = useSpring(glow, { stiffness: 160, damping: 22 });

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    glow.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerEnter={() => glow.set(1)}
        onPointerLeave={reset}
        className="relative h-full overflow-hidden rounded-2xl border border-rule bg-white p-5"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: sheen, opacity: glowS }} />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-y-4 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          style={{ left: glint, opacity: glowS }}
        />
        <div className="relative flex flex-col gap-4">
          {hasBadge ? (
            <Image src={c.image} alt={`${c.code} badge`} width={56} height={56} className="h-14 w-14 shrink-0 object-contain" />
          ) : (
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy text-[0.8rem] font-semibold text-white wide">{c.code}</span>
          )}
          <div>
            <p className="text-[0.78rem] text-slate">Microsoft Certified</p>
            <p className="wide mt-0.5 font-semibold leading-snug">{c.title}</p>
            <p className="mt-1.5 text-[0.85rem] leading-snug text-slate">{c.detail}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Founder({ images }: { images: Record<string, boolean> }) {
  return (
    <section id="about" className="relative scroll-mt-16 overflow-hidden bg-mist">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[440px] lg:sticky lg:top-28">
            <svg viewBox="0 0 440 550" className="pointer-events-none absolute -inset-6 z-10 h-[calc(100%+3rem)] w-[calc(100%+3rem)] overflow-visible" aria-hidden>
              <g transform="rotate(-12 220 300)">
                <ellipse cx="220" cy="300" rx="250" ry="70" fill="none" stroke="#0A1C3D" strokeOpacity=".22" />
                <circle r="6" fill="#F26A1B">
                  <animateMotion dur="12s" repeatCount="indefinite" path="M470 300 A250 70 0 1 1 -30 300 A250 70 0 1 1 470 300" />
                </circle>
              </g>
            </svg>
            <ImageSlot
              src={founder.portrait}
              alt="Zohaib, founder of OrbitLake"
              available={images[founder.portrait] ?? false}
              className="aspect-[4/5] w-full rounded-[28px]"
              sizes="(min-width: 1024px) 34vw, 90vw"
              tone="white"
            />
            <p className="mt-4 text-[0.9rem] text-slate">{founder.role}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Stretch as="h2" className="display text-[clamp(2.6rem,5.6vw,5.2rem)]" from={70} to={125}>
            {founder.greeting}
          </Stretch>
          <div className="mt-8 space-y-5 text-[1.08rem] leading-relaxed text-navy/85">
            {founder.paragraphs.map((p) => (
              <p key={p} className="measure">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {certifications.map((c, i) => (
              <CertCard key={c.code} c={c} i={i} hasBadge={images[c.image] ?? false} />
            ))}
          </div>
          {site.credlyUrl && (
            <a href={site.credlyUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-[0.9rem] underline decoration-orange underline-offset-4">
              Verify certifications
            </a>
          )}

          <div className="mt-12 rounded-2xl border border-rule bg-white p-6">
            <p className="text-[0.82rem] text-slate">{founder.talk.where}</p>
            <p className="wide mt-2 text-[1.15rem] font-semibold leading-snug">{founder.talk.title}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
            {site.founderLinkedin && (
              <a href={site.founderLinkedin} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-orange">
                LinkedIn
              </a>
            )}
            {site.blogUrl && (
              <a href={site.blogUrl} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-orange">
                Writing
              </a>
            )}
            {site.githubUrl && (
              <a href={site.githubUrl} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-orange">
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
