import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Fable & Form — Ideas into useful inventions";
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
          background: "#f36b21",
          color: "#171513",
          padding: "66px 78px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ position: "absolute", right: -100, top: -180, width: 420, height: 420, borderRadius: 220, background: "#171513" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 25, fontWeight: 800, letterSpacing: 5 }}>
          <div style={{ width: 58, height: 58, background: "#171513", color: "#f36b21", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, letterSpacing: -2 }}>F&amp;F</div>
          <span>FABLE &amp; FORM</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 940 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 6 }}>INDEPENDENT TECHNOLOGY &amp; PRODUCT STUDIO</div>
          <div style={{ fontSize: 82, lineHeight: 1.02, fontWeight: 800, letterSpacing: -4 }}>Ideas into useful<br />inventions.</div>
          <div style={{ fontSize: 27, marginTop: 12 }}>Thoughtful software. Useful products. Secure systems.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 700, letterSpacing: 3 }}>
          <span>FABLEANDFORM.XYZ</span>
          <span>EST. 2026</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
