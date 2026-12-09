import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Infrinx by Fable & Form — Developer security scanner";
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
          background: "#111311",
          color: "#f5f3ed",
          padding: "62px 76px",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -140, top: -210, width: 500, height: 500, borderRadius: 260, border: "2px solid #f36b21", opacity: 0.45 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 21, fontWeight: 700, letterSpacing: 4 }}>
            <div style={{ width: 48, height: 48, background: "#f36b21", color: "#111311", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19 }}>F&amp;F</div>
            <span>FABLE &amp; FORM</span>
          </div>
          <div style={{ color: "#f36b21", fontSize: 18, letterSpacing: 4, fontWeight: 700 }}>DEVELOPER SECURITY</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#f36b21", fontSize: 25, fontWeight: 800, letterSpacing: 7 }}>INTRODUCING</div>
          <div style={{ fontSize: 100, lineHeight: 1, fontWeight: 800, letterSpacing: -4 }}>INFRINX</div>
          <div style={{ fontSize: 34, maxWidth: 900, lineHeight: 1.25 }}>Security visibility for the software you build.</div>
          <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
            <div style={{ border: "1px solid #f36b21", color: "#f36b21", padding: "12px 18px", fontSize: 18 }}>OPEN SOURCE</div>
            <div style={{ border: "1px solid #555b54", color: "#d7d8d1", padding: "12px 18px", fontSize: 18 }}>CLI-FIRST</div>
            <div style={{ border: "1px solid #555b54", color: "#d7d8d1", padding: "12px 18px", fontSize: 18 }}>EARLY PREVIEW</div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#c9c9c2", fontSize: 19, letterSpacing: 2 }}>
          <span>EXPOSED SECRET &amp; DEPENDENCY SCANNING</span>
          <span>BY FABLE &amp; FORM</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
