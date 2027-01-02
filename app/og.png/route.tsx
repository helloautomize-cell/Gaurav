import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

function clamp(value: string | null, fallback: string, max: number) {
  const text = (value || fallback).replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const kicker = clamp(searchParams.get("kicker"), "Radiation oncology · Pune", 72);
  const title = clamp(searchParams.get("title"), "Radiation therapy, precisely explained.", 92);
  const subtitle = clamp(
    searchParams.get("subtitle"),
    "Dr Gaurav Jaswal · MBBS, MD Radiation Oncology · Talegaon Dabhade and Wagholi, Pune",
    126,
  );

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 66,
          background: "linear-gradient(135deg, #F8F5EF 0%, #EEF4F8 58%, #BBE7F5 100%)",
          color: "#1F286B",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -170,
            top: -170,
            width: 480,
            height: 480,
            borderRadius: 999,
            border: "72px solid rgba(34,101,163,0.12)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 78,
            bottom: 70,
            width: 180,
            height: 180,
            borderRadius: 999,
            border: "34px solid rgba(43,181,225,0.2)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: "#1F286B",
              color: "#F8F5EF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 29,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            GJ
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 1.5 }}>DR GAURAV JASWAL</div>
            <div style={{ fontSize: 18, color: "#2265A3", marginTop: 3 }}>Radiation Oncologist · Pune</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              fontSize: 22,
              color: "#2265A3",
              textTransform: "uppercase",
              letterSpacing: 2.4,
              fontWeight: 700,
              marginBottom: 20,
            }}
          >
            {kicker}
          </div>
          <div style={{ fontSize: title.length > 58 ? 58 : 70, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.2 }}>
            {title}
          </div>
          <div style={{ fontSize: 27, lineHeight: 1.38, color: "#3B4168", marginTop: 24 }}>
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 21, fontWeight: 700, color: "#2265A3" }}>Dr Gaurav Jaswal, Pune</div>
          <div style={{ fontSize: 18, color: "#3B4168", letterSpacing: 1.2 }}>
            MBBS · MD · REG. 39158 · PMC
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
  image.headers.set("Cache-Control", "public, max-age=86400, s-maxage=86400, immutable");
  return image;
}
