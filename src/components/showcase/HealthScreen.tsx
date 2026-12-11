"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { AppFrame, BODY, Btn, Camera, G, I, Num, Panel, Stat, Tag, int, money, useSeg } from "./ui";

const RAIL = 52;
const X0 = RAIL + 16;
const ANOM = 26; // day index of the bad load

// 30 days of expected vs actual rows loaded into gold.fact_sales
const noise = [0.02, -0.03, 0.01, 0.04, -0.01, 0.0, 0.03, -0.02, 0.01, -0.04, 0.02, 0.03, -0.01, 0.0, 0.02, -0.03, 0.04, 0.01, -0.02, 0.0, 0.03, -0.01, 0.02, -0.02, 0.01, 0.03, 0, 0.02, -0.01, 0.01];
const expected = Array.from({ length: 30 }, (_, i) => 41000 + i * 140 - ([2, 3].includes(i % 7) ? 15500 : 0));
const actual = expected.map((e, i) => (i === ANOM ? e * 0.62 : e * (1 + noise[i])));

function Tile({ x, label, children, foot }: { x: number; label: string; children: React.ReactNode; foot: React.ReactNode }) {
  return (
    <Panel x={x} y={52} w={230} h={80}>
      <div className="px-3.5 pt-2.5 text-[11.5px]" style={{ color: G.sub }}>{label}</div>
      <div className="px-3.5 text-[22px] font-semibold leading-[1.2] tracking-[-0.01em]">{children}</div>
      <div className="px-3.5 pt-0.5 text-[11px]" style={{ color: G.sub }}>{foot}</div>
    </Panel>
  );
}

function OpenIncidents({ p }: { p: MotionValue<number> }) {
  const one = useTransform(p, (v) => (v >= 0.21 && v < 0.5 ? 1 : 0));
  const zero = useTransform(one, (o) => 1 - o);
  return (
    <span className="relative inline-block h-[27px] w-[60px] align-top">
      <motion.span className="absolute left-0" style={{ opacity: zero }}>0</motion.span>
      <motion.span className="absolute left-0" style={{ opacity: one, color: G.red }}>1</motion.span>
    </span>
  );
}

/* ── volume chart ── */
const VC = { x: X0, y: 144, w: 760, h: 272 };
function Volume({ p }: { p: MotionValue<number> }) {
  const L = 52;
  const R = 16;
  const T = 58;
  const B = 28;
  const iw = VC.w - L - R;
  const ih = VC.h - T - B;
  const max = 50000;
  const xOf = (i: number) => L + (i / 29) * iw;
  const yOf = (v: number) => T + ih - (v / max) * ih;
  const band =
    expected.map((e, i) => `${i ? "L" : "M"}${xOf(i)} ${yOf(e * 1.09)}`).join(" ") +
    " " +
    expected
      .map((e, i) => [i, e] as const)
      .reverse()
      .map(([i, e]) => `L${xOf(i)} ${yOf(e * 0.91)}`)
      .join(" ") +
    " Z";
  const line = actual.map((v, i) => `${i ? "L" : "M"}${xOf(i)} ${yOf(v)}`).join(" ");
  const draw = useSeg(p, 0.03, 0.2);
  const anom = useSeg(p, 0.2, 0.23);
  const fixed = useSeg(p, 0.42, 0.46);
  const ax = xOf(ANOM);
  const ay = yOf(actual[ANOM]);
  const ey = yOf(expected[ANOM] * 1.01);
  return (
    <Panel x={VC.x} y={VC.y} w={VC.w} h={VC.h} title="Rows loaded per day: gold.fact_sales" sub="Shaded band is the expected range, learned from the last 90 days" right={<div className="flex gap-1"><Tag>30 days</Tag><Tag tone="blue">Volume monitor</Tag></div>}>
      <svg className="absolute inset-0" width={VC.w} height={VC.h} aria-hidden>
        {[0, 10000, 20000, 30000, 40000, 50000].map((v) => (
          <g key={v}>
            <line x1={L} x2={VC.w - R} y1={yOf(v)} y2={yOf(v)} stroke={G.line} />
            <text x={L - 8} y={yOf(v) + 3.5} textAnchor="end" fontSize="10.5" fill={G.faint}>{v / 1000}k</text>
          </g>
        ))}
        <path d={band} fill="rgba(9,105,218,.09)" />
        <motion.path d={line} fill="none" stroke={G.navy} strokeWidth="1.8" strokeLinejoin="round" style={{ pathLength: draw }} />
        {[0, 7, 14, 21, 28].map((i) => (
          <text key={i} x={xOf(i)} y={VC.h - 10} textAnchor="middle" fontSize="10.5" fill={G.sub}>{["Nov 12", "Nov 19", "Nov 26", "Dec 3", "Dec 10"][i / 7]}</text>
        ))}
        <motion.g style={{ opacity: anom }}>
          <line x1={ax} x2={ax} y1={T - 6} y2={T + ih} stroke={G.red} strokeDasharray="3 3" strokeOpacity=".5" />
          <circle cx={ax} cy={ay} r="9" fill={G.red} fillOpacity=".14" />
          <circle cx={ax} cy={ay} r="4.5" fill={G.red} stroke="#fff" strokeWidth="1.5" />
        </motion.g>
        <motion.g style={{ opacity: fixed }}>
          <line x1={ax} x2={ax} y1={ay - 6} y2={ey + 6} stroke={G.green} strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx={ax} cy={ey} r="4.5" fill={G.green} stroke="#fff" strokeWidth="1.5" />
        </motion.g>
      </svg>
      <motion.div className="absolute rounded-md border bg-white px-2.5 py-1.5 text-[11px] shadow-[0_4px_14px_rgba(31,35,40,.12)]" style={{ left: ax - 214, top: ay - 4, width: 196, borderColor: "#FFC1BA", opacity: anom }}>
        <div className="flex items-center gap-1.5 font-semibold" style={{ color: G.red }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: G.red }} /> Dec 8 · 38% fewer rows
        </div>
        <div className="mt-0.5" style={{ color: G.sub }}>
          <Num p={p} a={0.2} b={0.23} to={actual[ANOM]} fmt={int} /> loaded, {int(expected[ANOM])} expected
        </div>
        <motion.div className="mt-0.5 font-medium" style={{ color: G.green, opacity: fixed }}>Rerun: {int(expected[ANOM] * 1.01)} rows</motion.div>
      </motion.div>
    </Panel>
  );
}

/* ── incident ── */
const steps: [string, string, string][] = [
  ["02:06", "Detected", "Volume check failed on gold.fact_sales"],
  ["02:06", "Publishing paused", "Reports keep showing yesterday's numbers"],
  ["02:07", "Owner notified", "Sales data team, #data-incidents"],
  ["02:19", "Root cause found", "SAP extract for VBAP timed out after 61%"],
  ["02:41", "Rerun succeeded", "Watermark reset, 45,086 rows loaded"],
  ["02:43", "Resolved in 37 min", "No report ever showed the wrong numbers"],
];
const INC = { x: X0 + 772, y: 144, w: 424, h: 272 };
function Incident({ p }: { p: MotionValue<number> }) {
  const resolved = useTransform(p, (v) => (v >= 0.5 ? 1 : 0));
  const open = useTransform(resolved, (r) => 1 - r);
  return (
    <Panel x={INC.x} y={INC.y} w={INC.w} h={INC.h}>
      <div className="flex items-start justify-between px-3.5 pt-2.5">
        <div>
          <div className="text-[11px]" style={{ color: G.sub }}>Incident INC-0142</div>
          <div className="text-[13px] font-semibold">Sales fact load came in short</div>
        </div>
        <span className="relative h-5 w-[78px]">
          <motion.span className="absolute right-0" style={{ opacity: open }}><Tag tone="red">Open</Tag></motion.span>
          <motion.span className="absolute right-0" style={{ opacity: resolved }}><Tag tone="green">Resolved</Tag></motion.span>
        </span>
      </div>
      <div className="relative px-3.5 pt-2.5">
        <div className="absolute bottom-3 left-[61px] top-5 w-px" style={{ background: G.line }} />
        {steps.map(([t, h, d], i) => {
          const s = 0.22 + i * 0.045;
          return (
            <IncStep key={h} p={p} s={s} e={s + 0.03} t={t} h={h} d={d} />
          );
        })}
      </div>
    </Panel>
  );
}
function IncStep({ p, s, e, t, h, d }: { p: MotionValue<number>; s: number; e: number; t: string; h: string; d: string }) {
  const o = useTransform(p, (v) => (v >= s ? 1 : 0.38));
  return (
    <motion.div className="relative flex items-start gap-3 pb-[6px]" style={{ opacity: o }}>
      <span className="ui-mono w-[34px] pt-[1px] text-[10.5px]" style={{ color: G.faint }}>{t}</span>
      <span className="relative z-10 rounded-full bg-white pt-[1px]"><Stat p={p} s={s} e={e} size={13} /></span>
      <span className="text-[11.5px] leading-[1.3]">
        <span className="font-semibold">{h}</span>
        <span className="block text-[11px]" style={{ color: G.sub }}>{d}</span>
      </span>
    </motion.div>
  );
}

/* ── checks table ── */
const checks: [string, string, string, number[], "ok" | "warn"][] = [
  ["Rows within expected range", "gold.fact_sales", "Volume", [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1], "ok"],
  ["Revenue matches the ERP", "gold.fact_sales", "Reconcile", [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1], "ok"],
  ["Every sale has a customer", "gold.fact_sales", "Relationship", [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "ok"],
  ["Order line is unique", "silver.sales_orders", "Uniqueness", [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "ok"],
  ["Loaded before 06:00", "gold.fact_sales", "Freshness", [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "ok"],
  ["Currency code is valid", "silver.sales_orders", "Values", [1, 1, 1, 1, 1, 0.5, 1, 1, 1, 1, 1, 1, 1, 1], "warn"],
];
function Checks({ p }: { p: MotionValue<number> }) {
  return (
    <Panel x={X0} y={428} w={760} h={276} title="Checks" sub="188 checks on 64 tables, run after every load" right={<div className="flex gap-1"><Tag tone="green">186 passing</Tag><Tag tone="amber">2 warnings</Tag></div>}>
      <div className="absolute left-3.5 right-3.5 top-[54px] text-[11.5px]">
        <div className="grid grid-cols-[1.7fr_1.3fr_0.9fr_1.3fr_0.6fr] border-b pb-1.5 font-semibold" style={{ borderColor: G.border, color: G.sub }}>
          <span>Check</span><span>Table</span><span>Type</span><span>Last 14 runs</span><span className="text-right">Now</span>
        </div>
        {checks.map(([c, t, ty, runs, st], i) => (
          <div key={c} className="grid grid-cols-[1.7fr_1.3fr_0.9fr_1.3fr_0.6fr] items-center border-b py-[7px]" style={{ borderColor: G.line }}>
            <span className="font-medium">{c}</span>
            <span className="ui-mono text-[10.5px]" style={{ color: G.sub }}>{t}</span>
            <span style={{ color: G.sub }}>{ty}</span>
            <span className="flex gap-[3px]">
              {runs.map((r, k) => (
                <RunDot key={k} p={p} r={r} last={k === runs.length - 1} at={0.05 + i * 0.02 + k * 0.006} />
              ))}
            </span>
            <span className="flex justify-end">
              <Stat p={p} s={0.48 + i * 0.008} e={0.5 + i * 0.008} size={14} done={st} />
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
function RunDot({ p, r, at, last }: { p: MotionValue<number>; r: number; at: number; last: boolean }) {
  const s = useSeg(p, at, at + 0.02);
  const bg = r === 1 ? "#2DA44E" : r === 0 ? G.red : "#D4A72C";
  return <motion.span className="h-[14px] w-[7px] rounded-[2px]" style={{ background: bg, opacity: useTransform(s, [0, 1], [0.12, last ? 1 : 0.85]) }} />;
}

/* ── reconciliation ── */
function Recon({ p }: { p: MotionValue<number> }) {
  const ok = useSeg(p, 0.5, 0.53);
  const total = 17478530.67;
  return (
    <Panel x={X0 + 772} y={428} w={424} h={276} title="Revenue reconciliation" sub="ERP general ledger against gold.fact_sales, December to date">
      <div className="absolute left-3.5 right-3.5 top-[58px]">
        <div className="grid grid-cols-2 gap-2">
          {[
            ["ERP ledger (SAP FI)", "db"],
            ["Reporting (gold)", "table"],
          ].map(([k, icon]) => (
            <div key={k} className="rounded-md border px-2.5 py-2" style={{ borderColor: G.border }}>
              <div className="flex items-center gap-1.5 text-[11px]" style={{ color: G.sub }}><I name={icon as "db"} size={12} /> {k}</div>
              <div className="mt-0.5 text-[15px] font-semibold tabular-nums">
                <Num p={p} a={0.36} b={0.5} to={total} fmt={money} />
              </div>
            </div>
          ))}
        </div>
        <motion.div className="mt-2 flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11.5px]" style={{ background: G.greenBg, color: G.green, opacity: ok }}>
          <span className="flex items-center gap-1.5 font-semibold"><I name="check" size={13} /> Matched to the cent</span>
          <span className="tabular-nums">Difference $0.00</span>
        </motion.div>
        <div className="mt-2.5 text-[11.5px]">
          <div className="grid grid-cols-[1.3fr_1fr_1fr] border-b pb-1 font-semibold" style={{ borderColor: G.border, color: G.sub }}>
            <span>Company code</span><span className="text-right">ERP</span><span className="text-right">Gold</span>
          </div>
          {[
            ["1000 · US", 9214305.12],
            ["2000 · UAE", 4602118.4],
            ["3000 · Germany", 3662107.15],
          ].map(([c, v]) => (
            <div key={c as string} className="grid grid-cols-[1.3fr_1fr_1fr] border-b py-[5px] tabular-nums" style={{ borderColor: G.line }}>
              <span>{c as string}</span>
              <span className="text-right">{money(v as number)}</span>
              <span className="text-right">{money(v as number)}</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

export function HealthScreen({ p }: { p: MotionValue<number> }) {
  return (
    <Camera p={p} from={0.62} to={0.88} zoom={1.7} fx={INC.x + INC.w} fy={BODY + INC.y + INC.h / 2}>
      <AppFrame
        app="Data health"
        crumbs={["Sales domain", "Overview"]}
        tabs={["Overview", "Incidents", "Checks", "Lineage", "Settings"]}
        active="Overview"
        actions={
          <>
            <Btn icon="clock">Last 24 hours</Btn>
            <Btn icon="bell">Alert rules</Btn>
            <Btn icon="check" primary>New check</Btn>
          </>
        }
      >
        {/* icon rail */}
        <div className="absolute inset-y-0 left-0 flex flex-col items-center gap-4 border-r bg-white pt-4" style={{ width: RAIL, borderColor: G.border, color: G.sub }}>
          {(["chart", "bell", "shield", "share", "db", "gear"] as const).map((n, i) => (
            <span key={n} className="flex h-8 w-8 items-center justify-center rounded-md" style={i === 0 ? { background: G.blueBg, color: G.blue } : undefined}>
              <I name={n} size={16} />
            </span>
          ))}
        </div>
        <div className="absolute flex items-center justify-between" style={{ left: X0, right: 16, top: 12 }}>
          <div className="text-[16px] font-semibold tracking-[-0.01em]">Sales domain health</div>
          <div className="flex items-center gap-2 text-[11px]" style={{ color: G.sub }}>
            <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: G.green }} /> Monitoring 64 tables
          </div>
        </div>
        <Tile x={X0} label="Checks passing" foot="2 warnings, no failures">
          <Num p={p} a={0.02} b={0.15} to={186} fmt={int} /> <span className="text-[14px] font-medium" style={{ color: G.faint }}>/ 188</span>
        </Tile>
        <Tile x={X0 + 241.5} label="Loaded on time" foot="Target 98%">
          <Num p={p} a={0.02} b={0.15} to={99.2} fmt={(n) => `${n.toFixed(1)}%`} />
        </Tile>
        <Tile x={X0 + 483} label="Open incidents" foot="Median time to fix: 41 min">
          <OpenIncidents p={p} />
        </Tile>
        <Tile x={X0 + 724.5} label="Rows checked today" foot="Across bronze, silver and gold">
          <Num p={p} a={0.02} b={0.2} to={3184206} fmt={int} />
        </Tile>
        <Tile x={X0 + 966} label="Bad data reaching reports" foot="Last 90 days">
          <span style={{ color: G.green }}>0</span>
        </Tile>
        <Volume p={p} />
        <Incident p={p} />
        <Checks p={p} />
        <Recon p={p} />
      </AppFrame>
    </Camera>
  );
}
