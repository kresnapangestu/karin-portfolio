import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "./data";

export const alt = `${SITE.name}, ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const miracleHistory = await readFile(join(process.cwd(), "public/fonts/MiracleHistory.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#6B4A3A",
          color: "#FAF8F5",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", opacity: 0.75 }}>{SITE.role}</div>
        <div style={{ fontFamily: "Miracle History", fontSize: 128, marginTop: 24, lineHeight: 1 }}>{SITE.name}</div>
        <div style={{ fontSize: 30, marginTop: 32, maxWidth: 900, opacity: 0.85 }}>{SITE.tagline}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Miracle History", data: miracleHistory, style: "normal", weight: 400 }] }
  );
}
