import { ImageResponse } from "next/og";

export const alt = "nPaul: website redesign for local service businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1b1d1f",
          color: "#f4f3f0",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, color: "#f2c230" }}>nPaul</div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>
          More bookings from your website. Less admin behind it.
        </div>
        <div style={{ fontSize: 30, color: "#c9c7c2" }}>
          Websites, AI agents and workflow automation. Free website audit.
        </div>
      </div>
    ),
    size,
  );
}
