import { ImageResponse } from "next/og";

export const alt = "Bryslo – weby pro lokální firmy a živnostníky";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ShareImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: 80, color: "white", fontSize: 64,
      background: "linear-gradient(120deg, #09090b 40%, #570d24)",
    }}>
      <div style={{ display: "flex" }}>Bryslo<span style={{ color: "#fb4768" }}>.</span></div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 92, letterSpacing: -4 }}>
        <span>Weby pro lokální firmy</span>
        <span style={{ color: "#ff6988" }}>a živnostníky</span>
      </div>
    </div>,
    size,
  );
}
