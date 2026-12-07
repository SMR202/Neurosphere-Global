import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt = "NeuroZehn — Brain health, learned and built together.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/brand/neurozehn-logo-og.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#ffffff",
          color: "#0b2c6e",
          padding: 65,
          gap: 40,
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            height: "100%",
          }}
        >
          <div style={{ fontSize: 26, display: "flex" }}>
            Institute for Brain Health &amp; Neuroscience
          </div>
          <div
            style={{
              fontSize: 62,
              lineHeight: 1.12,
              letterSpacing: -2,
              maxWidth: 560,
            }}
          >
            Brain health, learned and built together.
          </div>
          <div
            style={{
              display: "flex",
              borderTop: "2px solid #e9a91c",
              paddingTop: 22,
              fontSize: 21,
            }}
          >
            Learn · Brain Health · Programmes · Research · Partner
          </div>
        </div>
        <img src={logoSrc} alt="" width={460} height={349} />
      </div>
    ),
    size,
  );
}
