"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { AppFrame, BODY, Btn, Camera, G, I, Num, Panel, Tag, int, useSeg } from "./ui";

const CY = [3.3, 3.5, 3.7, 3.6, 3.9, 4.0, 4.0, 4.1, 4.3, 4.4, 4.6, 4.8];
const PY = [3.1, 3.2, 3.4, 3.4, 3.5, 3.6, 3.6, 3.7, 3.8, 3.9, 4.0, 3.9];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const REGIONS: [string, number[], number][] = [
  ["North America", [3.99, 4.37, 4.71, 5.24], 9.4],
  ["Europe", [2.84, 3.11, 3.35, 3.73], 12.1],
  ["Middle East", [1.47, 1.61, 1.74, 1.93], 21.8],
  ["Asia Pacific", [1.58, 1.73, 1.86, 2.07], 14.6],
  ["Latin America", [0.63, 0.69, 0.74, 0.83], -3.2],
];
const CUSTOMERS: [string, number, number][] = [
  ["Harbor Medical", 3.42, 41.2],
  ["Crescent Health", 2.96, 36.8],
  ["Bluepeak Clinics", 2.41, 39.5],
  ["Al Noor Hospitals", 2.05, 44.1],
  ["Meridian Care", 1.77, 33.9],
  ["Saltline Labs", 1.38, 37.2],
];

const m1 = (n: number) => `$${n.toFixed(1)}M`;
const m2 = (n: number) => `$${n.toFixed(2)}M`;

/* ── KPI card ── */
function Kpi({ p, x, label, to, fmt, delta, good = true, target, spark }: { p: MotionValue<number>; x: number; label: string; to: number; fmt: (n: number) => string; delta: string; good?: boolean; target: string; spark: number[] }) {
  const s = useSeg(p, 0.02, 0.2);
  const max = Math.max(...spark);
  const min = Math.min(...spark);
  const pts = spark.map((v, i) => `${(i / (spark.length - 1)) * 92},${28 - ((v - min) / (max - min)) * 24}`).join(" ");
  return (
    <Panel x={x} y={56} w={248} h={92}>
      <div className="px-3.5 pt-2.5 text-[11.5px]" style={{ color: G.sub }}>{label}</div>
      <div className="px-3.5 text-[24px] font-semibold leading-[1.15] tracking-[-0.01em]">
        <Num p={p} a={0.02} b={0.2} to={to} fmt={fmt} />
      </div>
      <div className="flex items-center gap-1.5 px-3.5 pt-1 text-[11px]">
        <span className="font-semibold" style={{ color: good ? G.green : G.red }}>{delta}</span>
        <span style={{ color: G.faint }}>vs last year</span>
      </div>
      <div className="px-3.5 text-[10.5px]" style={{ color: G.faint }}>{target}</div>
      <svg className="absolute right-3 top-7" width="92" height="32" aria-hidden>
        <motion.polyline points={pts} fill="none" stroke={G.navy} strokeWidth="1.6" strokeLinejoin="round" style={{ pathLength: s }} />
        <motion.circle cx="92" cy={28 - ((spark[spark.length - 1] - min) / (max - min)) * 24} r="2.5" fill={G.orange} style={{ opacity: s }} />
      </svg>
    </Panel>
  );
}

/* ── combo chart ── */
const CC = { x: 16, y: 160, w: 600, h: 258 };
const PL = { l: 44, r: 14, t: 52, b: 28 };
function Combo({ p }: { p: MotionValue<number> }) {
  const iw = CC.w - PL.l - PL.r;
  const ih = CC.h - PL.t - PL.b;
  const max = 5.5;
  const bw = iw / 12;
  const yOf = (v: number) => PL.t + ih - (v / max) * ih;
  const line = PY.map((v, i) => `${i ? "L" : "M"}${PL.l + bw * i + bw / 2} ${yOf(v)}`).join(" ");
  const pyLen = useSeg(p, 0.12, 0.3);
  const tip = useSeg(p, 0.3, 0.33);
  return (
    <Panel x={CC.x} y={CC.y} w={CC.w} h={CC.h} title="Revenue by month" sub="This year against last year and target, USD" right={<I name="dots" color={G.faint} />}>
      <div className="absolute right-10 top-3 flex items-center gap-3 text-[11px]" style={{ color: G.sub }}>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: G.navy }} />This year</span>
        <span className="flex items-center gap-1.5"><span className="h-[2px] w-3" style={{ background: G.orange }} />Last year</span>
        <span className="flex items-center gap-1.5"><span className="w-3 border-t-[1.5px] border-dashed" style={{ borderColor: G.faint }} />Target</span>
      </div>
      <svg className="absolute inset-0" width={CC.w} height={CC.h} aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((v) => (
          <g key={v}>
            <line x1={PL.l} x2={CC.w - PL.r} y1={yOf(v)} y2={yOf(v)} stroke={G.line} />
            <text x={PL.l - 8} y={yOf(v) + 3.5} textAnchor="end" fontSize="10.5" fill={G.faint}>${v}M</text>
          </g>
        ))}
        {CY.map((v, i) => (
          <Bar key={i} p={p} i={i} x={PL.l + bw * i + bw * 0.2} w={bw * 0.6} y0={yOf(0)} y1={yOf(v)} hi={i === 10} />
        ))}
        <line x1={PL.l} x2={CC.w - PL.r} y1={yOf(4.2)} y2={yOf(4.2)} stroke={G.faint} strokeWidth="1.3" strokeDasharray="4 3" />
        <motion.path d={line} fill="none" stroke={G.orange} strokeWidth="2" strokeLinejoin="round" style={{ pathLength: pyLen }} />
        {PY.map((v, i) => (
          <motion.circle key={i} cx={PL.l + bw * i + bw / 2} cy={yOf(v)} r="2.6" fill="#fff" stroke={G.orange} strokeWidth="1.6" style={{ opacity: pyLen }} />
        ))}
        {MONTHS.map((m, i) => (
          <text key={m} x={PL.l + bw * i + bw / 2} y={CC.h - 10} textAnchor="middle" fontSize="10.5" fill={G.sub}>{m}</text>
        ))}
      </svg>
      {/* tooltip on Nov */}
      <motion.div className="absolute rounded-md border bg-white px-2.5 py-1.5 text-[11px] shadow-[0_4px_14px_rgba(31,35,40,.14)]" style={{ left: PL.l + bw * 10 - 150, top: yOf(4.6) - 6, width: 140, borderColor: G.border, opacity: tip }}>
        <div className="font-semibold">November 2026</div>
        <div className="mt-1 flex justify-between"><span style={{ color: G.sub }}>This year</span><span className="font-semibold">$4.60M</span></div>
        <div className="flex justify-between"><span style={{ color: G.sub }}>Last year</span><span>$4.00M</span></div>
        <div className="flex justify-between"><span style={{ color: G.sub }}>Change</span><span className="font-semibold" style={{ color: G.green }}>+15.0%</span></div>
      </motion.div>
    </Panel>
  );
}
function Bar({ p, i, x, w, y0, y1, hi }: { p: MotionValue<number>; i: number; x: number; w: number; y0: number; y1: number; hi?: boolean }) {
  const s = useSeg(p, 0.03 + i * 0.012, 0.09 + i * 0.012);
  const h = useTransform(s, (v) => (y0 - y1) * v);
  const y = useTransform(s, (v) => y0 - (y0 - y1) * v);
  return <motion.rect x={x} width={w} rx="2" fill={hi ? "#23407A" : G.navy} style={{ y, height: h }} />;
}

/* ── waterfall ── */
const WF = { x: 628, y: 160, w: 416, h: 258 };
const steps: [string, number, "total" | "up" | "down"][] = [
  ["Last year", 43.1, "total"],
  ["Price", 1.9, "up"],
  ["Volume", 2.6, "up"],
  ["Mix", -0.7, "down"],
  ["New customers", 1.8, "up"],
  ["Churn", -0.5, "down"],
  ["This year", 48.2, "total"],
];
function Waterfall({ p }: { p: MotionValue<number> }) {
  const L = 16;
  const R = 12;
  const T = 66;
  const B = 40;
  const iw = WF.w - L - R;
  const ih = WF.h - T - B;
  const lo = 40;
  const hi = 50;
  const yOf = (v: number) => T + ih - ((v - lo) / (hi - lo)) * ih;
  const bw = iw / steps.length;
  let run = 0;
  const bars = steps.map(([label, v, kind]) => {
    const a = kind === "total" ? lo : run;
    const b = kind === "total" ? v : run + v;
    if (kind === "total") run = v;
    else run += v;
    return { label, v, kind, a, b, end: kind === "total" ? v : run };
  });
  return (
    <Panel x={WF.x} y={WF.y} w={WF.w} h={WF.h} title="What changed revenue" sub="Last year to this year, USD millions" right={<Tag tone="green">+$5.1M</Tag>}>
      <svg className="absolute inset-0" width={WF.w} height={WF.h} aria-hidden>
        {[40, 42, 44, 46, 48, 50].map((v) => (
          <line key={v} x1={L} x2={WF.w - R} y1={yOf(v)} y2={yOf(v)} stroke={G.line} />
        ))}
        {bars.map((b, i) => (
          <WfBar key={b.label} p={p} i={i} x={L + bw * i} bw={bw} yOf={yOf} b={b} last={i === bars.length - 1} />
        ))}
      </svg>
      {bars.map((b, i) => (
        <div key={b.label} className="absolute text-center text-[10.5px] leading-[1.2]" style={{ left: L + bw * i, width: bw, top: WF.h - B + 8, color: G.sub }}>
          {b.label}
        </div>
      ))}
    </Panel>
  );
}
function WfBar({ p, i, x, bw, yOf, b, last }: { p: MotionValue<number>; i: number; x: number; bw: number; yOf: (v: number) => number; b: { label: string; v: number; kind: string; a: number; b: number; end: number }; last: boolean }) {
  const at = 0.32 + i * 0.03;
  const s = useSeg(p, at, at + 0.03);
  const top = Math.min(yOf(b.a), yOf(b.b));
  const bot = Math.max(yOf(b.a), yOf(b.b));
  const fill = b.kind === "total" ? G.navy : b.kind === "up" ? "#2DA44E" : G.red;
  const h = useTransform(s, (v) => (bot - top) * v);
  const y = useTransform(s, (v) => (b.kind === "down" ? top : bot - (bot - top) * v));
  const label = b.kind === "total" ? `$${b.v.toFixed(1)}M` : `${b.v > 0 ? "+" : "−"}${Math.abs(b.v).toFixed(1)}`;
  return (
    <g>
      <motion.rect x={x + bw * 0.16} width={bw * 0.68} rx="2" fill={fill} style={{ y, height: h }} />
      {!last && <motion.line x1={x + bw * 0.84} x2={x + bw * 1.16} y1={yOf(b.end)} y2={yOf(b.end)} stroke={G.faint} strokeDasharray="2 2" style={{ opacity: s }} />}
      <motion.text x={x + bw / 2} y={top - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill={b.kind === "down" ? G.red : b.kind === "up" ? G.green : G.text} style={{ opacity: s }}>
        {label}
      </motion.text>
    </g>
  );
}

/* ── matrix ── */
function Matrix({ p }: { p: MotionValue<number> }) {
  const max = 5.24;
  const tot = [0, 1, 2, 3].map((q) => REGIONS.reduce((a, r) => a + r[1][q], 0));
  return (
    <Panel x={16} y={430} w={600} h={244} title="Revenue by region and quarter" sub="Darker cells are higher revenue">
      <div className="absolute left-3.5 right-3.5 top-[52px] text-[11.5px]">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr_0.9fr] border-b pb-1.5 font-semibold" style={{ borderColor: G.border, color: G.sub }}>
          <span>Region</span>
          {["Q1", "Q2", "Q3", "Q4"].map((q) => (
            <span key={q} className="text-right">{q}</span>
          ))}
          <span className="text-right">Total</span>
          <span className="text-right">YoY</span>
        </div>
        {REGIONS.map(([r, qs, yoy], ri) => (
          <MatrixRow key={r} p={p} ri={ri} r={r} qs={qs} yoy={yoy} max={max} />
        ))}
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr_0.9fr] border-t pt-1.5 font-semibold tabular-nums" style={{ borderColor: G.border }}>
          <span>Total</span>
          {tot.map((v, i) => (
            <span key={i} className="pr-1.5 text-right">{m2(v)}</span>
          ))}
          <span className="pr-1.5 text-right">$48.20M</span>
          <span className="text-right" style={{ color: G.green }}>+11.8%</span>
        </div>
      </div>
    </Panel>
  );
}
function MatrixRow({ p, ri, r, qs, yoy, max }: { p: MotionValue<number>; ri: number; r: string; qs: number[]; yoy: number; max: number }) {
  const s = useSeg(p, 0.14 + ri * 0.025, 0.2 + ri * 0.025);
  const total = qs.reduce((a, b) => a + b, 0);
  return (
    <motion.div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr_0.9fr] items-center border-b tabular-nums" style={{ borderColor: G.line, opacity: useTransform(s, [0, 1], [0.25, 1]) }}>
      <span className="py-[6px]">{r}</span>
      {qs.map((v, i) => {
        const k = v / max;
        return (
          <span key={i} className="mx-[1px] rounded-[3px] py-[6px] pr-1.5 text-right" style={{ background: `rgba(10,28,61,${(0.06 + k * 0.62).toFixed(2)})`, color: k > 0.55 ? "#fff" : G.text }}>
            {m2(v)}
          </span>
        );
      })}
      <span className="pr-1.5 text-right font-semibold">{m2(total)}</span>
      <span className="text-right font-medium" style={{ color: yoy >= 0 ? G.green : G.red }}>
        {yoy >= 0 ? "▲" : "▼"} {Math.abs(yoy).toFixed(1)}%
      </span>
    </motion.div>
  );
}

/* ── top customers ── */
function Customers({ p }: { p: MotionValue<number> }) {
  return (
    <Panel x={628} y={430} w={416} h={244} title="Top customers" sub="Revenue and gross margin, this year">
      <div className="absolute left-3.5 right-3.5 top-[54px] text-[11.5px]">
        <div className="flex border-b pb-1.5 font-semibold" style={{ borderColor: G.border, color: G.sub }}>
          <span className="w-[130px]">Customer</span>
          <span className="flex-1">Revenue</span>
          <span className="w-[56px] text-right">Margin</span>
        </div>
        {CUSTOMERS.map(([n, v, m], i) => (
          <CustRow key={n} p={p} i={i} n={n} v={v} m={m} />
        ))}
      </div>
    </Panel>
  );
}
function CustRow({ p, i, n, v, m }: { p: MotionValue<number>; i: number; n: string; v: number; m: number }) {
  const s = useSeg(p, 0.2 + i * 0.02, 0.3 + i * 0.02);
  return (
    <div className="flex items-center border-b py-[6px]" style={{ borderColor: G.line }}>
      <span className="w-[130px] truncate">{n}</span>
      <span className="flex flex-1 items-center gap-2">
        <span className="relative h-[14px] flex-1">
          <motion.span className="absolute inset-y-0 left-0 origin-left rounded-[2px]" style={{ width: `${(v / 3.42) * 100}%`, background: i === 0 ? G.orange : "#9DB0CF", scaleX: s }} />
        </span>
        <span className="w-[48px] text-right tabular-nums font-medium">{m1(v)}</span>
      </span>
      <span className="w-[56px] text-right tabular-nums" style={{ color: m > 40 ? G.green : G.text }}>{m.toFixed(1)}%</span>
    </div>
  );
}

export function ReportScreen({ p }: { p: MotionValue<number> }) {
  return (
    <Camera p={p} from={0.6} to={0.86} zoom={1.85} fx={WF.x + WF.w / 2} fy={BODY + WF.y + WF.h / 2}>
      <AppFrame
        app="Power BI"
        crumbs={["Sales workspace", "Sales performance"]}
        tabs={["File", "Export", "Share", "Subscribe", "Explore"]}
        active="Explore"
        actions={
          <>
            <Btn icon="refresh">Refreshed today 02:05</Btn>
            <Btn icon="sparkle">Copilot</Btn>
            <Btn icon="share" primary>Share</Btn>
          </>
        }
      >
        <div className="absolute inset-y-0 left-0" style={{ width: 1060 }}>
          {/* header + slicers */}
          <div className="absolute left-4 right-4 top-3 flex items-center justify-between">
            <div>
              <div className="text-[16px] font-semibold tracking-[-0.01em]">Sales performance</div>
              <div className="text-[11px]" style={{ color: G.sub }}>All figures in USD · Source: gold.fact_sales</div>
            </div>
            <div className="flex gap-2">
              {[
                ["Year", "2026"],
                ["Region", "All"],
                ["Segment", "All"],
                ["Currency", "USD"],
              ].map(([k, v]) => (
                <div key={k} className="flex h-8 w-[112px] flex-col justify-center rounded-md border bg-white px-2" style={{ borderColor: G.border }}>
                  <span className="text-[9.5px] leading-none" style={{ color: G.faint }}>{k}</span>
                  <span className="mt-[2px] flex items-center justify-between text-[11.5px] font-medium leading-none">
                    {v} <I name="chevDown" size={10} color={G.faint} />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <Kpi p={p} x={16} label="Revenue" to={48.2} fmt={m1} delta="+11.8%" target="Target $50.4M · 96%" spark={CY} />
          <Kpi p={p} x={276} label="Gross margin" to={38.4} fmt={(n) => `${n.toFixed(1)}%`} delta="+1.6 pts" target="Target 38.0% · met" spark={[36.1, 36.4, 36.2, 36.9, 37.1, 37.4, 37.2, 37.8, 38.0, 38.1, 38.3, 38.4]} />
          <Kpi p={p} x={536} label="Orders" to={128450} fmt={int} delta="+6.2%" target="Target 130,000 · 99%" spark={[9.8, 10.1, 10.4, 10.2, 10.6, 10.7, 10.6, 10.9, 11.0, 11.2, 11.4, 11.6]} />
          <Kpi p={p} x={796} label="Average order value" to={375.2} fmt={(n) => `$${n.toFixed(2)}`} delta="+5.3%" target="Target $370 · met" spark={[352, 355, 356, 358, 361, 364, 366, 368, 370, 372, 374, 375]} />
          <Combo p={p} />
          <Waterfall p={p} />
          <Matrix p={p} />
          <Customers p={p} />
          {/* page tabs */}
          <div className="absolute bottom-0 left-0 right-0 flex h-[34px] items-end gap-1 border-t bg-white px-3" style={{ borderColor: G.border }}>
            {["Overview", "Regions", "Customers", "Products", "Margin detail"].map((t, i) => (
              <span key={t} className="rounded-t-md px-3 py-1.5 text-[11.5px]" style={i === 0 ? { background: G.bg, fontWeight: 600, boxShadow: `inset 0 2px 0 ${G.orange}` } : { color: G.sub }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* filters pane */}
        <div className="absolute inset-y-0 right-0 border-l bg-white" style={{ width: 220, borderColor: G.border }}>
          <div className="flex items-center justify-between px-3.5 pt-3 text-[12.5px] font-semibold">
            Filters <I name="filter" size={13} color={G.sub} />
          </div>
          <div className="mx-3.5 mt-2 flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11.5px]" style={{ borderColor: G.border, color: G.faint }}>
            <I name="search" size={12} /> Search
          </div>
          <div className="px-3.5 pb-1 pt-3 text-[11px] font-semibold" style={{ color: G.sub }}>On this page</div>
          {[
            ["Year", "is 2026"],
            ["Region", "is (All)"],
            ["Currency", "is USD"],
          ].map(([k, v]) => (
            <div key={k} className="mx-3.5 mb-1.5 rounded-md border px-2.5 py-1.5 text-[11.5px]" style={{ borderColor: G.border }}>
              <div className="font-semibold">{k}</div>
              <div style={{ color: G.sub }}>{v}</div>
            </div>
          ))}
          <div className="px-3.5 pb-1 pt-2 text-[11px] font-semibold" style={{ color: G.sub }}>On all pages</div>
          <div className="mx-3.5 mb-1.5 rounded-md border px-2.5 py-1.5 text-[11.5px]" style={{ borderColor: G.border, background: G.bg }}>
            <div className="flex items-center gap-1.5 font-semibold"><I name="lock" size={11} /> Intercompany</div>
            <div style={{ color: G.sub }}>is excluded</div>
          </div>
          <div className="mx-3.5 mb-1.5 rounded-md border px-2.5 py-1.5 text-[11.5px]" style={{ borderColor: G.border, background: G.bg }}>
            <div className="flex items-center gap-1.5 font-semibold"><I name="lock" size={11} /> Order status</div>
            <div style={{ color: G.sub }}>is not Cancelled</div>
          </div>
          <div className="mx-3.5 mt-4 rounded-md border px-2.5 py-2 text-[11px] leading-[1.5]" style={{ borderColor: G.line, background: G.bg, color: G.sub }}>
            <div className="mb-0.5 flex items-center gap-1.5 font-semibold" style={{ color: G.text }}><I name="shield" size={12} /> Row-level security</div>
            Viewers see only their own region. Finance sees everything.
          </div>
          <div className="mx-3.5 mt-2 rounded-md border px-2.5 py-2 text-[11px]" style={{ borderColor: G.line }}>
            <div className="font-semibold">Storage mode</div>
            <div style={{ color: G.sub }}>Direct Lake on lh_sales</div>
            <div className="mt-1 font-semibold">Render time</div>
            <div style={{ color: G.sub }}>
              <Num p={p} a={0.02} b={0.3} to={412} fmt={(n) => `${Math.round(n)} ms`} />
            </div>
          </div>
        </div>
      </AppFrame>
    </Camera>
  );
}
