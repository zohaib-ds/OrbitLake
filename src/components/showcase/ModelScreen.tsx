"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { AppFrame, BODY, Btn, Camera, G, I, Num, Tag, Typed, useSeg } from "./ui";

const DATA_W = 220;
const COP_W = 310;
const MID_W = 1280 - DATA_W - COP_W; // 750
const DIAG_H = 300;

const KW = "#0550AE";
const FN = "#116329";
const MS = "#8250DF";
const TB = "#953800";

type T = [string, string?];
const dax: T[][] = [
  [["Revenue YoY % ", MS], ["="]],
  [["VAR", KW], [" _cy = "], ["[Revenue]", MS]],
  [["VAR", KW], [" _py ="]],
  [["    "], ["CALCULATE", FN], ["( "], ["[Revenue]", MS], [", "], ["SAMEPERIODLASTYEAR", FN], ["( "], ["'Date'[Date]", TB], [" ) )"]],
  [["RETURN", KW]],
  [["    "], ["IF", FN], ["( "], ["NOT", FN], [" "], ["ISBLANK", FN], ["( _py ), "], ["DIVIDE", FN], ["( _cy - _py, _py ) )"]],
];

function DaxLine({ p, i, toks }: { p: MotionValue<number>; i: number; toks: T[] }) {
  const a = 0.04 + i * 0.035;
  const s = useSeg(p, a, a + 0.035);
  const clip = useTransform(s, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);
  return (
    <div className="flex">
      <span className="w-8 shrink-0 select-none pr-3 text-right" style={{ color: G.faint }}>{i + 1}</span>
      <motion.span className="whitespace-pre" style={{ clipPath: clip }}>
        {toks.map(([t, c], j) => (
          <span key={j} style={c ? { color: c } : undefined}>{t}</span>
        ))}
      </motion.span>
    </div>
  );
}

/* ── model diagram ── */
type Tbl = { id: string; x: number; y: number; name: string; fields: string[]; fact?: boolean };
const tbls: Tbl[] = [
  { id: "date", x: 28, y: 22, name: "Date", fields: ["Date", "Month", "Fiscal year"] },
  { id: "cust", x: 28, y: 166, name: "Customer", fields: ["Customer", "Region", "Segment"] },
  { id: "fact", x: 300, y: 72, name: "Sales", fields: ["Revenue", "Revenue YoY %", "Gross margin %", "Orders"], fact: true },
  { id: "prod", x: 572, y: 22, name: "Product", fields: ["Product", "Category", "Brand"] },
  { id: "rep", x: 572, y: 166, name: "Sales rep", fields: ["Rep", "Team", "Manager"] },
];
const TW = 150;
const byId = Object.fromEntries(tbls.map((t) => [t.id, t]));
const tH = (t: Tbl) => 28 + t.fields.length * 20 + 6;

function TableBox({ p, t, k }: { p: MotionValue<number>; t: Tbl; k: number }) {
  const s = useSeg(p, 0.01 + k * 0.02, 0.05 + k * 0.02);
  const hl = useTransform(p, (v) => (v >= 0.24 ? 1 : 0));
  return (
    <motion.div className="absolute overflow-hidden rounded-md border bg-white shadow-[0_1px_3px_rgba(31,35,40,.08)]" style={{ left: t.x, top: t.y, width: TW, opacity: s, borderColor: t.fact ? G.navy : G.border }}>
      <div className="flex h-7 items-center gap-1.5 px-2.5 text-[12px] font-semibold" style={t.fact ? { background: G.navy, color: "#fff" } : { background: G.bg }}>
        <I name="table" size={12} /> {t.name}
      </div>
      {t.fields.map((f, i) => {
        const isMeasure = t.fact;
        const isNew = t.fact && f === "Revenue YoY %";
        return (
          <div key={f} className="relative flex h-5 items-center gap-1.5 px-2.5 text-[11.5px]">
            {isNew && <motion.span className="absolute inset-0" style={{ background: G.orangeBg, opacity: hl }} />}
            <span className="relative" style={{ color: isMeasure ? MS : G.faint }}>{isMeasure ? <I name="chart" size={11} /> : <span className="inline-block w-[11px] text-center text-[10px]">Σ</span>}</span>
            <span className="relative">{f}</span>
            {i === 0 && !t.fact && <span className="relative ml-auto"><I name="key" size={10} color={G.faint} /></span>}
          </div>
        );
      })}
    </motion.div>
  );
}

function Rel({ p, a, b, k }: { p: MotionValue<number>; a: Tbl; b: Tbl; k: number }) {
  const s = useSeg(p, 0.08 + k * 0.02, 0.13 + k * 0.02);
  const left = a.x < b.x;
  const x1 = left ? a.x + TW : a.x;
  const x2 = left ? b.x : b.x + TW;
  const y1 = a.y + tH(a) / 2;
  const y2 = b.y + tH(b) / 2 + (a.y < b.y ? -16 : 16) * 0.6;
  const mx = (x1 + x2) / 2;
  return (
    <g>
      <motion.path d={`M${x1} ${y1} L${mx} ${y1} L${mx} ${y2} L${x2} ${y2}`} fill="none" stroke="#8C959F" strokeWidth="1.3" style={{ pathLength: s }} />
      <motion.g style={{ opacity: s }}>
        <text x={x1 + (left ? 6 : -12)} y={y1 - 5} fontSize="11" fontWeight="600" fill={G.sub}>1</text>
        <text x={x2 + (left ? -12 : 6)} y={y2 - 5} fontSize="12" fontWeight="600" fill={G.sub}>*</text>
        <circle cx={mx} cy={(y1 + y2) / 2} r="7" fill="#fff" stroke="#8C959F" />
        <path d={`M${mx + (left ? 3 : -3)} ${(y1 + y2) / 2} l${left ? -5 : 5} -3 v6 z`} fill="#8C959F" />
      </motion.g>
    </g>
  );
}

function Thinking({ p }: { p: MotionValue<number> }) {
  const o = useTransform(p, (v) => (v >= 0.47 && v < 0.51 ? 1 : 0));
  return (
    <motion.div className="flex items-center gap-1.5 text-[11.5px]" style={{ opacity: o, color: G.sub }}>
      <span className="animate-pulse">Reading the Sales model…</span>
    </motion.div>
  );
}

function YoyBar({ p, i, label, v }: { p: MotionValue<number>; i: number; label: string; v: number }) {
  const s = useSeg(p, 0.52 + i * 0.012, 0.57 + i * 0.012);
  const w = (Math.abs(v) / 21.8) * 120;
  return (
    <div className="flex items-center gap-2 text-[11px]">
      <span className="w-[86px] truncate" style={{ color: G.sub }}>{label}</span>
      <span className="relative h-3 w-[130px]">
        <motion.span className="absolute inset-y-0 left-0 origin-left rounded-[2px]" style={{ width: w, background: v < 0 ? G.red : i === 0 ? G.orange : "#9DB0CF", scaleX: s }} />
      </span>
      <span className="w-[42px] text-right tabular-nums font-medium" style={{ color: v < 0 ? G.red : G.text }}>{v > 0 ? "+" : "−"}{Math.abs(v).toFixed(1)}%</span>
    </div>
  );
}

export function ModelScreen({ p }: { p: MotionValue<number> }) {
  const props = useSeg(p, 0.25, 0.3);
  const ans = useSeg(p, 0.51, 0.54);
  const ansY = useTransform(ans, [0, 1], [8, 0]);
  const q = useSeg(p, 0.37, 0.39);
  return (
    <Camera p={p} from={0.62} to={0.88} zoom={1.65} fx={1272} fy={BODY + 400}>
      <AppFrame
        app="Semantic model"
        crumbs={["Sales workspace", "Sales model"]}
        tabs={["Home", "Model", "DAX query", "Security"]}
        active="Model"
        actions={
          <>
            <Btn icon="key">Manage roles</Btn>
            <Btn icon="check">Best practice check</Btn>
            <Btn icon="save" primary>Save</Btn>
          </>
        }
      >
        {/* data pane */}
        <div className="absolute inset-y-0 left-0 border-r bg-white" style={{ width: DATA_W, borderColor: G.border }}>
          <div className="px-3 pt-3 text-[12px] font-semibold">Data</div>
          <div className="mx-3 mt-2 flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11.5px]" style={{ borderColor: G.border, color: G.faint }}>
            <I name="search" size={12} /> Search fields
          </div>
          <div className="mt-2 text-[11.5px]">
            <div className="flex items-center gap-1.5 px-3 py-1 font-semibold"><I name="chevDown" size={9} /> <I name="table" size={12} color={G.navy} /> Sales</div>
            {[
              ["Growth", true],
              ["Revenue YoY %", false, true],
              ["Revenue PY", false],
              ["Revenue", false],
              ["Gross margin %", false],
              ["Orders", false],
              ["Average order value", false],
            ].map(([n, folder, sel]) => (
              <div key={n as string} className="flex items-center gap-1.5 py-[4px]" style={{ paddingLeft: folder ? 26 : 40, background: sel ? G.blueBg : undefined }}>
                {folder ? <I name="folder" size={12} color={G.amber} /> : <I name="chart" size={11} color={MS} />}
                <span className={sel ? "font-semibold" : ""}>{n as string}</span>
              </div>
            ))}
            {["Customer", "Date", "Product", "Sales rep"].map((t) => (
              <div key={t} className="flex items-center gap-1.5 px-3 py-1"><I name="chev" size={9} color={G.faint} /> <I name="table" size={12} color={G.sub} /> {t}</div>
            ))}
          </div>
          <div className="absolute bottom-3 left-3 right-3 rounded-md border p-2.5 text-[11px]" style={{ borderColor: G.line, background: G.bg }}>
            <div className="flex items-center gap-1.5 font-semibold"><Tag tone="green">Passed</Tag> Best practice check</div>
            <div className="mt-1" style={{ color: G.sub }}>42 rules checked. Every measure has a description and a format.</div>
          </div>
        </div>

        {/* model diagram */}
        <div className="absolute top-0 overflow-hidden" style={{ left: DATA_W, width: MID_W, height: DIAG_H, backgroundImage: `radial-gradient(${G.border} 1px, transparent 1px)`, backgroundSize: "18px 18px" }}>
          <svg className="absolute inset-0" width={MID_W} height={DIAG_H} aria-hidden>
            {[
              ["date", "fact"],
              ["cust", "fact"],
              ["prod", "fact"],
              ["rep", "fact"],
            ].map(([a, b], k) => (
              <Rel key={a} p={p} a={byId[a]} b={byId[b]} k={k} />
            ))}
          </svg>
          {tbls.map((t, k) => (
            <TableBox key={t.id} p={p} t={t} k={k} />
          ))}
          <div className="absolute bottom-2.5 left-3 flex items-center gap-3 text-[10.5px]" style={{ color: G.faint }}>
            <span>Star schema · 4 dimensions · single-direction filters</span>
          </div>
        </div>

        {/* DAX editor */}
        <div className="absolute border-t bg-white" style={{ left: DATA_W, top: DIAG_H, width: MID_W, bottom: 0, borderColor: G.border }}>
          <div className="flex items-center justify-between border-b px-3 py-1.5" style={{ borderColor: G.line }}>
            <div className="flex items-center gap-2 text-[11.5px]">
              <I name="chart" size={12} color={MS} />
              <span className="font-semibold">Revenue YoY %</span>
              <span style={{ color: G.faint }}>in Sales</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tag tone="green">No errors</Tag>
              <Btn icon="check">Commit</Btn>
            </div>
          </div>
          <div className="ui-mono py-2 text-[12px] leading-[20px]" style={{ background: "#FBFCFD" }}>
            {dax.map((l, i) => (
              <DaxLine key={i} p={p} i={i} toks={l} />
            ))}
          </div>
          <motion.div className="grid grid-cols-4 gap-px border-y text-[11px]" style={{ borderColor: G.line, background: G.line, opacity: props }}>
            {[
              ["Format", "Percentage, 1 decimal"],
              ["Display folder", "Growth"],
              ["Synonyms", "growth, year over year, yoy"],
              ["Visible to Copilot", "Yes"],
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-3 py-1.5">
                <div style={{ color: G.sub }}>{k}</div>
                <div className="truncate font-medium">{v}</div>
              </div>
            ))}
          </motion.div>
          <motion.div className="px-3 pt-1.5 text-[11px]" style={{ opacity: props, color: G.sub }}>
            <span className="font-semibold" style={{ color: G.text }}>Description </span>
            Revenue change against the same period last year. Blank when there is no prior-year data.
          </motion.div>
          <div className="px-3 pt-2 text-[11.5px] font-semibold">Test against known values</div>
          <div className="mx-3 mt-1 overflow-hidden rounded-md border text-[11px]" style={{ borderColor: G.border }}>
            <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr_0.7fr] px-2.5 py-1 font-semibold" style={{ background: G.bg, color: G.sub }}>
              <span>Region</span><span className="text-right">Revenue</span><span className="text-right">Revenue PY</span><span className="text-right">YoY %</span><span className="text-right">Check</span>
            </div>
            {[
              ["Middle East", 6.75, 5.54, 21.8],
              ["Asia Pacific", 7.24, 6.32, 14.6],
              ["Latin America", 2.89, 2.99, -3.2],
            ].map(([r, cy, py, y], i) => (
              <div key={r as string} className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr_0.7fr] items-center border-t px-2.5 py-[3px] tabular-nums" style={{ borderColor: G.line }}>
                <span>{r as string}</span>
                <span className="text-right">${(cy as number).toFixed(2)}M</span>
                <span className="text-right">${(py as number).toFixed(2)}M</span>
                <span className="text-right font-medium" style={{ color: (y as number) < 0 ? G.red : G.green }}>
                  <Num p={p} a={0.3 + i * 0.01} b={0.36 + i * 0.01} to={y as number} fmt={(n) => `${n.toFixed(1)}%`} />
                </span>
                <span className="flex justify-end"><CheckMark p={p} at={0.36 + i * 0.01} /></span>
              </div>
            ))}
          </div>
        </div>

        {/* copilot */}
        <div className="absolute inset-y-0 right-0 flex flex-col border-l bg-white" style={{ width: COP_W, borderColor: G.border }}>
          <div className="flex items-center justify-between border-b px-3.5 py-2.5" style={{ borderColor: G.line }}>
            <span className="flex items-center gap-1.5 text-[12.5px] font-semibold"><I name="sparkle" size={14} color={G.orange} /> Copilot</span>
            <span className="text-[10.5px]" style={{ color: G.faint }}>Grounded on Sales model</span>
          </div>
          <div className="flex-1 space-y-3 overflow-hidden px-3.5 pt-3">
            <div className="rounded-md border px-3 py-2 text-[11.5px] leading-[1.5]" style={{ borderColor: G.line, background: G.bg, color: G.sub }}>
              Ask about sales, margin and customers. Answers use the certified measures in this model.
            </div>
            <motion.div className="ml-auto w-[88%] rounded-lg px-3 py-2 text-[12px] leading-[1.45]" style={{ background: G.navy, color: "#fff", opacity: q }}>
              <Typed p={p} a={0.38} b={0.46} text="Which region grew fastest this year, and why?" caret />
            </motion.div>
            <Thinking p={p} />
            <motion.div className="rounded-lg border px-3 py-2.5 text-[12px] leading-[1.5]" style={{ borderColor: G.border, opacity: ans, y: ansY }}>
              <p>
                <span className="font-semibold">Middle East</span> grew fastest: revenue is up <span className="font-semibold">21.8%</span> to $6.75M.
              </p>
              <p className="mt-1.5" style={{ color: G.sub }}>
                Most of the gain came from new customers, led by Al Noor Hospitals ($2.05M). Latin America is the only region down (−3.2%).
              </p>
              <div className="mt-2.5 space-y-1.5">
                <YoyBar p={p} i={0} label="Middle East" v={21.8} />
                <YoyBar p={p} i={1} label="Asia Pacific" v={14.6} />
                <YoyBar p={p} i={2} label="Europe" v={12.1} />
                <YoyBar p={p} i={3} label="North America" v={9.4} />
                <YoyBar p={p} i={4} label="Latin America" v={-3.2} />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1">
                <Tag tone="blue">[Revenue YoY %]</Tag>
                <Tag tone="blue">[Revenue]</Tag>
                <Tag>Customer[Region]</Tag>
              </div>
            </motion.div>
          </div>
          <div className="m-3 flex h-9 items-center justify-between rounded-lg border px-3 text-[11.5px]" style={{ borderColor: G.border, color: G.faint }}>
            Ask a question about your data
            <I name="chev" size={12} />
          </div>
        </div>
      </AppFrame>
    </Camera>
  );
}

function CheckMark({ p, at }: { p: MotionValue<number>; at: number }) {
  const o = useSeg(p, at, at + 0.01);
  return (
    <motion.span style={{ opacity: o }} className="inline-flex items-center gap-1 text-[10.5px] font-medium" >
      <span style={{ color: G.green }}>✓</span> <span style={{ color: G.green }}>Match</span>
    </motion.span>
  );
}
