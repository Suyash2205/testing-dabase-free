import { ImageResponse } from "next/og";

export const alt = "Portfolio — Creative Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#18181b",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 48, fontWeight: 700 }}>Portfolio</div>
        <div style={{ fontSize: 24, color: "#a1a1aa", marginTop: 8 }}>
          Creative developer & builder
        </div>
      </div>
    ),
    { ...size }
  );
}
