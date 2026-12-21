import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "xKotelek, Frontend & Backend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const memoji = await readFile(join(process.cwd(), "public/memoji.png"));
  const memojiSrc = `data:image/png;base64,${memoji.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#08080a",
          backgroundImage:
            "radial-gradient(60% 70% at 50% -10%, rgba(139,77,255,0.35), transparent 70%)",
          color: "#ededf0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={memojiSrc} width={72} height={72} style={{ borderRadius: 999 }} alt="" />
          <span style={{ fontSize: 30, color: "#9b9ba6" }}>kotelek.dev</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
            <span style={{ color: "#a46bff" }}>x</span>
            <span>Kotelek</span>
          </div>
          <div style={{ fontSize: 52, color: "#9b9ba6", marginTop: 16, letterSpacing: "-0.02em" }}>
            Frontend &amp; Backend Developer
          </div>
        </div>
      </div>
    ),
    size
  );
}
