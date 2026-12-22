import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "xKotelek, frontend and backend developer building websites, web apps and Stripe payments";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ROLE = "Frontend & Backend Developer";
const LINE = "Websites, web apps and Stripe payments, built end to end.";

async function loadFont(weight, text) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&text=${encodeURIComponent(text)}`
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export async function renderOgImage({ role, line }) {
  const memoji = await readFile(join(process.cwd(), "public/memoji.png"));
  const memojiSrc = `data:image/png;base64,${memoji.toString("base64")}`;
  const text = `xKotelek kotelek.dev ${role} ${line}`;
  const [bold, medium] = await Promise.all([loadFont(700, text), loadFont(500, text)]);
  const fonts = [
    bold && { name: "Geist", data: bold, weight: 700, style: "normal" },
    medium && { name: "Geist", data: medium, weight: 500, style: "normal" },
  ].filter(Boolean);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: "#08080a",
          backgroundImage:
            "radial-gradient(60% 70% at 50% -10%, rgba(139,77,255,0.35), transparent 70%), radial-gradient(35% 45% at 92% 100%, rgba(164,107,255,0.12), transparent 70%)",
          color: "#ededf0",
          fontFamily: fonts.length ? "Geist" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img
            src={memojiSrc}
            width={72}
            height={72}
            style={{ borderRadius: 999, background: "#1a1a20", border: "1px solid rgba(255,255,255,0.1)" }}
            alt=""
          />
          <span style={{ fontSize: 30, fontWeight: 500, color: "#9b9ba6" }}>kotelek.dev</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 148, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
            <span style={{ color: "#a46bff" }}>x</span>
            <span>Kotelek</span>
          </div>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 500, color: "#c9c9d1", marginTop: 18, letterSpacing: "-0.03em" }}>
            {role}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30 }}>
            <div style={{ display: "flex", width: 44, height: 2, background: "#a46bff" }} />
            <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: "#9b9ba6", letterSpacing: "-0.01em" }}>
              {line}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}

export default function OpengraphImage() {
  return renderOgImage({ role: ROLE, line: LINE });
}
