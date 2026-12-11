"use client";

import { motion, MotionValue, useTransform } from "motion/react";
import { AppFrame, BODY, Btn, Camera, G, I, Num, Tag, Typed, int, useSeg } from "./ui";

const TREE_W = 220;
const DETAIL_X = 1000;

type Col = [name: string, type: string, hot?: boolean];
type Node = { id: string; x: number; y: number; layer: "bronze" | "silver" | "gold" | "bi"; name: string; cols: Col[]; at: number };

const layerColor = { bronze: G.bronze, silver: G.silver, gold: G.gold, bi: G.navy } as const;

// x/y inside the canvas (canvas spans TREE_W → DETAIL_X)
const nodes: Node[] = [
  { id: "vbap", x: 16, y: 64, layer: "bronze", name: "bronze.sap_vbap", at: 0.04, cols: [["vbeln", "string"], ["posnr", "int"], ["netwr", "decimal(15,2)", true], ["waerk", "string"], ["aedat", "date"]] },
  { id: "fx", x: 16, y: 270, layer: "bronze", name: "bronze.fx_rates", at: 0.08, cols: [["from_ccy", "string"], ["rate_date", "date"], ["rate", "decimal(12,6)", true]] },
  { id: "kna1", x: 16, y: 412, layer: "bronze", name: "bronze.sap_kna1", at: 0.1, cols: [["kunnr", "string"], ["land1", "string"], ["name1", "string"]] },
  { id: "orders", x: 210, y: 128, layer: "silver", name: "silver.sales_orders", at: 0.16, cols: [["order_id", "string"], ["customer_id", "string"], ["net_value_usd", "decimal(18,2)", true], ["valid_from", "date"], ["is_current", "boolean"]] },
  { id: "cust", x: 210, y: 370, layer: "silver", name: "silver.customers", at: 0.18, cols: [["customer_id", "string"], ["region", "string"], ["segment", "string"]] },
  { id: "fact", x: 404, y: 158, layer: "gold", name: "gold.fact_sales", at: 0.24, cols: [["date_key", "int"], ["customer_key", "int"], ["product_key", "int"], ["revenue_usd", "decimal(18,2)", true], ["quantity", "int"]] },
  { id: "dimc", x: 404, y: 388, layer: "gold", name: "gold.dim_customer", at: 0.26, cols: [["customer_key", "int"], ["region", "string"], ["segment", "string"]] },
  { id: "model", x: 598, y: 214, layer: "bi", name: "Sales model", at: 0.3, cols: [["[Revenue]", "", true], ["[Revenue YoY %]", "", true], ["[Gross margin %]", ""], ["[Orders]", ""]] },
];

const ROW = 19;
const HEAD = 30;
const NW = 180;
const colY = (n: Node, k: number) => n.y + HEAD + k * ROW + ROW / 2;
const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

// table-level edges
const tEdges: [string, string][] = [
  ["vbap", "orders"],
  ["fx", "orders"],
  ["kna1", "cust"],
  ["orders", "fact"],
  ["cust", "dimc"],
  ["cust", "fact"],
  ["fact", "model"],
  ["dimc", "model"],
];
// column path that lights up (orange)
const cPath: [string, number, string, number, number][] = [
  ["vbap", 2, "orders", 2, 0.34],
  ["fx", 2, "orders", 2, 0.36],
  ["orders", 2, "fact", 3, 0.42],
  ["fact", 3, "model", 0, 0.48],
];

function curve(x1: number, y1: number, x2: number, y2: number) {
  const m = (x1 + x2) / 2;
  return `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
}

function TableCard({ p, n }: { p: MotionValue<number>; n: Node }) {
  const s = useSeg(p, n.at, n.at + 0.04);
  const y = useTransform(s, [0, 1], [8, 0]);
  const lit = { bronze: 0.34, silver: 0.38, gold: 0.45, bi: 0.52 }[n.layer];
  const hot = useTransform(p, (v) => (v >= lit ? 1 : 0));
  const selected = n.id === "fact";
  return (
    <motion.div className="absolute overflow-hidden rounded-md border bg-white shadow-[0_1px_3px_rgba(31,35,40,.08)]" style={{ left: n.x, top: n.y, width: n.layer === "bi" ? 166 : NW, opacity: s, y, borderColor: selected ? G.blue : G.border, boxShadow: selected ? `0 0 0 2px ${G.blueBg}` : undefined }}>
      <div className="flex items-center gap-2 border-b px-2.5" style={{ height: HEAD, borderColor: G.line, boxShadow: `inset 3px 0 0 ${layerColor[n.layer]}` }}>
        <I name={n.layer === "bi" ? "db" : "table"} size={12} color={G.sub} />
        <span className="ui-mono truncate text-[11.5px] font-semibold">{n.name}</span>
      </div>
      {n.cols.map(([c, t, h]) => (
        <div key={c} className="relative flex items-center justify-between px-2.5" style={{ height: ROW }}>
          {h && <motion.span className="absolute inset-0" style={{ opacity: hot, background: G.orangeBg }} />}
          <span className="ui-mono relative text-[11px]" style={{ color: G.text }}>{c}</span>
          <span className="ui-mono relative text-[10px]" style={{ color: G.faint }}>{t}</span>
        </div>
      ))}
    </motion.div>
  );
}

function TEdge({ p, a, b }: { p: MotionValue<number>; a: Node; b: Node }) {
  const s = useSeg(p, b.at - 0.02, b.at + 0.03);
  const d = curve(a.x + NW, a.y + HEAD / 2 + 8, b.x, b.y + HEAD / 2 + 8);
  return <motion.path d={d} fill="none" stroke="#AEB8C4" strokeWidth="1.3" style={{ pathLength: s, opacity: s }} />;
}

function CEdge({ p, a, ka, b, kb, at }: { p: MotionValue<number>; a: Node; ka: number; b: Node; kb: number; at: number }) {
  const s = useSeg(p, at, at + 0.05);
  const d = curve(a.x + NW, colY(a, ka), b.x, colY(b, kb));
  return (
    <g>
      <motion.path d={d} fill="none" stroke={G.orange} strokeWidth="2" style={{ pathLength: s }} />
      <motion.circle cx={b.x} cy={colY(b, kb)} r="3.5" fill={G.orange} style={{ opacity: s }} />
    </g>
  );
}

export function LineageScreen({ p }: { p: MotionValue<number> }) {
  const CW = DETAIL_X - TREE_W;
  return (
    <Camera p={p} from={0.58} to={0.86} zoom={1.7} fx={TREE_W + 500} fy={BODY + 250}>
      <AppFrame
        app="Catalog"
        crumbs={["sales_prod", "gold", "fact_sales"]}
        tabs={["Overview", "Sample data", "Lineage", "Permissions", "History"]}
        active="Lineage"
        actions={
          <>
            <Btn icon="filter">Column: revenue_usd</Btn>
            <Btn icon="share">Share</Btn>
          </>
        }
      >
        {/* catalog tree */}
        <div className="absolute inset-y-0 left-0 border-r bg-white" style={{ width: TREE_W, borderColor: G.border }}>
          <div className="mx-3 mt-3 flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11.5px]" style={{ borderColor: G.border, color: G.faint }}>
            <I name="search" size={12} /> Filter data
          </div>
          <div className="mt-2 text-[11.5px]">
            {[
              ["db", "sales_prod", 0, true],
              ["folder", "bronze", 1, false, "12"],
              ["folder", "silver", 1, false, "9"],
              ["folder", "gold", 1, true, "6"],
              ["table", "fact_sales", 2, false, "", true],
              ["table", "fact_budget", 2],
              ["table", "dim_customer", 2],
              ["table", "dim_product", 2],
              ["table", "dim_date", 2],
              ["table", "dim_region", 2],
              ["db", "finance_prod", 0],
              ["db", "hr_prod", 0, false, "", false, true],
              ["db", "sandbox", 0],
            ].map(([icon, label, depth, open, count, sel, locked]) => (
              <div key={label as string} className="flex items-center gap-1.5 py-[4px] pr-3" style={{ paddingLeft: 12 + (depth as number) * 14, background: sel ? G.blueBg : undefined }}>
                <span style={{ color: G.faint }}><I name={open ? "chevDown" : "chev"} size={9} /></span>
                <span style={{ color: icon === "db" ? G.navy : icon === "folder" ? G.amber : G.sub }}><I name={icon as "db"} size={12} /></span>
                <span className={sel ? "font-semibold" : ""}>{label as string}</span>
                <span className="ml-auto text-[10.5px]" style={{ color: G.faint }}>{count as string}</span>
                {locked && <I name="lock" size={11} color={G.faint} />}
              </div>
            ))}
          </div>
          <div className="absolute bottom-3 left-3 right-3 rounded-md border p-2.5 text-[11px]" style={{ borderColor: G.line, background: G.bg }}>
            <div className="font-semibold">Medallion layers</div>
            {(["bronze", "silver", "gold"] as const).map((l) => (
              <div key={l} className="mt-1 flex items-center gap-1.5" style={{ color: G.sub }}>
                <span className="h-2 w-2 rounded-sm" style={{ background: layerColor[l] }} /> {l[0].toUpperCase() + l.slice(1)}
                <span className="ml-auto">{l === "bronze" ? "raw, as received" : l === "silver" ? "cleaned, history kept" : "modelled for reporting"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* lineage canvas */}
        <div className="absolute inset-y-0 overflow-hidden" style={{ left: TREE_W, width: CW, backgroundImage: `radial-gradient(${G.border} 1px, transparent 1px)`, backgroundSize: "18px 18px" }}>
          <div className="absolute left-4 right-4 top-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11.5px]" style={{ color: G.sub }}>
              <Tag tone="orange">Column lineage: revenue_usd</Tag>
              <span>3 upstream tables · 1 downstream model · 4 reports</span>
            </div>
            <div className="flex items-center gap-1 rounded-md border bg-white px-1 text-[11px]" style={{ borderColor: G.border }}>
              <span className="px-1.5 py-0.5">−</span><span className="px-1 py-0.5" style={{ color: G.sub }}>100%</span><span className="px-1.5 py-0.5">+</span>
            </div>
          </div>
          <svg className="absolute inset-0" width={CW} height={716} aria-hidden>
            {tEdges.map(([a, b]) => (
              <TEdge key={a + b} p={p} a={byId[a]} b={byId[b]} />
            ))}
            {cPath.map(([a, ka, b, kb, at]) => (
              <CEdge key={a + b + ka} p={p} a={byId[a]} ka={ka} b={byId[b]} kb={kb} at={at} />
            ))}
          </svg>
          {nodes.map((n) => (
            <TableCard key={n.id} p={p} n={n} />
          ))}
        </div>

        {/* details */}
        <div className="absolute inset-y-0 border-l bg-white" style={{ left: DETAIL_X, right: 0, borderColor: G.border }}>
          <div className="px-4 pt-3.5">
            <div className="flex items-center gap-2">
              <I name="table" size={14} color={G.gold} />
              <span className="ui-mono text-[13px] font-semibold">gold.fact_sales</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              <Tag tone="amber">Certified</Tag>
              <Tag>Delta</Tag>
              <Tag>PII: none</Tag>
            </div>
            <div className="mt-2 text-[11.5px] leading-[1.5]" style={{ color: G.sub }}>
              <Typed p={p} a={0.06} b={0.2} text="One row per order line, in USD. Source for the Sales semantic model and all revenue reports." />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-px border-y text-[11px]" style={{ borderColor: G.line, background: G.line }}>
            {[
              ["Owner", "Sales data team"],
              ["Steward", "Finance BI"],
              ["Rows", <Num key="r" p={p} a={0.06} b={0.24} to={1271902} fmt={int} />],
              ["Size", "184.6 MB"],
              ["Updated", "Today 02:04"],
              ["Freshness SLA", "Daily by 06:00"],
            ].map(([k, v]) => (
              <div key={k as string} className="bg-white px-4 py-2">
                <div style={{ color: G.sub }}>{k}</div>
                <div className="mt-0.5 font-semibold">{v}</div>
              </div>
            ))}
          </div>
          <div className="px-4 pt-3 text-[12px] font-semibold">Access</div>
          <div className="mx-4 mt-1.5 overflow-hidden rounded-md border text-[11px]" style={{ borderColor: G.border }}>
            {[
              ["Sales analysts", "SELECT", "Row filter: own region"],
              ["Finance BI", "SELECT", "All rows"],
              ["Data engineers", "MODIFY", "All rows"],
            ].map(([who, perm, scope]) => (
              <div key={who} className="flex items-center gap-2 border-b px-2.5 py-1.5 last:border-0" style={{ borderColor: G.line }}>
                <I name={perm === "MODIFY" ? "key" : "shield"} size={12} color={G.sub} />
                <span className="flex-1 font-medium">{who}</span>
                <span className="ui-mono text-[10px]" style={{ color: G.sub }}>{perm}</span>
              </div>
            ))}
          </div>
          <div className="mx-4 mt-2 rounded-md border px-2.5 py-2 text-[11px]" style={{ borderColor: G.line, background: G.bg }}>
            <div className="mb-1 flex items-center gap-1.5 font-semibold"><I name="filter" size={11} /> Row filter</div>
            <div className="ui-mono text-[10.5px] leading-[1.55]" style={{ color: G.text }}>
              region = <span style={{ color: G.blue }}>current_user_region</span>()
            </div>
          </div>
          <div className="px-4 pt-3 text-[12px] font-semibold">Used by</div>
          <div className="px-4 text-[11.5px]">
            {[
              ["chart", "Sales performance", "Report"],
              ["chart", "Regional margin", "Report"],
              ["db", "Sales model", "Semantic model"],
              ["sparkle", "Sales Q&A", "Copilot"],
            ].map(([icon, n, t]) => (
              <div key={n} className="flex items-center gap-2 border-b py-1.5" style={{ borderColor: G.line }}>
                <I name={icon as "chart"} size={12} color={G.sub} />
                <span className="flex-1">{n}</span>
                <span className="text-[10.5px]" style={{ color: G.faint }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

      </AppFrame>
    </Camera>
  );
}
