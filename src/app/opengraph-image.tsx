import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "between global · Founders on every brief.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card built from the reversed logo. */
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-light.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 50% 20%, #37435E 0%, #212938 55%, #151A26 100%)",
          color: "#F1F2F4",
        }}
      >
        <img src={src} alt="" width={420} height={99} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>Founders on every brief.</div>
          <div style={{ fontSize: 30, color: "#B4BCC9", marginTop: 24 }}>
            A founder-led business growth collective · Kerala
          </div>
        </div>
      </div>
    ),
    size,
  );
}
