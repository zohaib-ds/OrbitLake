"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact, site } from "@/content/site";
import Stretch from "../Stretch";

type State = "idle" | "sending" | "sent" | "error";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

function Field({ label, name, type = "text", required, textarea, autoComplete }: { label: string; name: string; type?: string; required?: boolean; textarea?: boolean; autoComplete?: string }) {
  const cls =
    "peer w-full border-0 border-b border-white/25 bg-transparent px-0 pb-3 pt-6 text-[1.05rem] text-white placeholder-transparent outline-none transition-colors focus:border-transparent";
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} required={required} rows={4} placeholder={label} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required={required} placeholder={label} autoComplete={autoComplete} className={cls} />
      )}
      <span className="pointer-events-none absolute left-0 top-6 text-[1.05rem] text-ice transition-all duration-300 peer-focus:top-0 peer-focus:text-[0.78rem] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[0.78rem]">
        {label}
        {required ? "" : " (optional)"}
      </span>
      <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-orange transition-transform duration-500 peer-focus:scale-x-100" />
    </label>
  );
}

export default function Contact() {
  const [state, setState] = useState<State>("idle");
  const [topics, setTopics] = useState<string[]>([]);

  const toggle = (t: string) => setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      topics: topics.join(", "),
      message: String(fd.get("message") ?? ""),
    };

    if (!endpoint) {
      const body = `Name: ${data.name}\nCompany: ${data.company}\nInterested in: ${data.topics}\n\n${data.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry from " + data.name)}&body=${encodeURIComponent(body)}`;
      setState("sent");
      return;
    }

    setState("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" data-theme="dark" className="relative isolate scroll-mt-0 overflow-hidden bg-navy text-white">
      <div aria-hidden className="chart-grid-dark absolute inset-0 -z-10" style={{ maskImage: "linear-gradient(to bottom, black, transparent 80%)", WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)" }} />
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Stretch className="heading text-[clamp(2.2rem,4.6vw,4.2rem)]">{contact.heading}</Stretch>
          <p className="measure mt-6 text-[1.05rem] leading-relaxed text-ice">{contact.body}</p>
          <div className="mt-10 space-y-2 text-[1rem]">
            <a href={`mailto:${site.email}`} className="block w-fit underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-orange">
              {site.email}
            </a>
            {site.bookingUrl && (
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="block w-fit underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-orange">
                Pick a time for a call
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {state === "sent" ? (
              <motion.div
                key="sent"
                className="rounded-3xl border border-white/15 bg-navy-2/60 p-10"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
              >
                <svg viewBox="0 0 52 52" className="h-14 w-14" aria-hidden>
                  <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#F26A1B" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                  <motion.path d="M15 27l7 7 15-16" fill="none" stroke="#F26A1B" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.4 }} />
                </svg>
                <p className="heading mt-6 text-[1.8rem]">{endpoint ? "Message sent" : "Your email app should be open"}</p>
                <p className="mt-3 max-w-[30em] text-ice">
                  {endpoint
                    ? "You'll hear back within one working day with a time for a call."
                    : `If it didn't open, email ${site.email} directly and we'll reply within one working day.`}
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} className="space-y-8" exit={{ opacity: 0, y: -10 }}>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Your name" name="name" required autoComplete="name" />
                  <Field label="Work email" name="email" type="email" required autoComplete="email" />
                </div>
                <Field label="Company" name="company" autoComplete="organization" />
                <fieldset>
                  <legend className="text-[0.85rem] text-ice">What can we help with?</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {contact.topics.map((t) => {
                      const on = topics.includes(t);
                      return (
                        <button
                          type="button"
                          key={t}
                          onClick={() => toggle(t)}
                          aria-pressed={on}
                          className={`relative overflow-hidden rounded-full border px-4 py-2 text-[0.88rem] transition-colors duration-300 ${on ? "border-orange text-white" : "border-white/20 text-white/85 hover:border-white/50"}`}
                        >
                          <motion.span aria-hidden className="absolute inset-0 rounded-full bg-orange" initial={false} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 28 }} />
                          <span className="relative">{t}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <Field label="Which systems do you use, and what would you like to see?" name="message" textarea required />
                {state === "error" && (
                  <p className="text-[0.95rem] text-orange" role="alert">
                    The message didn&apos;t send. Check your connection and try again, or email {site.email}.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="group relative inline-flex items-center overflow-hidden rounded-full bg-orange px-8 py-4 font-medium text-white transition-colors hover:bg-orange-deep disabled:opacity-60"
                >
                  <span className="wide">{state === "sending" ? "Sending…" : "Send message"}</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
