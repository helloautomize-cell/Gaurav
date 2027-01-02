import { ImageResponse } from "next/og";

export const alt = "Dr Gaurav Jaswal, Radiation Oncologist in Pune";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #F8F5EF 0%, #EEF4F8 58%, #BBE7F5 100%)",
          color: "#1F286B",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 470,
            height: 470,
            borderRadius: 999,
            border: "70px solid rgba(34,101,163,0.12)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 18,
              background: "#1F286B",
              color: "#F8F5EF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            GJ
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 1.4 }}>DR GAURAV JASWAL</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>
            Radiation therapy, precisely explained.
          </div>
          <div style={{ fontSize: 29, color: "#3B4168", marginTop: 24 }}>
            MBBS, MD Radiation Oncology · Talegaon Dabhade and Wagholi, Pune
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
          <div style={{ fontWeight: 700, color: "#2265A3" }}>Dr Gaurav Jaswal, Pune</div>
          <div>REG. 39158 · PUNJAB MEDICAL COUNCIL</div>
        </div>
      </div>
    ),
    size,
  );
}
