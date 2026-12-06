import { ImageResponse } from "next/og";

export const alt = "OrbitLake: data platforms on Microsoft Fabric, Databricks and Power BI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview picture shown when the site is shared on LinkedIn, WhatsApp, etc.
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAFBFD", padding: 80, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#0A1C3D" }}>OrbitLake</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, fontWeight: 700, color: "#0A1C3D", lineHeight: 1.02, letterSpacing: -2 }}>
          <span>All your systems.</span>
          <span>One lake you can trust.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#4F5D75" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#F26A1B" }} />
          Microsoft Fabric, Databricks and Power BI
        </div>
      </div>
    ),
    size
  );
}
