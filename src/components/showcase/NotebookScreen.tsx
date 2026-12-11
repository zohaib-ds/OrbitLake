"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { AppFrame, BODY, Btn, Camera, G, I, Num, Stat, Tag, int, useSeg } from "./ui";

const K = "#CF222E"; // keyword
const S = "#0A3069"; // string
const F = "#8250DF"; // function
const N = "#0550AE"; // number / constant
const C = "#6E7781"; // comment

type Tok = [string, string?];
const py: Tok[][] = [
  [["from", K], [" pyspark.sql "], ["import", K], [" functions "], ["as", K], [" F, Window"]],
  [],
  [["src"], [" = spark.read."], ["table", F], ["("], ['"bronze.sap_vbap"', S], [")."], ["filter", F], ["(F.col("], ['"_load_date"', S], [") == load_date)"]],
  [["w"], [" = Window."], ["partitionBy", F], ["("], ['"vbeln"', S], [", "], ['"posnr"', S], [")."], ["orderBy", F], ["(F.col("], ['"aedat"', S], [")."], ["desc", F], ["())"]],
  [],
  [["latest = (src."], ["withColumn", F], ["("], ['"rn"', S], [", F."], ["row_number", F], ["()."], ["over", F], ["(w))"]],
  [["          ."], ["filter", F], ["("], ['"rn = 1"', S], [")."], ["drop", F], ["("], ['"rn"', S], [")"]],
  [["          ."], ["withColumn", F], ["("], ['"customer_id"', S], [", F."], ["upper", F], ["(F."], ["trim", F], ["("], ['"kunnr"', S], [")))"]],
  [["          ."], ["withColumn", F], ["("], ['"net_value_usd"', S], [", F.col("], ['"netwr"', S], [") * F.col("], ['"fx_rate"', S], [")))"]],
];
const sql: Tok[][] = [
  [["MERGE INTO", K], [" silver.sales_orders "], ["AS", K], [" t"]],
  [["USING", K], [" latest_v "], ["AS", K], [" s"]],
  [["ON", K], [" t.order_id = s.vbeln "], ["AND", K], [" t.line_no = s.posnr "], ["AND", K], [" t.is_current"]],
  [["WHEN MATCHED AND", K], [" t.row_hash <> s.row_hash "], ["THEN", K]],
  [["  UPDATE SET", K], [" t.is_current = "], ["false", N], [", t.valid_to = s.aedat"]],
  [["WHEN NOT MATCHED THEN INSERT", K], [" *  "], ["-- new and changed rows get a fresh version", C]],
];

function Code({ lines, n0 = 1 }: { lines: Tok[][]; n0?: number }) {
  return (
    <div className="ui-mono text-[11.5px] leading-[18px]">
      {lines.map((l, i) => (
        <div key={i} className="flex">
          <span className="w-7 shrink-0 select-none pr-2 text-right" style={{ color: G.faint }}>{n0 + i}</span>
          <span className="whitespace-pre">
            {l.map(([t, c], j) => (
              <span key={j} style={c ? { color: c } : undefined}>{t}</span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function ExecCount({ p, s, e, n }: { p: MotionValue<number>; s: number; e: number; n: number }) {
  const label = useTransform(p, (v) => (v < s ? "[ ]" : v < e ? "[*]" : `[${n}]`));
  return (
    <div className="flex w-[44px] shrink-0 flex-col items-end gap-1.5 pr-2 pt-2">
      <motion.span className="ui-mono text-[11px]" style={{ color: G.faint }}>{label}</motion.span>
      <Stat p={p} s={s} e={e} size={13} />
    </div>
  );
}

function SparkJobs({ p, s, e, jobs, secs }: { p: MotionValue<number>; s: number; e: number; jobs: number; secs: number }) {
  const f = useSeg(p, s, e);
  const op = useSeg(p, s, s + 0.01);
  return (
    <motion.div className="flex items-center gap-2.5 border-t px-3 py-1.5 text-[11px]" style={{ borderColor: G.line, color: G.sub, opacity: op }}>
      <I name="spark" size={12} color={G.orange} />
      <span>Spark jobs ({jobs})</span>
      <span className="relative h-[5px] w-[180px] overflow-hidden rounded-full" style={{ background: G.line }}>
        <motion.span className="absolute inset-y-0 left-0 w-full origin-left" style={{ background: G.green, scaleX: f }} />
      </span>
      <Num p={p} a={s} b={e} to={secs} fmt={(n) => `${n.toFixed(1)} s`} />
    </motion.div>
  );
}

function Cell({ p, y, h, s, e, n, children, selected }: { p: MotionValue<number>; y: number; h: number; s: number; e: number; n: number; children: React.ReactNode; selected?: boolean }) {
  return (
    <div className="absolute flex" style={{ left: 4, top: y, width: 774, height: h }}>
      <ExecCount p={p} s={s} e={e} n={n} />
      <div className="relative flex-1 overflow-hidden rounded-md border bg-white" style={{ borderColor: selected ? G.blue : G.border, boxShadow: selected ? `inset 3px 0 0 ${G.blue}` : undefined }}>
        {children}
      </div>
    </div>
  );
}

function Stage({ p, name, s, e, tasks }: { p: MotionValue<number>; name: string; s: number; e: number; tasks: number }) {
  const f = useSeg(p, s, e);
  return (
    <div className="px-3.5 py-1.5">
      <div className="flex justify-between text-[11px]">
        <span className="truncate">{name}</span>
        <span className="tabular-nums" style={{ color: G.sub }}><Num p={p} a={s} b={e} to={tasks} fmt={(x) => `${Math.round(x)}/${tasks}`} /></span>
      </div>
      <div className="mt-1 h-[5px] overflow-hidden rounded-full" style={{ background: G.line }}>
        <motion.div className="h-full w-full origin-left" style={{ background: G.blue, scaleX: f }} />
      </div>
    </div>
  );
}

function TaskChart({ p }: { p: MotionValue<number> }) {
  const bars = [6, 14, 26, 32, 32, 30, 22, 12, 4, 18, 30, 32, 28, 16, 8, 3, 10, 24, 20, 6];
  return (
    <div className="flex h-[70px] items-end gap-[3px] px-3.5">
      {bars.map((b, i) => (
        <TaskBar key={i} p={p} i={i} h={b} />
      ))}
    </div>
  );
}
function TaskBar({ p, i, h }: { p: MotionValue<number>; i: number; h: number }) {
  const at = 0.06 + i * 0.024;
  const s = useSeg(p, at, at + 0.02);
  return <motion.span className="flex-1 origin-bottom rounded-[1px]" style={{ height: h * 2, background: i % 10 > 6 ? G.orange : G.navy, scaleY: s }} />;
}

export function NotebookScreen({ p }: { p: MotionValue<number> }) {
  const c2 = [0.06, 0.22];
  const c3 = [0.24, 0.42];
  const c4 = [0.44, 0.52];
  const out2 = useSeg(p, c2[1], c2[1] + 0.02);
  const out3 = useSeg(p, c3[1], c3[1] + 0.02);
  const out4 = useSeg(p, c4[1], c4[1] + 0.02);
  const busy = useTransform(p, (v) => (v > 0.05 && v < c4[1] ? 1 : 0));
  const idle = useTransform(busy, (b) => 1 - b);
  const MAIN_X = 220;

  return (
    <Camera p={p} from={0.6} to={0.86} zoom={1.75} fx={MAIN_X + 520} fy={BODY + 500}>
      <AppFrame
        app="Notebooks"
        crumbs={["Sales workspace", "nb_silver_transform"]}
        tabs={["Home", "Edit", "Run", "View"]}
        active="Run"
        actions={
          <>
            <Btn icon="play" primary>Run all</Btn>
            <Btn>Stop session</Btn>
            <Btn icon="table">Variables</Btn>
          </>
        }
      >
        {/* explorer */}
        <div className="absolute inset-y-0 left-0 border-r bg-white" style={{ width: MAIN_X, borderColor: G.border }}>
          <div className="flex items-center justify-between px-3 pt-3 text-[12px] font-semibold">
            Lakehouse explorer <I name="dots" />
          </div>
          <div className="mx-3 mt-2 flex items-center gap-1.5 rounded-md px-2 py-1 text-[11.5px]" style={{ background: G.bg }}>
            <I name="db" size={12} color={G.blue} /> <span className="font-medium">lh_sales</span> <Tag tone="blue">Default</Tag>
          </div>
          <div className="mt-2 text-[11.5px]">
            {[
              ["folder", "Tables", 0, true],
              ["folder", "bronze", 1, true],
              ["table", "sap_vbak", 2],
              ["table", "sap_vbap", 2, false, true],
              ["table", "sfdc_opportunity", 2],
              ["folder", "silver", 1, true],
              ["table", "sales_orders", 2],
              ["table", "customers", 2],
              ["folder", "gold", 1, true],
              ["table", "fact_sales", 2],
              ["table", "dim_customer", 2],
              ["table", "dim_product", 2],
              ["table", "dim_date", 2],
              ["folder", "Files", 0],
            ].map(([icon, label, depth, open, sel]) => (
              <div key={label as string} className="flex items-center gap-1.5 py-[3px]" style={{ paddingLeft: 12 + (depth as number) * 14, background: sel ? G.blueBg : undefined }}>
                <span style={{ color: G.faint }}><I name={open ? "chevDown" : "chev"} size={9} /></span>
                <span style={{ color: icon === "folder" ? G.amber : G.sub }}><I name={icon as "folder" | "table"} size={12} /></span>
                <span className="ui-mono text-[11px]">{label as string}</span>
              </div>
            ))}
          </div>
        </div>

        {/* notebook */}
        <div className="absolute inset-y-0 overflow-hidden" style={{ left: MAIN_X, width: 790 }}>
          <div className="flex h-11 items-center justify-between border-b bg-white px-4" style={{ borderColor: G.border }}>
            <div className="flex items-center gap-2 text-[12px]">
              <span className="font-semibold">nb_silver_transform</span>
              <Tag>PySpark (Python)</Tag>
              <Tag tone="blue">Attached: lh_sales</Tag>
            </div>
            <div className="relative h-5 w-[110px] text-[11.5px]">
              <motion.span className="absolute right-0 flex items-center gap-1.5" style={{ opacity: idle, color: G.green }}>
                <span className="h-2 w-2 rounded-full" style={{ background: G.green }} /> Session ready
              </motion.span>
              <motion.span className="absolute right-0 flex items-center gap-1.5" style={{ opacity: busy, color: G.blue }}>
                <span className="animate-pulse h-2 w-2 rounded-full" style={{ background: G.blue }} /> Running
              </motion.span>
            </div>
          </div>

          <div className="relative" style={{ height: 670 }}>
            <div className="absolute flex" style={{ left: 4, top: 8, width: 774 }}>
              <div className="w-[44px]" />
              <div className="flex-1 px-3 py-1">
                <div className="text-[15px] font-semibold">Silver: sales orders</div>
                <div className="text-[12px] leading-[1.5]" style={{ color: G.sub }}>
                  Keep the latest version of each order line, standardise keys and convert to USD, then merge the changes into silver with full history (SCD Type 2).
                </div>
              </div>
            </div>

            <Cell p={p} y={70} h={208} s={c2[0]} e={c2[1]} n={1}>
              <div className="px-1 py-2">
                <Code lines={py} />
              </div>
              <SparkJobs p={p} s={c2[0]} e={c2[1]} jobs={3} secs={4.2} />
              <motion.div className="ui-mono px-3 pb-1 text-[11px]" style={{ color: G.sub, opacity: out2 }}>
                latest: pyspark.sql.DataFrame = [vbeln: string, posnr: int, customer_id: string ... 13 more fields]
              </motion.div>
            </Cell>

            <Cell p={p} y={288} h={210} s={c3[0]} e={c3[1]} n={2} selected>
              <div className="flex items-center justify-between px-3 pt-1.5 text-[10.5px]" style={{ color: G.faint }}>
                <span>%%sql</span>
                <span>Spark SQL</span>
              </div>
              <div className="px-1 pb-1.5">
                <Code lines={sql} />
              </div>
              <SparkJobs p={p} s={c3[0]} e={c3[1]} jobs={5} secs={11.8} />
              <motion.div className="mx-3 mb-2 mt-1 overflow-hidden rounded border text-[11.5px]" style={{ borderColor: G.border, opacity: out3 }}>
                <div className="grid grid-cols-4 border-b px-2.5 py-1 font-semibold" style={{ borderColor: G.line, background: G.bg, color: G.sub }}>
                  <span>num_affected_rows</span>
                  <span>num_updated_rows</span>
                  <span>num_deleted_rows</span>
                  <span>num_inserted_rows</span>
                </div>
                <div className="grid grid-cols-4 px-2.5 py-1 tabular-nums">
                  <span><Num p={p} a={c3[1] - 0.06} b={c3[1]} to={12431} fmt={int} /></span>
                  <span><Num p={p} a={c3[1] - 0.06} b={c3[1]} to={1206} fmt={int} /></span>
                  <span>0</span>
                  <span><Num p={p} a={c3[1] - 0.06} b={c3[1]} to={11225} fmt={int} /></span>
                </div>
              </motion.div>
            </Cell>

            <Cell p={p} y={508} h={158} s={c4[0]} e={c4[1]} n={3}>
              <div className="ui-mono px-4 pt-2 text-[11.5px]">
                <span style={{ color: F }}>display</span>(spark.<span style={{ color: F }}>table</span>(<span style={{ color: S }}>&quot;silver.sales_orders&quot;</span>).<span style={{ color: F }}>where</span>(<span style={{ color: S }}>&quot;is_current&quot;</span>).<span style={{ color: F }}>limit</span>(<span style={{ color: N }}>5</span>))
              </div>
              <motion.div className="mx-3 mt-2 overflow-hidden rounded border text-[11px]" style={{ borderColor: G.border, opacity: out4 }}>
                <div className="grid grid-cols-[90px_60px_100px_90px_100px_100px_1fr] border-b px-2.5 py-1 font-semibold" style={{ borderColor: G.line, background: G.bg, color: G.sub }}>
                  <span>order_id</span><span>line_no</span><span>customer_id</span><span>material</span><span className="text-right">net_value_usd</span><span className="pl-4">valid_from</span><span>is_current</span>
                </div>
                {[
                  ["0004518821", "10", "C-100482", "SUT-3-0", "1,284.50", "2026-12-10"],
                  ["0004518821", "20", "C-100482", "STP-45", "642.00", "2026-12-10"],
                  ["0004518907", "10", "C-100917", "HEM-12", "3,915.75", "2026-12-11"],
                  ["0004519013", "10", "C-101204", "ELS-88", "12,440.00", "2026-12-11"],
                ].map((r) => (
                  <div key={r[0] + r[1]} className="ui-mono grid grid-cols-[90px_60px_100px_90px_100px_100px_1fr] border-b px-2.5 py-[3px] text-[10.5px]" style={{ borderColor: G.line }}>
                    <span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span><span>{r[3]}</span><span className="text-right">{r[4]}</span><span className="pl-4">{r[5]}</span><span style={{ color: N }}>true</span>
                  </div>
                ))}
              </motion.div>
            </Cell>
          </div>
        </div>

        {/* spark session */}
        <div className="absolute inset-y-0 border-l bg-white" style={{ left: MAIN_X + 790, right: 0, borderColor: G.border }}>
          <div className="px-3.5 pt-3 text-[12px] font-semibold">Spark session</div>
          <div className="grid grid-cols-2 gap-2 px-3.5 pt-2 text-[11px]">
            {[
              ["Pool", "Medium"],
              ["Executors", "4 × 8 cores"],
              ["Data read", "1.24 GB"],
              ["Shuffle", "312 MB"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md border px-2 py-1.5" style={{ borderColor: G.line }}>
                <div style={{ color: G.sub }}>{k}</div>
                <div className="font-semibold">{v}</div>
              </div>
            ))}
          </div>
          <div className="px-3.5 pb-1 pt-3 text-[11.5px] font-semibold">Active tasks</div>
          <TaskChart p={p} />
          <div className="flex justify-between px-3.5 pt-1 text-[10px]" style={{ color: G.faint }}>
            <span>02:02:36</span>
            <span>02:03:48</span>
          </div>
          <div className="px-3.5 pb-1 pt-3 text-[11.5px] font-semibold">Stages</div>
          <Stage p={p} name="14  Scan bronze.sap_vbap" s={0.06} e={0.12} tasks={200} />
          <Stage p={p} name="15  Window: latest per key" s={0.1} e={0.2} tasks={200} />
          <Stage p={p} name="16  Exchange (shuffle)" s={0.24} e={0.3} tasks={64} />
          <Stage p={p} name="17  Merge into silver" s={0.28} e={0.42} tasks={64} />
          <Stage p={p} name="18  Collect preview" s={0.44} e={0.5} tasks={1} />
          <div className="mx-3.5 mt-3 rounded-md border px-2.5 py-2 text-[11px]" style={{ borderColor: G.line, background: G.bg }}>
            <div style={{ color: G.sub }}>Session time</div>
            <div className="text-[14px] font-semibold tabular-nums">
              <Num p={p} a={0.05} b={0.52} to={72} fmt={(n) => `${Math.floor(n / 60)}m ${String(Math.round(n % 60)).padStart(2, "0")}s`} />
            </div>
          </div>
        </div>
      </AppFrame>
    </Camera>
  );
}
