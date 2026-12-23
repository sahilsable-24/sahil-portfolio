import { ImageResponse } from "next/og";
import { hero, site } from "@/data/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#000000",
          color: "#f5f5f7",
        }}
      >
        <div style={{ fontSize: 88, letterSpacing: -3, lineHeight: 1.05, maxWidth: 900 }}>
          {hero.headline.join(" ")}
        </div>
        <div style={{ marginTop: 40, fontSize: 34, color: "#a1a1a6" }}>{hero.intro}</div>
      </div>
    ),
    size,
  );
}
