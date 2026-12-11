"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { siGithub, siMedium, siReddit, siSubstack } from "simple-icons";
import { certifications, founders } from "@/content/site";
import ImageSlot from "../ImageSlot";
import Stretch from "../Stretch";

type Person = (typeof founders.people)[number];
type LinkKey = "linkedin" | "github" | "medium" | "substack" | "reddit";

// LinkedIn isn't in the open icon set, so its mark is drawn here.
const linkedinPath =
  "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z";

const icons: Record<LinkKey, { label: string; path: string }> = {
  linkedin: { label: "LinkedIn", path: linkedinPath },
  github: { label: "GitHub", path: siGithub.path },
  medium: { label: "Medium", path: siMedium.path },
  substack: { label: "Substack", path: siSubstack.path },
  reddit: { label: "Reddit", path: siReddit.path },
};

function Socials({ person }: { person: Person }) {
  const links = Object.entries(person.links) as [LinkKey, string][];
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={`${person.name} online`}>
      {links.map(([key, href]) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${person.name} on ${icons[key].label}`}
            title={icons[key].label}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-white text-navy/70 transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor" aria-hidden>
              <path d={icons[key].path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Certs({ codes, images }: { codes: string[]; images: Record<string, boolean> }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Microsoft certifications">
      {codes.map((code) => {
        const c = certifications.find((x) => x.code === code);
        if (!c) return null;
        return (
          <li key={code} className="flex items-center gap-2 rounded-full border border-rule bg-white py-1 pl-1 pr-3" title={`Microsoft Certified: ${c.title}`}>
            {images[c.image] ? (
              <Image src={c.image} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
            ) : (
              <span className="h-6 w-6 rounded-full bg-navy" aria-hidden />
            )}
            <span className="text-[0.78rem] font-semibold">{code}</span>
          </li>
        );
      })}
    </ul>
  );
}

function PersonCard({ person, images, i }: { person: Person; images: Record<string, boolean>; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-rule bg-white p-5 sm:flex sm:items-start sm:gap-6 sm:p-6"
    >
      {/* On phones: small photo beside the name. On larger screens: photo on the left, details on the right. */}
      <div className="flex items-center gap-4 sm:block">
        <ImageSlot
          src={person.photo}
          alt={person.name}
          available={images[person.photo] ?? false}
          className="aspect-[4/5] w-[76px] shrink-0 rounded-xl sm:w-[132px] sm:rounded-2xl"
          sizes="132px"
          tone="light"
        />
        <div className="sm:hidden">
          <h3 className="wide text-[1.2rem] font-semibold leading-tight">{person.name}</h3>
          <p className="mt-0.5 text-[0.88rem] text-slate">{person.role}</p>
        </div>
      </div>
      <div className="mt-4 min-w-0 flex-1 sm:mt-0">
        <div className="hidden sm:block">
          <h3 className="wide text-[1.35rem] font-semibold leading-tight">{person.name}</h3>
          <p className="mt-0.5 text-[0.88rem] text-slate">{person.role}</p>
        </div>
        <p className="text-[0.95rem] leading-relaxed text-navy/85 sm:mt-3">{person.bio}</p>
        {person.note && <p className="mt-2 text-[0.85rem] leading-snug text-slate">{person.note}</p>}
        <div className="mt-4">
          <Certs codes={person.certs} images={images} />
        </div>
        <div className="mt-3">
          <Socials person={person} />
        </div>
      </div>
    </motion.article>
  );
}

export default function Founder({ images }: { images: Record<string, boolean> }) {
  return (
    <section id="about" className="relative scroll-mt-16 bg-mist">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-28">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <Stretch as="h2" className="heading text-[clamp(2.2rem,4.6vw,4.2rem)] lg:col-span-7">
            {founders.heading}
          </Stretch>
          <p className="measure text-[1.02rem] leading-relaxed text-slate lg:col-span-5">{founders.intro}</p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {founders.people.map((p, i) => (
            <PersonCard key={p.name} person={p} images={images} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
