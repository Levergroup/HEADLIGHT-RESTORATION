import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { BUSINESS_NAME, BUSINESS_TAGLINE } from "@/lib/constants";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? BUSINESS_NAME;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#0A1628",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            color: "#F5A623",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {BUSINESS_NAME}
        </div>
        <div
          style={{
            marginTop: 24,
            color: "#FFFFFF",
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.15,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 28,
            color: "rgba(255,255,255,0.7)",
            fontSize: 26,
          }}
        >
          {BUSINESS_TAGLINE}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
