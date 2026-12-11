import { trustedBy } from "@/content/site";
import { hasPublicFile } from "@/lib/assets";

/** Slow, endless strip of company logos in one dark grey. Pauses on hover. */
export default function TrustedBy() {
  // Find each logo file at build time: SVG first, then PNG. No file yet = show the name as text.
  const logos = trustedBy.logos.map((l) => {
    const src = [`/images/logos/${l.file}.svg`, `/images/logos/${l.file}.png`].find(hasPublicFile);
    return { ...l, src };
  });
  // Four copies so the strip never shows a gap, even on very wide screens (the animation moves it by half).
  const row = [...logos, ...logos, ...logos, ...logos];

  return (
    <section aria-label={trustedBy.label} className="border-y border-rule bg-white py-6">
      <p className="mx-auto mb-4 max-w-[1320px] px-5 text-center text-[0.7rem] text-slate/75 md:px-8">{trustedBy.label}</p>
      <div
        className="marquee relative overflow-hidden"
        style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
      >
        <ul className="marquee-track flex w-max items-center" style={{ animationDuration: "60s" }}>
          {row.map((l, i) => (
            <li key={i} aria-hidden={i >= logos.length} className="flex h-9 w-[180px] shrink-0 items-center justify-center px-6 md:w-[210px]">
              {l.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={l.src}
                  alt={l.name}
                  loading="lazy"
                  className="max-h-8 w-auto max-w-full object-contain opacity-70 mix-blend-multiply [filter:grayscale(1)_contrast(1.1)] transition-opacity duration-300 hover:opacity-95"
                />
              ) : (
                <span className="whitespace-nowrap text-[1.05rem] font-semibold tracking-[-0.01em] text-[#3A3F47]/65">{l.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
