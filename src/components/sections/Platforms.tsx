import { platforms } from "@/content/site";

/** Endless strip of the platforms we work with. Pauses on hover; each name widens under the pointer. */
export default function Platforms() {
  const row = [...platforms, ...platforms];
  return (
    <section aria-label="Platforms we build on" className="border-y border-rule bg-white py-7">
      <div className="mx-auto mb-4 max-w-[1320px] px-5 md:px-8">
        <p className="text-[0.82rem] text-slate">Platforms we build on</p>
      </div>
      <div
        className="marquee relative overflow-hidden"
        style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}
      >
        <ul className="marquee-track flex w-max items-center">
          {row.map((p, i) => (
            <li key={i} aria-hidden={i >= platforms.length} className="flex items-center">
              <span className="stretch-hover heading cursor-default whitespace-nowrap px-7 text-[clamp(1.5rem,3vw,2.4rem)] text-navy/85 hover:text-orange">
                {p}
              </span>
              <svg viewBox="0 0 24 12" className="h-3 w-6 shrink-0" aria-hidden>
                <ellipse cx="12" cy="6" rx="10.5" ry="4.2" fill="none" stroke="#0A1C3D" strokeOpacity=".3" />
                <circle cx="20" cy="7.6" r="1.8" fill="#F26A1B" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
