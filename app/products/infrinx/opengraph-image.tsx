import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Infrinx product page preview by Fable & Form";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#10100f", color: "#f2f0eb", padding: "38px 52px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #393833", paddingBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", background: "#e87524", color: "#17110e", fontWeight: 800 }}>F&amp;F</div><b style={{ fontSize: 16, letterSpacing: 2.5 }}>FABLE <span style={{ color: "#e87524" }}>&amp;</span> FORM</b></div>
        <div style={{ display: "flex", gap: 24, color: "#aaa79f", fontSize: 13 }}><span>Capabilities</span><span>Workflow</span><span>Roadmap</span><span>Main website ↗</span></div>
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 34 }}>
        <div style={{ display: "flex", flexDirection: "column", width: "47%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, color: "#aaa79f", fontSize: 10, letterSpacing: 1.7 }}><span style={{ width: 7, height: 7, borderRadius: 7, background: "#e87524" }} /> FABLE &amp; FORM / DEVELOPER SECURITY</div>
          <div style={{ marginTop: 24, fontSize: 53, lineHeight: 1.02, letterSpacing: -2.5, fontWeight: 700 }}>Security visibility<br/>for the software<br/><span style={{ color: "#e87524" }}>you build.</span></div>
          <div style={{ marginTop: 18, color: "#aaa79f", fontSize: 15, lineHeight: 1.5 }}>Infrinx is a local CLI that helps developers identify exposed secrets and known dependency vulnerabilities in their projects.</div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}><div style={{ background: "#e87524", color: "#17110e", padding: "12px 15px", fontSize: 12, fontWeight: 700 }}>View on GitHub ↗</div><div style={{ border: "1px solid #55514a", padding: "12px 15px", fontSize: 12 }}>Read documentation ↗</div></div>
          <div style={{ marginTop: 17, color: "#817d74", fontSize: 9, letterSpacing: 1.2 }}>INFRINX BY FABLE &amp; FORM · EARLY DEVELOPMENT PREVIEW</div>
        </div>
        <div style={{ display: "flex", flex: 1, flexDirection: "column", border: "1px solid #46443e", background: "#151513" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderBottom: "1px solid #34332f", color: "#89867e", fontSize: 10, letterSpacing: 1.2 }}><span>●　●　●　 project-security</span><span>INFRINX CLI</span></div>
          <div style={{ display: "flex", flexDirection: "column", padding: "22px 23px", fontFamily: "monospace" }}>
            <div style={{ color: "#e87524", fontSize: 13 }}>$ infrinx scan . --dependency-scan</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, color: "#858178", fontSize: 10, letterSpacing: 1.2 }}><span>INFRINX</span><span>PROJECT / LOCAL</span></div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 13, padding: 15, border: "1px solid #5b3d30", background: "#211b17" }}><div style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ background: "#873d27", color: "#ffd8c5", padding: "4px 7px", fontSize: 9 }}>HIGH</span><b style={{ fontSize: 12 }}>Dependency vulnerability</b></div><div style={{ marginTop: 8, color: "#d2c9bd", fontSize: 11 }}>urllib3@1.26.3</div><div style={{ marginTop: 5, color: "#99948a", fontSize: 10 }}>Known advisory in a resolved dependency.</div></div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 10, padding: 15, border: "1px solid #5b5232", background: "#211f17" }}><div style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ background: "#71602b", color: "#fff0b5", padding: "4px 7px", fontSize: 9 }}>MEDIUM</span><b style={{ fontSize: 12 }}>Exposed credential pattern</b></div><div style={{ marginTop: 8, color: "#d2c9bd", fontSize: 11 }}>config.py:8</div><div style={{ marginTop: 5, color: "#99948a", fontSize: 10 }}>Provider-specific pattern; review and verify.</div></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 12, borderTop: "1px solid #34332f", color: "#aaa79f", fontSize: 10 }}><span>2 potential findings</span><span>0 secret values reported</span></div>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #393833", paddingTop: 13, color: "#77746e", fontSize: 10, letterSpacing: 1.2 }}><span>FABLEANDFORM.XYZ / PRODUCTS / INFRINX</span><span>OPEN SOURCE · CLI FIRST</span></div>
    </div>,
    { ...size },
  );
}
