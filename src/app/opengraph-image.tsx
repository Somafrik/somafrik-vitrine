import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const runtime = "edge";
export const alt = "Somafrik - gestion des etablissements scolaires";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1d4ed8 0%, #172554 100%)",
          padding: "80px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: "#f59012",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "42px",
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ fontSize: "40px", fontWeight: 700 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: "60px", fontWeight: 700, lineHeight: 1.1 }}>
            La plateforme qui simplifie la gestion de votre etablissement scolaire
          </div>
          <div style={{ fontSize: "30px", color: "#bfdbfe" }}>
            SaaS multi-pays et multi-etablissements
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
