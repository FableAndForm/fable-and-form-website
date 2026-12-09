import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Fable & Form website homepage preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#171717", color: "#f2f0eb", padding: "38px 52px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #45423d", paddingBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", background: "#e87524", color: "#17110e", fontWeight: 800 }}>F&amp;F</div><b style={{ fontSize: 17, letterSpacing: 3 }}>FABLE <span style={{ color: "#e87524" }}>&amp;</span> FORM</b></div>
        <div style={{ display: "flex", gap: 26, color: "#aaa79f", fontSize: 13 }}><span>About</span><span>Products</span><span>What we do</span><span>Contact</span></div>
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 34 }}>
        <div style={{ display: "flex", flexDirection: "column", width: "52%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, color: "#aaa79f", fontSize: 10, letterSpacing: 1.7 }}><span style={{ width: 7, height: 7, borderRadius: 7, background: "#e87524" }} /> INDEPENDENT TECHNOLOGY &amp; PRODUCT VENTURE</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 20, fontSize: 64, lineHeight: 0.98, letterSpacing: -3, fontWeight: 700 }}><span>Ideas are</span><span>everywhere.</span><span style={{ color: "#aaa79f" }}>Make them</span><span style={{ color: "#e87524" }}>useful.</span></div>
          <div style={{ marginTop: 18, color: "#aaa79f", fontSize: 15, lineHeight: 1.5 }}>We create and operate independent digital products, build thoughtful software for real-world needs, and help teams make their applications more secure.</div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}><div style={{ background: "#e87524", color: "#17110e", padding: "12px 15px", fontSize: 12, fontWeight: 700 }}>Explore our work ↗</div><div style={{ border: "1px solid #55514a", padding: "12px 15px", fontSize: 12 }}>Get to know us ↘</div></div>
        </div>
        <div style={{ display: "flex", flex: 1, height: 365, border: "1px solid #45413c", background: "radial-gradient(circle at 50% 48%, #453025 0%, #24211e 48%, #1b1b19 100%)", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "absolute", top: 16, left: 16, right: 16, display: "flex", justifyContent: "space-between", color: "#aaa79f", fontSize: 9, letterSpacing: 1.2 }}><span>FIG. 001 — THE POSSIBILITY ENGINE</span><span>EST. 2026</span></div>
          <div style={{ width: 220, height: 220, border: "1px solid #9a5835", borderRadius: 140, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 150, height: 150, border: "1px solid #6c5a4b", borderRadius: 100, display: "flex", alignItems: "center", justifyContent: "center", color: "#e87524", fontSize: 44, fontWeight: 800 }}>F&amp;F</div></div>
          <div style={{ position: "absolute", bottom: 16, left: 16, right: 16, display: "flex", justifyContent: "space-between", color: "#aaa79f", fontSize: 9, letterSpacing: 1.2 }}><span>THINK CLEARLY.</span><span>BUILD USEFULLY.</span></div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #45423d", paddingTop: 13, color: "#77746e", fontSize: 10, letterSpacing: 1.2 }}><span>FABLEANDFORM.XYZ</span><span>IDEAS INTO USEFUL INVENTIONS.</span></div>
    </div>,
    { ...size },
  );
}
