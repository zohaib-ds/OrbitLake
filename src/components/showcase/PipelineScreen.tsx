"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { AppFrame, BODY, Btn, Camera, G, I, Icon, Num, Stat, StatText, Tag, int, useSeg } from "./ui";

// Body layout (relative to the area under the ribbon)
const LEFT = 196; // activities pane width
const CANVAS_W = 844;
const PROPS_X = LEFT + CANVAS_W; // 1040
const OUT_Y = 476;

// Stage timings along the scroll (0 → 1)
const T = {
  lookup: [0.02, 0.06],
  forEach: [0.06, 0.3],
  silver: [0.3, 0.4],
  gate: [0.4, 0.43],
  gold: [0.43, 0.52],
  refresh: [0.52, 0.58],
} as const;

function Act({ p, x, y, type, icon, name, detail, s, e, done = "ok", w = 152 }: { p: MotionValue<number>; x: number; y: number; type: string; icon: keyof typeof Icon; name: string; detail?: string; s: number; e: number; done?: "ok" | "skip"; w?: number }) {
  const border = useTransform(p, (v) => (v >= s && v < e ? G.blue : v >= e && done === "ok" ? "#8CCB9B" : G.border));
  return (
    <motion.div className="absolute rounded-md border bg-white shadow-[0_1px_2px_rgba(31,35,40,.06)]" style={{ left: x, top: y, width: w, height: 68, borderColor: border }}>
      <div className="flex items-center justify-between border-b px-2.5 py-1" style={{ borderColor: G.line }}>
        <span className="flex items-center gap-1.5 text-[11px]" style={{ color: G.sub }}>
          <I name={icon} size={12} /> {type}
        </span>
        <Stat p={p} s={s} e={e} size={13} done={done} />
      </div>
      <div className="truncate px-2.5 pt-1 text-[12.5px] font-semibold">{name}</div>
      {detail && <div className="ui-mono truncate px-2.5 text-[10.5px]" style={{ color: G.faint }}>{detail}</div>}
    </motion.div>
  );
}

function Edge({ p, d, at, fail, label, lx, ly }: { p: MotionValue<number>; d: string; at: number; fail?: boolean; label?: string; lx?: number; ly?: number }) {
  const stroke = useTransform(p, (v) => (fail ? G.red : v >= at ? G.green : "#B6C0CC"));
  return (
    <g>
      <motion.path d={d} fill="none" strokeWidth="1.6" strokeDasharray={fail ? "4 3" : undefined} style={{ stroke }} />
      {label && (
        <g transform={`translate(${lx} ${ly})`}>
          <rect x="-16" y="-8" width="32" height="16" rx="8" fill="#fff" stroke={fail ? G.red : G.green} strokeWidth="1" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="10" fontWeight="600" fill={fail ? G.red : G.green}>{label}</text>
        </g>
      )}
    </g>
  );
}

const tables: [string, number][] = [
  ["sap.VBAK", 214502],
  ["sap.VBAP", 612380],
  ["sap.KNA1", 18204],
  ["sap.MARA", 40991],
  ["sfdc.Opportunity", 96230],
  ["sfdc.Account", 21877],
  ["sp.Budget_2026", 4146],
];

function CopyRow({ p, k, name }: { p: MotionValue<number>; k: number; name: string }) {
  const s = T.forEach[0] + 0.01 + k * 0.026;
  const e = s + 0.07 + (k % 3) * 0.015;
  const fill = useSeg(p, s, e);
  return (
    <div className="flex h-[19px] items-center gap-2 px-3 text-[11px]">
      <span className="ui-mono w-[104px] truncate" style={{ color: G.text }}>{name}</span>
      <span className="relative h-[5px] flex-1 overflow-hidden rounded-full" style={{ background: G.line }}>
        <motion.span className="absolute inset-y-0 left-0 w-full origin-left rounded-full" style={{ background: G.blue, scaleX: fill }} />
      </span>
      <Stat p={p} s={s} e={e} size={12} />
    </div>
  );
}

function OutRow({ p, name, type, start, s, e, secs, read, written, mbps, skip }: { p: MotionValue<number>; name: string; type: string; start: string; s: number; e: number; secs: number; read?: number; written?: number; mbps?: string; skip?: boolean }) {
  const shown = useTransform(p, (v) => (v >= s - 0.005 || skip ? 1 : 0.35));
  return (
    <motion.div className="grid h-6 grid-cols-[200px_120px_110px_90px_120px_120px_120px_1fr] items-center border-b px-3 text-[11.5px]" style={{ borderColor: G.line, opacity: shown }}>
      <span className="flex items-center gap-1.5 truncate font-medium">{name}</span>
      <span style={{ color: G.sub }}>{type}</span>
      <span className="tabular-nums" style={{ color: G.sub }}>{start}</span>
      <span className="tabular-nums">{skip ? "—" : <Num p={p} a={s} b={e} to={secs} fmt={(n) => `${Math.round(n)}s`} />}</span>
      {skip ? (
        <span><Tag>Skipped</Tag></span>
      ) : (
        <StatText p={p} s={s} e={e} />
      )}
      <span className="text-right tabular-nums">{read !== undefined ? <Num p={p} a={s} b={e} to={read} fmt={int} /> : "—"}</span>
      <span className="text-right tabular-nums">{written !== undefined ? <Num p={p} a={s} b={e} to={written} fmt={int} /> : "—"}</span>
      <span className="pr-1 text-right tabular-nums" style={{ color: G.sub }}>{mbps ?? "—"}</span>
    </motion.div>
  );
}

function RunBadge({ p }: { p: MotionValue<number> }) {
  return <StatText p={p} s={0.01} e={T.refresh[1]} />;
}

export function PipelineScreen({ p }: { p: MotionValue<number> }) {
  const total = tables.reduce((a, [, n]) => a + n, 0);
  return (
    <Camera p={p} from={0.62} to={0.88} zoom={1.75} fx={LEFT + 400} fy={BODY + 250}>
      <AppFrame
        app="Data Factory"
        crumbs={["Sales workspace", "pl_sales_daily"]}
        tabs={["Home", "Activities", "Run", "View"]}
        active="Home"
        actions={
          <>
            <Btn icon="save">Save</Btn>
            <Btn icon="check">Validate</Btn>
            <Btn icon="clock">Schedule</Btn>
            <Btn icon="play" primary>Run</Btn>
          </>
        }
      >
        {/* activities pane */}
        <div className="absolute inset-y-0 left-0 border-r bg-white" style={{ width: LEFT, borderColor: G.border }}>
          <div className="px-3 pb-2 pt-3 text-[12px] font-semibold">Activities</div>
          <div className="mx-3 mb-2 flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11.5px]" style={{ borderColor: G.border, color: G.faint }}>
            <I name="search" size={12} /> Search activities
          </div>
          {[
            ["Move and transform", [["copy", "Copy data"], ["table", "Dataflow"]]],
            ["Orchestrate", [["loop", "ForEach"], ["branch", "If condition"], ["share", "Invoke pipeline"], ["clock", "Wait"]]],
            ["Transform", [["code", "Notebook"], ["db", "Stored procedure"]]],
            ["Publish", [["refresh", "Semantic model refresh"], ["bell", "Teams message"]]],
          ].map(([group, items]) => (
            <div key={group as string} className="mb-1.5">
              <div className="flex items-center gap-1 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.04em]" style={{ color: G.faint }}>
                <I name="chevDown" size={10} /> {group as string}
              </div>
              {(items as string[][]).map(([icon, label]) => (
                <div key={label} className="flex items-center gap-2 px-5 py-[5px] text-[12px]" style={{ color: G.text }}>
                  <span style={{ color: G.sub }}><I name={icon as keyof typeof Icon} size={13} /></span>
                  {label}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* canvas */}
        <div className="absolute top-0 overflow-hidden" style={{ left: LEFT, width: CANVAS_W, height: OUT_Y, backgroundImage: `radial-gradient(${G.border} 1px, transparent 1px)`, backgroundSize: "16px 16px" }}>
          <div className="absolute left-4 top-3 flex items-center gap-2 text-[11.5px]" style={{ color: G.sub }}>
            <span className="font-semibold" style={{ color: G.text }}>pl_sales_daily</span>
            <Tag tone="blue">Parameters: load_date</Tag>
            <Tag>Trigger: daily 02:00</Tag>
          </div>
          <svg className="absolute inset-0" width={CANVAS_W} height={OUT_Y} aria-hidden>
            <Edge p={p} at={T.lookup[1]} d="M156 184 L180 184" />
            <Edge p={p} at={T.forEach[1]} d="M460 184 L486 184" />
            <Edge p={p} at={T.silver[1]} d="M562 218 L562 300" />
            <Edge p={p} at={T.gate[1]} d="M638 334 L672 334" label="True" lx={655} ly={318} />
            <Edge p={p} at={T.gold[1]} d="M748 368 L748 400" />
            <Edge p={p} at={1} d="M562 368 L562 400" fail label="False" lx={590} ly={384} />
          </svg>

          <Act p={p} x={16} y={150} w={140} type="Lookup" icon="search" name="Get watermarks" detail="ctl.watermarks" s={T.lookup[0]} e={T.lookup[1]} />

          <ForEachBox p={p} />

          <Act p={p} x={486} y={150} type="Notebook" icon="code" name="nb_silver_transform" detail="Spark pool: medium" s={T.silver[0]} e={T.silver[1]} />
          <Act p={p} x={486} y={300} type="If condition" icon="branch" name="Quality gate" detail="@equals(dq_failed, 0)" s={T.gate[0]} e={T.gate[1]} />
          <Act p={p} x={672} y={300} type="Notebook" icon="code" name="nb_gold_star_schema" detail="fact_sales + 4 dims" s={T.gold[0]} e={T.gold[1]} />
          <Act p={p} x={672} y={400} type="Refresh" icon="refresh" name="Refresh Sales model" detail="Direct Lake" s={T.refresh[0]} e={T.refresh[1]} />
          <Act p={p} x={486} y={400} type="Teams" icon="bell" name="Alert data team" detail="#data-incidents" s={T.gate[1]} e={T.gate[1] + 0.001} done="skip" />
        </div>

        {/* properties */}
        <div className="absolute top-0 border-l bg-white" style={{ left: PROPS_X, width: 1280 - PROPS_X, height: OUT_Y, borderColor: G.border }}>
          <div className="flex items-center justify-between px-3.5 pt-3">
            <span className="text-[12.5px] font-semibold">Copy to bronze</span>
            <I name="dots" />
          </div>
          <div className="mt-2 flex gap-3.5 border-b px-3.5 text-[11.5px]" style={{ borderColor: G.line }}>
            {["General", "Source", "Destination", "Settings"].map((t) => (
              <span key={t} className="pb-1.5" style={t === "Source" ? { color: G.text, fontWeight: 600, boxShadow: `inset 0 -2px 0 ${G.orange}` } : { color: G.sub }}>{t}</span>
            ))}
          </div>
          <div className="space-y-2.5 px-3.5 pt-3">
            {[
              ["Connection", "SAP HANA (prod-erp)"],
              ["Use query", "Query"],
            ].map(([k, v]) => (
              <Field key={k} k={k} v={v} />
            ))}
            <div>
              <div className="mb-1 text-[11px]" style={{ color: G.sub }}>Query</div>
              <div className="ui-mono rounded-md border px-2 py-1.5 text-[10.5px] leading-[1.55]" style={{ borderColor: G.border, background: G.bg }}>
                <div><span style={{ color: "#CF222E" }}>SELECT</span> * <span style={{ color: "#CF222E" }}>FROM</span> SAPABAP1.VBAP</div>
                <div><span style={{ color: "#CF222E" }}>WHERE</span> AEDAT &gt; <span style={{ color: "#0A3069" }}>&apos;@{"{"}item().watermark{"}"}&apos;</span></div>
              </div>
            </div>
            {[
              ["Partition option", "Dynamic range on VBELN"],
              ["Destination", "lh_bronze / Tables / sap_vbap"],
              ["Table action", "Append"],
              ["Degree of copy parallelism", "8"],
              ["Retry", "2 times, 60s apart"],
            ].map(([k, v]) => (
              <Field key={k} k={k} v={v} />
            ))}
          </div>
        </div>

        {/* output */}
        <div className="absolute border-t bg-white" style={{ left: LEFT, top: OUT_Y, width: 1280 - LEFT, height: 716 - OUT_Y, borderColor: G.border }}>
          <div className="flex items-center justify-between px-3 pt-2">
            <div className="flex gap-4 text-[12px]">
              {["Output", "Parameters", "Variables"].map((t) => (
                <span key={t} className="pb-1.5" style={t === "Output" ? { fontWeight: 600, boxShadow: `inset 0 -2px 0 ${G.orange}` } : { color: G.sub }}>{t}</span>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[11.5px]" style={{ color: G.sub }}>
              <span>Run ID <span className="ui-mono">8f3c1a2e-41d9-4c55</span></span>
              <span>Rows copied <span className="font-semibold" style={{ color: G.text }}><Num p={p} a={T.forEach[0]} b={T.forEach[1]} to={total} fmt={int} /></span></span>
              <RunBadge p={p} />
            </div>
          </div>
          <div className="mt-1 grid h-6 grid-cols-[200px_120px_110px_90px_120px_120px_120px_1fr] items-center border-y px-3 text-[11px] font-semibold" style={{ borderColor: G.line, background: G.bg, color: G.sub }}>
            <span>Activity name</span>
            <span>Type</span>
            <span>Run start</span>
            <span>Duration</span>
            <span>Status</span>
            <span className="text-right">Rows read</span>
            <span className="text-right">Rows written</span>
            <span className="pr-1 text-right">Throughput</span>
          </div>
          <OutRow p={p} name="Get watermarks" type="Lookup" start="02:00:04" s={T.lookup[0]} e={T.lookup[1]} secs={3} />
          <OutRow p={p} name="Copy to bronze (7 of 7)" type="Copy data" start="02:00:08" s={T.forEach[0]} e={T.forEach[1]} secs={146} read={total} written={total} mbps="38.4 MB/s" />
          <OutRow p={p} name="nb_silver_transform" type="Notebook" start="02:02:36" s={T.silver[0]} e={T.silver[1]} secs={72} read={1008330} written={996118} />
          <OutRow p={p} name="Quality gate" type="If condition" start="02:03:49" s={T.gate[0]} e={T.gate[1]} secs={1} />
          <OutRow p={p} name="nb_gold_star_schema" type="Notebook" start="02:03:51" s={T.gold[0]} e={T.gold[1]} secs={54} read={996118} written={996118} />
          <OutRow p={p} name="Refresh Sales model" type="Refresh" start="02:04:46" s={T.refresh[0]} e={T.refresh[1]} secs={21} />
          <OutRow p={p} name="Alert data team" type="Teams" start="—" s={T.gate[1]} e={T.gate[1]} secs={0} skip />
        </div>
      </AppFrame>
    </Camera>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="mb-1 text-[11px]" style={{ color: G.sub }}>{k}</div>
      <div className="flex h-7 items-center justify-between rounded-md border px-2 text-[12px]" style={{ borderColor: G.border }}>
        <span className="truncate">{v}</span>
        <I name="chevDown" size={11} color={G.faint} />
      </div>
    </div>
  );
}

function ForEachBox({ p }: { p: MotionValue<number> }) {
  const border = useTransform(p, (v) => (v >= T.forEach[0] && v < T.forEach[1] ? G.blue : v >= T.forEach[1] ? "#8CCB9B" : G.border));
  return (
    <motion.div className="absolute rounded-lg border-[1.5px] border-dashed" style={{ left: 180, top: 70, width: 280, height: 226, borderColor: border, background: "rgba(255,255,255,.7)" }}>
      <div className="flex items-center justify-between px-3 pt-2 text-[11px]" style={{ color: G.sub }}>
        <span className="flex items-center gap-1.5">
          <I name="loop" size={12} /> ForEach
          <span className="font-semibold" style={{ color: G.text }}>For each source table</span>
        </span>
        <Tag tone="blue">Batch 8</Tag>
      </div>
      <div className="mx-3 mt-2 flex items-center justify-between rounded-md border bg-white px-2.5 py-1.5" style={{ borderColor: G.border }}>
        <span className="flex items-center gap-1.5 text-[12px] font-semibold"><I name="copy" size={12} color={G.sub} /> Copy to bronze</span>
        <span className="text-[10.5px]" style={{ color: G.faint }}>@item().table</span>
      </div>
      <div className="mt-2">
        {tables.map(([n], k) => (
          <CopyRow key={n} p={p} k={k} name={n} />
        ))}
      </div>
    </motion.div>
  );
}
