"use client";

import { motion } from "motion/react";
import type { Service } from "@/content/site";

/**
 * Small looping illustrations for each service. Each one shows what the
 * service does to your data: scanning it, modelling it, moving it, watching it.
 */

const N = "#0A1C3D";
const O = "#F26A1B";
const R = "#DCE3EC";
const loop = { repeat: Infinity, repeatType: "loop" as const };

type Kind = Service["visual"];

const captions: Record<Kind, string> = {
  health: "Every sheet and system checked for gaps, duplicates and drift",
  assessment: "Your current platform mapped, scored and ranked",
  governance: "Access, lineage and quality rules on every table",
  dashboard: "One model, one refresh, one screen",
  pilot: "One dashboard first. Decide with real results",
  copilot: "Ask a question, get the same answer as the report",
  automation: "Messy files cleaned and combined in one click",
  migration: "Old warehouse to new platform, reconciled row by row",
  erp: "ERP tables shaped into finance, sales and stock views",
  lakehouse: "Raw to cleaned to business-ready, automatically",
  support: "Pipelines watched, fixed and improved every month",
  roadmap: "A sequence of projects with clear costs and outcomes",
  delivery: "Plans, owners and risks kept visible every week",
  architecture: "Patterns your team and vendors can build against",
  selection: "Platforms compared on your workloads and costs",
};

function Scan({ flagged, lock }: { flagged: number[]; lock?: boolean }) {
  const cells = Array.from({ length: 36 });
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full">
      {cells.map((_, i) => {
        const x = 70 + (i % 6) * 45;
        const y = 40 + Math.floor(i / 6) * 45;
        const f = flagged.includes(i);
        return (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width="34"
            height="34"
            rx="7"
            fill={f ? O : "#fff"}
            stroke={f ? O : R}
            initial={{ fillOpacity: f ? 0 : 1 }}
            animate={f ? { fillOpacity: [0, 0, 0.9, 0.9, 0] } : {}}
            transition={{ duration: 4, times: [0, (Math.floor(i / 6) + 1) / 7, (Math.floor(i / 6) + 1.3) / 7, 0.92, 1], ...loop }}
          />
        );
      })}
      <motion.g initial={{ y: 30 }} animate={{ y: [30, 310] }} transition={{ duration: 4, ease: "linear", ...loop }}>
        <rect x="56" y="0" width="288" height="2" fill={N} />
        <rect x="56" y="-26" width="288" height="26" fill={N} opacity="0.05" />
      </motion.g>
      {lock && (
        <g transform="translate(330 28)">
          <rect x="-16" y="0" width="32" height="26" rx="6" fill={N} />
          <path d="M-9 0v-8a9 9 0 0 1 18 0v8" fill="none" stroke={N} strokeWidth="3" />
          <circle cx="0" cy="13" r="3.5" fill={O} />
        </g>
      )}
    </svg>
  );
}

function Dashboard({ chat }: { chat?: boolean }) {
  const bars = [62, 88, 74, 120, 98, 140, 128];
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full">
      <rect x="40" y="30" width="320" height="280" rx="16" fill="#fff" stroke={R} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={58 + i * 98} y="50" width="86" height="52" rx="9" fill="#EEF2F7" />
          <motion.rect
            x={68 + i * 98}
            y="82"
            height="7"
            rx="3.5"
            fill={i === 1 ? O : N}
            initial={{ width: 0 }}
            animate={{ width: [0, 40 + i * 12, 40 + i * 12, 0] }}
            transition={{ duration: 5, times: [0, 0.25, 0.9, 1], delay: i * 0.15, ...loop }}
          />
          <rect x={68 + i * 98} y="64" width="34" height="6" rx="3" fill={N} opacity="0.25" />
        </g>
      ))}
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={70 + i * 40}
          width="22"
          rx="4"
          fill={i === 5 ? O : N}
          fillOpacity={i === 5 ? 1 : 0.85}
          initial={{ height: 0, y: 290 }}
          animate={{ height: [0, h, h, 0], y: [290, 290 - h, 290 - h, 290] }}
          transition={{ duration: 5, times: [0, 0.3, 0.9, 1], delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1], ...loop }}
        />
      ))}
      <motion.path
        d="M70 200 L110 182 L150 190 L190 150 L230 160 L270 122 L310 132"
        fill="none"
        stroke={O}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 5, times: [0, 0.4, 0.9, 1], delay: 0.5, ...loop }}
        opacity={chat ? 0 : 1}
      />
      {chat && (
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, 10] }} transition={{ duration: 5, times: [0, 0.2, 0.85, 1], ...loop }}>
          <rect x="150" y="112" width="200" height="40" rx="12" fill={N} />
          <text x="166" y="137" fontSize="12.5" fill="#fff" style={{ fontStretch: "108%" }}>
            Which month sold most?
          </text>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ duration: 5, times: [0, 0.35, 0.45, 0.85, 1], ...loop }}>
            <rect x="196" y="160" width="132" height="34" rx="10" fill={O} />
            <text x="210" y="182" fontSize="12.5" fill="#fff" style={{ fontStretch: "108%" }}>
              June, highlighted
            </text>
          </motion.g>
        </motion.g>
      )}
    </svg>
  );
}

function Flow({ left, layers = true, target = "" }: { left: string[]; layers?: boolean; target?: string }) {
  const right = layers
    ? [
        { label: "Gold", c: "#E0AD3A" },
        { label: "Silver", c: "#9AA7BA" },
        { label: "Bronze", c: "#C8834B" },
      ]
    : [{ label: target, c: O }];
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full">
      {left.map((l, i) => {
        const y = 170 + (i - (left.length - 1) / 2) * 62;
        return (
          <g key={l}>
            <rect x="24" y={y - 21} width="124" height="42" rx="10" fill="#fff" stroke={R} />
            <text x="86" y={y + 4.5} textAnchor="middle" fontSize="12.5" fill={N} style={{ fontStretch: "108%" }}>
              {l}
            </text>
            <path d={`M148 ${y} C 200 ${y}, 200 170, 246 170`} fill="none" stroke={N} strokeOpacity="0.25" />
            <circle r="4.5" fill={O} opacity="0">
              <set attributeName="opacity" to="1" begin={`${i * 0.45}s`} />
              <animateMotion dur="1.8s" begin={`${i * 0.45}s`} repeatCount="indefinite" path={`M148 ${y} C 200 ${y}, 200 170, 246 170`} />
            </circle>
          </g>
        );
      })}
      {right.map((r, i) => {
        const h = layers ? 50 : 120;
        const y = layers ? 95 + i * 56 : 110;
        return (
          <g key={r.label}>
            <rect x="246" y={y} width="130" height={h} rx="10" fill="#fff" stroke={r.c} strokeWidth="1.5" />
            <motion.rect
              x="246"
              y={y}
              height={h}
              rx="10"
              fill={r.c}
              fillOpacity="0.22"
              initial={{ width: 0 }}
              animate={{ width: [0, 130, 130, 0] }}
              transition={{ duration: 4.5, times: [0, 0.5, 0.9, 1], delay: (2 - i) * 0.35, ...loop }}
            />
            <text x="311" y={y + h / 2 + 4.5} textAnchor="middle" fontSize="13" fill={N} style={{ fontStretch: "112%", fontWeight: 600 }}>
              {r.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Monitor() {
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full">
      <rect x="30" y="40" width="340" height="150" rx="14" fill="#fff" stroke={R} />
      <clipPath id="mon-clip">
        <rect x="30" y="40" width="340" height="150" rx="14" />
      </clipPath>
      <g clipPath="url(#mon-clip)">
        <motion.path
          d="M0 115 H60 L72 115 L80 80 L90 150 L100 100 L108 115 H200 L212 115 L220 80 L230 150 L240 100 L248 115 H340 L352 115 L360 80 L370 150 L380 100 L388 115 H480 L492 115 L500 80 L510 150 L520 100 L528 115 H700"
          fill="none"
          stroke={O}
          strokeWidth="2.2"
          animate={{ x: [0, -140] }}
          transition={{ duration: 2.4, ease: "linear", ...loop }}
        />
      </g>
      {["Sales pipeline", "Finance refresh", "Stock snapshot"].map((t, i) => (
        <g key={t} transform={`translate(30 ${214 + i * 36})`}>
          <rect width="340" height="28" rx="8" fill="#fff" stroke={R} />
          <text x="16" y="18.5" fontSize="12.5" fill={N} style={{ fontStretch: "108%" }}>
            {t}
          </text>
          <motion.circle cx="318" cy="14" r="5" fill={i === 1 ? O : "#2E9E6B"} animate={i === 1 ? { opacity: [1, 0.3, 1] } : {}} transition={{ duration: 1.2, ...loop }} />
        </g>
      ))}
    </svg>
  );
}

function Timeline({ gantt }: { gantt?: boolean }) {
  const steps = ["Now", "Quick wins", "Platform", "Scale"];
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full">
      {gantt ? (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="40" y={60 + i * 48} width="320" height="1" fill={R} />
              <motion.rect
                x={60 + i * 42}
                y={70 + i * 48}
                height="22"
                rx="6"
                fill={i === 2 ? O : N}
                fillOpacity={i === 2 ? 1 : 0.85}
                initial={{ width: 0 }}
                animate={{ width: [0, 120 - i * 6, 120 - i * 6, 0] }}
                transition={{ duration: 5, times: [0, 0.35, 0.9, 1], delay: i * 0.25, ...loop }}
              />
            </g>
          ))}
          <motion.line x1="60" x2="60" y1="50" y2="310" stroke={O} strokeDasharray="3 4" animate={{ x1: [60, 330], x2: [60, 330] }} transition={{ duration: 5, ease: "linear", ...loop }} />
        </>
      ) : (
        <>
          <line x1="50" x2="350" y1="170" y2="170" stroke={R} strokeWidth="2" />
          <motion.line x1="50" y1="170" y2="170" stroke={O} strokeWidth="2" initial={{ x2: 50 }} animate={{ x2: [50, 350, 350, 50] }} transition={{ duration: 5, times: [0, 0.7, 0.92, 1], ...loop }} />
          {steps.map((s, i) => {
            const x = 50 + i * 100;
            return (
              <g key={s}>
                <motion.circle
                  cx={x}
                  cy="170"
                  r="9"
                  stroke={N}
                  strokeWidth="1.5"
                  animate={{ fill: ["#FFFFFF", "#FFFFFF", O, O, "#FFFFFF"] }}
                  transition={{ duration: 5, times: [0, (i * 0.7) / 3 + 0.001, (i * 0.7) / 3 + 0.05, 0.92, 1], ...loop }}
                />
                <text x={x} y={i % 2 ? 214 : 138} textAnchor="middle" fontSize="13" fill={N} style={{ fontStretch: "112%", fontWeight: 600 }}>
                  {s}
                </text>
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}

function Graph({ compare }: { compare?: boolean }) {
  if (compare) {
    const rows = ["Cost", "Skills fit", "AI readiness", "Governance"];
    return (
      <svg viewBox="0 0 400 340" className="h-full w-full">
        <text x="150" y="44" fontSize="12.5" fill={N} style={{ fontStretch: "112%", fontWeight: 600 }}>Option A</text>
        <text x="270" y="44" fontSize="12.5" fill={O} style={{ fontStretch: "112%", fontWeight: 600 }}>Option B</text>
        {rows.map((r, i) => (
          <g key={r} transform={`translate(0 ${80 + i * 58})`}>
            <text x="30" y="16" fontSize="12.5" fill={N} style={{ fontStretch: "108%" }}>{r}</text>
            <motion.rect x="150" y="4" height="14" rx="7" fill={N} initial={{ width: 0 }} animate={{ width: [0, 60 + ((i * 23) % 50), 60 + ((i * 23) % 50), 0] }} transition={{ duration: 5, times: [0, 0.35, 0.9, 1], delay: i * 0.1, ...loop }} />
            <motion.rect x="270" y="4" height="14" rx="7" fill={O} initial={{ width: 0 }} animate={{ width: [0, 50 + ((i * 37) % 60), 50 + ((i * 37) % 60), 0] }} transition={{ duration: 5, times: [0, 0.35, 0.9, 1], delay: 0.2 + i * 0.1, ...loop }} />
          </g>
        ))}
      </svg>
    );
  }
  const pts = [
    [80, 90], [200, 60], [320, 100], [120, 200], [250, 180], [180, 285], [320, 260],
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [3, 5], [4, 6], [2, 4], [5, 6]];
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]}
          stroke={N} strokeOpacity="0.35" strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 5, times: [0, 0.4, 0.9, 1], delay: i * 0.12, ...loop }}
        />
      ))}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 26} y={y - 16} width="52" height="32" rx="8" fill="#fff" stroke={i === 4 ? O : N} strokeWidth="1.4" />
          <rect x={x - 14} y={y - 3} width="28" height="6" rx="3" fill={i === 4 ? O : N} opacity={i === 4 ? 1 : 0.3} />
        </g>
      ))}
    </svg>
  );
}

export function VisualBody({ kind }: { kind: Kind }) {
  switch (kind) {
    case "health":
      return <Scan flagged={[3, 8, 15, 22, 27, 33]} />;
    case "assessment":
      return <Scan flagged={[1, 9, 14, 20, 30]} />;
    case "governance":
      return <Scan flagged={[7, 13, 26]} lock />;
    case "dashboard":
    case "pilot":
      return <Dashboard />;
    case "copilot":
      return <Dashboard chat />;
    case "automation":
      return <Flow left={["sales_jan.xlsx", "sales_feb.xlsx", "returns.csv"]} layers={false} target="One clean table" />;
    case "migration":
      return <Flow left={["SQL Server", "Synapse", "SSIS packages"]} layers={false} target="Fabric" />;
    case "erp":
      return <Flow left={["SAP", "Odoo"]} />;
    case "lakehouse":
      return <Flow left={["ERP", "CRM", "Files"]} />;
    case "support":
      return <Monitor />;
    case "roadmap":
      return <Timeline />;
    case "delivery":
      return <Timeline gantt />;
    case "architecture":
      return <Graph />;
    case "selection":
      return <Graph compare />;
  }
}

export function visualCaption(kind: Kind) {
  return captions[kind];
}
