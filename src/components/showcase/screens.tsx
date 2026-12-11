"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { C, Camera, Check, Chrome, Count, RAIL, Status, TOP, Typed, fmtInt, fmtMoney, useSeg } from "./kit";

/* ───────────────────────── 1. Pipeline ───────────────────────── */

type NodeKind = "source" | "copy" | "bronze" | "silver" | "gold" | "notebook" | "model" | "report";

const swatch: Record<NodeKind, string> = {
  source: C.slate,
  copy: C.orange,
  bronze: C.bronze,
  silver: C.silver,
  gold: C.gold,
  notebook: C.navy,
  model: C.navy,
  report: C.orange,
};

function PNode({ p, at, x, y, w = 180, h = 84, title, sub, kind, rows }: { p: MotionValue<number>; at: number; x: number; y: number; w?: number; h?: number; title: string; sub?: string; kind: NodeKind; rows?: number }) {
  const lit = useTransform(p, [Math.max(0, at - 0.05), Math.max(at, 0.001)], [at === 0 ? 1 : 0.55, 1], { clamp: true });
  const border = useTransform(p, (v) => (v >= at ? C.navy : C.rule));
  return (
    <motion.div
      className="absolute rounded-xl border bg-white px-3.5 py-3 shadow-[0_6px_18px_-10px_rgba(10,28,61,.35)]"
      style={{ left: x, top: y, width: w, height: h, opacity: lit, borderColor: border }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-3.5 w-3.5 shrink-0 rounded-[4px]" style={{ background: swatch[kind] }} />
          <span className="truncate text-[14.5px] font-semibold">{title}</span>
        </div>
        {kind !== "source" && <Status p={p} at={at} size={17} />}
      </div>
      {sub && <div className="mt-1 truncate text-[12.5px]" style={{ color: C.slate }}>{sub}</div>}
      {rows !== undefined && (
        <div className="mt-1.5 text-[12.5px] font-medium" style={{ color: C.navy }}>
          <Count p={p} a={at - 0.06} b={at} to={rows} fmt={(n) => `${fmtInt(n)} rows`} />
        </div>
      )}
    </motion.div>
  );
}

function RunPill({ p, at }: { p: MotionValue<number>; at: number }) {
  const done = useTransform(p, [at - 0.001, at], [0, 1], { clamp: true });
  const run = useTransform(done, (d) => 1 - d);
  return (
    <span className="relative inline-flex h-8 w-[118px] items-center justify-center">
      <motion.span className="absolute inset-0 flex items-center justify-center gap-2 rounded-full text-[13px] font-semibold" style={{ opacity: run, background: "#FFE8DA", color: "#B4470B" }}>
        <span className="live-dot h-2 w-2 rounded-full" style={{ background: C.orange }} /> Running
      </motion.span>
      <motion.span className="absolute inset-0 flex items-center justify-center gap-2 rounded-full text-[13px] font-semibold" style={{ opacity: done, background: "#DDF3EA", color: "#14724D" }}>
        <Check size={14} /> Succeeded
      </motion.span>
    </span>
  );
}

function GanttRow({ p, y, name, a, b, left, width, dur }: { p: MotionValue<number>; y: number; name: string; a: number; b: number; left: number; width: number; dur: string }) {
  const s = useSeg(p, a, b);
  return (
    <div className="absolute flex items-center text-[13px]" style={{ left: 70, top: y, width: 1000 }}>
      <span className="w-[190px] truncate" style={{ color: C.slate }}>{name}</span>
      <span className="relative h-3 flex-1 rounded-full" style={{ background: C.mist }}>
        <motion.span className="absolute top-0 h-3 origin-left rounded-full" style={{ left: `${left}%`, width: `${width}%`, background: C.navy, scaleX: s }} />
      </span>
      <motion.span className="w-[70px] text-right font-medium" style={{ opacity: s }}>{dur}</motion.span>
    </div>
  );
}

export function PipelineScreen({ p }: { p: MotionValue<number> }) {
  const code = useSeg(p, 0.6, 0.66);
  const codeY = useTransform(code, [0, 1], [14, 0]);
  const at = { copy: 0.05, bronze: 0.11, clean: 0.18, silver: 0.25, model: 0.32, gold: 0.39, sem: 0.46, report: 0.53 };
  const mid = 177; // centre line of the first row
  return (
    <Camera p={p} from={0.58} to={0.86} zoom={1.6} fx={RAIL + 770} fy={TOP + 177}>
      <Chrome
        crumbs={["Sales workspace", "Pipelines", "nightly_load"]}
        right={
          <>
            <span className="text-[13px]" style={{ color: C.slate }}>Daily at 02:00</span>
            <RunPill p={p} at={at.report} />
          </>
        }
      >
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(${C.rule} 1px, transparent 1px)`, backgroundSize: "22px 22px" }} />
        <svg className="absolute inset-0" width="1148" height="702" aria-hidden>
          <g fill="none" stroke={C.ice} strokeWidth="2">
            {[97, 177, 257].map((sy) => (
              <path key={sy} className="dash-flow" d={`M200 ${sy} C 230 ${sy}, 230 ${mid}, 260 ${mid}`} />
            ))}
            {[440, 650, 860].map((x) => (
              <path key={x} className="dash-flow" d={`M${x} ${mid} L${x + 30} ${mid}`} />
            ))}
            <path className="dash-flow" d="M980 220 L980 386" />
            {[890, 680, 470].map((x) => (
              <path key={x} className="dash-flow" d={`M${x} 428 L${x - 30} 428`} />
            ))}
          </g>
        </svg>

        <PNode p={p} at={0} x={50} y={70} w={150} h={54} title="SAP" kind="source" />
        <PNode p={p} at={0} x={50} y={150} w={150} h={54} title="Salesforce" kind="source" />
        <PNode p={p} at={0} x={50} y={230} w={150} h={54} title="SharePoint files" kind="source" />

        <PNode p={p} at={at.copy} x={260} y={135} title="Copy data" sub="Incremental, new rows only" kind="copy" />
        <PNode p={p} at={at.bronze} x={470} y={135} title="Bronze" sub="bronze.invoices" kind="bronze" rows={1284330} />
        <PNode p={p} at={at.clean} x={680} y={135} title="Clean data" sub="Notebook" kind="notebook" />
        <PNode p={p} at={at.silver} x={890} y={135} title="Silver" sub="silver.invoices" kind="silver" rows={1271902} />
        <PNode p={p} at={at.model} x={890} y={386} title="Star schema" sub="Notebook" kind="notebook" />
        <PNode p={p} at={at.gold} x={680} y={386} title="Gold" sub="gold.fact_sales" kind="gold" rows={1271902} />
        <PNode p={p} at={at.sem} x={470} y={386} title="Data model" sub="Direct Lake" kind="model" />
        <PNode p={p} at={at.report} x={260} y={386} title="Sales report" sub="Power BI" kind="report" />

        <div className="absolute rounded-xl border bg-white" style={{ left: 50, top: 520, width: 1020, height: 160, borderColor: C.rule }}>
          <div className="flex items-center justify-between px-5 pt-3 text-[14px]">
            <span className="font-semibold">Run timeline</span>
            <span style={{ color: C.slate }}>
              Total <Count p={p} a={0.05} b={at.report} to={185} fmt={(n) => `${Math.floor(n / 60)}m ${String(Math.round(n % 60)).padStart(2, "0")}s`} />
            </span>
          </div>
        </div>
        <GanttRow p={p} y={566} name="Copy data" a={0.02} b={at.copy + 0.04} left={0} width={22} dur="0:38" />
        <GanttRow p={p} y={594} name="Clean data" a={at.bronze} b={at.clean + 0.03} left={20} width={38} dur="1:12" />
        <GanttRow p={p} y={622} name="Star schema" a={at.silver} b={at.model + 0.03} left={56} width={28} dur="0:54" />
        <GanttRow p={p} y={650} name="Model refresh" a={at.gold} b={at.report} left={84} width={14} dur="0:21" />

        <motion.div
          className="absolute rounded-xl p-4 font-mono text-[13px] leading-[1.65] shadow-[0_20px_50px_-20px_rgba(10,28,61,.6)]"
          style={{ left: 520, top: 238, width: 470, background: "#0E2147", color: "#DCE6F7", opacity: code, y: codeY }}
        >
          <div className="mb-2 flex items-center justify-between font-sans text-[12px]" style={{ color: C.ice }}>
            <span>clean_and_dedupe.py</span>
            <span>PySpark</span>
          </div>
          <div>
            df = spark.read.table(<span style={{ color: "#F7B37F" }}>&quot;bronze.invoices&quot;</span>)
          </div>
          <div>clean = (df</div>
          <div>
            &nbsp;&nbsp;.dropDuplicates([<span style={{ color: "#F7B37F" }}>&quot;invoice_no&quot;</span>, <span style={{ color: "#F7B37F" }}>&quot;line_no&quot;</span>])
          </div>
          <div>
            &nbsp;&nbsp;.withColumn(<span style={{ color: "#F7B37F" }}>&quot;customer&quot;</span>, upper(trim(<span style={{ color: "#F7B37F" }}>&quot;customer&quot;</span>))))
          </div>
          <div>
            clean.write.saveAsTable(<span style={{ color: "#F7B37F" }}>&quot;silver.invoices&quot;</span>)
          </div>
        </motion.div>
      </Chrome>
    </Camera>
  );
}

/* ───────────────────────── 2. Dashboard ───────────────────────── */

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const rev = [312, 298, 351, 366, 402, 468, 431, 419, 445, 472, 455, 501];
const ly = [290, 281, 318, 330, 351, 396, 389, 377, 401, 412, 408, 436];

function Bar({ p, i, x, w, h, base }: { p: MotionValue<number>; i: number; x: number; w: number; h: number; base: number }) {
  const s = useSeg(p, 0.08 + i * 0.022, 0.2 + i * 0.022);
  const hh = useTransform(s, (v) => v * h);
  const yy = useTransform(hh, (v) => base - v);
  return <motion.rect x={x} width={w} rx="4" fill={i === 5 ? C.orange : C.navy} height={hh} y={yy} />;
}

function HBar({ p, i, label, value, pct }: { p: MotionValue<number>; i: number; label: string; value: string; pct: number }) {
  const s = useSeg(p, 0.14 + i * 0.04, 0.34 + i * 0.04);
  return (
    <div className="mb-4">
      <div className="mb-1.5 flex justify-between text-[14px]">
        <span>{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="h-3 rounded-full" style={{ background: C.mist }}>
        <motion.div className="h-3 origin-left rounded-full" style={{ width: `${pct}%`, background: i === 0 ? C.orange : C.navy, scaleX: s }} />
      </div>
    </div>
  );
}

function Kpi({ p, x, label, children, delta, good = true }: { p: MotionValue<number>; x: number; label: string; children: React.ReactNode; delta: string; good?: boolean }) {
  const s = useSeg(p, 0.02, 0.1);
  return (
    <motion.div className="absolute rounded-xl border bg-white px-5 py-4" style={{ left: x, top: 70, width: 266, height: 104, borderColor: C.rule, opacity: s }}>
      <div className="text-[13px]" style={{ color: C.slate }}>{label}</div>
      <div className="mt-1 text-[30px] font-semibold leading-none tracking-tight" style={{ fontStretch: "110%" }}>{children}</div>
      <div className="mt-2 text-[13px] font-medium" style={{ color: good ? "#14724D" : "#B4470B" }}>{delta}</div>
    </motion.div>
  );
}

export function DashboardScreen({ p }: { p: MotionValue<number> }) {
  const line = useSeg(p, 0.22, 0.5);
  const tip = useSeg(p, 0.62, 0.68);
  const plot = { left: 64, right: 724, top: 252, bottom: 470 };
  const slot = (plot.right - plot.left) / 12;
  const max = 520;
  const yOf = (v: number) => plot.bottom - (v / max) * (plot.bottom - plot.top);
  const lyPath = ly.map((v, i) => `${i ? "L" : "M"}${plot.left + i * slot + slot / 2} ${yOf(v)}`).join(" ");
  return (
    <Camera p={p} from={0.58} to={0.86} zoom={1.55} fx={RAIL + 366} fy={TOP + 300}>
      <Chrome
        crumbs={["Sales workspace", "Reports", "Sales overview"]}
        right={
          <>
            {["Year: 2026", "Region: All"].map((c) => (
              <span key={c} className="rounded-md border px-2.5 py-1 text-[13px]" style={{ borderColor: C.rule }}>{c}</span>
            ))}
            <span className="text-[13px]" style={{ color: C.slate }}>Refreshed 06:02</span>
          </>
        }
      >
        <div className="absolute left-6 top-5 text-[22px] font-semibold" style={{ fontStretch: "110%" }}>Sales overview</div>

        <Kpi p={p} x={24} label="Revenue" delta="+12.4% vs last year">
          <Count p={p} a={0.04} b={0.36} to={4.82} fmt={(n) => `$${n.toFixed(2)}M`} />
        </Kpi>
        <Kpi p={p} x={302} label="Gross margin" delta="+1.9 pts">
          <Count p={p} a={0.04} b={0.36} to={38.6} fmt={(n) => `${n.toFixed(1)}%`} />
        </Kpi>
        <Kpi p={p} x={580} label="Orders" delta="+8.1%">
          <Count p={p} a={0.04} b={0.36} to={12904} fmt={fmtInt} />
        </Kpi>
        <Kpi p={p} x={858} label="Days to get paid" delta="6 days faster">
          <Count p={p} a={0.04} b={0.36} to={41} fmt={(n) => `${Math.round(n)} days`} />
        </Kpi>

        <div className="absolute rounded-xl border bg-white" style={{ left: 24, top: 190, width: 720, height: 320, borderColor: C.rule }}>
          <div className="flex items-center justify-between px-5 pt-4 text-[14px]">
            <span className="font-semibold">Revenue by month ($K)</span>
            <span className="flex items-center gap-4" style={{ color: C.slate }}>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: C.navy }} />2026</span>
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-4" style={{ background: C.ice }} />2025</span>
            </span>
          </div>
        </div>
        <svg className="absolute inset-0" width="1148" height="702" aria-hidden>
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={plot.left} x2={plot.right} y1={plot.bottom - k * 55} y2={plot.bottom - k * 55} stroke={C.mist} />
          ))}
          {rev.map((v, i) => (
            <Bar key={i} p={p} i={i} x={plot.left + i * slot + (slot - 30) / 2} w={30} h={(v / max) * (plot.bottom - plot.top)} base={plot.bottom} />
          ))}
          <motion.path d={lyPath} fill="none" stroke={C.ice} strokeWidth="2.5" style={{ pathLength: line }} />
          {months.map((m, i) => (
            <text key={m} x={plot.left + i * slot + slot / 2} y={plot.bottom + 20} textAnchor="middle" fontSize="12" fill={C.slate}>{m}</text>
          ))}
        </svg>

        <motion.div
          className="absolute rounded-lg px-3.5 py-2.5 text-[13px] text-white shadow-[0_14px_30px_-12px_rgba(10,28,61,.6)]"
          style={{ left: 392, top: 222, background: C.navy, opacity: tip }}
        >
          <div className="font-semibold">June 2026</div>
          <div>Revenue $468K</div>
          <div style={{ color: "#9FE3C4" }}>+18% vs June 2025</div>
        </motion.div>

        <div className="absolute rounded-xl border bg-white px-5 py-4" style={{ left: 760, top: 190, width: 364, height: 320, borderColor: C.rule }}>
          <div className="mb-4 text-[14px] font-semibold">Revenue by region</div>
          <HBar p={p} i={0} label="South" value="$1.64M" pct={100} />
          <HBar p={p} i={1} label="Midwest" value="$1.22M" pct={74} />
          <HBar p={p} i={2} label="West" value="$1.09M" pct={66} />
          <HBar p={p} i={3} label="Northeast" value="$0.87M" pct={53} />
        </div>

        <div className="absolute rounded-xl border bg-white px-5 py-3" style={{ left: 24, top: 526, width: 1100, height: 160, borderColor: C.rule }}>
          <div className="grid grid-cols-[1fr_140px_120px_260px] border-b pb-2 text-[13px]" style={{ color: C.slate, borderColor: C.rule }}>
            <span>Top products</span>
            <span className="text-right">Revenue</span>
            <span className="text-right">vs last year</span>
            <span className="pl-6">Share of revenue</span>
          </div>
          {[
            ["Sutures", "$1.61M", "+7.9%", 33],
            ["Hemostats", "$1.39M", "+2.6%", 29],
            ["Electrosurgery", "$1.32M", "+7.6%", 27],
          ].map(([n, r, d, s], i) => (
            <div key={n as string} className="grid grid-cols-[1fr_140px_120px_260px] items-center py-2 text-[14px]">
              <span>{n}</span>
              <span className="text-right font-medium">{r}</span>
              <span className="text-right" style={{ color: "#14724D" }}>{d}</span>
              <span className="pl-6">
                <span className="block h-2.5 rounded-full" style={{ background: C.mist }}>
                  <ShareBar p={p} i={i} pct={(s as number) * 2.6} />
                </span>
              </span>
            </div>
          ))}
        </div>
      </Chrome>
    </Camera>
  );
}

function ShareBar({ p, i, pct }: { p: MotionValue<number>; i: number; pct: number }) {
  const s = useSeg(p, 0.3 + i * 0.04, 0.48 + i * 0.04);
  return <motion.span className="block h-2.5 origin-left rounded-full" style={{ width: `${pct}%`, background: C.navy, scaleX: s }} />;
}

/* ───────────────────────── 3. Data quality ───────────────────────── */

const checks: { name: string; table: string; result: string; warn?: boolean }[] = [
  { name: "Row count matches source", table: "bronze.invoices", result: "12,055 = 12,055" },
  { name: "Duplicate invoice lines", table: "silver.invoices", result: "55 removed" },
  { name: "Product codes standardised", table: "silver.products", result: "515 fixed" },
  { name: "Unmapped products", table: "silver.products", result: "0 found" },
  { name: "Ambiguous product codes", table: "quarantine.products", result: "398 held back", warn: true },
  { name: "Month completeness", table: "gold.calendar", result: "Aug 2026 excluded" },
  { name: "Orphan rows", table: "gold.fact_sales", result: "0 found" },
  { name: "Totals match the ERP", table: "gold.fact_sales", result: "Matched" },
];

function CheckRow({ p, i, c }: { p: MotionValue<number>; i: number; c: (typeof checks)[number] }) {
  const at = 0.06 + i * 0.055;
  const res = useSeg(p, at - 0.005, at);
  return (
    <div className="flex items-center gap-4 border-b px-5" style={{ height: 66, borderColor: C.mist }}>
      <Status p={p} at={at} size={20} warn={c.warn} />
      <div className="min-w-0 flex-1">
        <div className="text-[15px] font-semibold">{c.name}</div>
        <div className="font-mono text-[12.5px]" style={{ color: C.slate }}>{c.table}</div>
      </div>
      <motion.span className="text-[14px] font-medium" style={{ opacity: res, color: c.warn ? "#9A6B07" : C.navy }}>{c.result}</motion.span>
    </div>
  );
}

function NightBar({ p, i, h, q }: { p: MotionValue<number>; i: number; h: number; q: number }) {
  const s = useSeg(p, 0.1 + i * 0.02, 0.24 + i * 0.02);
  return (
    <div className="flex h-full flex-1 flex-col justify-end gap-[3px]">
      <motion.div className="origin-bottom rounded-sm" style={{ height: q, background: C.orange, scaleY: s }} />
      <motion.div className="origin-bottom rounded-sm" style={{ height: h, background: C.navy, scaleY: s }} />
    </div>
  );
}

export function QualityScreen({ p }: { p: MotionValue<number> }) {
  const matched = useSeg(p, 0.55, 0.58);
  const passed = useTransform(p, (v) => Math.min(27, Math.max(0, Math.round(((v - 0.04) / 0.44) * 27))));
  const passedText = useTransform(passed, (n) => `${n} of 27 checks passed`);
  return (
    <Camera p={p} from={0.6} to={0.86} zoom={1.5} fx={RAIL + 1098} fy={TOP + 220}>
      <Chrome crumbs={["Sales workspace", "Monitoring", "Nightly checks"]} right={<span className="text-[13px]" style={{ color: C.slate }}>Run started 02:00</span>}>
        <div className="absolute left-6 top-5 flex items-center gap-4">
          <span className="text-[22px] font-semibold" style={{ fontStretch: "110%" }}>Data checks</span>
          <span className="rounded-full px-3 py-1 text-[13px] font-semibold" style={{ background: "#DDF3EA", color: "#14724D" }}>
            <motion.span>{passedText}</motion.span>
          </span>
        </div>

        <div className="absolute overflow-hidden rounded-xl border bg-white" style={{ left: 24, top: 70, width: 700, height: 616, borderColor: C.rule }}>
          <div className="flex justify-between border-b px-5 py-3 text-[13px]" style={{ color: C.slate, borderColor: C.rule }}>
            <span>Check</span>
            <span>Result</span>
          </div>
          {checks.map((c, i) => (
            <CheckRow key={c.name} p={p} i={i} c={c} />
          ))}
        </div>

        <div className="absolute rounded-xl border bg-white px-6 py-5" style={{ left: 740, top: 70, width: 384, height: 300, borderColor: C.rule }}>
          <div className="text-[15px] font-semibold">Reconciliation with the ERP</div>
          <div className="mt-5 text-[13px]" style={{ color: C.slate }}>ERP total</div>
          <div className="text-[26px] font-semibold tracking-tight" style={{ fontStretch: "108%" }}>{fmtMoney(17478530.67)}</div>
          <div className="mt-3 text-[13px]" style={{ color: C.slate }}>Lakehouse gold total</div>
          <div className="text-[26px] font-semibold tracking-tight" style={{ fontStretch: "108%" }}>
            <Count p={p} a={0.24} b={0.55} to={17478530.67} fmt={fmtMoney} />
          </div>
          <motion.div className="mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold" style={{ background: "#DDF3EA", color: "#14724D", opacity: matched }}>
            <Check size={15} /> Matched, difference $0.00
          </motion.div>
        </div>

        <div className="absolute rounded-xl border bg-white px-6 py-5" style={{ left: 740, top: 386, width: 384, height: 300, borderColor: C.rule }}>
          <div className="flex items-center justify-between text-[14px]">
            <span className="font-semibold">Rows per night</span>
            <span className="flex items-center gap-3 text-[12px]" style={{ color: C.slate }}>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm" style={{ background: C.navy }} />Accepted</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm" style={{ background: C.orange }} />Held back</span>
            </span>
          </div>
          <div className="mt-4 flex h-[190px] items-end gap-2">
            {[150, 162, 158, 171, 166, 149, 175, 168, 172, 180, 163, 169].map((h, i) => (
              <NightBar key={i} p={p} i={i} h={h * 0.95} q={[8, 4, 12, 6, 3, 9, 5, 14, 4, 7, 6, 10][i]} />
            ))}
          </div>
        </div>
      </Chrome>
    </Camera>
  );
}

/* ───────────────────────── 4. AI-ready model ───────────────────────── */

function Table({ x, y, name, fields, fact }: { x: number; y: number; name: string; fields: string[]; fact?: boolean }) {
  return (
    <div className="absolute overflow-hidden rounded-xl border bg-white shadow-[0_8px_20px_-14px_rgba(10,28,61,.4)]" style={{ left: x, top: y, width: 200, borderColor: fact ? C.orange : C.rule }}>
      <div className="px-4 py-2.5 text-[15px] font-semibold" style={{ background: fact ? C.orange : C.navy, color: "#fff" }}>{name}</div>
      {fields.map((f) => (
        <div key={f} className="border-t px-4 py-1.5 text-[13.5px]" style={{ borderColor: C.mist }}>{f}</div>
      ))}
    </div>
  );
}

function Rel({ p, d, i }: { p: MotionValue<number>; d: string; i: number }) {
  const s = useSeg(p, 0.02 + i * 0.03, 0.14 + i * 0.03);
  return <motion.path d={d} fill="none" stroke={C.slate} strokeWidth="1.6" style={{ pathLength: s }} />;
}

function AnswerBar({ p, i, label, pct, hi }: { p: MotionValue<number>; i: number; label: string; pct: number; hi?: boolean }) {
  const s = useSeg(p, 0.58 + i * 0.025, 0.68 + i * 0.025);
  return (
    <div className="flex items-center gap-3 text-[14px]">
      <span className="w-[86px]">{label}</span>
      <span className="h-3 flex-1 rounded-full" style={{ background: C.mist }}>
        <motion.span className="block h-3 origin-left rounded-full" style={{ width: `${pct}%`, background: hi ? C.orange : C.navy, scaleX: s }} />
      </span>
    </div>
  );
}

export function AiScreen({ p }: { p: MotionValue<number> }) {
  const dots = useTransform(p, [0.3, 0.32, 0.38, 0.4], [0, 1, 1, 0]);
  const answer = useSeg(p, 0.38, 0.4);
  const chart = useSeg(p, 0.56, 0.6);
  const note = useSeg(p, 0.7, 0.74);
  const q = "Which region grew fastest this quarter?";
  const a = "South grew fastest: revenue up 18.2% on last quarter, led by sutures and staplers.";
  return (
    <Camera p={p} from={0.62} to={0.88} zoom={1.32} fx={RAIL + 1124} fy={TOP + 360}>
      <Chrome crumbs={["Sales workspace", "Semantic models", "Sales"]} right={<span className="text-[13px]" style={{ color: C.slate }}>42 measures, all described</span>}>
        <svg className="absolute inset-0" width="1148" height="702" aria-hidden>
          <Rel p={p} i={0} d="M240 300 C 190 300, 160 250, 140 200" />
          <Rel p={p} i={1} d="M440 300 C 490 300, 520 250, 540 200" />
          <Rel p={p} i={2} d="M240 380 C 190 380, 160 450, 140 500" />
          <Rel p={p} i={3} d="M440 380 C 490 380, 520 450, 540 500" />
        </svg>
        <Table x={40} y={60} name="Date" fields={["Date", "Month", "Quarter"]} />
        <Table x={440} y={60} name="Product" fields={["Product", "Category", "Manufacturer"]} />
        <Table x={240} y={255} name="Sales" fields={["Revenue", "Quantity", "Margin %", "Revenue QoQ %"]} fact />
        <Table x={40} y={500} name="Customer" fields={["Customer", "Segment", "Facility"]} />
        <Table x={440} y={500} name="Region" fields={["Region", "State", "Country"]} />

        <div className="absolute flex flex-col rounded-xl border bg-white" style={{ left: 700, top: 20, width: 424, height: 666, borderColor: C.rule }}>
          <div className="flex items-center gap-2 border-b px-5 py-3.5 text-[15px] font-semibold" style={{ borderColor: C.rule }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: C.orange }} />
            Ask your data
          </div>
          <div className="flex-1 space-y-4 p-5">
            <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md px-4 py-3 text-[17px] text-white" style={{ background: C.navy }}>
              <Typed p={p} a={0.06} b={0.28} text={q} />
            </div>
            <motion.div className="flex w-fit gap-1.5 rounded-2xl px-4 py-3" style={{ background: C.mist, opacity: dots }}>
              {[0, 1, 2].map((k) => (
                <span key={k} className="h-2 w-2 animate-bounce rounded-full" style={{ background: C.slate, animationDelay: `${k * 0.15}s` }} />
              ))}
            </motion.div>
            <motion.div className="rounded-2xl rounded-bl-md px-4 py-3 text-[17px] leading-snug" style={{ background: C.mist, opacity: answer }}>
              <Typed p={p} a={0.4} b={0.56} text={a} />
              <motion.div className="mt-4 space-y-2.5 rounded-xl bg-white p-4" style={{ opacity: chart }}>
                <AnswerBar p={p} i={0} label="South" pct={92} hi />
                <AnswerBar p={p} i={1} label="West" pct={61} />
                <AnswerBar p={p} i={2} label="Midwest" pct={48} />
                <AnswerBar p={p} i={3} label="Northeast" pct={27} />
              </motion.div>
            </motion.div>
            <motion.div className="text-[13px]" style={{ color: C.slate, opacity: note }}>
              Answered from the measure <span className="font-semibold" style={{ color: C.navy }}>Revenue QoQ %</span> in the Sales model, the same one the report uses.
            </motion.div>
          </div>
          <div className="m-4 rounded-xl border px-4 py-3 text-[15px]" style={{ borderColor: C.rule, color: C.slate }}>Ask a question about your data</div>
        </div>
      </Chrome>
    </Camera>
  );
}
