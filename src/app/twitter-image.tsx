import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Eliza Academy - Trading & Financial Markets Programme";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #070b14 0%, #10203a 55%, #09111f 100%)",
          color: "white",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -80, top: -80, width: 420, height: 420, borderRadius: 9999, background: "rgba(251,191,36,0.12)" }} />
        <div style={{ position: "absolute", left: -60, bottom: -60, width: 320, height: 320, borderRadius: 9999, background: "rgba(56,189,248,0.10)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 76, height: 76, borderRadius: 20, background: "white", color: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800 }}>EA</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800 }}>Eliza Academy</div>
            <div style={{ fontSize: 15, color: "#94a3b8", letterSpacing: 4, marginTop: 6 }}>TRADING &amp; FINANCIAL MARKETS</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>Master Trading &amp;</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, color: "#fbbf24", marginTop: 8 }}>Financial Markets</div>
          <div style={{ fontSize: 26, color: "#cbd5e1", marginTop: 24 }}>3-Level Program ? Crypto, Forex &amp; Indices ? Pakistan-wide Online Classes</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ background: "#fbbf24", color: "#1a1405", padding: "16px 28px", borderRadius: 14, fontSize: 22, fontWeight: 800 }}>Enroll on WhatsApp</div>
            <div style={{ fontSize: 22, color: "#e2e8f0" }}>+92 316 0539959</div>
          </div>
          <div style={{ fontSize: 16, color: "#94a3b8" }}>Educational only. No profit guarantees.</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
