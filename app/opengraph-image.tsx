import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "The Gym Nest Nampa – kids gymnastics, ninja and cheer in Nampa, Idaho";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "app/images/logo-color.png"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 56, padding: "0 72px", background: "#e6fbfa", color: "#0c1f7a" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={500} height={236} alt="" />
        <div style={{ display: "flex", flexDirection: "column", width: 500 }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#a3108f", letterSpacing: 2 }}>NAMPA, IDAHO</div>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, marginTop: 16 }}>Kids gymnastics, ninja &amp; cheer</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>No-risk first day</div>
        </div>
      </div>
    ),
    size,
  );
}
