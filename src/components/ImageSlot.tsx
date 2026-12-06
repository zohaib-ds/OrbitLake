import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  available: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark" | "white";
};

/**
 * Shows the photo if it exists in /public, otherwise a quiet orbit pattern.
 * While you run the site locally (npm run dev) the placeholder also tells you
 * which file to add.
 */
export default function ImageSlot({ src, alt, available, className = "", sizes = "50vw", priority, tone = "light" }: Props) {
  if (available) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  const dev = process.env.NODE_ENV === "development";
  const dark = tone === "dark";
  return (
    <div
      className={`relative overflow-hidden ${dark ? "bg-navy-2" : tone === "white" ? "border border-rule bg-white" : "bg-mist"} ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g fill="none" stroke={dark ? "#8FB0E3" : "#0A1C3D"} strokeOpacity={dark ? 0.25 : 0.12}>
          {[60, 100, 140, 180, 220, 260].map((r, i) => (
            <ellipse key={r} cx="200" cy="230" rx={r * 1.25} ry={r * 0.42} transform={`rotate(${-8 + i * 2} 200 230)`} />
          ))}
        </g>
        <ellipse cx="200" cy="230" rx="46" ry="16" fill={dark ? "#1C3664" : "#DCE3EC"} />
        <circle cx="322" cy="196" r="5" fill="#F26A1B" />
      </svg>
      {dev && (
        <div className="absolute inset-x-3 bottom-3 rounded-md bg-white/90 px-3 py-2 text-[12px] leading-snug text-navy shadow-sm">
          Add <code className="font-mono text-orange-deep">public{src}</code>
        </div>
      )}
    </div>
  );
}
