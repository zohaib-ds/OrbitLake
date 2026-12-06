"use client";

import { motion } from "motion/react";
import { nav, site } from "@/content/site";

export default function Footer() {
  const letters = site.name.split("");
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-navy text-white">
      <div className="mx-auto max-w-[1320px] px-5 pt-10 md:px-8">
        <div className="grid gap-10 border-t border-white/10 pt-12 md:grid-cols-12">
          <p className="max-w-[24em] text-ice md:col-span-5">{site.description}</p>
          <nav className="md:col-span-3" aria-label="Footer">
            <ul className="space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-white/80 transition-colors hover:text-orange">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2 md:col-span-4">
            <li>
              <a href={`mailto:${site.email}`} className="text-white/80 transition-colors hover:text-orange">
                {site.email}
              </a>
            </li>
            {site.linkedin && (
              <li>
                <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-white/80 transition-colors hover:text-orange">
                  LinkedIn
                </a>
              </li>
            )}
            <li>
              <a href="#top" className="text-white/80 transition-colors hover:text-orange">
                Back to top
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16 select-none px-3" aria-hidden>
        <p className="flex justify-center leading-[0.8]">
          {letters.map((l, i) => (
            <motion.span
              key={i}
              className="stretch-hover heading inline-block text-[clamp(4rem,17.5vw,17rem)] text-white/[0.07] hover:text-orange"
             
              initial={{ y: "60%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {l}
            </motion.span>
          ))}
        </p>
      </div>

      <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 pb-8 pt-6 text-[0.82rem] text-ice/70 md:px-8">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Data platforms on Microsoft Fabric, Databricks and Power BI</p>
      </div>
    </footer>
  );
}
