import { ImageResponse } from "next/og";

export const alt = "Sai Chithra Impex India — Crafted in Leather";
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
          alignItems: "center",
          justifyContent: "center",
          background: "#17110D",
          color: "#F6F1E9",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: 999,
            border: "2px solid #B08D57",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 56,
            letterSpacing: 4,
          }}
        >
          SC
        </div>
        <div style={{ marginTop: 48, fontSize: 64, letterSpacing: 14, textTransform: "uppercase" }}>Sai Chithra</div>
        <div style={{ marginTop: 16, fontSize: 22, letterSpacing: 12, color: "#C08A5B", textTransform: "uppercase" }}>
          Impex · India
        </div>
        <div style={{ marginTop: 44, width: 220, height: 1, background: "#B08D57" }} />
        <div style={{ marginTop: 36, fontSize: 34, fontStyle: "italic", color: "#B9A994" }}>Crafted in Leather</div>
      </div>
    ),
    size
  );
}
